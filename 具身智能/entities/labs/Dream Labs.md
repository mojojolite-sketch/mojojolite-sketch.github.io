# Dream Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：—
- 关联账号与官方入口：
  - Official Website（Dream Labs）：[机构／作者主页](https://dreamlabs.ai/) · 登记对象 `digest-publisher-5b5462edbd0aa561b6c39091`

<!-- curated-profile:begin -->
## 公司/主体概况
- 基本信息：创立于美国加州旧金山，创始班底来自前 NVIDIA GR00T 与 GEAR 实验室核心研发成员，联合创始人兼 CEO 为 Joel Jang，前 NVIDIA GR00T 成员 Kaushil Kundalia 担任创始研究员兼 API 负责人。
- 融资与产品：隐身期结束即宣布完成 \$90M 种子轮融资（B Capital 与 Kindred Ventures 联合领投）；研发基于人类日常视频预训练的通用机器人基础模型 Dream-1，通过共享末端位姿（EEF）块配合本地 IK 求解器实现跨 27 种仿真与 21 种真机的零样本控制，并上线按小时计费的公开 Dream API（\$2–\$3/小时）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Yunhao Ge](../people/Yunhao%20Ge.md) · 任职 / 隶属 · Co-Founder & CTO（rule_verified/verified）
- ← [Joel Jang](../people/Joel%20Jang.md) · 创立 · Co-founder（rule_verified/verified）
- ← [Yunhao Ge](../people/Yunhao%20Ge.md) · 创立 · Co-Founder & CTO（rule_verified/verified）
- ← [MakerMods](../companies/MakerMods.md) · 合作 / 联合研发 · Dream-1 桌面操控集成 · Dream-1 desktop control demo（rule_verified/verified）
- ← [Kaushil Kundalia](../people/Kaushil%20Kundalia.md) · 任职 / 隶属 · Founding Researcher / Dream API Lead（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [前 NVIDIA 工程师 Kaushil Kundalia 复盘具身系统工程：决定机器人能力的 95% 在模型之外](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md)

2026-11-05 · 来源：Kaushil Kundalia (Dream Labs) · D. Sculley et al. (NeurIPS 2015) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md) · [微信原件](../../../../raw/aadcf0a4850a3bfd044d0d45b30a8ff50b72ce5b127bbc44856ec0da654f4701) · 固定版本 `digest-material-aadcf0a4850a3bfd044d0d45b30a8ff50b72ce5b127bbc44856ec0da654f4701@1`

> Kaushil Kundalia 曾是 NVIDIA 机器人基础模型项目 GR00T 的早期成员，如今在Dream Labs 负责机器人基础模型接口 Dream API。在复盘过去两年的研发经历时，他提出一个判断：决定机器人表现的诸多因素中，模型只占很小一部分，周围的数据、控制和评估系统同样左右着实验结果。

> 为什么重要： 即使模型权重完全相同，改变推理与控制的配合方式、每次执行动作的长度，也可能让同一套机器人测试台给出截然不同的分数。对正在搭建实验室的团队来说，控制这些变量，直接关系到能否判断一次改进究竟来自哪里，以及哪些结果值得继续投入。

关联一手材料：

- Zero-Shot to New Robots: Introducing Dream-1（Dream Labs）· [原站](https://dreamlabs.ai/research/dream-1/) · [本地原件](../../../../raw/71d0f1b62dbf1c544188010bb144bea7df5166781b492ac4203ef03ed54a34b5) · 版本 `digest-material-71d0f1b62dbf1c544188010bb144bea7df5166781b492ac4203ef03ed54a34b5@1`
  > , a World Action Model that controls robots it has never seen, performs tasks it was never shown, and runs from \$3/hour. — 原文提取
- dreamlabs-co/dreamlabs: Python client for DreamAPI（Dream Labs (GitHub)）· [原站](https://github.com/dreamlabs-co/dreamlabs) · [本地原件](../../../../raw/1852a64158b68bbcf2817359c45c6df1fdddffbc7497fde9cb5cd34e30e44a4f) · 版本 `digest-material-1852a64158b68bbcf2817359c45c6df1fdddffbc7497fde9cb5cd34e30e44a4f@1`
  > dreamlabs is the Python client for DreamAPI, which hosts Dream-1, the Dream Labs robot model. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Kaushil Kundalia关于Dream API与机器人研发笔记的原始英文个人博客手记（kaushil.dev）经实测存在TLS握手异常（SSLError）无法直连抓回，SourceMind中文完整译文已归档入库，保留英文原始手记一手链接缺口。（关联：[《前 NVIDIA 工程师 Kaushil Kundalia 复盘具身系统工程：决定机器人能力的 95% 在模型之外》](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md)）
- `pending_verification`：Kundalia文中关于Dream API为首个面向公众开放的机器人基础模型API的主张（同期存在Pi API及WALL-API-1.0），以及数据管道静默错误对机器人消融实验定量影响比例，保留为研究者手记经验判断，尚未经第三方横向基准复核。（关联：[《前 NVIDIA 工程师 Kaushil Kundalia 复盘具身系统工程：决定机器人能力的 95% 在模型之外》](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md)）

- [《前 NVIDIA 工程师 Kaushil Kundalia 复盘具身系统工程：决定机器人能力的 95% 在模型之外》](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md)：完成来源分诊并保留归档NeurIPS 2015经典论文PDF全文（Hidden Technical Debt in Machine Learning Systems）；新增抓取Dream Labs官方Dream-1技术发布页与dreamlabs-co/dreamlabs SDK开源仓快照；核实kaushil.dev因TLS握手异常无法直接抓回，保留英文原始个人手记链接与Dream API首创性声明缺口。
