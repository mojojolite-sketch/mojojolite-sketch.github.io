# Sergey Levine

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：UC Berkeley EECS/BAIR 教授，Physical Intelligence 联合创始人
- 关联账号与官方入口：
  - arXiv Author Index（Sergey Levine）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Levine%2C+Sergey) · 登记对象 `digest-publisher-cfc6f0de62a38e7255f1c21a` — UC Berkeley EECS/BAIR 教授，Physical Intelligence 联合创始人

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术任职与研究履历：加州大学伯克利分校（UC Berkeley）电子工程与计算机科学系（EECS）及 BAIR 实验室教授，Robot Learning 领域核心领军学者；本、硕、博均毕业于斯坦福大学计算机科学系，并曾长期兼任 Google Research / Google Brain 机器人研究科学家。
- 产业创业身份：2024 年联合 Chelsea Finn、Karol Hausman 等共同创立具身智能基础模型公司 Physical Intelligence（Pi），推动通用物理智能基础软件化落地。
- 核心研究与代表作：长期主导深度强化学习、离线 RL、最优控制与跨本体机器人基础模型研究，直接推动构建 Open X-Embodiment 数据生态及 Physical Intelligence 的 π0 / π0.5（arXiv:2504.16054，开源仓库 Physical-Intelligence/openpi）等视觉-语言-动作（VLA）旗舰模型。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Zhiyuan Zhou](../people/Zhiyuan%20Zhou.md) · 师承 · PhD Advisor (UC Berkeley RAIL Lab)（rule_verified/verified）
- ← [Qiyang Li](../people/Qiyang%20Li.md) · 师承 · PhD Advisor (UC Berkeley RAIL Lab)（rule_verified/verified）
- → [Physical Intelligence](../companies/Physical%20Intelligence.md) · 任职 / 隶属 · 核心成员（decision1_verified/verified）
- → [BAIR](../labs/BAIR%20%28Berkeley%20AI%20Research%29.md) · UC Berkeley 强化学习领军（human_certified/verified）
- → [Physical Intelligence](../companies/Physical%20Intelligence.md) · 联合创立 (π0 / π0.5 VLA)（human_certified/verified）
- → [Google Research](../labs/Google%20Research.md) · 任职 / 隶属 · Researcher (Paper Affiliation)（rule_verified/verified）
- ← [Charles Xu](../people/Charles%20Xu.md) · 师承 · Advisor (UC Berkeley RAIL Lab)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [UC Berkeley 数据接种（Data Inoculation）拆解：共享控制在线 RL 如何把真机采集成功率翻倍](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)

2026-11-04 · 来源：UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · arXiv:2610.39054 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md) · [微信原件](../../../../raw/53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347) · 固定版本 `digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347@1`

> 人在遥操作给机器人采数据的时候，旁边有一个用强化学习训练出来的小模型，偷偷往人的操作里加一点点偏差，逼着人去把它纠正回来。

> 他说，模型想要真正有效，最重要的就是弄清楚需要什么样的数据，数据从哪里来，后续新增的数据又从哪里来。

关联一手材料：

- Robotic Data Inoculation (arXiv:2610.39054v1)（UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine)）· [原站](https://arxiv.org/pdf/2610.39054) · [本地原件](../../../../raw/cdeee3543a2483da2b5573700128c0007ab7bc248eea09ba0930a04d6a2f998f) · 版本 `digest-material-cdeee3543a2483da2b5573700128c0007ab7bc248eea09ba0930a04d6a2f998f@1`
  > Abstract — Modern robot learning systems feed on high-quality demonstration data, and their performance hinges on coverage. — PDF p.1

### [π0.5 (pi0.5): A Vision-Language-Action Model with Open-World Generalization (arXiv:2504.16054)](../../blogs/%CF%800.5%20%28pi0.5%29_%20A%20Vision-Language-Action%20Model%20with%20Open-World%20Generalization%20%28arXiv_2504.16054%29.md)

2026-04-22 · 来源：arXiv:2504.16054 · π0.5 (pi0.5) · 状态：已整理

[单篇导读（blogs/）](../../blogs/%CF%800.5%20%28pi0.5%29_%20A%20Vision-Language-Action%20Model%20with%20Open-World%20Generalization%20%28arXiv_2504.16054%29.md) · [微信原件](../../../../raw/05c9b3f37c5fc39fb8a42a6abcd17c019fa8786b21fe196369dec1da31ae2fc4) · 固定版本 `digest-material-05c9b3f37c5fc39fb8a42a6abcd17c019fa8786b21fe196369dec1da31ae2fc4@2`

> 【信源巡检核心摘要】 Physical Intelligence 发布 π0.5 (pi0.5) 开放世界泛化视觉-语言-动作 (VLA) 基础模型论文（https://arxiv.org/abs/2504.16054）并更新开源权重仓库 https://github.com/Physical-Intelligence/openpi 。

关联一手材料：

- π0.5 (pi0.5): A Vision-Language-Action Model with Open-World Generalization (arXiv:2504.16054)（Physical Intelligence）· [原站](https://arxiv.org/abs/2504.16054) · [本地原件](../../../../raw/05c9b3f37c5fc39fb8a42a6abcd17c019fa8786b21fe196369dec1da31ae2fc4) · 版本 `digest-material-05c9b3f37c5fc39fb8a42a6abcd17c019fa8786b21fe196369dec1da31ae2fc4@2`
  > 【信源巡检核心摘要】 Physical Intelligence 发布 π0.5 (pi0.5) 开放世界泛化视觉-语言-动作 (VLA) 基础模型论文（https://arxiv.org/abs/2504.16054）并更新开源权重仓库 https://github.com/Physical-Intelligence/openpi 。 — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文（arXiv:2610.39054v1）仅在 7-DoF Franka Panda 桌面单臂（5D 增量动作空间、3,000–10,000 步过渡数据）上实证，未披露多任务大参数 VLA（如 π0.5）或双臂移动平台上的扩展实验，且开源代码仓库链接尚未在项目主页公开。 [线索](https://arxiv.org/pdf/2610.39054)（关联：[《UC Berkeley 数据接种（Data Inoculation）拆解：共享控制在线 RL 如何把真机采集成功率翻倍》](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)）

- [《UC Berkeley 数据接种（Data Inoculation）拆解：共享控制在线 RL 如何把真机采集成功率翻倍》](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)：已抓取并全文核验一手论文 Robotic Data Inoculation (arXiv:2610.39054v1, 2026-10-28, 16 页 PDF, 47,449 字符) 与官方项目主页 data-inoculation.github.io；完整校验 Algorithm 1 公式、3 项 Franka 真机任务与 Table 1-7 全量逐种子实验及超参数数据，并挂接 UC Berkeley、BAIR、Sergey Levine 及三位共同作者实体与关系边。
- [《π0.5 (pi0.5): A Vision-Language-Action Model with Open-World Generalization (arXiv:2504.16054)》](../../blogs/%CF%800.5%20%28pi0.5%29_%20A%20Vision-Language-Action%20Model%20with%20Open-World%20Generalization%20%28arXiv_2504.16054%29.md)：Physical Intelligence 发布 π0.5 (pi0.5) 开放世界泛化视觉-语言-动作 (VLA) 基础模型论文（https://arxiv.org/abs/2504.16054）并更新开源权重仓库 https://github.com/Physical-Intelligence/openpi 。模型基于超 10,000 小时跨本体真机灵巧操作数据、互联网多模态数据与高层语义子任务预测进行异构协同训练（Co-training），引入知识绝缘（Knowledge Insulation）机制阻断离散 …
