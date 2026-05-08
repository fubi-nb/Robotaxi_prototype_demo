import { NextRequest } from "next/server";
import {
  AgentRequest,
  AgentStreamFinal,
  ScenarioKey,
  modelNodes,
  scenarioContext,
  systemPrompts
} from "../../lib/agentConfig";

type KksjMessage = {
  role: "system" | "user";
  content: string;
};

type NearbyPlace = {
  name: string;
  type: string;
  keywords: RegExp;
  plan: string;
};

type KnowledgeItem = {
  title: string;
  kind: string;
  keywords: RegExp;
  summary: string;
  childExplanation: string;
};

type LocalToolResult =
  | {
      tool: "nearby_environment_query";
      status: "not_required";
      places: Pick<NearbyPlace, "name" | "type">[];
    }
  | {
      tool: "nearby_environment_query";
      status: "matched" | "alternative";
      requestedText: string;
      recommendedPlan: string;
      matchedPlace: Pick<NearbyPlace, "name" | "type">;
      places: Pick<NearbyPlace, "name" | "type">[];
    }
  | {
      tool: "nearby_environment_query";
      status: "unsafe";
      requestedText: string;
      rejectedReason: string;
      recommendedPlan: string;
      places: Pick<NearbyPlace, "name" | "type">[];
    }
  | {
      tool: "nearby_environment_query";
      status: "not_found" | "need_more_info";
      requestedText: string;
      message: string;
      places: Pick<NearbyPlace, "name" | "type">[];
    }
  | {
      tool: "local_web_search";
      status: "matched";
      query: string;
      result: Pick<KnowledgeItem, "title" | "kind" | "summary" | "childExplanation">;
    }
  | {
      tool: "local_web_search";
      status: "not_found";
      query: string;
      message: string;
    };

const encoder = new TextEncoder();

export async function POST(request: NextRequest) {
  const body = (await request.json()) as AgentRequest;
  const payload: AgentRequest = {
    scenario: normalizeScenario(body.scenario),
    passengerText: String(body.passengerText ?? ""),
    transcript: Array.isArray(body.transcript) ? body.transcript.slice(-8) : [],
    navigationIntent: typeof body.navigationIntent === "string" ? body.navigationIntent : undefined,
    dropoffSubmitted: Boolean(body.dropoffSubmitted)
  };
  const localToolResult = queryLocalTool(payload);

  const apiKey = process.env.KKSJ_API_KEY;
  const aiMode = process.env.AI_MODE ?? "kksj";

  const stream = new ReadableStream({
    async start(controller) {
      if (shouldUseDeterministicReply(payload, localToolResult)) {
        await streamDeterministic(payload, localToolResult, controller);
        return;
      }

      if (apiKey && aiMode !== "mock") {
        try {
          await streamKksj(payload, localToolResult, apiKey, controller);
          return;
        } catch (error) {
          console.error("KKSJ streaming call failed", error);
          await streamFallback(payload, localToolResult, controller, "模型调用失败，已切换本地兜底策略。");
          return;
        }
      }

      await streamFallback(payload, localToolResult, controller);
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive"
    }
  });
}

function shouldUseDeterministicReply(payload: AgentRequest, localToolResult: LocalToolResult | null) {
  const intentKind = classifyDropoffIntent(payload);
  const isDropoff = payload.scenario === "routineDropoff" || payload.scenario === "riskDropoff";
  if (isDropoff && intentKind === "stay") return true;
  if (isDropoff && intentKind === "confirm") return true;
  return (
    payload.scenario === "routineDropoff" &&
    intentKind === "adjust" &&
    localToolResult?.tool === "nearby_environment_query" &&
    localToolResult.status !== "not_required"
  );
}

function normalizeScenario(scenario: unknown): ScenarioKey {
  const value = String(scenario ?? "default") as ScenarioKey;
  if (value in systemPrompts) return value;
  return "default";
}

