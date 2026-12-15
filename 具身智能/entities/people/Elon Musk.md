# Elon Musk

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：
  - X（Elon Musk）：[账号主页](https://x.com/elonmusk) · 登记对象 `digest-publisher-68fb56627384188aa08eb5b2`

<!-- curated-profile:begin -->
## 0. 人物核心画像

- 职务与背景：SpaceX、Tesla 与 xAI 创始人兼 CEO，同时创立并主导 Neuralink 与 The Boring Company，横跨电动车、商业航天、储能、具身机器人与前沿大模型领域。
- 关键动向：在 Tesla 推动 FSD 端到端视觉世界模型与 Optimus 人形机器人协同训练，2026 年 11 月披露 FSD v15.0.1 车端 Reality View 1B 扩散世界模型与共享视觉编码器（UVE）架构；在 SpaceX/xAI 推动算力集群扩展与并购整合 Cursor。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → xAI · 创立并主导孟菲斯 Colossus I/II 集群（human_certified/verified）
- → [Tesla](../companies/Tesla.md) · 任职 / 隶属 · CEO（rule_verified/verified）
- → [SpaceX](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/SpaceX.md) · 创立并主导 StarMind AI1 轨道算力（human_certified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》（1 条）

关联文章：[《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)

- 这篇文章好好

> 导读要点：观点：Tesla FSD V15 的 Reality View 属于以 UVE 特征为条件的车端扩散视频生成，与 2025 年公开的生成式高斯泼溅（GGS）及神经世界模拟器分属不同技术管线。


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)

2026-12-02 · 来源：@David\_yc607（X 原创深度综述 · 穿透核查 Tesla / 小米 / 小鹏 / 引望 / 理想一手资料） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md) · [微信原件](../../../../raw/c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac) · 固定版本 `digest-material-c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac@1`

> 随着前几篇文章的发布，收到了很多好评，感谢大家。我也收到了很多提问，其中最有意思的一种观点就是从BEV → Occupancy → End-to-End → UVE，是一个线性进化的过程。说实话这些英文缩写对于大部分人来说确实很绕口，硅谷和AI界是我见过在喜欢创造新概念和新词汇的领域。远超过保健品行业。那么今天我们就沿着特斯拉当年说过的这些词语来梳理一下。

> 这个叙事听起来非常符合 AI 的发展规律，但如果我们真正从自动驾驶系统架构、神经网络和物理世界建模的角度去分析，就会发现，这几个技术概念都不在一个维度，从何拿来硬比较呢？

关联一手材料：

- Elon Musk on FSD v15 Reality View, Universal Vision Encoder & Conditional Mean-Flow Diffusion Architecture（Elon Musk (@elonmusk) / Tesla）· [原站](https://x.com/elonmusk/status/2124458557525397780) · [本地原件](../../../../raw/36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec) · 版本 `digest-material-36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec@1`
  > We’ve had a ~pixel-perfect world model since last year, which is critical for synthetic data generation. — 原文提取

### [Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)

2026-11-23 · 来源：David Chang (@David\_yc607) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md) · [微信原件](../../../../raw/a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879) · 固定版本 `digest-material-a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879@1`

> 视觉编码器先从真实摄像头画面中提取特征，再由生成模型利用这些特征，直接合成连续的可视化视频。

> 生成式模型可以补全一个看起来合理的世界，但它补全的内容未必是真实世界。

关联一手材料：

- Elon Musk on FSD v15 Reality View, Universal Vision Encoder & Conditional Mean-Flow Diffusion Architecture（Elon Musk (@elonmusk) / Tesla）· [原站](https://x.com/elonmusk/status/2124458557525397780) · [本地原件](../../../../raw/36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec) · 版本 `digest-material-36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec@1`
  > We’ve had a ~pixel-perfect world model since last year, which is critical for synthetic data generation. — 原文提取

### [Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View（特斯拉启动 FSD v15 推送、宣称 25 倍安全改善并上线 Reality View）](../../blogs/Tesla%20on%20X_%20FSD%20%28Supervised%29%20v15%20rollout%2C%2025x%20safety%20improvement%20and%20Tesla%20Reality%20View.md)

2026-11-21 · 来源：Tesla · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Tesla%20on%20X_%20FSD%20%28Supervised%29%20v15%20rollout%2C%2025x%20safety%20improvement%20and%20Tesla%20Reality%20View.md) · [微信原件](../../../../raw/6be4a7b323bbf96f602060a0721bcad901d0b3ffcfca09a0308225d912bb06f6) · 固定版本 `digest-material-6be4a7b323bbf96f602060a0721bcad901d0b3ffcfca09a0308225d912bb06f6@1`

