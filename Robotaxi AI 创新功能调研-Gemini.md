# **重新定义移动空间：大模型时代下Robotaxi座舱交互与功能创新的范式演进**

## **移动空间的第二次革命：从驾驶机器到智能起居室**

在全球出行行业的演变历程中，自动驾驶技术（Autonomous Driving）的成熟标志着人类历史上第二次移动革命的到来。如果说第一次革命是卡尔·本茨用内燃机取代了马匹，实现了动力的更替，那么当前的第二次革命则是AI对人类驾驶员的彻底解放。随着滴滴自动驾驶、Waymo、特斯拉以及百度Apollo Go在2025至2026年间步入大规模商业化运营阶段，车辆的设计逻辑正发生根本性倒置 1。传统的汽车工程学长期以“驾驶者为中心”构建HMI（人机交互）系统，所有的仪表、踏板和交互逻辑均服务于人类对车辆的物理控制；然而，在L4级及以上Robotaxi场景中，驾驶职能完全交由AI处理，乘客成为座舱内唯一的价值核心。

这一范式转移不仅是技术层面的挑战，更是产品设计思维的重构。对于滴滴而言，Robotaxi R2车型的交付标志着其从网约车平台向自动驾驶运营商的跨越 4。在这一转型过程中，如何利用大模型（LLM/VLM）的理解力提升运营效率，以及如何通过多模态交互（Multimodal Interaction）消除乘客对“无人驾驶”这一黑盒系统的焦虑，成为AI产品经理最核心的考量 6。

### **行业格局：2026年的Robotaxi竞争版图**

进入2026年，全球Robotaxi市场已形成多极对峙的态势。Waymo通过其第六代硬件平台实现了在复杂气候下的全天候运营，而特斯拉凭借Cybercab的量产彻底推向了无方向盘、无踏板的激进硬件形态 9。下表展示了当前头部玩家在座舱硬件配置与交互理念上的核心差异：

| 厂商 | 代表车型 | 算力平台/TOPS | 核心显示设备 | 交互设计重心 |
| :---- | :---- | :---- | :---- | :---- |
| **滴滴自动驾驶** | **R2** | 2000+ (三域融合) | 17.3英寸吸顶屏 \+ 前保交互屏 | 侧重运营效率与大规模共享场景下的舒适度 4 |
| **特斯拉 (Tesla)** | **Cybercab** | AI5 (Blackwell) | 21英寸超大中控屏 | 激进的纯视觉方案与极致的娱乐化体验 10 |
| **Waymo** | **Zeekr Platform** | 自研 Custom Chips | 后排双屏 \+ 侧窗AR | 安全透明度与高精度地图同步的可视化 9 |
| **百度 (Apollo)** | **RT6** | 1200 | 后排多功能屏幕 | 深度集成小度语音生态的多模态交互 15 |

### **用户认知的“心智缺口”与AI的补位**

尽管技术数据表明Robotaxi的安全性已显著高于人类驾驶员，但公众的信任度仍面临严峻挑战。调研显示，约60%的美国驾驶者仍对乘坐全自动驾驶汽车感到恐惧 17。这种心理阻隔主要源于“控制感的丧失”和“行驶逻辑的不可解释性” 18。当车辆在没有预兆的情况下紧急刹车或绕行时，乘客由于缺乏信息同步，会瞬间产生强烈的生存焦虑。因此，AI产品经理的使命不再仅仅是让AI开得更稳，而是利用生成式AI（Generative AI）作为中介，将冰冷的算法逻辑转化为温润的人类语言与直观的视觉信号，从而完成用户心智的“最后十米”建设 8。

## **认知负荷与交互模态：Robotaxi座舱的交互第一性原理**

在Robotaxi的特殊场景下，交互设计的边界被极大地拓展了。乘客处于“手眼空闲”状态，这意味着传统的碎片化点击交互（Tap-and-Go）将让位于重沉浸的语音和视觉叙事。

### **从单模态到多模态的演进**

Robotaxi交互的核心公式可以描述为：

![][image1]  
其中 ![][image2] 代表用户总体验，![][image3] 为信任指数，![][image4] 为任务效率，![][image5] 为乘车过程产生的附加价值。

在传统网约车中，乘客需要通过App或司机的沟通来确认行程变更。而在Robotaxi内，语音交互（VUI）成为绝对的主角，因为它最符合人类在受限物理空间内的自然习惯 22。滴滴R2车型配备的多模态交互系统（Multimodal Interaction System）集成了视觉、音频及环境传感器，能够实现超越简单的命令执行、上升到“意图推理”的层级 4。

### **座舱交互资源的重新分配**

