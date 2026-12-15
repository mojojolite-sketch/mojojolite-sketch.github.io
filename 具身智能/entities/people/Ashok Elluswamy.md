# Ashok Elluswamy

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：
  - X（Ashok Elluswamy）：[账号主页](https://x.com/aelluswamy) · 登记对象 `digest-publisher-e8460fe52f0743ad952f6dac`

<!-- curated-profile:begin -->
## 背景与核心定位
- 现任职务与核心职权：Tesla 人工智能软件副总裁（VP of AI & Autopilot Software），全面负责 Tesla Autopilot、端到端完全自动驾驶（FSD）、车载视觉感知及生成式世界模型等核心软件与 AI 基础设施研发。
- 职业晋升轨迹：2014 年响应 Elon Musk 公开招募加入 Tesla，成为 Autopilot 项目组首位入职的软件工程师；历经高级/资深软件工程师阶段后，于 2019 年起出任 Autopilot 软件总监，并在 2024 年 10 月正式晋升为 AI 软件副总裁。
- 核心技术披露：主导推进 Tesla FSD 向纯视觉端到端神经网络及世界模型演进，在 ICCV 2025 等学术与技术场合公开披露 Generative Gaussian Splatting（生成式 3D 高斯泼溅，约 220 ms 重建）与 Neural World Simulator（神经世界模拟器），支撑仿真闭环训练、长尾场景合成及 FSD v15 系列迭代。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Tesla](../companies/Tesla.md) · 任职 / 隶属 · VP of AI & Autopilot Software（rule_verified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》（1 条）

关联文章：[《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)

- 这篇文章好好

> 导读要点：观点：Tesla FSD V15 的 Reality View 属于以 UVE 特征为条件的车端扩散视频生成，与 2025 年公开的生成式高斯泼溅（GGS）及神经世界模拟器分属不同技术管线。


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)

2026-11-23 · 来源：David Chang (@David\_yc607) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md) · [微信原件](../../../../raw/a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879) · 固定版本 `digest-material-a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879@1`

> 视觉编码器先从真实摄像头画面中提取特征，再由生成模型利用这些特征，直接合成连续的可视化视频。

> 生成式模型可以补全一个看起来合理的世界，但它补全的内容未必是真实世界。

关联一手材料：

- Tesla's approach to Autonomy (ICCV 2025 WDFM-AD Keynote Companion Article)（Ashok Elluswamy (@aelluswamy) / Tesla AI）· [原站](https://x.com/aelluswamy/article/1981644831790379245) · [本地原件](../../../../raw/2a63360ad2b6d15608ba74d1241527e4b7a739002ce6534ee7cf8ecb2fd1c443) · 版本 `digest-material-2a63360ad2b6d15608ba74d1241527e4b7a739002ce6534ee7cf8ecb2fd1c443@1`
  > I had the pleasure of presenting some of the recent work on behalf of the @Tesla\_AI team at the International Conference of Computer Vision this week. — 原文提取


## 4. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Tesla 未公开 FSD v15 Reality View 约 1B 扩散模型的端到端实测延迟毫秒数、35% 延迟优化方案的落地时间，以及其内部是否包含显式三维几何约束。 [线索](https://x.com/elonmusk/status/2124458557525397780)（关联：[《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `not_disclosed`：ICCV 2025 披露的 Generative Gaussian Splatting 约 220 ms 单次生成耗时未说明对应硬件配置、流水线并行度与车端部署边界。 [线索](https://x.com/aelluswamy/article/1981644831790379245)（关联：[《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `unavailable`：一手获取失败：2)Tesla FSD V15 ,不仅仅是画质升级：从 3DGS 到生成式世界模型，Tesla 究竟在做什么？ (ValueError) [线索](https://x.com/David_yc607/status/2124806306762563629)（关联：[《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)）

- [《Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解》](../../blogs/%F0%9F%9A%A8%202%29Tesla%20FSD%20V15%20%2C%E4%B8%8D%E4%BB%85%E4%BB%85%E6%98%AF%E7%94%BB%E8%B4%A8%E5%8D%87%E7%BA%A7%EF%BC%9A%E4%BB%8E%203DGS%20%E5%88%B0%E7%94%9F%E6%88%90%E5%BC%8F%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%EF%BC%8CTesla%20%E7%A9%B6%E7%AB%9F%E5%9C%A8%E5%81%9A%E4%BB%80%E4%B9%88%EF%BC%9F.md)：已读取入库原文及三份上游一手材料（Elon Musk 2026-11-22 Reality View 架构说明、Ashok Elluswamy ICCV 2025 配套长文、Bernhard Kerbl 等人 SIGGRAPH 2023 3DGS 论文），补齐 1B/3B 分叉、18 Hz UVE、1/2 TRIP 引擎、36 fps/8 帧视频块、35% 延迟优化、20 亿输入 token 与 500 年/日车队数据等关键量化口径，并完成跨口径边界核查。
