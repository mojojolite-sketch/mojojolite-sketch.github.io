# XPeng

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：XPeng PWM Team 研发主体
- 关联账号与官方入口：
  - Official Site（XPeng）：[机构／作者主页](https://www.xpeng.com/) · 登记对象 `digest-publisher-8c47a3080650305ac9075b4c` — XPeng PWM Team 研发主体

<!-- curated-profile:begin -->
## 公司概况与预测世界模型架构
- 主体定位：小鹏汽车（XPeng Inc.，NYSE: XPEV / HKEX: 9868），中国头部智能电动汽车与高阶辅助驾驶自研车企，旗下 Predictive World Model（PWM）团队专攻车端可部署的预测式世界模型与 VLA 大模型协同，同时布局人形机器人研发主体 XPENG Robotics。
- 核心技术产出：2026 年相继发表 X-Foresight（arXiv:2605.24892）与 X-Mind（arXiv:2606.28758），基于约 28 万小时七路实车数据（34M 片段）实现统一 Token 空间多视角未来预测，并利用 Deep Compression Autoencoder 将 12 帧未来推理草图压缩至 96 Token 以满足车端低延迟推理约束。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)

2026-12-02 · 来源：@David\_yc607（X 原创深度综述 · 穿透核查 Tesla / 小米 / 小鹏 / 引望 / 理想一手资料） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md) · [微信原件](../../../../raw/c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac) · 固定版本 `digest-material-c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac@1`

> 随着前几篇文章的发布，收到了很多好评，感谢大家。我也收到了很多提问，其中最有意思的一种观点就是从BEV → Occupancy → End-to-End → UVE，是一个线性进化的过程。说实话这些英文缩写对于大部分人来说确实很绕口，硅谷和AI界是我见过在喜欢创造新概念和新词汇的领域。远超过保健品行业。那么今天我们就沿着特斯拉当年说过的这些词语来梳理一下。

> 这个叙事听起来非常符合 AI 的发展规律，但如果我们真正从自动驾驶系统架构、神经网络和物理世界建模的角度去分析，就会发现，这几个技术概念都不在一个维度，从何拿来硬比较呢？

关联一手材料：