在Robotaxi中，乘客的感官资源分布呈现出与驾驶员截然不同的特征。我们可以通过认知负荷分配模型来量化这种变化：

| 感官通道 | 传统驾驶员 | Robotaxi 乘客 | AI 介入策略 |
| :---- | :---- | :---- | :---- |
| **视觉 (Visual)** | 90% (路况监控) | 20% (闲暇) \- 80% (娱乐) | 利用大屏、AR车窗进行信息增强与空间叙事 25 |
| **听觉 (Auditory)** | 30% (音频反馈) | 70% (主交互通道) | 结合LLM实现自然语言对话，提供实时状态解释 8 |
| **触觉 (Haptic)** | 50% (操控反馈) | 10% (体感舒适) | 通过座椅震动提供安全预警或舒缓按摩 27 |
| **社交 (Social)** | 低 (专注驾驶) | 高 (空间内协作) | AI充当情感陪伴者或会议助手 23 |

## **核心功能创新：语义级精准落客（Semantically-Aware Landing）**

针对面试官所要求的“独特、实用、可落地”这一准则，我们需要跳出“智能客服”等常规场景，直击Robotaxi运营中最核心的微观痛点——落客的不确定性。

### **现状痛点：Robotaxi的“最后十米”噩梦**

目前的Robotaxi服务主要依靠预设的经纬度“小绿点”进行停靠。然而，城市环境是高度动态且复杂的。56%的用户乘坐Robotaxi是为了通勤，但约有三成的投诉集中在落客点的不便利性 29。例如，在暴雨天，系统可能将乘客卸在距离公司正门20米开外的空地上，而不是能够避雨的门廊处。这种“逻辑上正确但体验上愚蠢”的决策是阻碍Robotaxi替代私家车的关键瓶颈。

### **创新功能：基于VLM的“指哪停哪”**

利用视觉-语言模型（VLM）的零样本（Zero-shot）识别能力，我们可以赋予Robotaxi识别非结构化落客意图的能力。

**核心机制：**

乘客可以通过自然语言下达指令：“小滴，在那家蓝色便利店门口停一下，避开前面的那个水塘。”

系统的工作流如下：

1. **语音解析**：利用LLM提取语义实体（“蓝色便利店”、“门口”、“避开”、“水塘”） 31。  
2. **视觉关联（Visual Grounding）**：调用车载360度感知系统，VLM在实时图像序列中检索符合特征的物体。通过注意力机制（Attention Mechanism）锁定目标的像素坐标 33。  
3. **轨迹规划修正**：运动规划（Motion Planning）算法将视觉锁定的坐标点转化为车辆的终点姿态，同时计算避障路径 21。  
4. **多模态确认**：在大屏或AR投影上高亮显示AI锁定的落客区域，并语音同步：“收到，正在为您停靠在蓝色便利店旁的干燥区域。”

### **场景推演：极端天气下的主动服务**

当感知系统（Perception System）识别到外部正在降雨或积水时，AI助手不再被动等待指令，而是主动发起策略建议：“检测到前方目的地门口有较深积水，我建议向前多行驶5米，停在那个有雨棚的入口处，您看可以吗？”这种主动性（Proactivity）将AI从一个“执行程序”提升为了具有“职业素养”的私人司机 28。

### **Demo 实现方案（3天极速验证）**

为了在3天内做出让面试官眼前一亮的demo，建议采用以下架构：

* **输入端**：使用一段公开的自动驾驶视觉数据集（如Waymo Open Dataset）中的落客场景视频。  
* **模型层**：直接调用 **GPT-4o (Vision API)** 或 **Qwen2-VL**。利用这些大模型成熟的视觉定位能力。  
* **Prompt 工程**：设计一组专门针对交通物体的Prompt，要求模型输出物体的Bounding Box坐标及相对于车辆的方位描述。  
* **视觉呈现**：开发一个简单的Web页面，模拟车载大屏。当用户输入上述语音文字时，视频中实时出现绿色的透明停靠区域，并显示AI的推理链条（Reasoning Path）。

## **空间增值功能：全景城市脉络探索器（AR Urban Explorer）**

在Robotaxi场景下，“通勤时间”不应是被浪费的枯燥过程，而应被重塑为一种“消费场景”。

### **设计逻辑：手眼解放后的空间叙事**

当乘客无需关注前方道路时，车辆侧窗和前挡风玻璃（或滴滴R2的高清吸顶屏）就成了沉浸式的媒体中心 25。利用AR挡风玻璃技术（AR Windshield），我们可以将外部环境与数字信息无缝重叠 38。

### **功能：实时城市语义标注与交互**

