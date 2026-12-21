# Dyna Robotics

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：创始人 Lindon Gao、York Yang 与 Jason Ma，主攻商用物理代理部署。
- 关联账号与官方入口：
  - Official Website（Dyna Robotics）：[机构／作者主页](https://www.dyna.co/) · 登记对象 `digest-publisher-7f2d5cad838890b0689b78d0` — 创始人 Lindon Gao、York Yang 与 Jason Ma，主攻商用物理代理部署。

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 创立与核心团队：2024 年创立于加州红木城，由前 Caper AI（\$350M 出售予 Instacart）联创 Lindon Gao（CEO）与 York Yang（CTO），以及 UPenn GRASP 博士、前 DeepMind/NVIDIA/Meta 研究科学家 Jason Ma（Chief Scientist）创办。
- 技术路线与落地：主打面向部署做预训练的商用物理智能体，推出 DYNA-1、百万小时第一视角 Dyna-2（Maxinsights 供数）及半人形 Taku / Dyna-2.1（100 Hz 过阻尼 RL + VLM 记忆），强调本地 GPU 推理与全周期质检；鼎泰丰叠布巾由 35 条/时（75% 良品）升至 95 条/时（93% 良品）。
- 融资历程：2025 年 3 月获 CRV 与 First Round 领投 \$23.5M 种子轮；2025 年 9 月完成 \$120M A 轮（估值超 \$600M），RoboStrategy、CRV 与 First Round 领投，NVentures、Amazon 与三星、LG 参投。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Maxinsights](../companies/Maxinsights.md) · 供应百万小时级第一视角数据 (Dyna-2 WAM)（human_certified/verified）
- ← Jason Ma · 任职 / 隶属 · 研发与交付负责人（decision1_verified/verified）
- ← [RoboStrategy](../funds/RoboStrategy.md) · 投资 / 领投（decision1_verified/verified）
- ← Ling Li · 任职 / 隶属（decision1_verified/verified）
- ← [Kyle Vedder](../people/Kyle%20Vedder.md) · 任职 / 隶属 · Robot Learning Engineer（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Beyond 1M Hours: The Data Scaling Laws…》（6 条）

关联文章：[《Beyond 1M Hours: The Data Scaling Laws of Physical AI》](../../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md)

- [TG#245] dyna和genie的数据都是用max insight的，这篇博客很有参考价值

> “GENE's data engine combines these sources rather than choosing one: third-person video for breadth, egocentric video for natural interaction, and instrumented gloves for high-fidelity hand motion and tactile signals.”
> — 摘录（TG#246）

> “So the scaling law is also a manufacturing law, and that changes which metric the business runs on. Cost per recorded hour is easy to measure and is what procurement asks for. What governs the business is cost per usable training hour — one that cleared calibration, sync, annotation, and QC for the supervision actually being bought. What governs the model is one step further out: cost per unit of new physical information — the measure that tells you whether each additional decade of hours is still buying capability.”
> — 批注（TG#247）：这段真是太好了

> “One clarification, since this is where the framework is easiest to attack: Axis I coverage is breadth — more environments, people, and objects across the same kind of recording. Axis II is depth — how much of each interaction the recording preserves. Adding a thousand new kitchens is Axis I; capturing contact and object states inside the kitchens you already have is Axis II.”
> — 批注（TG#248）：tech details with clear definition，这篇文章竟然是免费的。

> “It should know what it already holds, at the level of state coverage rather than hours and task labels. It should estimate where that coverage is thin. It should acquire against that estimate alongside its volume targets, seeking new states as well as new hours — rare interactions, difficult geometries, underrepresented object classes. And it should route each hour to the level of supervision its expected value justifies, since full geometric annotation is worth paying for on some recordings and wasted on others.”
> — 批注（TG#249）：我太同意了

> “Three numbers make that measurable: end-to-end pipeline yield, marginal information gain per delivered hour, and coverage against a declared state taxonomy. Only the first is well-defined today. The second and third are open problems, and whoever defines them first will set the standard the market prices against.”
> — 摘录（TG#250）

> 导读要点：观点：针对供应链线索核验，原文一手实锤了 Maxinsights 同时担任 Dyna Robotics 百万小时世界—动作模型 Dyna-2 的最大第一视角人类数据供应商，以及 Genesis AI 灵巧操作基模 GENE-26.5（Genie）200,000 小时第一视角数据供应商与 MaxGlove 触觉手套共研伙伴；


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [大晓机器人「晓新」酒店洗衣与 Mundo 世界模型：对比 Dyna-2.1 与光轮智能的工程边界](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A5%E7%AE%A1%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%EF%BC%81%E5%8F%8C%E8%84%91%E5%8D%8F%E5%90%8C%2BRSI%EF%BC%8C%E9%A1%B6%E7%BA%A7Astra%E9%A9%BE%E9%A9%B6%E5%91%98%E6%9D%A5%E4%BA%86.md)

2026-11-11 · 来源：大晓机器人 (ACE Robotics) · Mundo与官方通稿 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A5%E7%AE%A1%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%EF%BC%81%E5%8F%8C%E8%84%91%E5%8D%8F%E5%90%8C%2BRSI%EF%BC%8C%E9%A1%B6%E7%BA%A7Astra%E9%A9%BE%E9%A9%B6%E5%91%98%E6%9D%A5%E4%BA%86.md) · [微信原件](../../../../raw/efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595) · 固定版本 `digest-material-efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595@1`