- X-Foresight: A Joint Vision-Action Causal Forecasting Network via Predictive World Modeling（PWM Team, XPeng Inc.）· [原站](https://arxiv.org/abs/2605.24892) · [本地原件](../../../../raw/38440409281e4b898e12eec8c5c4b7fd952a67b1dd115f4610db7c9b0020055f) · 版本 `digest-material-38440409281e4b898e12eec8c5c4b7fd952a67b1dd115f4610db7c9b0020055f@1`
  > Abstract:Physical world knowledge resides mainly in videos. Equipping Vision-Language-Action (VLA) models with such knowledge is fundamental for safe and generalizable planning. — 原文提取
- X-Mind: Efficient Visual Chain-of-Thought via Predictive World Model for End-to-End Driving（PWM Team, XPeng Inc.）· [原站](https://arxiv.org/abs/2606.28758) · [本地原件](../../../../raw/c016eb91cf1eb5dd5e42c308f9941628e6c90ff5eb9e2aa3dd0c782bce5c6b30) · 版本 `digest-material-c016eb91cf1eb5dd5e42c308f9941628e6c90ff5eb9e2aa3dd0c782bce5c6b30@1`
  > Abstract:Predicting future states is essential for autonomous agents, yet current Vision-Language-Action (VLA) models fundamentally lack this capability, relying instead on reactive perception-action mapping. — 原文提取

### [DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md)

2026-12-01 · 来源：XPENG Robotics · University of Washington (arXiv:2611.11854) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md) · [微信原件](../../../../raw/3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2) · 固定版本 `digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2@1`

> 人形机器人大模型化的产业进程中，「延迟诅咒」始终是端到端视觉语言动作（VLA）路线绕不开的底层矛盾。基座模型的参数规模越大，语义理解、任务规划的上限就越高，但推理延迟会随参数规模扩大显著增长，直接拉低整条控制链路的响应频率，最终让 “更强的模型” 反而难以适配真实场景的实时性要求。

> 11 月 9 日，小鹏机器人与华盛顿大学团队联合提交的 DASH 论文（arXiv:2611.11854），为这一矛盾给出了新的工程解法：通过将慢速语义模块与快速动作头解耦并发，在 0.8B 到 8B 的全参数规模下，系统动作路径均可维持约 50 毫秒延迟与 20Hz 的动作输出频率，相较传统同步架构提升 2.1 至 4.9 倍。

关联一手材料：

- Decoupled Asynchronous System for Humanoids (DASH): Latency-Agnostic Scaling of Vision-Language-Action Models for Humanoid Manipulation (HTML Full Text)（XPENG Robotics · University of Washington）· [原站](https://arxiv.org/html/2611.11854v1) · [本地原件](../../../../raw/32c3bac1549761569dd0c746829d334e9775bc376ae308c2102b4f6478b471e8) · 版本 `digest-material-32c3bac1549761569dd0c746829d334e9775bc376ae308c2102b4f6478b471e8@1`
  > Affiliation: XPENG Robotics, Santa Clara, CA, USA. — 原文提取
- arXiv:2611.11854 Abstract & Metadata (v1 2026-11-09, v2 2026-11-12)（XPENG Robotics · University of Washington）· [原站](https://arxiv.org/abs/2611.11854) · [本地原件](../../../../raw/22216cfa867d9a15a47c1b541e655e38a02812dfc194f98da4ed59093dbf25e5) · 版本 `digest-material-22216cfa867d9a15a47c1b541e655e38a02812dfc194f98da4ed59093dbf25e5@1`
  > Abstract: Vision-language-action (VLA) models pair a vision-language backbone with an action head, but in closed-loop control the backbone sits on the control-critical path: while it computes, the robot keeps moving, so each executed action is conditioned on an increasingly stale observation. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Tesla 尚未公开 Universal Vision Encoder（UVE）内部隐空间结构（BEV / 3D-4D / Scene Tokens / Hybrid Latent 具体配比）、损失函数权重、3B 驾驶网络是否内置隐空间未来推演分支，以及 Reality View 的几何幻觉率与不确定性标定基准。 [线索](https://x.com/elonmusk/status/2124458557525397780)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `not_disclosed`：理想汽车于 2026-03-17 NVIDIA GTC 发布的 MindVLA-o1 截至 2026-12-03 尚未发布可核查的同行评审 arXiv 论文或开源评测表，其原生 3D ViT、前馈 3DGS 与隐空间世界模型的具体算力预算与真实道路指标仅依赖发布会及媒体转述口径。 [线索](https://x.com/David_yc607/status/2128110702141534404)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `unavailable`：原帖末尾附带的 X Article 链接（article/2128097273993375744）与作者 @David\_yc607（David Chang）自身行业履历均无公开机构背书；其中 Article 正文已随推文主体完整捕获入库。 [线索](https://x.com/i/article/2128097273993375744)（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Xiaomi EV --produces--\> Xiaomi Auto World Model 2.0)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (XPeng --produces--\> X-Mind)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Yinwang Intelligent Technology --affiliated\_with--\> Huawei)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Li Auto --produces--\> MindVLA-o1)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `pending_verification`：实体关系入库跳过 (Zhiqi Li --produces--\> BEVFormer)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)）
- `not_disclosed`：arXiv:2611.11854 论文未披露真机实验所用具体人形机器人型号、灵巧手自由度与机载端侧算力配置（Table II 仅列 RTX 4090 测算延迟），亦未公开代码仓库或项目主页链接。 [线索](https://arxiv.org/html/2611.11854v1)（关联：[《DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）》](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md)）
- `pending_verification`：真机 24 次桌面抓放对比中，DASH（23/24）与同步基线（16/24）同时改变了异步架构与自适应时间聚合器两个变量，且全篇测试集中于准静态桌面操作，双足动态行走与长程接触扰动场景尚无实证数据。 [线索](https://arxiv.org/abs/2611.11854)（关联：[《DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）》](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md)）

- [《番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争》](../../blogs/%E7%95%AA%E5%A4%96%E7%AF%87%EF%BC%9A%E4%BB%8E%20BEV%20%E5%88%B0%20UVE%EF%BC%9A%E9%87%8D%E6%96%B0%E7%90%86%E8%A7%A3%20Tesla%20FSD%20V15%20%E4%B8%8E%E4%B8%8B%E4%B8%80%E4%BB%A3%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E7%9A%84%E6%8A%80%E6%9C%AF%E7%AB%9E%E4%BA%89.md)：已完成 @David\_yc607 2026-12-02 番外篇长文与全部引用技术路线的一手论文/官方披露穿透核查：（1）核验 BEVFormer（arXiv:2203.17270）、UniAD（arXiv:2212.10156）、Tesla FSD v15（status/2124222447855743019 及 Musk status/2124458557525397780）、DriveLaW（arXiv:2512.23421 / CVPR 2026）、Xiaomi Auto World Model 2.0（arXiv:2611.01677）、X-Foresight（arXiv:2605.24892）、X-Mind（arXiv:2606.28758）与 DynVLA（arXiv:2603.11041 / ICML 2026）；（2）纠正原帖对 DynVLA 机构归属的笼统表述（论文第一完成单位为中科院自动化所 NLPR，企业合作方为深圳引望智能技术有限公司 Yinwang Intelligent Technology Co. Ltd.，对应华为车BU独立新主体）；（3）补全各家论文公开量化指标（X-Mind 12 帧压缩至 96 Token 带来 1.1x 推理开销 vs 3DGS 19.0x 与图像 22.0x；DriveLaW NAVSIM PDMS 89.1；Xiaomi WM 2.0 12.6M 片段与 WorldRec 2.0 深度精度 96.3%）并单列理想 MindVLA-o1 缺纸质论文/公开评测的证据边界。
- [《DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）》](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md)：已穿透微信二手解读稿（机器人产业应用 INNOLINK，2026-12-01）并完整取回 arXiv:2611.11854 摘要页与 v1 HTML 论文全文（v1 2026-11-09 提交，v2 2026-11-12 修订）。核验确认：论文原题 Decoupled Asynchronous System for Humanoids (DASH)，由 XPENG Robotics（Santa Clara）与 University of Washington 团队联合发表；逐项校准了 RTX 4090 上 0.8B–8B 模型的 VLM/动作头分拆延迟、250 回合异步 RoboTwin 消融数据（揭示 8B 组较 4B 峰值回落 3.6 个百分点），以及真机 24 次抓放对比中的聚合器变量混杂与硬件未披露缺口。