当车辆行驶过历史文化区或商业繁华区时，系统通过VLM和高精地图关联，在屏幕上生成浮动的交互标签：

* **历史溯源**：经过外滩时，AI讲解面前建筑的建筑风格与历史变迁 40。  
* **社交脉搏**：标注出当前区域排队最火热的餐厅，并根据乘客的偏好（如滴滴往期订单数据）提示：“检测到您喜欢的瑞幸咖啡正在打折，且取餐点就在前方落客点旁。”  
* **商务办公增强**：对于通勤用户，屏幕可实时投射会议待办，并利用隐私音场（Privacy Sound Zone）进行无干扰通话 27。

### **商业价值：LBS广告的范式革命**

相比于手机端枯燥的开屏广告，基于Robotaxi座舱的LBS广告具有极高的转化率。车辆是物理空间的进入者，通过AR技术将领券、探店与实际位移结合，能够为周边商家精准引流，从而为滴滴开辟除了服务费之外的第二增长曲线。

## **安全与情绪感知：基于生理反馈的动态驾驶调优**

自动驾驶最难攻克的不是技术，而是信任。信任的建立往往是由于“感知到被照顾”。

### **创新功能：情绪闭环驾驶系统**

利用舱内摄像头监测乘客的情绪指标（如眨眼频率、肌肉紧绷度、心率估计值） 42。

**交互反馈模型：**

1. **压力检测**：如果车辆在执行大曲率转弯或避让行人时，检测到乘客表现出惊恐或抓紧扶手的动作，AI会即时介入。  
2. **同步解释**：语音助手立即播报：“别担心，传感器已经锁定了前方横穿的非机动车，并在30米外就开始减速，目前处于安全掌控中。” 8。  
3. **模式切换**：系统自动将驾驶风格从“标准模式”切换至“超柔和模式（Ultra-Soft Mode）”，并调暗座舱灯光，播放舒缓的低频白噪音。

### **应急处理的AI“心理专家”模式**

在发生极小概率的系统故障或轻微刮蹭时，乘客往往会陷入恐慌。传统的应急流程是呼叫远程客服。而AI驱动的座舱可以实现“首秒响应”：

* **快速安抚**：利用大模型生成极其拟人、具有情绪共鸣的话术，而非呆板的广播。  
* **透明化进度**：在21英寸大屏上实时显示救援车辆位置、保险理赔进度以及针对该乘客的特殊补偿方案 10。

## **运营提效：AI 驱动的“自愈”车队管理**

作为AI产品经理，创新的视角不仅要面向用户，更要面向运营后台。Robotaxi的成本结构中，运维占了巨大比重 2。

### **创新点：视觉自检与自动化调度**

利用座舱内摄像头对车内卫生进行实时评估。

* **污渍监测**：当乘客离开后，AI自动分析座椅是否受损、地板是否有垃圾 45。  
* **异味数字化**：集成电子鼻传感器。如果发现异味，系统自动将该车辆的订单优先级调低，并指引其前往最近的运维中心（如滴滴的“汇聚港”）进行自动化的UV消杀与深度清洁 4。  
* **遗留物识别**：利用VLM的高泛化能力，识别出乘客落下的手机、钥匙甚至细小的工牌，并在行程结束前（车门锁死前）发出高分贝语音提醒。

## **技术架构与算力基座：滴滴 R2 的差异化优势**

滴滴Robotaxi R2车型的硬件配置为上述AI创新提供了厚实的底座 4。

### **算力与三域融合的意义**

R2 搭载的 2000+ TOPS 算力平台不仅是为了处理海量的传感器数据，更是为了支持大型语言模型（LLM）的本地推理。传统的云端AI在处理语音交互时往往存在2-3秒的延迟，而在时速60公里的车辆中，这种延迟足以导致交互失效。R2 的算力冗余允许我们在本地运行精简版的生成式模型，将响应时间压缩到500毫秒以内，实现接近人类司机的对话体感 4。

### **传感器布局带来的感知冗余**

R2 拥有的 33 个传感器中包含红外（Infrared）和音频传感器 3。这使得 AI 能够：

* 在夜间完全无光的环境下依然看清乘客的情绪。  
* 通过外部音频接收器（EAR）听出周围车辆的鸣笛意图（例如是催促还是致意），并将这些信息转化为座舱内的视觉提示 9。

## **结论：乔布斯式的“惊喜”源于对人类本能的回归**

综上所述，Robotaxi的AI产品创新不应在“更智能的菜单”里寻找答案，而应在“消失的菜单”中寻找未来。伟大的产品是不需要说明书的。

我们要做的 Demo 主题应当是 **“语义级精准落客：打破坐标限制的智能感知交互”**。它具备以下杀手级特质：