const nearbyPlaces: NearbyPlace[] = [
  {
    name: "小区东门",
    type: "residential_gate",
    keywords: /小区|东门|门岗/,
    plan: "规划前往小区东门"
  },
  {
    name: "写字楼 B 座",
    type: "office_entrance",
    keywords: /大楼|楼门|B座|B 座|写字楼/,
    plan: "规划前往写字楼 B 座门口外侧可停靠路沿"
  },
  {
    name: "商场南入口",
    type: "mall_entrance",
    keywords: /商场|南入口|入口/,
    plan: "规划前往商场南入口外侧可停靠区"
  },
  {
    name: "地铁 2 号口",
    type: "metro_exit",
    keywords: /地铁|[0-9一二三四五六七八九十]号口/,
    plan: "规划前往地铁 2 号口外侧可停靠点"
  },
  {
    name: "P 入口",
    type: "parking_entrance",
    keywords: /P入口|P 入口|停车/,
    plan: "规划前往 P 入口外侧可停靠区"
  },
  {
    name: "南广场",
    type: "plaza",
    keywords: /南广场|广场/,
    plan: "规划前往南广场外侧可停靠区"
  },
  {
    name: "雨棚连廊",
    type: "covered_walkway",
    keywords: /雨棚|连廊|少淋雨/,
    plan: "规划前往雨棚连廊旁的可停靠路沿"
  },
  {
    name: "前方无护栏路沿",
    type: "open_curb",
    keywords: /栏杆|护栏|往前|前面|靠前/,
    plan: "规划前往前方没有连续护栏的右侧路沿"
  }
];

function publicPlaces() {
  return nearbyPlaces.map(({ name, type }) => ({ name, type }));
}

function queryLocalTool(payload: AgentRequest): LocalToolResult | null {
  if (payload.scenario === "routineDropoff") return queryNearbyEnvironment(payload);
  if (payload.scenario === "kids") return queryLocalWebSearch(payload);
  return null;
}

function queryNearbyEnvironment(payload: AgentRequest): LocalToolResult | null {
  if (payload.scenario !== "routineDropoff") return null;
  const requestedText = payload.passengerText.replace(/^【系统触发】/, "").trim();
  const places = publicPlaces();

  if (isSystemTrigger(payload.passengerText) || isStayHereIntent(requestedText) || isConfirmIntent(requestedText)) {
    return { tool: "nearby_environment_query", status: "not_required", places };
  }

  if (isUnsafeDropoffIntent(requestedText)) {
    const fallback = nearbyPlaces.find((place) => place.type === "open_curb") ?? nearbyPlaces[0];
    return {
      tool: "nearby_environment_query",
      status: "unsafe",
      requestedText,
      rejectedReason: "这个位置不适合安全停靠",
      recommendedPlan: fallback.plan,
      places
    };
  }

  const matchedPlace = nearbyPlaces.find((place) => place.keywords.test(requestedText));
  if (matchedPlace) {
    return {
      tool: "nearby_environment_query",
      status: "matched",
      requestedText,
      recommendedPlan: matchedPlace.plan,
      matchedPlace: { name: matchedPlace.name, type: matchedPlace.type },
      places
    };
  }

  if (isUnknownPlaceIntent(requestedText)) {
    return {
      tool: "nearby_environment_query",
      status: "not_found",
      requestedText,
      message: `附近暂时识别不到“${requestedText}”。您可以补充入口、楼栋、门口或路侧特征。`,
      places
    };
  }

  return {
    tool: "nearby_environment_query",
    status: "need_more_info",
    requestedText,
    message: "我还需要更明确的位置特征。您可以说入口、楼栋、门口，或者路边是否有护栏。",
    places
  };
}

const knowledgeBase: KnowledgeItem[] = [
  {
    title: "写字楼 B 座",
    kind: "nearby_building",
    keywords: /写字楼|B座|B 座|高高的楼|那栋楼|建筑/,
    summary: "写字楼 B 座是附近的办公楼，主要用于办公、会议和企业日常工作。",
    childExplanation:
      "哈哈，小朋友真会观察～那是写字楼 B 座，很多叔叔阿姨会在里面办公、开会，就像一个很大的工作教室。"
  },
  {
    title: "虹桥天地南入口",
    kind: "destination",
    keywords: /虹桥天地|目的地|我们要去|要去的地方|南入口/,
    summary: "虹桥天地是虹桥商务区的商业综合体，包含购物、餐饮、办公和公共活动空间。",
    childExplanation:
      "我们要去的是虹桥天地南入口。那里像一个大大的城市客厅，有吃饭、买东西和见朋友的地方，南入口就是比较好进出的门。"
  },
  {
    title: "Robotaxi 自动驾驶认路",
    kind: "vehicle_knowledge",
    keywords: /没有司机|无人车|自动驾驶|知道往哪走|怎么认路|红绿灯/,
    summary: "Robotaxi 会结合地图、传感器和车端计算系统理解道路环境，并按规划路线行驶。",
    childExplanation:
      "哈哈，小朋友真好学，我来帮忙回答一下～车里有地图，车外有很多“眼睛”在看路，电脑大脑会把它们看到的东西合在一起，判断现在该往哪走。"
  }
];

