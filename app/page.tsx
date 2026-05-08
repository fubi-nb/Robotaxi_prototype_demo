"use client";

import { FormEvent, useRef, useState } from "react";
import { RobotaxiMap } from "./components/RobotaxiMap";
import type {
  AgentStreamFinal,
  ScenarioKey,
  TranscriptItem as Transcript
} from "./lib/agentConfig";

type DemoSignal = {
  key: Exclude<ScenarioKey, "default">;
  label: string;
  condition: string;
};

type AgentRequestContext = {
  navigationIntent: string;
  dropoffSubmitted: boolean;
};

const demoSignals: DemoSignal[] = [
  {
    key: "routineDropoff",
    label: "日常下车协商",
    condition: "触发：已到平台下车点，乘客可能仍想更贴近真实入口"
  },
  {
    key: "riskDropoff",
    label: "环境不适合下车",
    condition: "触发：默认点路沿有雨后积水，直接开门会踩水"
  },
  {
    key: "meeting",
    label: "会议静默",
    condition: "触发：检测到乘客正在电话 / 会议"
  },
  {
    key: "kids",
    label: "儿童问答",
    condition: "触发：经过写字楼 B 座，儿童连续提问沿途建筑和目的地"
  },
  {
    key: "trunk",
    label: "后备箱提醒",
    condition: "触发：上车前开过后备箱，到站前轻提醒"
  }
];

const routineRequests = [
  "停在这里就行",
  "停到前面大楼门口",
  "能不能开进小区门口",
  "往前一点，停到没有栏杆的地方"
];

const initialTranscript: Transcript[] = [
  {
    speaker: "system",
    text: "默认导航中。目的地：虹桥天地南入口，预计 4 分 20 秒后到达。"
  },
  {
    speaker: "hint",
    text: "演示建议：先点左侧“日常下车协商”或“环境不适合下车”，再用输入框上方建议话术模拟乘客语音。"
  }
];

function parseSseEvent(raw: string) {
  const eventLine = raw.split("\n").find((line) => line.startsWith("event:"));
  const dataLine = raw.split("\n").find((line) => line.startsWith("data:"));
  if (!eventLine || !dataLine) return null;
  return {
    event: eventLine.replace("event:", "").trim(),
    data: JSON.parse(dataLine.replace("data:", "").trim())
  };
}

function updateLastMessage(messages: Transcript[], delta: string) {
  const updated = [...messages];
  const last = updated[updated.length - 1];
  if (!last || (last.speaker !== "system" && last.speaker !== "silent")) return messages;
  updated[updated.length - 1] = {
    ...last,
    text: `${last.text}${delta}`
  };
  return updated;
}