1. **极简交互**：用户只需像对老司机说话一样表达意图，无需操作复杂的App地图。  
2. **技术自信**：利用了滴滴R2最顶尖的视觉感知与大模型推理能力，展示了技术与体验的深度耦合。  
3. **商业闭环**：通过解决落客痛点，能显著提升用户对全无人驾驶服务的复用率（Retention Rate）。

在乔布斯的逻辑里，产品应当是“科技与人文的十字路口”。Robotaxi R2 不仅仅是一台拥有2000 TOPS算力的超级计算机，它更应当是一个能听懂乘客“我想在那个避雨的凉亭下车”这一小小愿望的忠诚管家。只有当科技卑微地服务于人类最细微的本能时，自动驾驶的黄金时代才算真正开启。

#### **引用的著作**

1. Top 10 Autonomous Vehicle Companies in 2026 \- TechDogs, 访问时间为 五月 6, 2026， [https://www.techdogs.com/top-10-technology-rankings/top-10-autonomous-vehicle-companies](https://www.techdogs.com/top-10-technology-rankings/top-10-autonomous-vehicle-companies)  
2. 滴滴张博：2026年底前推出接近有人驾驶体验的Robotaxi-观察者网, 访问时间为 五月 6, 2026， [https://www.guancha.cn/economy/2025\_10\_17\_793697.shtml](https://www.guancha.cn/economy/2025_10_17_793697.shtml)  
3. DiDi Autonomous Driving: Robotaxi R2 Fleet Begins Real-World Testing | IAA MOBILITY, 访问时间为 五月 6, 2026， [https://www.iaa-mobility.com/en/newsroom/news/future-technology/didi-autonomous-driving-robotaxi-r2](https://www.iaa-mobility.com/en/newsroom/news/future-technology/didi-autonomous-driving-robotaxi-r2)  
4. DiDi Autonomous Driving and GAC Aion Deliver New-Generation Robotaxi R2资讯详情, 访问时间为 五月 6, 2026， [https://www.didiglobal.com/news/newsDetail?id=1084\&type=news](https://www.didiglobal.com/news/newsDetail?id=1084&type=news)  
5. GAC AION and Didi Officially Deliver New Robotaxi R2 Self-Driving Taxi \- Thairath English, 访问时间为 五月 6, 2026， [https://en.thairath.co.th/news/auto/2910644](https://en.thairath.co.th/news/auto/2910644)  
6. Vision-Language Model-Driven Human−Vehicle Interaction for Autonomous Driving: Status, Challenge, and Innovation, 访问时间为 五月 6, 2026， [https://ieeexplore.ieee.org/iel8/8254253/11373433/11373490.pdf](https://ieeexplore.ieee.org/iel8/8254253/11373433/11373490.pdf)  
7. Design of Human-Machine Interaction for Autonomous Vehicles in the Era of Intelligence, 访问时间为 五月 6, 2026， [https://www.francis-press.com/index.php/papers/19482](https://www.francis-press.com/index.php/papers/19482)  
8. “What's Happening”- A Human-centered Multimodal Interpreter Explaining the Actions of Autonomous Vehicles \- arXiv, 访问时间为 五月 6, 2026， [https://arxiv.org/html/2501.05322v2](https://arxiv.org/html/2501.05322v2)  
9. Beginning fully autonomous operations with the 6th-generation Waymo Driver, 访问时间为 五月 6, 2026， [https://waymo.com/blog/2026/02/ro-on-6th-gen-waymo-driver/](https://waymo.com/blog/2026/02/ro-on-6th-gen-waymo-driver/)  
10. Tesla Cybercab Production Interior Revealed: 21" Display & More \- basenor, 访问时间为 五月 6, 2026， [https://www.basenor.com/blogs/news/tesla-cybercab-production-interior-revealed-21-display-more](https://www.basenor.com/blogs/news/tesla-cybercab-production-interior-revealed-21-display-more)  
11. Tesla Cybercab Spotted With Larger Front Cameras, Ambient Lighting, and More, 访问时间为 五月 6, 2026， [https://teslahubs.com/blogs/tips/tesla-cybercab-spotted-with-larger-front-cameras-ambient-lighting-and-more](https://teslahubs.com/blogs/tips/tesla-cybercab-spotted-with-larger-front-cameras-ambient-lighting-and-more)  
12. 广汽埃安与滴滴自动驾驶联手打造，Robotaxi R2实现量产交付 \- 凤凰网科技, 访问时间为 五月 6, 2026， [https://tech.ifeng.com/c/8q97eRY4rcv](https://tech.ifeng.com/c/8q97eRY4rcv)  
13. Tesla Cybercab UI Revealed: Pedals Menu and More Spotted \- basenor, 访问时间为 五月 6, 2026， [https://www.basenor.com/blogs/news/tesla-cybercab-ui-revealed-pedals-menu-and-more-spotted](https://www.basenor.com/blogs/news/tesla-cybercab-ui-revealed-pedals-menu-and-more-spotted)  
14. Ride-Hailing App \- Make the Most of Your Drive \- Waymo, 访问时间为 五月 6, 2026， [https://waymo.com/rides/](https://waymo.com/rides/)  
15. Apollo Go Robotaxi：Autonomous ride-hailing service provider, 访问时间为 五月 6, 2026， [https://www.apollogo.com/](https://www.apollogo.com/)  
16. Intelligent Vehicle \- 百度Apollo, 访问时间为 五月 6, 2026， [https://www.apollo.auto/en/](https://www.apollo.auto/en/)  
17. AAA: Fear in Self-Driving Vehicles Persists, 访问时间为 五月 6, 2026， [https://newsroom.aaa.com/2025/02/aaa-fear-in-self-driving-vehicles-persists/](https://newsroom.aaa.com/2025/02/aaa-fear-in-self-driving-vehicles-persists/)  
18. A User-driven Design Framework for Robotaxi \- arXiv, 访问时间为 五月 6, 2026， [https://arxiv.org/html/2602.19107v1](https://arxiv.org/html/2602.19107v1)  
19. Development and evaluation of passenger assistance system concepts to reduce passenger discomfort \- PMC, 访问时间为 五月 6, 2026， [https://pmc.ncbi.nlm.nih.gov/articles/PMC9947555/](https://pmc.ncbi.nlm.nih.gov/articles/PMC9947555/)  
20. Automated Vehicles Should be Connected with Natural Language \- arXiv, 访问时间为 五月 6, 2026， [https://arxiv.org/html/2507.01059v1](https://arxiv.org/html/2507.01059v1)  
21. Large Language Model based Interactive Decision-Making for Autonomous Driving \- arXiv, 访问时间为 五月 6, 2026， [https://arxiv.org/html/2604.23513v1](https://arxiv.org/html/2604.23513v1)  
22. Complementary Effects of Multimodal Interaction on Sensor Data Fusion \- AIP Publishing, 访问时间为 五月 6, 2026， [https://pubs.aip.org/aip/acp/article-pdf/doi/10.1063/5.0223089/20294587/050003\_1\_5.0223089.pdf](https://pubs.aip.org/aip/acp/article-pdf/doi/10.1063/5.0223089/20294587/050003_1_5.0223089.pdf)  
23. Autonomous Driving Human-Machine Interaction \- Meegle, 访问时间为 五月 6, 2026， [https://www.meegle.com/en\_us/topics/autonomous-driving/autonomous-driving-human-machine-interaction](https://www.meegle.com/en_us/topics/autonomous-driving/autonomous-driving-human-machine-interaction)  
24. 2025 CCF-滴滴盖亚学者科研基金课题详情, 访问时间为 五月 6, 2026， [https://s3-gzpu.didistatic.com/common-public/outreach/ccf/%E9%99%84%E5%BD%952-2025%E5%B9%B4CCF-%E6%BB%B4%E6%BB%B4%E7%9B%96%E4%BA%9A%E5%AD%A6%E8%80%85%E7%A7%91%E7%A0%94%E5%9F%BA%E9%87%91%E8%AF%BE%E9%A2%98%E8%AF%A6%E6%83%85.pdf](https://s3-gzpu.didistatic.com/common-public/outreach/ccf/%E9%99%84%E5%BD%952-2025%E5%B9%B4CCF-%E6%BB%B4%E6%BB%B4%E7%9B%96%E4%BA%9A%E5%AD%A6%E8%80%85%E7%A7%91%E7%A0%94%E5%9F%BA%E9%87%91%E8%AF%BE%E9%A2%98%E8%AF%A6%E6%83%85.pdf)  
25. (PDF) In-Vehicle Full-window Augmented Reality System (FARS) for Passengers: Effects on Spatial Knowledge and User Experience \- ResearchGate, 访问时间为 五月 6, 2026， [https://www.researchgate.net/publication/377347173\_In-Vehicle\_Full-window\_Augmented\_Reality\_System\_FARS\_for\_Passengers\_Effects\_on\_Spatial\_Knowledge\_and\_User\_Experience](https://www.researchgate.net/publication/377347173_In-Vehicle_Full-window_Augmented_Reality_System_FARS_for_Passengers_Effects_on_Spatial_Knowledge_and_User_Experience)  
26. Towards Personalized 3D Augmented Reality Windshield Displays in the Context of Automated Driving \- Frontiers, 访问时间为 五月 6, 2026， [https://www.frontiersin.org/journals/future-transportation/articles/10.3389/ffutr.2022.810698/full](https://www.frontiersin.org/journals/future-transportation/articles/10.3389/ffutr.2022.810698/full)  
27. Cars that Connect with People : Integrated HMI Technology Designed to Achieve Harmony with People : Hitachi Review \- Hitachihyoron, 访问时间为 五月 6, 2026， [https://www.hitachihyoron.com/rev/archive/2018/r2018\_01/10a06/index.html](https://www.hitachihyoron.com/rev/archive/2018/r2018_01/10a06/index.html)  
28. Real-world gen AI use cases from the world's leading organizations | Google Cloud Blog, 访问时间为 五月 6, 2026， [https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders](https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders)  
29. 文远知行发布首份Robotaxi乘客调研报告：完成14万次出行，服务6万余人，将推全无人驾驶出行, 访问时间为 五月 6, 2026， [https://tech.sina.cn/2020-11-25/detail-iiznezxs3682135.d.html](https://tech.sina.cn/2020-11-25/detail-iiznezxs3682135.d.html)  
30. Inside China's LATEST Driverless Robotaxi | Apollo Go RT6 : r/SelfDrivingCars \- Reddit, 访问时间为 五月 6, 2026， [https://www.reddit.com/r/SelfDrivingCars/comments/1kpbhzd/inside\_chinas\_latest\_driverless\_robotaxi\_apollo/](https://www.reddit.com/r/SelfDrivingCars/comments/1kpbhzd/inside_chinas_latest_driverless_robotaxi_apollo/)  
31. Improving Autonomous Vehicle Controls and Quality Using Natural Language Processing-Based Input Recognition Model \- MDPI, 访问时间为 五月 6, 2026， [https://www.mdpi.com/2071-1050/15/7/5749](https://www.mdpi.com/2071-1050/15/7/5749)  
32. Enhancing Robotaxi Pick-Up Through Vision-Language-Model-Based Passenger Identification | Request PDF \- ResearchGate, 访问时间为 五月 6, 2026， [https://www.researchgate.net/publication/397862196\_Enhancing\_Robotaxi\_Pick-Up\_Through\_Vision-Language-Model-Based\_Passenger\_Identification](https://www.researchgate.net/publication/397862196_Enhancing_Robotaxi_Pick-Up_Through_Vision-Language-Model-Based_Passenger_Identification)  
33. GPT4Scene, 访问时间为 五月 6, 2026， [https://gpt4scene.github.io/](https://gpt4scene.github.io/)  
34. RealTime-VLM brings real-time VLM inference to the browser. It continuously captures webcam frames, sends image+text to an OpenAI-compatible API, and displays responses with sub-second latency. Works with local or hosted VLMs. · GitHub, 访问时间为 五月 6, 2026， [https://github.com/alessioborgi/RealTime-VLM](https://github.com/alessioborgi/RealTime-VLM)  
35. Less is More: Lean yet Powerful Vision- Language Model for Autonomous Driving \- arXiv, 访问时间为 五月 6, 2026， [https://arxiv.org/html/2510.00060v2](https://arxiv.org/html/2510.00060v2)  
36. How to Build In-Vehicle AI Agents with NVIDIA: From Cloud to Car, 访问时间为 五月 6, 2026， [https://developer.nvidia.com/blog/how-to-build-in-vehicle-ai-agents-with-nvidia-from-cloud-to-car/](https://developer.nvidia.com/blog/how-to-build-in-vehicle-ai-agents-with-nvidia-from-cloud-to-car/)  
37. DESIGNING AUGMENTED REALITY FOR PASSENGER CARS \- Trepo, 访问时间为 五月 6, 2026， [https://trepo.tuni.fi/bitstream/10024/148784/3/MakkonenPetja.pdf](https://trepo.tuni.fi/bitstream/10024/148784/3/MakkonenPetja.pdf)  
38. 增强现实挡风玻璃市场规模| 2035 年预测报告 \- Research Nester, 访问时间为 五月 6, 2026， [https://www.researchnester.com/cn/reports/augmented-reality-windshield-market/7462](https://www.researchnester.com/cn/reports/augmented-reality-windshield-market/7462)  
39. With their HoloLens 2 project, Microsoft and Volkswagen collaborate to put augmented reality glasses in motion \- Source, 访问时间为 五月 6, 2026， [https://news.microsoft.com/source/features/digital-transformation/with-their-hololens-2-project-microsoft-and-volkswagen-collaborate-to-put-augmented-reality-glasses-in-motion/](https://news.microsoft.com/source/features/digital-transformation/with-their-hololens-2-project-microsoft-and-volkswagen-collaborate-to-put-augmented-reality-glasses-in-motion/)  
40. How Augmented Reality is Transforming Live Events and Immersive Experiences: AR Car Show \- Gooii, 访问时间为 五月 6, 2026， [https://gooii.com/how-augmented-reality-is-transforming-live-events-and-immersive-experiences-ar-car-show/](https://gooii.com/how-augmented-reality-is-transforming-live-events-and-immersive-experiences-ar-car-show/)  
41. Developing a Multimodal HMI Design Framework for Automotive Wellness in Autonomous Vehicles \- MDPI, 访问时间为 五月 6, 2026， [https://www.mdpi.com/2414-4088/6/9/84](https://www.mdpi.com/2414-4088/6/9/84)  
42. Human–Machine Interaction in Driving Assistant Systems for Semi-Autonomous Driving Vehicles \- MDPI, 访问时间为 五月 6, 2026， [https://www.mdpi.com/2079-9292/10/19/2405](https://www.mdpi.com/2079-9292/10/19/2405)  
43. Passengers' Brain Signals May Help Self-Driving Cars Make Safer Choices \- Powers Health, 访问时间为 五月 6, 2026， [https://www.powershealth.org/about-us/newsroom/health-library/2025/12/30/passengers-brain-signals-may-help-selfdriving-cars-make-safer-choices](https://www.powershealth.org/about-us/newsroom/health-library/2025/12/30/passengers-brain-signals-may-help-selfdriving-cars-make-safer-choices)  
44. Robotaxi patents and the next wave of urban transportation \- Parola Analytics, 访问时间为 五月 6, 2026， [https://parolaanalytics.com/parolanews/robotaxi-tech-patents/](https://parolaanalytics.com/parolanews/robotaxi-tech-patents/)  
45. Autonomous Ride-Hailing \- Get a Ride in San Francisco, CA \- Waymo, 访问时间为 五月 6, 2026， [https://waymo.com/rides/san-francisco/](https://waymo.com/rides/san-francisco/)  
46. Autonomous Ride-Hailing in Los Angeles, CA \- Waymo, 访问时间为 五月 6, 2026， [https://waymo.com/waymo-one-los-angeles/](https://waymo.com/waymo-one-los-angeles/)  
47. DIDI AUTONOMOUS DRIVING PLANS TO INTRODUCE ITS FIRST MASS-PRODUCED ROBOTAXI TO DIDI'S RIDE-HAILING PLATFORM BY 2025 \- IoT Automotive News, 访问时间为 五月 6, 2026， [https://iot-automotive.news/didi-autonomous-driving-plans-to-introduce-its-first-mass-produced-robotaxi-to-didis-ride-hailing-platform-by-2025/](https://iot-automotive.news/didi-autonomous-driving-plans-to-introduce-its-first-mass-produced-robotaxi-to-didis-ride-hailing-platform-by-2025/)

[image1]: <data:image/png;base64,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>

[image2]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAZCAYAAADuWXTMAAAAzElEQVR4XmNgGAWRQLyFSIwBWIFYHIj/Q7EYEPMAMTcQiwKxORA/gsrhBCDJf+iCSACnZhMGiGQ/ugQSwKkZ5B+QpACSGAsQz0Pif0JiowCYf5HBZSCWRxPDCmCa0TFBYMYAUdiJJKYHFSMIyhkgCj3QxO8isYWBmBGJDwefGTBtAcW9FxL/JxIbBRDyHyih7EMXBAE2BojG0+gSSAAkD4o2DDCBASLphy4BBAEMEDkMJ68C4j8MkOSIHj0gDBL/DcTfgdgAqmcUDC0AACh/OzCQSURoAAAAAElFTkSuQmCC>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAYCAYAAABurXSEAAABuklEQVR4Xu2WSytFURTHl1BkQBlJGYgyYKLkMTVUyMTQNRAZYOQxMpekRBmLAV9A6Q74BoQBiYGSV4k88/qv9jrOvsu+3ZtzuSedX/06a//3yVl7t517iCIifkw5HIGLsNLKW6w6NCzBD3gI22A1XIBnsFnmQgU39A6L9QSYIDO/oyeyySul3kWe79Jhtrgh01ChnlCkWtSfUUemmQM94SA0Tb+RacZ1jkMLNxyaHUyXIE3n6SDDFOmAySXT8LmecKAXNg1nVZZp9DO/SGenm2BMZfw+L1VZJumA2zr0OCLTNO+6C84vrPEg+QtlByRfh7twHi7DKsmP4a3UTCcctsY58AmukvlkYOy/n3RDeYJ/XHTj9fBSZUwJmZ324CYZ7wF85Z1qlDG/oQqkfoBlUjP20eT7PJI2a7NB/sru5dqXcIfPDH0/zzXwTmUedgO6mVPJ9O+Evi8wvCP6PK/AUZUxvXBL6nxyN9NA5giuybidfuEbx3twj8pcr8A5OCn1FJnG+mX8DIekjsFWqXmR3VKPyTUwcbgJa63sxao1V3CPzDf6IxyXnD8hruE+JTZXAU/I/1+JiPi3fAKwD2ofh2AhzAAAAABJRU5ErkJggg==>

[image4]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE4AAAAYCAYAAABUfcv3AAAC4ElEQVR4Xu2YS6hNURjHPyKP5DFwPVIGTEwRSReRAROFMFNeRQZiQm6UCGEqE7nKwEwhrwyQpJRneSSv8n5OyPvx//vW4tvfOWvb5Vz3XGf/6t9Z67/WXmedb6/9rbWPSElJScn/zxPou9Fn6I5pX+PaP5i2hqePaFDO+gYD20scm0UD0+wbDK+8USLySfJX1EJouTdLfuevFA+gTt5sdHqKBu2YbzDkBbVh2SAamLG+wfDUGwUZ4I1AV290RD5K/oqaDy31ZgFOQuNFx7dMglZI5Xe2Sv7mFFkGrfJme/Cn/HbPGwXhmAOhoc7/Gj5nZ1yRta6eYg7Uw5vtAX/gTW8a/IopQj9J34yU3+HgD7nrzQADOtiboBv0GtoD3XJtcQX7lbzD+RODz7EuSeU4E0Tfag5BC4L3CHr7q4cyF3opurmNDB7TxBeoM/QMuiL6BmRZDF2HTkOjoUHQYWiv6ZN7dt0k1VfBVWiqN0FvyfY/Z8oRBmKWN8EM6JrzYiDsmMxh50P5gOgbzcVQt/1aoX2mzoDx2DRCdENjICL2uoPQ9lB+A22ETkBNogEn3MCqxSVDi2gnXsRPHohTeYQTegydgZ5D/bPNP+EY1c59DMJKb4Kt0C5TT014GnTD1NnvqOgTYwMY2yLTpfK6avA3LQplxmS/aftr+KXDvOlITYx+X29Ktn8vV7fwD4Yhpp7qR2wbH7n4GDOIqeus/1505dYMrrZRpr7NlAlXWpGJRbpD30KZeY34fsxRJPrrXD0S+3HVHDd+7MfVyZzKJyrCPLg7lO14fuya8A46JZpcPfOgI94MpCbDlcS8GJkp+vgxH24x/gvovqnz3MdreTPXG585cbip35bsBsicdgF6CC0x/mrRv9Q4/9Rc2wRuJswTPL9ZuFFMhnY6v57g7jwllLkR8eb9E3i3LouuRksX0UMvd+l6ho8vXxH5ZpL33t4mjPFGgGekartsvTHOGyU15AdJQbaJkwa/8AAAAABJRU5ErkJggg==>

[image5]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAYCAYAAABurXSEAAABsElEQVR4Xu2WTSsFYRTHjxJlo5SFjYiNJWJlwcbbSlkitygp34CysJBPQdlakFKKuklkIRsveVtI2SCkKCX+p/M85sy5dzb3Tplu86tf93n+587MmbeeIUpJKT3K4Cv8UT6H/iF8U1DncSJYJmmo2+QarieKDElTsyb3bMB2G/43TSRNb9kCqIIPNkwK3PSbDcGXDZKEf9E0E3DOZIkiX9N2njhs0+ewVs0LpRGewEtbiINPCprmF3Nf1YrlCI7ZMA52SJqud79xEvf+/pgn2fk9HDA1poLkxPxtXiC5gp4WeEfyWE3DclXTTffDdTipMrvK7sFt+GLyHHpIdh71R5/7BqpJPgGYGgof2DZ5o+a8gA3DrJt3Ufh5520r3biPZJ2IhK8Mb8DfI1EswhU156vNvMNRleumD+GImjMfsNmNd+G4G8+QbMt3lN8xPuGi0Veh0+SeDMlBPfmeZ53pMa/Iq2oeC/oAt2qsc15Ve+GFqfEj4fEZ31U/HoJTcNPNmVbYoOYFMQgfKfdbpA0+wSvYAa8p+MA6dblmDR7DJZKTP1O1LDwgeYfqVJ6SUpL8AsofaxFF18yjAAAAAElFTkSuQmCC>