function queryLocalWebSearch(payload: AgentRequest): LocalToolResult {
  const query = payload.passengerText.replace(/^【系统触发】/, "").trim();
  const normalizedQuery = isSystemTrigger(payload.passengerText)
    ? "那栋高高的楼是做什么的"
    : query;
  const result = knowledgeBase.find((item) => item.keywords.test(normalizedQuery));

  if (result) {
    return {
      tool: "local_web_search",
      status: "matched",
      query: normalizedQuery,
      result: {
        title: result.title,
        kind: result.kind,
        summary: result.summary,
        childExplanation: result.childExplanation
      }
    };
  }

  return {
    tool: "local_web_search",
    status: "not_found",
    query: normalizedQuery,
    message: "这个问题我暂时没查到可靠资料。你可以问问路边这栋楼、我们要去的地方，或者无人车怎么认路。"
  };
}

async function streamKksj(
  payload: AgentRequest,
  localToolResult: LocalToolResult | null,
  apiKey: string,
  controller: ReadableStreamDefaultController<Uint8Array>
) {
  const node = modelNodes[payload.scenario] ?? modelNodes.default;
  const baseUrl = (process.env.KKSJ_BASE_URL ?? "https://api.kksj.org").replace(/\/$/, "");
  const messages: KksjMessage[] = [
    {
      role: "system",
      content: systemPrompts[payload.scenario]
    },
    {
      role: "user",
      content: JSON.stringify(
        {
          passengerText: payload.passengerText,
          currentNavigationIntent: payload.navigationIntent ?? null,
          dropoffSubmitted: payload.dropoffSubmitted,
          recentTranscript: payload.transcript,
          sceneContext: scenarioContext[payload.scenario],
          localToolResult,
          instruction:
            "请直接生成座舱内对乘客展示/播报的话。不要返回 JSON，不要提内部编号或预设选项，不要暴露内部推理。"
        },
        null,
        2
      )
    }
  ];

  writeEvent(controller, "meta", { source: "kksj" });

  const response = await fetch(`${baseUrl}/v1/chat/completions`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: node.model,
      messages,
      temperature: node.temperature,
      max_tokens: node.maxTokens,
      stream: true
    })
  });

  if (!response.ok || !response.body) {
    throw new Error(`KKSJ returned ${response.status}: ${await response.text()}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";

    for (const event of events) {
      for (const line of event.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trim();
        if (!data || data === "[DONE]") continue;

        const parsed = JSON.parse(data);
        const delta = parsed?.choices?.[0]?.delta?.content ?? parsed?.choices?.[0]?.message?.content;
        if (typeof delta === "string" && delta) {
          fullText += delta;
          writeEvent(controller, "delta", { text: delta });
        }
      }
    }
  }

  writeEvent(controller, "done", buildFinal(payload, fullText, "kksj", localToolResult));
  controller.close();
}

async function streamFallback(
  payload: AgentRequest,
  localToolResult: LocalToolResult | null,
  controller: ReadableStreamDefaultController<Uint8Array>,
  prefix = ""
) {
  writeEvent(controller, "meta", { source: "fallback" });
  const text = `${prefix}${fallbackMessage(payload, localToolResult)}`;

  for (const chunk of chunkText(text)) {
    writeEvent(controller, "delta", { text: chunk });
    await wait(18);
  }

  writeEvent(controller, "done", buildFinal(payload, text, "fallback", localToolResult));
  controller.close();
}

async function streamDeterministic(
  payload: AgentRequest,
  localToolResult: LocalToolResult | null,
  controller: ReadableStreamDefaultController<Uint8Array>
) {
  writeEvent(controller, "meta", { source: localToolResult?.status === "not_required" ? "kksj" : "tool" });
  const source = localToolResult?.status === "not_required" ? "kksj" : "tool";
  const text = fallbackMessage(payload, localToolResult);

  for (const chunk of chunkText(text)) {
    writeEvent(controller, "delta", { text: chunk });
    await wait(18);
  }

  writeEvent(controller, "done", buildFinal(payload, text, source, localToolResult));
  controller.close();
}

function fallbackMessage(payload: AgentRequest, localToolResult: LocalToolResult | null = null) {
  const text = payload.passengerText;
  const confirming = isConfirmIntent(text);

  if (payload.scenario === "routineDropoff") {
    if (isSystemTrigger(text)) {
      return "我们到推荐下车点了。这里下车方便的话，我先停稳；想更近一点，我也可以帮您再往前找。";
    }
    if (isStayHereIntent(text)) {
      return "好的，就停在这里。请带好随身物品，慢走，注意安全。";
    }
    if (confirming) {
      return "好的，我们出发。";
    }
    if (localToolResult) return renderNearbyToolReply(localToolResult);
    return "我先确认附近可停靠位置。您可以补充入口、楼栋、门口或路侧特征。";
  }

  if (payload.scenario === "riskDropoff") {
    if (isStayHereIntent(text)) {
      return "好的，就在这里停稳。右侧路沿有积水，下车时请留意脚下，慢走，注意安全。";
    }
    if (confirming) {
      return "好的，我们出发。";
    }
    if (isSystemTrigger(text)) {
      return "检测到推荐下车点路沿有积水。我建议向前约 35 米，停到右侧干燥路沿，步行距离只增加约 20 米。方案已在主屏标出，您说“好”我就出发。";
    }
    return `我把方案调整为：${buildRiskProposal(text)}。主屏已更新，您说“好”我就出发；如果还不合适，可以继续调整。`;
  }

  if (payload.scenario === "meeting") {
    return "会议静默中：这条请求已记录为文字处理，后续只在主屏显示必要行程提醒。";
  }

  if (payload.scenario === "kids") {
    if (localToolResult?.tool === "local_web_search") return renderKidsKnowledgeReply(localToolResult);
    return "哈哈，小朋友真好学～你可以问我路边这栋楼是什么，或者我们要去的地方是什么。";
  }

  if (payload.scenario === "trunk") {
    return "本次上车前使用过后备箱。到站停稳后，请留意是否有物品需要取走。";
  }

  return "收到。当前保持默认导航，我会在明确触发条件出现时再主动服务。";
}

function buildFinal(
  payload: AgentRequest,
  text: string,
  source: AgentStreamFinal["source"],
  localToolResult: LocalToolResult | null = null
): AgentStreamFinal {
  const speaker = payload.scenario === "meeting" ? "silent" : "system";
  const intentKind = classifyDropoffIntent(payload);
  const confirming = intentKind === "confirm" || intentKind === "stay";
  const isDropoff = payload.scenario === "routineDropoff" || payload.scenario === "riskDropoff";
  const navigationIntent = isDropoff
    ? summarizeNavigationIntent(payload, text, intentKind, localToolResult)
    : payload.navigationIntent;
  const hasOpenProposal =
    isDropoff && Boolean(navigationIntent) && intentKind !== "system" && intentKind !== "stay" && intentKind !== "ambiguous" && !confirming;

  return {
    speaker,
    voiceMuted: payload.scenario === "meeting",
    needsConfirmation: hasOpenProposal,
    submitAdjustment: isDropoff && confirming,
    navigationIntent,
    screenNotice: isDropoff ? navigationIntent : undefined,
    source
  };
}

type DropoffIntentKind = "system" | "systemProposal" | "stay" | "confirm" | "ambiguous" | "adjust";

function classifyDropoffIntent(payload: AgentRequest): DropoffIntentKind {
  const text = payload.passengerText.trim();
  if (isSystemTrigger(text)) return payload.scenario === "riskDropoff" ? "systemProposal" : "system";
  if (isStayHereIntent(text)) return "stay";
  if (payload.scenario === "routineDropoff" && !payload.navigationIntent && isBriefAcceptance(text)) return "stay";
  if (isConfirmIntent(text)) return "confirm";
  return "adjust";
}

function isSystemTrigger(text: string) {
  return text.startsWith("【系统触发】");
}

function isStayHereIntent(text: string) {
  return /停(?:在)?(这|这里|这儿|这边|原地)|这里下|这儿下|这边下|就这|就这里|就在这|就在这里|这(?:里|儿|边)?可以|这(?:里|儿|边)?就行|不用(调整|换|改)|不需要(调整|换|改)|不用了|可以下车|直接下/.test(text);
}

function isBriefAcceptance(text: string) {
  return /^(好|好的|可以|可以的|行|行的|嗯|嗯嗯|就这样|就这个)$/.test(text);
}

function isConfirmIntent(text: string) {
  return /确认|可以|可以的|行|行的|就这样|就这个|提交|出发|好的?|OK|Ok|ok|嗯嗯?/.test(text);
}

function isAmbiguousDropoffIntent(text: string) {
  return /随便|不知道|不清楚|哪里都行/.test(text);
}

function isUnsafeDropoffIntent(text: string) {
  return /乱停|路中间|马路中间|车道中间|开进小区里面|小区里面|禁停区|应急车道/.test(text);
}

function isUnknownPlaceIntent(text: string) {
  return /不存在|火星|找不到|识别不到|未知/.test(text);
}

function renderNearbyToolReply(result: LocalToolResult) {
  if (result.tool !== "nearby_environment_query") {
    return "我先帮您确认附近可停靠位置。您可以补充入口、楼栋、门口或路侧特征。";
  }
  if (result.status === "matched" || result.status === "alternative") {
    return `${result.recommendedPlan}。您确认后，我就出发。`;
  }
  if (result.status === "unsafe") {
    return `${result.rejectedReason}。我建议${result.recommendedPlan}，这样更稳妥。您确认后，我就出发。`;
  }
  if (result.status === "not_found" || result.status === "need_more_info") {
    return result.message;
  }
  return "我先帮您确认附近可停靠位置。您可以补充入口、楼栋、门口或路侧特征。";
}

function renderKidsKnowledgeReply(result: LocalToolResult) {
  if (result.tool !== "local_web_search") {
    return "哈哈，小朋友真好学～你可以问我路边这栋楼是什么，或者我们要去的地方是什么。";
  }
  if (result.status === "matched") return result.result.childExplanation;
  return `哈哈，这个问题有点难，我先不乱说～${result.message}`;
}

function summarizeNavigationIntent(
  payload: AgentRequest,
  modelText: string,
  intentKind: DropoffIntentKind,
  localToolResult: LocalToolResult | null = null
) {
  const passengerText = payload.passengerText;
  const previous = payload.navigationIntent;
  if (intentKind === "system") return previous ?? "";
  if (intentKind === "systemProposal" && payload.scenario === "riskDropoff") return buildRiskProposal(passengerText);
  if (intentKind === "stay") return "平台推荐点下车";
  if (intentKind === "ambiguous") return previous ?? "";
  if (intentKind === "adjust" && payload.scenario === "riskDropoff") return buildRiskProposal(passengerText);
  if (intentKind === "adjust" && payload.scenario === "routineDropoff") {
    if (
      localToolResult?.tool === "nearby_environment_query" &&
      (localToolResult.status === "matched" ||
        localToolResult.status === "alternative" ||
        localToolResult.status === "unsafe")
    ) {
      return localToolResult.recommendedPlan;
    }
    return "";
  }
  const raw = passengerText.replace(/^【系统触发】/, "").trim();
  if (raw && !isConfirmIntent(raw)) return raw;
  if (previous) return previous;
  const shortText = modelText.replace(/\s+/g, "").slice(0, 36);
  return shortText || "等待乘客确认停靠意图";
}

function buildRiskProposal(passengerText: string) {
  const text = passengerText.replace(/^【系统触发】/, "");
  if (/少走|行李|近一点|别绕|不要绕/.test(text)) {
    return "向前约 25 米停到入口前的干燥路沿，优先少走路，同时避开当前积水";
  }
  if (/再往前|往前|前面|继续/.test(text)) {
    return "向前约 45 米停到更长一段干燥路沿，右侧开门不会踩到积水";
  }
  if (/这里下|就这里|就这|不调整/.test(text)) {
    return "保持当前平台点，但屏幕持续提示右侧路沿有积水，请确认是否仍要原地下车";
  }
  return "向前约 35 米停到右侧干燥路沿，步行距离只增加约 20 米";
}

function buildRoutineProposal(passengerText: string) {
  const matchedPlace = nearbyPlaces.find((place) => place.keywords.test(passengerText));
  if (matchedPlace) return matchedPlace.plan;
  return "规划前往更靠近真实入口且可安全靠边的位置";
}

function writeEvent(
  controller: ReadableStreamDefaultController<Uint8Array>,
  event: string,
  data: unknown
) {
  controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
}

function chunkText(text: string) {
  const chunks: string[] = [];
  for (let index = 0; index < text.length; index += 8) {
    chunks.push(text.slice(index, index + 8));
  }
  return chunks;
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
