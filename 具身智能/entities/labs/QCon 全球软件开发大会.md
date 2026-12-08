# QCon 全球软件开发大会

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：—
- 关联账号与官方入口：
  - Official Website（QCon 全球软件开发大会）：[机构／作者主页](https://qcon.infoq.cn/) · 登记对象 `digest-publisher-eebb2254a5374cb35eb29cf1`

## 1. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《面向工业场景的机器人操作方案设计及落地实践｜何泳澔 QCon 北京 2026》（1 条）

关联文章：[《面向工业场景的机器人操作方案设计及落地实践｜何泳澔 QCon 北京 2026》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)

- 重点梳理何泳澔（时任地瓜机器人具身智能负责人，2026年9月起任虚时科技CTO）在 QCon 北京 2026 演讲中对工业场景采用轻量化 VA（Vision-Action）架构对比全栈 VLA 大模型的工程取舍、工业任务分级、硬件选型、传统自动化融合，以及高质量遥操作、轨迹数据归一化/标准化与 Sim-to-Real 合成数据策略；同时注明该演讲系 QCon 北京 2026 公开议题提纲（区别于其 ROSCon China 2025《具身智能中的VLA技术及其应用》议题），现场逐字实录、PPT原文及量化实验数据未公开

> 导读核心结论：工业级轻量化 Vision-Action（VA）操作方案（核心定义）：面向柔性制造与非结构化工业产线中精密机器人操作（Robotic Manipulation）需求，以剥离语言模态、直接从视觉输入映射物理动作的 Vision-Action（VA）端到端策略为核心，融合传统自动化确定性控制、多维度任务分级、本体与末端执行器（End-effector）协同选型、高质量遥操作（Teleoperation）轨迹标准化及 Sim-to-Real 仿真合成数据，在工业低延迟、高精度与高可…


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [面向工业场景的机器人操作方案设计及落地实践｜何泳澔 QCon 北京 2026](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)

2026-04-16 · 来源：InfoQ / QCon 北京 2026 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md) · [微信原件](../../../../raw/2dce3be9c0e0ce99b0919d236375e525ef80d22c366e79a483f17ad89f23129e) · 固定版本 `digest-material-2dce3be9c0e0ce99b0919d236375e525ef80d22c366e79a483f17ad89f23129e@1`

> 具身智能经历了3年的发展，2026 到了比拼落地的深水区，我们需要用一个务实且有前瞻性的思考指引未来的方案设计。当前的痛点在于：传统方案难以应对多变的操作目标，而全栈的大模型（VLA）在工业环境的低延迟和高精度要求下仍显沉重。本次演讲我将聚焦于如何通过 VA (Vision-Action) 架构，结合传统自动化与现代深度学习，构建一套可落地的工业级机器人操控方案。

> 数据质量观：提出了轨迹数据“归一化”的概念，抓住了当前具身智能训练中“数据质量优于数量”的关键

关联一手材料：

- 面向工业场景的机器人操作（Robotic Manipulation）方案设计及落地实践－QCon北京2026 议题（InfoQ / QCon 全球软件开发大会（极客邦科技））· [原站](https://qcon.infoq.cn/2026/beijing/presentation/6983) · [本地原件](../../../../raw/975db822a5e80b262884da04de7fb7c5c75e1b5bae3c96557008894176681305) · 版本 `digest-material-975db822a5e80b262884da04de7fb7c5c75e1b5bae3c96557008894176681305@1`
  > 何泳澔，中国科学院自动化研究所模式识别与人工智能专业博士。现任地瓜机器人具身智能负责人，长期深耕计算机视觉、多模态学习，自动驾驶，具身智能前沿领域。 — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：演讲现场逐字实录、演示视频及大会 PPT 原文下载链接（需参会或订阅权限）无法公开直接获取，无法核验演讲中具体的产线工位案例、模型参数规模及传感器型号清单。 [线索](http://ppt.geekbang.org/slide/download?cid=170&pid=5231)（关联：[《面向工业场景的机器人操作方案设计及落地实践｜何泳澔 QCon 北京 2026》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)）
- `not_disclosed`：QCon 北京 2026 官方议题公开页面未披露 VA 与 VLA 架构对比的量化实验结果，包括端侧推理延迟、闭环控制频率、微米级装配成功率以及遥操作与 Sim-to-Real 数据集规模指标。 [线索](https://qcon.infoq.cn/2026/beijing/presentation/6983)（关联：[《面向工业场景的机器人操作方案设计及落地实践｜何泳澔 QCon 北京 2026》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)）
- `unavailable`：同专题列表页 https://qcon.infoq.cn/2026/beijing/track/1906 未能直接读取返回正文，同专题其余讲者信息主要依据议题页底部交叉链接及同场检索页核验。 [线索](https://qcon.infoq.cn/2026/beijing/track/1906)（关联：[《面向工业场景的机器人操作方案设计及落地实践｜何泳澔 QCon 北京 2026》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)）

- [《面向工业场景的机器人操作方案设计及落地实践｜何泳澔 QCon 北京 2026》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)：已完成待收录原件 origin\_url（https://qcon.infoq.cn/2026/beijing/presentation/6983）的全文读取与核验，确认其为 InfoQ 极客邦旗下 QCon 北京 2026（2026年4月16日至18日，北京富力万丽酒店 Renaissance Beijing Capital Hotel）官方公开议题页面，披露了演讲嘉宾何泳澔博士（时任地瓜机器人具身智能负责人）的完整议题提纲与个人履历。经交叉检索核验，本议题聚焦工业场景 VA 架构落地方案，区别于何泳澔在 ROSCon China 2025 发表的《具身智能中的VLA技术及其应用》议题；同时已追踪确认其于 2026年9月出任北京虚时科技有限公司 CTO，并在 2026年3月 InfoQ《极客有约》X QCon 直播中对 VA 模型超市及轨迹优化给出补充阐释。大会 PPT 原文下载链接（ppt.geekbang.org）、现场逐字实录与量化对比实验指标未公开，已写入 gaps；另经核查，value\_anchors 中出现的 TsinghuaC3I/HandsOn 系清华大学灵巧操作基准论文（arXiv:2610.26765），与本次 QCon 演讲无直接隶属关系。
