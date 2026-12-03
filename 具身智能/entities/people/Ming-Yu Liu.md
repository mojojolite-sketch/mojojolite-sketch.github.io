# Ming-Yu Liu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 个人与研究概况
- 身份与所属机构：NVIDIA 副总裁（VP of Research）兼 Deep Imagination Research 负责人，NVIDIA Cosmos 世界基础模型平台核心带头人（arXiv:2501.03575 与 Cosmos Policy arXiv:2601.16163 资深作者）。
- 核心贡献方向：长期主导生成式视觉与视频扩散基础模型（Imaginaire / Cosmos 系列），当前推动将互联网级视频预测先验转化为物理 AI 与机器人控制底座。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [NVIDIA](../companies/NVIDIA.md) · 任职 / 隶属 · VP of Research（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)

2026-01-22 · 来源：NVIDIA · Stanford University (arXiv:2601.16163) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md) · [微信原件](../../../../raw/88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150) · 固定版本 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150@1`

> Abstract:Recent video generation models demonstrate remarkable ability to capture complex physical interactions and scene evolution over time.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：模型权重虽已公开于 Hugging Face，但受 NVIDIA One-Way Noncommercial License (NSCLv1) 约束严禁用于商业场景，商用需另行向 cosmos-license@nvidia.com 申请定制授权。 [线索](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B)（关联：[《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)）
- `pending_verification`：ALOHA 真机 101 次评估全部在静态桌面双臂 25 Hz 节拍下执行（每次动作块 2 秒对应 0.95 秒停顿推理，规划模式需 8 张 H100 并行 4.9 秒搜索），且论文中 Cosmos Policy 未跨入多指灵巧手（如 20-DoF）或高速动态接抛/移动全身控制测试；端侧 Jetson 量化延迟与真实 OOD 分布下对 π0.5 的泛化短板（89.3 vs 92.5）有待后续 2.5 代骨干与端侧版本检验。 [线索](https://arxiv.org/html/2601.16163v1)（关联：[《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)）

- [《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)：NVIDIA × Stanford University 于 2026-01-22 发布 Cosmos Policy（arXiv:2601.16163v1），验证了无需魔改视频扩散模型结构、仅凭隐空间帧注入（Latent Frame Injection）即可把 2B 预训练视频模型 Cosmos-Predict2-2B-Video2World 单阶段微调为兼具「动作策略 + 世界模型 + 价值函数」的统一具身策略。实证层面，在 LIBERO（6,000 次试验）达 98.5%、RoboCasa 仅用 50 条人类示范/任务达 67.1%（超越 300 条示范的 GR00T-N1.5 与 FLARE）、ALOHA 双臂真机 101 次试验全集平均 93.6 分（领先 π0.5 的 88.6 分），并在 648 条回放微调后靠 Best-of-8 模型规划再涨 12.5 分；关键局限在于全参数微调高算力门槛（LIBERO 需 64× H100 跑 48 小时）、串行 chunk 间推理停顿（单 H100 0.95 秒/规划 8× H100 4.9 秒）、ALOHA OOD 分布下略逊 π0.5（89.3 vs 92.5），以及权重受限于 NSCLv1 非商用协议。