> Tesla 官方在 X 宣布 FSD v15 启动首批推送，升级端到端驾驶网络与共享视觉编码器（宣称安全关键接管场景改善 25 倍），并上线实时生成式可视化界面 Tesla Reality View 替代传统几何线框渲染。

关联一手材料：

- Elon Musk on FSD v15 Reality View, Universal Vision Encoder & Conditional Mean-Flow Diffusion Architecture（Elon Musk (@elonmusk) / Tesla）· [原站](https://x.com/elonmusk/status/2124458557525397780) · [本地原件](../../../../raw/36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec) · 版本 `digest-material-36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec@1`
  > We’ve had a ~pixel-perfect world model since last year, which is critical for synthetic data generation. — 原文提取


## 4. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Tesla 尚未公开 Universal Vision Encoder（UVE）内部隐空间结构（BEV / 3D-4D / Scene Tokens / Hybrid Latent 具体配比）、损失函数权重、3B 驾驶网络是否内置隐空间未来推演分支，以及 Reality View 的几何幻觉率与不确定性标定基准。 [线索](https://x.com/elonmusk/status/2124458557525397780)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `not_disclosed`：理想汽车于 2026-03-17 NVIDIA GTC 发布的 MindVLA-o1 截至 2026-12-03 尚未发布可核查的同行评审 arXiv 论文或开源评测表，其原生 3D ViT、前馈 3DGS 与隐空间世界模型的具体算力预算与真实道路指标仅依赖发布会及媒体转述口径。 [线索](https://x.com/David_yc607/status/2128110702141534404)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `unavailable`：原帖末尾附带的 X Article 链接（article/2128097273993375744）与作者 @David\_yc607（David Chang）自身行业履历均无公开机构背书；其中 Article 正文已随推文主体完整捕获入库。 [线索](https://x.com/i/article/2128097273993375744)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Xiaomi EV --produces--\> Xiaomi Auto World Model 2.0)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (XPeng --produces--\> X-Mind)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Yinwang Intelligent Technology --affiliated\_with--\> Huawei)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Li Auto --produces--\> MindVLA-o1)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Zhiqi Li --produces--\> BEVFormer)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `not_disclosed`：Tesla 未公开 FSD v15 Reality View 约 1B 扩散模型的端到端实测延迟毫秒数、35% 延迟优化方案的落地时间，以及其内部是否包含显式三维几何约束。 [线索](https://x.com/elonmusk/status/2124458557525397780)（关联：[《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `not_disclosed`：ICCV 2025 披露的 Generative Gaussian Splatting 约 220 ms 单次生成耗时未说明对应硬件配置、流水线并行度与车端部署边界。 [线索](https://x.com/aelluswamy/article/1981644831790379245)（关联：[《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `unavailable`：一手获取失败：2)Tesla FSD V15 ,不仅仅是画质升级：从 3DGS 到生成式世界模型，Tesla 究竟在做什么？ (ValueError) [线索](https://x.com/David_yc607/status/2124806306762563629)（关联：[《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `not_disclosed`：Tesla 宣称 FSD v15 较 v14 在安全关键接管率（critical intervention rate）改善 25 倍，但未披露 v14 与 v15 的绝对接管里程基线、聚合样本总里程及安全关键接管的统计界定标准。 [线索](https://x.com/Tesla/status/2124222447855743019)（关联：[《Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View（特斯拉启动 FSD v15 推送、宣称 25 倍安全改善并上线 Reality View）》](../../blogs/Tesla%20on%20X_%20FSD%20%28Supervised%29%20v15%20rollout%2C%2025x%20safety%20improvement%20and%20Tesla%20Reality%20View.md)）
- `not_disclosed`：Tesla 未公开 Universal Vision Encoder（UVE）的具体参数量与数百万条互联网视频预训练集的构建口径，亦未说明 3B 驾驶动作模型与此前大参数模型路线之间的对应关系。 [线索](https://x.com/elonmusk/status/2124458557525397780)（关联：[《Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View（特斯拉启动 FSD v15 推送、宣称 25 倍安全改善并上线 Reality View）》](../../blogs/Tesla%20on%20X_%20FSD%20%28Supervised%29%20v15%20rollout%2C%2025x%20safety%20improvement%20and%20Tesla%20Reality%20View.md)）
- `not_disclosed`：Elon Musk 承认 Reality View 当前端侧渲染延迟偏高并提出可降约 35% 延迟的优化方向，但未披露当前毫秒级延迟实测值以及 AI4/HW4 之外旧款硬件（如 HW3）的适配安排。 [线索](https://x.com/elonmusk/status/2124458557525397780)（关联：[《Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View（特斯拉启动 FSD v15 推送、宣称 25 倍安全改善并上线 Reality View）》](../../blogs/Tesla%20on%20X_%20FSD%20%28Supervised%29%20v15%20rollout%2C%2025x%20safety%20improvement%20and%20Tesla%20Reality%20View.md)）

- [《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)：已完成 @David\_yc607 2026-12-02 番外篇长文与全部引用技术路线的一手论文/官方披露穿透核查：（1）核验 BEVFormer（arXiv:2203.17270）、UniAD（arXiv:2212.10156）、Tesla FSD v15（status/2124222447855743019 及 Musk status/2124458557525397780）、DriveLaW（arXiv:2512.23421 / CVPR 2026）、Xiaomi Auto World Model 2.0（arXiv:2611.01677）、X-Foresight（arXiv:2605.24892）、X-Mind（arXiv:2606.28758）与 DynVLA（arXiv:2603.11041 / ICML 2026）；（2）纠正原帖对 DynVLA 机构归属的笼统表述（论文第一完成单位为中科院自动化所 NLPR，企业合作方为深圳引望智能技术有限公司 Yinwang Intelligent Technology Co. Ltd.，对应华为车BU独立新主体）；（3）补全各家论文公开量化指标（X-Mind 12 帧压缩至 96 Token 带来 1.1x 推理开销 vs 3DGS 19.0x 与图像 22.0x；DriveLaW NAVSIM PDMS 89.1；Xiaomi WM 2.0 12.6M 片段与 WorldRec 2.0 深度精度 96.3%）并单列理想 MindVLA-o1 缺纸质论文/公开评测的证据边界。
- [《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)：已读取入库原文及三份上游一手材料（Elon Musk 2026-11-22 Reality View 架构说明、Ashok Elluswamy ICCV 2025 配套长文、Bernhard Kerbl 等人 SIGGRAPH 2023 3DGS 论文），补齐 1B/3B 分叉、18 Hz UVE、1/2 TRIP 引擎、36 fps/8 帧视频块、35% 延迟优化、20 亿输入 token 与 500 年/日车队数据等关键量化口径，并完成跨口径边界核查。
- [《Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View（特斯拉启动 FSD v15 推送、宣称 25 倍安全改善并上线 Reality View）》](../../blogs/Tesla%20on%20X_%20FSD%20%28Supervised%29%20v15%20rollout%2C%2025x%20safety%20improvement%20and%20Tesla%20Reality%20View.md)：已核验 Tesla 官方 X 原帖与 46.5s 4K 演示视频、FSD (Supervised) v15.0.1（2026.38.6.11）车端发行说明、Ashok Elluswamy 与 Phil Duan 同日补述，以及 Elon Musk 2026-11-22 披露的 Universal Vision Encoder 与 1B 条件均值流扩散模型工程细节；已完成 25 倍安全宣称缺少绝对基线及渲染与动作分支解耦口径的交叉核查。
