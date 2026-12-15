# Huawei

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - 机构官网（Huawei）：[机构／作者主页](https://www.huawei.com/) · 登记对象 `digest-publisher-96b453406542d9aae5f9b570`

<!-- curated-profile:begin -->
## 公司概况与智能驾驶技术生态
- 主体定位：华为技术有限公司（Huawei Technologies Co., Ltd.），通过昇腾 Ascend 算力底座、诺亚方舟实验室及独立运营的车BU新实体深圳引望智能技术有限公司（Yinwang Intelligent Technology）构建从云端世界模型训练到车端 ADS 智驾系统的全栈能力。
- 关联学术线：2026 年关联团队联合中科院自动化所（CASIA）发表 ICML 2026 论文 DynVLA（arXiv:2603.11041），提出以 Dynamics Tokenizer 与自车/环境动力学解耦为核心的 Dynamics Chain-of-Thought，探索紧凑隐空间物理演化推理。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [DeepSeek（深度求索）](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · 供应 / 服务（rule_verified/verified）
- ← [DeepSeek（深度求索）](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · 合作 / 联合研发 · hardware\_software\_co\_optimization（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)

2026-12-02 · 来源：@David\_yc607（X 原创深度综述 · 穿透核查 Tesla / 小米 / 小鹏 / 引望 / 理想一手资料） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md) · [微信原件](../../../../raw/c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac) · 固定版本 `digest-material-c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac@1`

> 随着前几篇文章的发布，收到了很多好评，感谢大家。我也收到了很多提问，其中最有意思的一种观点就是从BEV → Occupancy → End-to-End → UVE，是一个线性进化的过程。说实话这些英文缩写对于大部分人来说确实很绕口，硅谷和AI界是我见过在喜欢创造新概念和新词汇的领域。远超过保健品行业。那么今天我们就沿着特斯拉当年说过的这些词语来梳理一下。

> 这个叙事听起来非常符合 AI 的发展规律，但如果我们真正从自动驾驶系统架构、神经网络和物理世界建模的角度去分析，就会发现，这几个技术概念都不在一个维度，从何拿来硬比较呢？

关联一手材料：

- DynVLA: Learning World Dynamics for Action Reasoning in Autonomous Driving（NLPR (CASIA) & Yinwang Intelligent Technology Co. Ltd.）· [原站](https://arxiv.org/abs/2603.11041) · [本地原件](../../../../raw/79888441a98c247f663ed2d5deb11f4aeac1296df600e7219a75c1f443063a83) · 版本 `digest-material-79888441a98c247f663ed2d5deb11f4aeac1296df600e7219a75c1f443063a83@1`
  > Abstract:We propose DynVLA, a driving VLA model that introduces a new CoT paradigm termed Dynamics CoT. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Tesla 尚未公开 Universal Vision Encoder（UVE）内部隐空间结构（BEV / 3D-4D / Scene Tokens / Hybrid Latent 具体配比）、损失函数权重、3B 驾驶网络是否内置隐空间未来推演分支，以及 Reality View 的几何幻觉率与不确定性标定基准。 [线索](https://x.com/elonmusk/status/2124458557525397780)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `not_disclosed`：理想汽车于 2026-03-17 NVIDIA GTC 发布的 MindVLA-o1 截至 2026-12-03 尚未发布可核查的同行评审 arXiv 论文或开源评测表，其原生 3D ViT、前馈 3DGS 与隐空间世界模型的具体算力预算与真实道路指标仅依赖发布会及媒体转述口径。 [线索](https://x.com/David_yc607/status/2128110702141534404)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `unavailable`：原帖末尾附带的 X Article 链接（article/2128097273993375744）与作者 @David\_yc607（David Chang）自身行业履历均无公开机构背书；其中 Article 正文已随推文主体完整捕获入库。 [线索](https://x.com/i/article/2128097273993375744)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Xiaomi EV --produces--\> Xiaomi Auto World Model 2.0)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (XPeng --produces--\> X-Mind)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Yinwang Intelligent Technology --affiliated\_with--\> Huawei)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Li Auto --produces--\> MindVLA-o1)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Zhiqi Li --produces--\> BEVFormer)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）

- [《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)：已完成 @David\_yc607 2026-12-02 番外篇长文与全部引用技术路线的一手论文/官方披露穿透核查：（1）核验 BEVFormer（arXiv:2203.17270）、UniAD（arXiv:2212.10156）、Tesla FSD v15（status/2124222447855743019 及 Musk status/2124458557525397780）、DriveLaW（arXiv:2512.23421 / CVPR 2026）、Xiaomi Auto World Model 2.0（arXiv:2611.01677）、X-Foresight（arXiv:2605.24892）、X-Mind（arXiv:2606.28758）与 DynVLA（arXiv:2603.11041 / ICML 2026）；（2）纠正原帖对 DynVLA 机构归属的笼统表述（论文第一完成单位为中科院自动化所 NLPR，企业合作方为深圳引望智能技术有限公司 Yinwang Intelligent Technology Co. Ltd.，对应华为车BU独立新主体）；（3）补全各家论文公开量化指标（X-Mind 12 帧压缩至 96 Token 带来 1.1x 推理开销 vs 3DGS 19.0x 与图像 22.0x；DriveLaW NAVSIM PDMS 89.1；Xiaomi WM 2.0 12.6M 片段与 WorldRec 2.0 深度精度 96.3%）并单列理想 MindVLA-o1 缺纸质论文/公开评测的证据边界。
