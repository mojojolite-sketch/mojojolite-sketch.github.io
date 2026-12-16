# 地瓜机器人（D-Robotics）

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - Website（地瓜机器人（D-Robotics））：[机构／作者主页](https://www.d-robotics.cc/) · 登记对象 `digest-publisher-5236f2bcfffe9aeab8b59e19`

<!-- curated-profile:begin -->
地瓜机器人（深圳地瓜机器人有限公司，D-Robotics）成立于 2024年1月，前身为地平线机器人（Horizon Robotics，9660.HK）原 AIoT 与机器人事业部，由地平线分拆独立运营，王丛出任 CEO。公司定位为机器人软硬件通用底座与基础设施提供商，明确不制造机器人硬件本体，专注为消费级与具身智能机器人厂商提供芯片、算法及开发平台。核心产品包括覆盖 5 至 500 TOPS 算力段的旭日系列智能计算芯片（已搭载于科沃斯、云鲸等头部消费机器人，累计出货超 500 万片）、RDK 机器人开发者套件（含 RDK X3、RDK X5、单 SoC 算控一体具身平台 RDK S100/S100P 及大算力平台 RDK S600），以及 TogetheROS.Bot（TROS）、RDK OS 与 RDK Studio 工具链。生态方面，其全球开发者已突破 10 万名，合作高校超 500 所，并与母公司地平线在 HoloMotion、HoloBrain 等基座模型与算力平台上保持深度协同。资本层面，地瓜机器人于 2025年5月完成 1 亿美元 A 轮融资，2026年3月至4月连续完成 1.2 亿美元 B1 轮与 1.5 亿美元 B2 轮融资（B 轮合计 2.7 亿美元，投后估值约 15 亿美元），并于 2026年9月完成 4 亿美元 C 轮融资，投资方涵盖高瓴创投、五源资本、线性资本、淡马锡旗下 Vertex Growth、沙特阿美 Prosperity7、美团及未来资产等机构。2026年5月，地瓜机器人曾与虚时科技联合推出 3D 仿真场景生成平台 AnySceneGen，其原具身智能负责人何泳澔于 2026年9月转任虚时科技 CTO。
<!-- curated-profile:end -->

## 1. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《面向工业场景的机器人操作（Robotic Manipulation）方案设计…》（1 条）

关联文章：[《面向工业场景的机器人操作（Robotic Manipulation）方案设计及落地实践（QCon 北京 2026 议题提纲）》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)

- 重点梳理何泳澔（时任地瓜机器人具身智能负责人，2026年9月起任虚时科技CTO）在 QCon 北京 2026 演讲中对工业场景采用轻量化 VA（Vision-Action）架构对比全栈 VLA 大模型的工程取舍、工业任务分级、硬件选型、传统自动化融合，以及高质量遥操作、轨迹数据归一化/标准化与 Sim-to-Real 合成数据策略；同时注明该演讲系 QCon 北京 2026 公开议题提纲（区别于其 ROSCon China 2025《具身智能中的VLA技术及其应用》议题），现场逐字实录、PPT原文及量化实验数据未公开

> 导读要点：观点：前地瓜机器人具身智能负责人何泳澔在 QCon 北京 2026 议题指出，在工业现场低延迟与高精度硬约束下，主动舍弃跨场景通用性、采用去除语言模态的轻量化 VA（Vision-Action）架构融合传统自动化与标准化数据闭环，比全栈重型 VLA 更具工程落地可行性。


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [面向工业场景的机器人操作（Robotic Manipulation）方案设计及落地实践（QCon 北京 2026 议题提纲）](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)

2026-04-16 · 来源：QCon 北京 2026（InfoQ 极客邦） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md) · [微信原件](../../../../raw/2dce3be9c0e0ce99b0919d236375e525ef80d22c366e79a483f17ad89f23129e) · 固定版本 `digest-material-2dce3be9c0e0ce99b0919d236375e525ef80d22c366e79a483f17ad89f23129e@1`

> 当前的痛点在于：传统方案难以应对多变的操作目标，而全栈的大模型（VLA）在工业环境的低延迟和高精度要求下仍显沉重。本次演讲我将聚焦于如何通过 VA (Vision-Action) 架构，结合传统自动化与现代深度学习，构建一套可落地的工业级机器人操控方案。

> 数据质量观：提出了轨迹数据“归一化”的概念，抓住了当前具身智能训练中“数据质量优于数量”的关键

关联一手材料：

- 面向工业场景的机器人操作（Robotic Manipulation）方案设计及落地实践－QCon北京2026 议题（InfoQ / QCon 全球软件开发大会（极客邦科技））· [原站](https://qcon.infoq.cn/2026/beijing/presentation/6983) · [本地原件](../../../../raw/975db822a5e80b262884da04de7fb7c5c75e1b5bae3c96557008894176681305) · 版本 `digest-material-975db822a5e80b262884da04de7fb7c5c75e1b5bae3c96557008894176681305@1`
  > 何泳澔，中国科学院自动化研究所模式识别与人工智能专业博士。现任地瓜机器人具身智能负责人，长期深耕计算机视觉、多模态学习，自动驾驶，具身智能前沿领域。 — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：QCon 北京 2026 现场演讲逐字实录与完整视频回放未对公众免费开放（需购票参会或授权回放渠道），公开网页仅提供议题提纲与讲师简介。 [线索](https://qcon.infoq.cn/2026/beijing/presentation/6983)（关联：[《面向工业场景的机器人操作（Robotic Manipulation）方案设计及落地实践（QCon 北京 2026 议题提纲）》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)）
- `unavailable`：议题配套 PPT 下载链接未在公开检索中开放免登录下载，无法核对演讲幻灯片内的系统架构图与实测案例细节。 [线索](http://ppt.geekbang.org/slide/download?cid=170&pid=5231)（关联：[《面向工业场景的机器人操作（Robotic Manipulation）方案设计及落地实践（QCon 北京 2026 议题提纲）》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)）
- `not_disclosed`：议题提纲未披露 VA 与 VLA 对比的具体量化实验数据，包括推理延迟毫秒数、控制频率、微米级装配实测精度、遥操作样本时长及 Sim-to-Real 迁移成功率。 [线索](https://qcon.infoq.cn/2026/beijing/presentation/6983)（关联：[《面向工业场景的机器人操作（Robotic Manipulation）方案设计及落地实践（QCon 北京 2026 议题提纲）》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)）

- [《面向工业场景的机器人操作（Robotic Manipulation）方案设计及落地实践（QCon 北京 2026 议题提纲）》](../../blogs/%E9%9D%A2%E5%90%91%E5%B7%A5%E4%B8%9A%E5%9C%BA%E6%99%AF%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%93%8D%E4%BD%9C%E6%96%B9%E6%A1%88%E8%AE%BE%E8%AE%A1%E5%8F%8A%E8%90%BD%E5%9C%B0%E5%AE%9E%E8%B7%B5%EF%BD%9C%E4%BD%95%E6%B3%B3%E6%BE%94%20QCon%20%E5%8C%97%E4%BA%AC%202026.md)：已通过 InfoQ QCon 北京 2026 官方议程页面完成原件核验，确认会议时间为 2026 年 4 月 16 日至 18 日（北京富力万丽酒店）。同时交叉核查讲者何泳澔于 ROSCon China 2025 的关联公开表述及 2026 年 9 月履新虚时科技 CTO 的公开报道。演讲现场逐字实录、PPT 原文及量化实验数据未向公众免费开放，已按规定记入 gaps。