export default function Home() {
  const requestSeqRef = useRef(0);
  const [scenario, setScenario] = useState<ScenarioKey>("default");
  const [navigationIntent, setNavigationIntent] = useState("");
  const [dropoffSubmitted, setDropoffSubmitted] = useState(false);
  const [input, setInput] = useState("");
  const [transcript, setTranscript] = useState<Transcript[]>(initialTranscript);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [agentPending, setAgentPending] = useState(false);

  const activeSignal = demoSignals.find((signal) => signal.key === scenario);
  const isRoutineDropoff = scenario === "routineDropoff";
  const isRiskDropoff = scenario === "riskDropoff";
  const isDropoff = isRoutineDropoff || isRiskDropoff;

  function isDropoffScenario(value: ScenarioKey) {
    return value === "routineDropoff" || value === "riskDropoff";
  }

  async function requestAgentStream(
    nextScenario: ScenarioKey,
    passengerText: string,
    nextTranscript: Transcript[],
    requestContext: AgentRequestContext,
    requestSeq: number,
    onDelta: (text: string) => void
  ) {
    const response = await fetch("/api/agent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        scenario: nextScenario,
        passengerText,
        transcript: nextTranscript,
        navigationIntent: requestContext.navigationIntent,
        dropoffSubmitted: requestContext.dropoffSubmitted
      })
    });

    if (!response.ok || !response.body) {
      throw new Error(`Agent request failed: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let finalResult: AgentStreamFinal | null = null;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split("\n\n");
      buffer = events.pop() ?? "";

      for (const eventText of events) {
        const event = parseSseEvent(eventText);
        if (!event) continue;
        if (requestSeq !== requestSeqRef.current) continue;

        if (event.event === "meta") {
          continue;
        }
        if (event.event === "delta" && typeof event.data.text === "string") {
          onDelta(event.data.text);
        }
        if (event.event === "done") {
          finalResult = event.data as AgentStreamFinal;
        }
      }
    }

    return requestSeq === requestSeqRef.current ? finalResult : null;
  }

  async function activateScenario(nextScenario: Exclude<ScenarioKey, "default">) {
    const requestSeq = requestSeqRef.current + 1;
    requestSeqRef.current = requestSeq;
    const emptyDropoffContext = { navigationIntent: "", dropoffSubmitted: false };

    setScenario(nextScenario);
    setInput("");
    setNavigationIntent("");
    setDropoffSubmitted(false);
    setVoiceMuted(nextScenario === "meeting");
    setAgentPending(true);

    const baseTranscript: Transcript[] = [
      {
        speaker: "hint",
        text: "Agent 正在根据当前触发条件、行程状态和场景角色生成主动服务话术。"
      },
      {
        speaker: nextScenario === "meeting" ? "silent" : "system",
        text: ""
      }
    ];
    setTranscript(baseTranscript);

    const hintMessages: Transcript[] =
      nextScenario === "routineDropoff"
        ? [
            {
              speaker: "hint",
              text: "可试：停在这里就行 / 停到前面大楼门口 / 开进小区门口 / 往前一点停到没有栏杆的地方。"
            }
          ]
        : nextScenario === "riskDropoff"
          ? [
              {
                speaker: "hint",
                text: "可试：好 / 再往前一点 / 我有行李，想少走一点。"
              }
            ]
          : nextScenario === "kids"
            ? [
                {
                  speaker: "hint",
                  text: "可试：那栋高高的楼是做什么的？ / 我们要去的地方是什么？"
                }
              ]
          : [];

    try {
      const finalResult = await requestAgentStream(
        nextScenario,
        `【系统触发】${demoSignals.find((signal) => signal.key === nextScenario)?.condition ?? ""}`,
        baseTranscript,
        emptyDropoffContext,
        requestSeq,
        (delta) => {
          if (requestSeq !== requestSeqRef.current) return;
          setTranscript((current) => updateLastMessage(current, delta));
        }
      );
      if (requestSeq !== requestSeqRef.current) return;
      if (finalResult) {
        applyFinalResult(finalResult, nextScenario);
        setTranscript((current) => [...current, ...hintMessages]);
      }
    } catch {
      if (requestSeq !== requestSeqRef.current) return;
      setTranscript([
        {
          speaker: "system",
          text: "Agent 暂时不可用。请检查 KKSJ API 配置，或切换到本地 fallback 模式。"
        },
        ...hintMessages
      ]);
    } finally {
      if (requestSeq === requestSeqRef.current) setAgentPending(false);
    }
  }

  function resetDemo() {
    requestSeqRef.current += 1;
    setScenario("default");
    setNavigationIntent("");
    setDropoffSubmitted(false);
    setVoiceMuted(false);
    setAgentPending(false);
    setInput("");
    setTranscript(initialTranscript);
  }

  async function submitPassenger(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || agentPending) return;
    const requestSeq = requestSeqRef.current + 1;
    requestSeqRef.current = requestSeq;
    const requestContext = { navigationIntent, dropoffSubmitted };

    const passengerMessage: Transcript = { speaker: "passenger", text };
    const nextTranscript = [...transcript, passengerMessage, { speaker: "system" as const, text: "" }];
    setInput("");
    setTranscript(nextTranscript);
    setAgentPending(true);

    try {
      const finalResult = await requestAgentStream(scenario, text, nextTranscript, requestContext, requestSeq, (delta) => {
        if (requestSeq !== requestSeqRef.current) return;
        setTranscript((current) => updateLastMessage(current, delta));
      });
      if (requestSeq !== requestSeqRef.current) return;
      if (finalResult) applyFinalResult(finalResult, scenario);
    } catch {
      if (requestSeq !== requestSeqRef.current) return;
      setTranscript([
        ...nextTranscript,
        {
          speaker: "system",
          text: "Agent 请求失败。请检查 KKSJ API Key、网络或服务端日志。"
        }
      ]);
    } finally {
      if (requestSeq === requestSeqRef.current) setAgentPending(false);
    }
  }

  function applyFinalResult(result: AgentStreamFinal, nextScenario: ScenarioKey) {
    setVoiceMuted(Boolean(result.voiceMuted));
    if (isDropoffScenario(nextScenario)) {
      setNavigationIntent(result.navigationIntent ?? "");
      setDropoffSubmitted(Boolean(result.submitAdjustment));
    }
    setTranscript((current) => {
      const updated = [...current];
      const last = updated[updated.length - 1];
      if (last && (last.speaker === "system" || last.speaker === "silent") && !last.text) {
        updated[updated.length - 1] = {
          ...last,
          speaker: result.speaker,
          text: result.screenNotice ?? ""
        };
      } else if (last && (last.speaker === "system" || last.speaker === "silent")) {
        updated[updated.length - 1] = {
          ...last,
          speaker: result.speaker
        };
      }
      return updated;
    });
  }

  function sendSuggestion(text: string) {
    setInput(text);
  }

  return (
    <main className="demo-shell">
      <section className="cabin-stage" aria-label="Robotaxi cabin screen demo">
        <div className="workspace-grid">
          <aside className="control-rail" aria-label="demo trigger controls">
            <div className="console-header">
              <span className="console-mark" />
              <strong>Demo 控制台</strong>
            </div>
            <div className="signal-list">
              {demoSignals.map((signal) => (
                <button
                  key={signal.key}
                  type="button"
                  className={`signal-chip ${scenario === signal.key ? "active" : ""}`}
                  title={signal.condition}
                  aria-label={`${signal.label}：${signal.condition}`}
                  onClick={() => activateScenario(signal.key)}
                >
                  <span>{signal.label}</span>
                  <small>{signal.condition}</small>
                </button>
              ))}
            </div>
            <button className="reset-control" type="button" onClick={resetDemo}>
              重置
            </button>
          </aside>

          <section className="vehicle-screen" aria-label="17.3 inch cabin display">
            <ScreenStatusBar voiceMuted={voiceMuted} />
            <div className="screen-content">
              <RobotaxiMap
                scenario={scenario}
                navigationIntent={navigationIntent}
                dropoffSubmitted={dropoffSubmitted}
              />
              <MapHud
                scenario={scenario}
                navigationIntent={navigationIntent}
                dropoffSubmitted={dropoffSubmitted}
                voiceMuted={voiceMuted}
              />
            </div>
          </section>

          <section className="voice-console" aria-label="voice interaction simulator">
            <div className="panel-title">
              <span>座舱语音对话</span>
              <span className={voiceMuted || agentPending ? "muted-pill on" : "muted-pill"}>
                {agentPending ? "Agent 生成中" : voiceMuted ? "静默文字" : "语音可播报"}
              </span>
            </div>
            <div className="active-signal">
              <span>{activeSignal ? activeSignal.label : "默认导航"}</span>
              <p>
                {activeSignal ? activeSignal.condition : "未触发主动服务，座舱保持低打扰。"}
              </p>
            </div>
            <div className="transcript">
              {transcript.map((item, index) => (
                <div key={`${item.speaker}-${index}`} className={`message ${item.speaker}`}>
                  <span className="speaker">
                    {item.speaker === "passenger"
                      ? "乘客语音"
                      : item.speaker === "silent"
                        ? "主屏静默提示"
                        : item.speaker === "hint"
                          ? "演示提示"
                          : "小滴播报"}
                  </span>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            {isRoutineDropoff && (
              <div className="suggestion-row" aria-label="recommended passenger utterances">
                {routineRequests.map((request) => (
                  <button
                    key={request}
                    type="button"
                    disabled={agentPending}
                    onClick={() => sendSuggestion(request)}
                  >
                    {request}
                  </button>
                ))}
              </div>
            )}
            {isRiskDropoff && (
              <div className="suggestion-row" aria-label="recommended passenger utterances">
                {["好", "再往前一点", "我有行李，想少走一点", "这里下也行"].map((request) => (
                  <button
                    key={request}
                    type="button"
                    disabled={agentPending}
                    onClick={() => sendSuggestion(request)}
                  >
                    {request}
                  </button>
                ))}
              </div>
            )}
            {scenario === "kids" && (
              <div className="suggestion-row" aria-label="recommended passenger utterances">
                {["小朋友问：那栋高高的楼是做什么的？", "小朋友问：我们要去的地方是什么？", "小朋友问：为什么没有司机也知道往哪走？"].map((request) => (
                  <button
                    key={request}
                    type="button"
                    disabled={agentPending}
                    onClick={() => sendSuggestion(request)}
                  >
                    {request}
                  </button>
                ))}
              </div>
            )}
            <form className="voice-input" onSubmit={submitPassenger}>
              <input
                value={input}
                disabled={agentPending}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  agentPending
                    ? "Agent 正在生成回答..."
                    : isRoutineDropoff
                    ? "模拟乘客：往前一点，停到没有栏杆的地方"
                    : isRiskDropoff
                      ? "模拟乘客：好 / 再往前一点"
                      : scenario === "kids"
                        ? "模拟孩子：那栋高高的楼是做什么的？"
                      : "输入文字模拟乘客说话"
                }
              />
              <button type="submit" disabled={agentPending}>
                {agentPending ? "生成中" : "发送"}
              </button>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}

function ScreenStatusBar({ voiceMuted }: { voiceMuted: boolean }) {
  return (
    <div className="screen-status">
      <div className="brand-lockup">
        <span className="brand-dot" />
        <span>D-888</span>
      </div>
      <div className="status-items">
        <span>自动驾驶中</span>
        <span>车速 18 km/h</span>
        <span>{voiceMuted ? "静默文字" : "语音可用"}</span>
        <span>00:34</span>
      </div>
    </div>
  );
}

function MapHud({
  scenario,
  navigationIntent,
  dropoffSubmitted,
  voiceMuted
}: {
  scenario: ScenarioKey;
  navigationIntent: string;
  dropoffSubmitted: boolean;
  voiceMuted: boolean;
}) {
  const isRoutine = scenario === "routineDropoff";
  const isRisk = scenario === "riskDropoff";
  const isDropoff = isRoutine || isRisk;
  const etaTitle = isRoutine ? "当前状态" : "预计到达";
  const etaValue = isRoutine ? "已到达" : isRisk ? "2 分 18 秒" : "4 分 20 秒";
  const distance = isRoutine ? "平台推荐点" : isRisk ? "距目的地 300m" : "距目的地 1.2km";

  return (
    <div className="map-hud" aria-label="map floating trip info">
      <div className="map-info-card">
        <span>目的地</span>
        <strong>虹桥天地南入口</strong>
        <div className="trip-metrics">
          <div>
            <small>{etaTitle}</small>
            <b>{etaValue}</b>
          </div>
          <div>
            <small>距离</small>
            <b>{distance}</b>
          </div>
        </div>
      </div>

      {isRoutine && (
        <div className="map-service-card routine">
          <span>日常询问</span>
          <strong>推荐下车点已到达</strong>
          <p>{navigationIntent ? "已根据乘客表达生成推荐停靠方案，可直接确认或继续调整。" : "如果这里下车方便，车辆会在平台点结束行程；乘客也可以继续描述更合适的位置。"}</p>
        </div>
      )}

      {isRisk && (
        <div className="map-service-card warning">
          <span>主动服务触发</span>
          <strong>默认下车点不适合直接下车</strong>
          <p>车辆感知到平台下车点路沿有雨后积水，已生成干燥路沿停靠方案。</p>
        </div>
      )}

      {isDropoff && (
        <div className={`map-confirm-card ${dropoffSubmitted ? "submitted" : navigationIntent ? "proposal" : ""}`}>
          <span>
            {dropoffSubmitted
              ? isRoutine
                ? "下车点已确认"
                : "停靠方案已提交"
              : navigationIntent
                ? "推荐停靠方案"
                : "等待停靠需求"}
          </span>
          <strong>{navigationIntent || "等待乘客表达真实下车需求"}</strong>
          <p>
            {dropoffSubmitted
              ? isRoutine && navigationIntent === "平台推荐点下车"
                ? "车辆保持停稳状态，请确认安全后下车。"
                : "已确认，车辆开始前往新的停靠点。"
              : navigationIntent
                ? "说“好”即可确认；如果不合适，可以继续提出调整。"
                : "Agent 会根据触发条件或乘客表达生成可确认方案。"}
          </p>
        </div>
      )}

      {!isDropoff && scenario === "kids" && (
        <div className="map-service-card child">
          <span>儿童友好</span>
          <strong>沿途问答已开启</strong>
          <p>结合当前位置和目的地，回答孩子关于建筑、入口和无人车认路的问题。</p>
        </div>
      )}

      {!isDropoff && scenario === "trunk" && (
        <div className="map-service-card trunk">
          <span>离车提醒</span>
          <strong>本次使用过后备箱</strong>
          <p>到达前轻提醒乘客检查后备箱物品，停稳后保留取物提示。</p>
        </div>
      )}

      {voiceMuted && (
        <div className="map-confirm-card silent">
          <span>当前策略</span>
          <strong>语音降级为屏幕文字</strong>
          <p>避免打断会议，只保留必要行程提醒。</p>
        </div>
      )}
    </div>
  );
}