> 但你相信我，处理柔性物体、在真实、动态、非标准化的环境里完成一整套长链条任务，这事儿的技术难度，在机器人圈里绝对是地狱级的。

> 洗衣服务涉及取衣、搬运、设备操作、洗涤烘干、送回客房等多个环节，对机器人的空间理解、精细操作和长流程任务规划都有很高要求。

关联一手材料：

- Dyna-2.1: A Physical Agent for End-to-End Workflows（Dyna Robotics）· [原站](https://www.dyna.co/dyna-2.1) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk) · 版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取

### [Dyna Robotics 联合创始人 York 路线复盘：百万小时人类视频缩放律，与面向真实部署的物理代理基建](../../blogs/%E5%AF%B9%E8%B0%88%EF%BD%9CDyna%20%E8%81%94%E5%90%88%E5%88%9B%E5%A7%8B%E4%BA%BA%20York%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88%E4%B8%80%E5%AE%9A%E8%A6%81%E9%9D%A2%E5%90%91%E9%83%A8%E7%BD%B2%E5%81%9A%E9%A2%84%E8%AE%AD%E7%BB%83.md)

2026-11-03 · 来源：Dyna Robotics Official Site / 具身纪元 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%AF%B9%E8%B0%88%EF%BD%9CDyna%20%E8%81%94%E5%90%88%E5%88%9B%E5%A7%8B%E4%BA%BA%20York%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88%E4%B8%80%E5%AE%9A%E8%A6%81%E9%9D%A2%E5%90%91%E9%83%A8%E7%BD%B2%E5%81%9A%E9%A2%84%E8%AE%AD%E7%BB%83.md) · [微信原件](../../../../raw/0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3) · 固定版本 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3@1`

> 今天的部署文章的很多aha moments 都来自和York的对话。其中他关于组织，关于面向场景部署做预训练优化的观点，让我眼前一亮。更让我意识到一些我习以为常的，沿途下蛋，数据飞轮的叙事其实都需要比较强的技术决断和组织牵引。

> 客户愿意为节省人工付费，前提是机器人能达到实际的速度和质量要求。反复重做后最终成功，并不足以衡量部署效果；模型能力、错误恢复、硬件可靠性和部署工具共同决定交付表现。

关联一手材料：

- Dyna-2.1: A Physical Agent for End-to-End Workflows（Dyna Robotics）· [原站](https://www.dyna.co/dyna-2.1) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk) · 版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取
- Dyna-2: A 1-Million-Hour Scaling Law for World-Action Models（Dyna Robotics）· [原站](https://www.dyna.co/dyna-2) · [本地原件](../../../../raw/a54c274751585a392006b9d621e87860c3fd4b582891e21a07a1ebfb843021b3) · 版本 `digest-material-a54c274751585a392006b9d621e87860c3fd4b582891e21a07a1ebfb843021b3@1`
  > A world-action model pre-trained on more than one million hours of egocentric human video. It exhibits a scaling law on held-out human data and, for the first time, a human-to-robot transfer scaling law. — 原文提取
- Scaling Customer Deployments: Not Just a Model, But a Product（Dyna Robotics）· [原站](https://www.dyna.co/research/scaling-customer-deployments) · [本地原件](../../../../raw/8e1a2af10e3e8f18f0a1ec55771af296f4cbf7bf0c4f3225697be6fc7f0b1a0c) · 版本 `digest-material-8e1a2af10e3e8f18f0a1ec55771af296f4cbf7bf0c4f3225697be6fc7f0b1a0c@1`
  > is rolling out Dyna's robots across its restaurant network. — 原文提取
- What 10 Months in Production Taught Us About the Robotics “Bubble”（Dyna Robotics）· [原站](https://www.dyna.co/news/robotics-bubble) · [本地原件](../../../../raw/101ba5af10e6de3319ab4db24531369762f8e1ded74b1946a9f694cb4c97497d) · 版本 `digest-material-101ba5af10e6de3319ab4db24531369762f8e1ded74b1946a9f694cb4c97497d@1`
  > Total useful work performed by humanoid robots in 2025? A rounding error. — 原文提取

### [Maxinsights 3,000 万美元种子轮：第一视角多模态数采规模化与 2.5 亿美元 ARR 预期核查](../../blogs/%E5%8D%8E%E4%BA%BA%E7%89%A9%E7%90%86AI%E5%85%AC%E5%8F%B8%E5%AE%8C%E6%88%903000%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE.md)

2026-10-29 · 来源：Maxinsights · Official Engineering Blog & Release · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%8D%8E%E4%BA%BA%E7%89%A9%E7%90%86AI%E5%85%AC%E5%8F%B8%E5%AE%8C%E6%88%903000%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE.md) · [微信原件](../../../../raw/75d06cb5e5936f22f9e5b8ec45d724d7aab35f54cbe811789e95ffd4c46bf76d) · 固定版本 `digest-material-75d06cb5e5936f22f9e5b8ec45d724d7aab35f54cbe811789e95ffd4c46bf76d@1`

> 近日，总部位于硅谷的 Maxinsights （中国实体为“海宇数维”）宣布完成 3000 万美元种子轮融资。本轮由 Peak XV （原红杉印度/ 东南亚）领投，Tola Capital 、South Park Commons、渶策资本与 Alumni Ventures 跟投。

> 两位创始人都是华人。 CEO 袁宇光毕业于上海交通大学，曾联合创办工业机器人公司 Mega Gear Robotics，后该公司被收购，他还曾在全球动力管理巨头 Eaton 担任管理职务。CTO汪堃毕业于北京大学，曾在 Google 自动驾驶项目担任工程师，后回国联合创办轻舟智航（QCraft），其自动驾驶技术已落地超百万辆。

关联一手材料：

- CORRECTING and REPLACING Waymo, Google and Microsoft Alums Raise \$30M to Build the Data Layer for Physical AI（Maxinsights（公司更正新闻稿，Business Wire分发））· [原站](https://www.businesswire.com/news/home/20261022672609/en/) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1Xonxn_FFjceKhKst7wQ9j_XCtTCsQMOX/view?usp=drivesdk) · 版本 `digest-material-205fe390ebab7205efa6a019de548b78d5f1ce3b5a6f423c2a349f1083c19f8c@1`
  > Maxinsights, the company building the data layer for physical AI, today announced \$30 million in seed funding led by PeakXV, with participation from Tola Capital, South Park Commons, INCE Capital, and Alumni Ventures. — 原文提取

### [物理AI涌现与具身数据采集产业链：四条数采路线、千亿规模测算与部署回流壁垒](../../blogs/%E7%89%A9%E7%90%86AI%E6%B6%8C%E7%8E%B0%E4%B8%8E%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%87%E9%9B%86%E4%BA%A7%E4%B8%9A%E9%93%BE%EF%BC%9A%E5%9B%9B%E6%9D%A1%E6%95%B0%E9%87%87%E8%B7%AF%E7%BA%BF%E3%80%81%E5%8D%83%E4%BA%BF%E8%A7%84%E6%A8%A1%E6%B5%8B%E7%AE%97%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%9B%9E%E6%B5%81%E5%A3%81%E5%9E%92.md)

2026-10-28 · 来源：浙商证券研究所（文姬）· 核查 Astranomy / Contact Harness / Maxinsights · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%89%A9%E7%90%86AI%E6%B6%8C%E7%8E%B0%E4%B8%8E%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%87%E9%9B%86%E4%BA%A7%E4%B8%9A%E9%93%BE%EF%BC%9A%E5%9B%9B%E6%9D%A1%E6%95%B0%E9%87%87%E8%B7%AF%E7%BA%BF%E3%80%81%E5%8D%83%E4%BA%BF%E8%A7%84%E6%A8%A1%E6%B5%8B%E7%AE%97%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%9B%9E%E6%B5%81%E5%A3%81%E5%9E%92.md) · [微信原件](../../../../raw/2417ca0b16b77e8bd7b044865dafeaf2fb902425945c1ff0caae35579b4e7ec9) · 固定版本 `digest-material-2417ca0b16b77e8bd7b044865dafeaf2fb902425945c1ff0caae35579b4e7ec9@1`

> 浙商估计，包含机器人本体的设备采购价在20万元以上，驻场采集单人日成本约300元，扩产受设备、人力和操作效率限制。

关联一手材料：

- Beyond 1M Hours: The Data Scaling Laws of Physical AI (MI-RSCH-001)（Maxinsights · Official Engineering Blog）· [原站](https://www.maxinsights.ai/beyond-1m-hours.html) · [本地原件](../../../../raw/7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a) · 版本 `digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a@2`
  > The first million hours showed that human experience can scale physical intelligence. The next frontier is to scale not only how many hours we collect, but how much learnable physical information each hour contains. — 原文提取

### [Dyna-2.1: A Physical Agent for End-to-End Workflows](../../blogs/Dyna-2.1_%20A%20Physical%20Agent%20for%20End-to-End%20Workflows.md)

2026-09-29 · 来源：Dyna Robotics · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Dyna-2.1_%20A%20Physical%20Agent%20for%20End-to-End%20Workflows.md) · [微信原件](../../../../raw/a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376) · 固定版本 `digest-material-a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376@1`

> To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention.

> Dyna-2.1: The first physical agent to automate an end-to-end workflow—one hour, uncut.

关联一手材料：

- Dyna-2.1: A Physical Agent for End-to-End Workflows（Dyna Robotics）· [原站](https://www.dyna.co/dyna-2.1) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk) · 版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取

### [Beyond 1M Hours: The Data Scaling Laws of Physical AI](../../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md)

2026-09-09 · 来源：Maxinsights · Official Engineering Blog · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md) · [微信原件](../../../../raw/7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a) · 固定版本 `digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a@2`

> The first million hours showed that human experience can scale physical intelligence. The next frontier is to scale not only how many hours we collect, but how much learnable physical information each hour contains.

> For years, one of the central questions in robotics has been whether Physical AI can follow a scaling path similar to language and vision.

关联一手材料：

- Beyond 1M Hours: The Data Scaling Laws of Physical AI (MI-RSCH-001)（Maxinsights · Official Engineering Blog）· [原站](https://www.maxinsights.ai/beyond-1m-hours.html) · [本地原件](../../../../raw/7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a) · 版本 `digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a@2`
  > The first million hours showed that human experience can scale physical intelligence. The next frontier is to scale not only how many hours we collect, but how much learnable physical information each hour contains. — 原文提取
- CORRECTING and REPLACING Waymo, Google and Microsoft Alums Raise \$30M to Build the Data Layer for Physical AI（Maxinsights（公司更正新闻稿，Business Wire分发））· [原站](https://www.businesswire.com/news/home/20261022672609/en/) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1Xonxn_FFjceKhKst7wQ9j_XCtTCsQMOX/view?usp=drivesdk) · 版本 `digest-material-205fe390ebab7205efa6a019de548b78d5f1ce3b5a6f423c2a349f1083c19f8c@1`
  > Maxinsights, the company building the data layer for physical AI, today announced \$30 million in seed funding led by PeakXV, with participation from Tola Capital, South Park Commons, INCE Capital, and Alumni Ventures. — 原文提取
- Dyna-2.1: A Physical Agent for End-to-End Workflows（Dyna Robotics）· [原站](https://www.dyna.co/dyna-2.1) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk) · 版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取


## 4. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《大晓机器人「晓新」酒店洗衣与 Mundo 世界模型：对比 Dyna-2.1 …》

- 我怎么不相信呢？ 一个国内新出来的机器人团队，就把world lab + 光轮 + Dyna的活都干了然后还跑通了？

关联文章：[《大晓机器人「晓新」酒店洗衣与 Mundo 世界模型：对比 Dyna-2.1 与光轮智能的工程边界》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A5%E7%AE%A1%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%EF%BC%81%E5%8F%8C%E8%84%91%E5%8D%8F%E5%90%8C%2BRSI%EF%BC%8C%E9%A1%B6%E7%BA%A7Astra%E9%A9%BE%E9%A9%B6%E5%91%98%E6%9D%A5%E4%BA%86.md)

> 追查结论摘要：观点：大晓机器人「晓新」方案结合稀疏照片刚体世界模型 Mundo、冻结云端 GPT-6 Astra 编排与真机自复位迭代（RSI），跑通酒店洗衣篮取送与滚筒取放，但烘干机取衣仍需 170–210 秒且缠绕衣物均值残留 32%，未覆盖展平折叠与一镜到底验证，与 Dyna-2.1 商用整班作业处不同成熟度层级。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：大晓机器人 2026-11-10 发布的酒店洗衣“晓新”方案仅为同步媒体公关通稿与专访，未公开任何 arXiv 技术报告、评测基准代码或一镜到底无剪辑连续长视频（微信原件仅含 4 段 400x225 至 506x285 分辨率的局部剪辑 GIF 动图）。 [线索](https://www.acerobotics.com/)（关联：[《大晓机器人「晓新」酒店洗衣与 Mundo 世界模型：对比 Dyna-2.1 与光轮智能的工程边界》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A5%E7%AE%A1%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%EF%BC%81%E5%8F%8C%E8%84%91%E5%8D%8F%E5%90%8C%2BRSI%EF%BC%8C%E9%A1%B6%E7%BA%A7Astra%E9%A9%BE%E9%A9%B6%E5%91%98%E6%9D%A5%E4%BA%86.md)）
- `not_disclosed`：官方未披露住客洗衣单笔端到端总周转耗时、每小时吞吐量（UPH）、连续多小时无人干预平均无故障时间（MTBF）、工业湿重床单被套拆解能力及任何衣物展平折叠良率。 [线索](https://www.acerobotics.com/)（关联：[《大晓机器人「晓新」酒店洗衣与 Mundo 世界模型：对比 Dyna-2.1 与光轮智能的工程边界》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A5%E7%AE%A1%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%EF%BC%81%E5%8F%8C%E8%84%91%E5%8D%8F%E5%90%8C%2BRSI%EF%BC%8C%E9%A1%B6%E7%BA%A7Astra%E9%A9%BE%E9%A9%B6%E5%91%98%E6%9D%A5%E4%BA%86.md)）
- `unavailable`：媒体人 Marilyn Liu（具身纪元）于 2026-11-03 发布的对谈原始微信链接及原始音频逐字稿未能直接抓取，部分组织内情（Caper AI 经验、2025 年团队拆分调整与部分硬件吐槽）完全依赖上传 PDF 转录本与官网同期文章交叉核对。（关联：[《Dyna Robotics 联合创始人 York 路线复盘：百万小时人类视频缩放律，与面向真实部署的物理代理基建》](../../blogs/%E5%AF%B9%E8%B0%88%EF%BD%9CDyna%20%E8%81%94%E5%90%88%E5%88%9B%E5%A7%8B%E4%BA%BA%20York%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88%E4%B8%80%E5%AE%9A%E8%A6%81%E9%9D%A2%E5%90%91%E9%83%A8%E7%BD%B2%E5%81%9A%E9%A2%84%E8%AE%AD%E7%BB%83.md)）
- `pending_verification`：York 访谈提及的国产机械臂 1.5 万至 3 万人民币采购成本、15 天至 1 个月短质保、15 至 30 秒周期零点漂移以及 30 至 50 人 Data/Ops 运营规模均为创始人未具名供应商口述细节；Dyna 官方页面未披露单站硬件折旧与服务净毛利率。（关联：[《Dyna Robotics 联合创始人 York 路线复盘：百万小时人类视频缩放律，与面向真实部署的物理代理基建》](../../blogs/%E5%AF%B9%E8%B0%88%EF%BD%9CDyna%20%E8%81%94%E5%90%88%E5%88%9B%E5%A7%8B%E4%BA%BA%20York%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88%E4%B8%80%E5%AE%9A%E8%A6%81%E9%9D%A2%E5%90%91%E9%83%A8%E7%BD%B2%E5%81%9A%E9%A2%84%E8%AE%AD%E7%BB%83.md)）
- `pending_verification`：\$250M 为管理层披露的 2026 预计年化营收运行率（Projected Annualized Revenue Run Rate），包含大额现货库集中交付脉冲（如 1.5 周交付 30 万+ 小时），目前明确签署长期经常性合同（recurring contracts）的客户为 8 家，2027 年经常性续约留存率与经审计净收入待跟踪核实。（关联：[《Maxinsights 3,000 万美元种子轮：第一视角多模态数采规模化与 2.5 亿美元 ARR 预期核查》](../../blogs/%E5%8D%8E%E4%BA%BA%E7%89%A9%E7%90%86AI%E5%85%AC%E5%8F%B8%E5%AE%8C%E6%88%903000%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE.md)）
- `pending_verification`：MaxGlove 触觉力传感手套目前处于与 Genesis AI 联合实测阶段，其跨手型免标定精度、柔性力敏元件在数千名合同工高频佩戴下的耐用寿命及 2027 年 100 万小时力数据交付进度尚待独立硬件评测验证。（关联：[《Maxinsights 3,000 万美元种子轮：第一视角多模态数采规模化与 2.5 亿美元 ARR 预期核查》](../../blogs/%E5%8D%8E%E4%BA%BA%E7%89%A9%E7%90%86AI%E5%85%AC%E5%8F%B8%E5%AE%8C%E6%88%903000%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE.md)）
- `unavailable`：原文引用的中金公司研究部《工业行业人机系列07：物理AI涌现，机器人数据采集新范式》（2026-12-02）与浙商证券研究所文姬《汽车行业专题：具身智能的核心“燃料”：数据采集产业链梳理》（2026-10-28）两份卖方研报完整机构版 PDF 需持牌券商终端权限获取（2/2 完整原件不可直取）；浙商公开摘要、NVIDIA SRL Astranomy、arXiv:2611.29377 与 Maxinsights 官方技术长文已穿透核验，浙商表 3/表 4 分年设备单价拆解底稿待补原版 PDF 复核。 [线索](https://stock.finance.sina.com.cn/stock/go.php/vReport_Show/kind/lastest/rptid/846559139414/index.phtml)（关联：[《物理AI涌现与具身数据采集产业链：四条数采路线、千亿规模测算与部署回流壁垒》](../../blogs/%E7%89%A9%E7%90%86AI%E6%B6%8C%E7%8E%B0%E4%B8%8E%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%87%E9%9B%86%E4%BA%A7%E4%B8%9A%E9%93%BE%EF%BC%9A%E5%9B%9B%E6%9D%A1%E6%95%B0%E9%87%87%E8%B7%AF%E7%BA%BF%E3%80%81%E5%8D%83%E4%BA%BF%E8%A7%84%E6%A8%A1%E6%B5%8B%E7%AE%97%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%9B%9E%E6%B5%81%E5%A3%81%E5%9E%92.md)）
- `pending_verification`：浙商证券 2030E 中性测算（年度数据总需求 100 亿小时、数采服务市场 1,741 亿元、CAGR 203%、外部采购占比 95%）高度依赖下游跨本体基模持续外采假设；若车企系与头部本体厂在规模部署后转向内部真机回流路径，第三方独立外采份额及单价曲线存在结构性下修可能。 [线索](https://stock.finance.sina.com.cn/stock/go.php/vReport_Show/kind/lastest/rptid/846559139414/index.phtml)（关联：[《物理AI涌现与具身数据采集产业链：四条数采路线、千亿规模测算与部署回流壁垒》](../../blogs/%E7%89%A9%E7%90%86AI%E6%B6%8C%E7%8E%B0%E4%B8%8E%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%87%E9%9B%86%E4%BA%A7%E4%B8%9A%E9%93%BE%EF%BC%9A%E5%9B%9B%E6%9D%A1%E6%95%B0%E9%87%87%E8%B7%AF%E7%BA%BF%E3%80%81%E5%8D%83%E4%BA%BF%E8%A7%84%E6%A8%A1%E6%B5%8B%E7%AE%97%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%9B%9E%E6%B5%81%E5%A3%81%E5%9E%92.md)）
- `not_disclosed`：全文展示 Taku 完成约 79 步、耗时 1 小时的一镜到底酒店洗衣闭环及服务器维护、冰箱取饮演示，但未公开重复试跑总轮次、成功分母、METR 50% 任务完成时间视界实测值、故障恢复耗时占比及平均无故障间隔（MTBF）。（关联：[《Dyna-2.1: A Physical Agent for End-to-End Workflows》](../../blogs/Dyna-2.1_%20A%20Physical%20Agent%20for%20End-to-End%20Workflows.md)）
- `not_disclosed`：Taku 半人形本体与低减速比行星执行器（双 7-DoF 手臂、折叠下身、四轮可转向底盘）的单机 BOM 成本、有效载荷、峰值关节扭矩、连续作业续航及跨硬件代次微调耗时尚未公开披露。（关联：[《Dyna-2.1: A Physical Agent for End-to-End Workflows》](../../blogs/Dyna-2.1_%20A%20Physical%20Agent%20for%20End-to-End%20Workflows.md)）
- `pending_verification`：正文引用 87% 对 46% 客户验收零样本对比实测源自 Dyna-2 固定桌面双臂工位（等量室内真机后训练后在未见站点评测），并非 Taku 全身移动洗衣场景零样本通过率；Taku 在真实商用洗衣房跨店复制的一次交付通过率仍待独立验证。（关联：[《Dyna-2.1: A Physical Agent for End-to-End Workflows》](../../blogs/Dyna-2.1_%20A%20Physical%20Agent%20for%20End-to-End%20Workflows.md)）
- `not_disclosed`：虽已结合 2026-11-09 PitchBook 专访补齐 2026 预计年化运行率（\$250M ARR）与前三大客户收入占比（30%），但 Maxinsights 向 Dyna Robotics 与 Genesis AI 交付可用训练工时的具体阶梯单价（\$/hour）与经审计毛利率明细仍未公开。（关联：[《Beyond 1M Hours: The Data Scaling Laws of Physical AI》](../../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md)）
- `pending_verification`：主体消歧与一线交叉线索边界：公开一手材料已 100% 证实美国/法国 Genesis AI（GENE-26.5）采购 Maxinsights 20 万小时数据并共测 MaxGlove；而同名谐音的国内智元机器人 AgiBot（Genie-1 / AgiBot World）公开主打上海自建百台真机遥操作数采厂，其是否另行外采第三方第一视角人手视频仍属待独立核实的行业非公开线索。（关联：[《Beyond 1M Hours: The Data Scaling Laws of Physical AI》](../../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md)）

- [《大晓机器人「晓新」酒店洗衣与 Mundo 世界模型：对比 Dyna-2.1 与光轮智能的工程边界》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A5%E7%AE%A1%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%EF%BC%81%E5%8F%8C%E8%84%91%E5%8D%8F%E5%90%8C%2BRSI%EF%BC%8C%E9%A1%B6%E7%BA%A7Astra%E9%A9%BE%E9%A9%B6%E5%91%98%E6%9D%A5%E4%BA%86.md)：已穿透量子位二道公号报道，核实真实发布主体为商汤科技“1+X”拆分具身子公司大晓机器人（ACE Robotics，王晓刚任董事长、陶大程任首席科学家），绑定其与南洋理工大学 MMLab@NTU（S-Lab）联合开源的 Mundo 世界模型一手技术档案，并拉通 Dyna Robotics（Dyna-2.1 商用洗衣房 1 小时一镜到底）、World Labs（Marble / Atlas）及光轮智能（Lightwheel / Newton GPU 物理引擎）完成逐维工程对账。
- [《Dyna Robotics 联合创始人 York 路线复盘：百万小时人类视频缩放律，与面向真实部署的物理代理基建》](../../blogs/%E5%AF%B9%E8%B0%88%EF%BD%9CDyna%20%E8%81%94%E5%90%88%E5%88%9B%E5%A7%8B%E4%BA%BA%20York%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88%E4%B8%80%E5%AE%9A%E8%A6%81%E9%9D%A2%E5%90%91%E9%83%A8%E7%BD%B2%E5%81%9A%E9%A2%84%E8%AE%AD%E7%BB%83.md)：在原有 Dyna-2.1 官方页面（27,854 字符）基础上，本轮抓取 Dyna 官网三篇核心第一手技术与洞察全文：《Dyna-2: A 1-Million-Hour Scaling Law》（58,164 字符）、《Scaling Customer Deployments》（22,794 字符）与 York Yang 署名《What 10 Months in Production Taught Us About the Robotics 'Bubble'》（2026-05，11,665 字符），核实了鼎泰丰从 Dyna-1（35/75%/480）到 Dyna-2（95/93%/1,590、2.7x 吞吐、3 天部署）、1M 小时 Ego Scaling（20%→28%→45%→53%、87% vs 46% 现场验收、110ms 采样）以及行业融资与工业营收差额。访谈原发微信链接仍无法直接抓取，1.5万–3万人民币国产机械臂售价、15天–1个月质保及 15–30s 零点漂移等口述工程参数维持归属标记与待复核。
- [《Maxinsights 3,000 万美元种子轮：第一视角多模态数采规模化与 2.5 亿美元 ARR 预期核查》](../../blogs/%E5%8D%8E%E4%BA%BA%E7%89%A9%E7%90%86AI%E5%85%AC%E5%8F%B8%E5%AE%8C%E6%88%903000%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE.md)：穿透整合 Business Wire 官方更正版 \$30M 融资暨 MaxLoop/MaxGlove 发布通稿、2026-11-09 PitchBook 专访（\$250M 预计 ARR、1.5 周交付 30 万+ 小时、前三大客户占 30%）及 Ashby 17 个在招研发岗位；勘误二手微信稿『头/腕/胸三路相机、6国』失真，完成单位经济学与 Eidon AI 停摆判词的正反对账。
- [《物理AI涌现与具身数据采集产业链：四条数采路线、千亿规模测算与部署回流壁垒》](../../blogs/%E7%89%A9%E7%90%86AI%E6%B6%8C%E7%8E%B0%E4%B8%8E%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%87%E9%9B%86%E4%BA%A7%E4%B8%9A%E9%93%BE%EF%BC%9A%E5%9B%9B%E6%9D%A1%E6%95%B0%E9%87%87%E8%B7%AF%E7%BA%BF%E3%80%81%E5%8D%83%E4%BA%BF%E8%A7%84%E6%A8%A1%E6%B5%8B%E7%AE%97%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%9B%9E%E6%B5%81%E5%A3%81%E5%9E%92.md)：以浙商证券研究所文姬（2026-10-28）行业专题研报《具身智能的核心“燃料”：数据采集产业链梳理》公开备案摘要为起点，关联 NVIDIA SRL Astranomy、NTU MARS Lab（arXiv:2611.29377 Contact Harness）与 Maxinsights（Beyond 1M Hours）三份一手文献及 A 股三季报交叉核验；中金公司《人机系列07》（2026-12-02）与浙商完整机构版 PDF 需持牌终端权限（由『激光雷达老炮儿』线索引入），缺口已如实登记。
- [《Dyna-2.1: A Physical Agent for End-to-End Workflows》](../../blogs/Dyna-2.1_%20A%20Physical%20Agent%20for%20End-to-End%20Workflows.md)：完成 Dyna-2.1 官方一手技术文章与 Dyna-2/部署博客交叉取证；拆解 Taku 去双足半人形取舍、URR 任务空间界面、100 Hz 过阻尼 RL 控制（对比 SONIC 与 Tune to Learn）及 VLM 文本记忆三时钟架构（对比 Physical Intelligence π0.7+MEM），并明确标出 87% 口径边界与一小时演示分母缺失缺口。
- [《Beyond 1M Hours: The Data Scaling Laws of Physical AI》](../../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md)：完整归档 Maxinsights《Beyond 1M Hours》（MI-RSCH-001）与《MaxSLAM》两篇官方工程原文，关联其 \$30M 种子轮更正版官方通稿与 Dyna-2.1 官方技术页；实锤核验 Dyna Robotics（Dyna-2 最大第一视角数据供应商）与 Genesis AI（GENE-26.5 20万小时第一视角数据供应 + MaxGlove 触觉手套联合测试），严格消歧同音主体智元机器人 AgiBot Genie，并与本库 Eidon AI 停摆复盘、NVIDIA GR00T 2 Human-1M、通研院/Sharpa UVTA 及狮子山 Lion-ER / Re-Mix 完成全维度对账。
