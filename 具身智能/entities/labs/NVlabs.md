# NVlabs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：含训练、评测与推理脚本
- 关联账号与官方入口：
  - GitHub（NVlabs）：[账号主页](https://github.com/NVlabs) · 登记对象 `digest-publisher-5226ca8c51961b39af6867ab` — 含训练、评测与推理脚本

<!-- curated-profile:begin -->
## 0. 组织层级定位与关联入口

- **所属母体**：[NVIDIA](../companies/NVIDIA.md) Research 官方 GitHub 开源组织（`github.com/NVlabs`，`probation` / `github_release`），独立于偏工程产品 SDK 的 `github.com/NVIDIA`。
- **关联实验室**：共同托管 [NVIDIA LPR Lab](./NVIDIA%20LPR%20Lab.md)（Eagle / VILA / LocateAnything）、[NVIDIA GEAR Lab](./NVIDIA%20GEAR%20Lab.md)（Project GR00T 相关研究）、Deep Imagination Research（[Ming-Yu Liu](https://github.com/mingyuliutw) Cosmos/Imaginaire 家族）等研究分支的开源代码发布。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型提速12倍](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%20VFlash%EF%BC%9AJim%20Fan%E5%AE%A3%E5%91%8A%E2%80%9CSystem-1%E8%A7%86%E8%A7%89%E6%96%B0%E6%97%B6%E4%BB%A3%E2%80%9D%EF%BD%9C%E6%A8%A1%E5%9E%8B%E6%8F%90%E9%80%9F12%E5%80%8D.md)

2026-11-06 · 来源：NVIDIA LPR Lab · VFlash (Jim Fan) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%20VFlash%EF%BC%9AJim%20Fan%E5%AE%A3%E5%91%8A%E2%80%9CSystem-1%E8%A7%86%E8%A7%89%E6%96%B0%E6%97%B6%E4%BB%A3%E2%80%9D%EF%BD%9C%E6%A8%A1%E5%9E%8B%E6%8F%90%E9%80%9F12%E5%80%8D.md) · [微信原件](../../../../raw/eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0) · 固定版本 `digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0@1`

> 为什么重要 ： 机器人抓取物体、汽车规划行驶路线，都需要随着环境变化不断更新计划。视觉语言模型逐个生成坐标，会让更细致的规划伴随更长的等待。VFlash 压缩了感知与行动之间的这段计算时间，也回应了 Jim Fan 强调的方向：自主机器需要在自己的芯片上完成思考，让视觉能力跟上行动的节奏。

> 快速跟上 ： VFlash 利用的是几何输出已有的结构。Jim Fan 举例，在相应编码方式下，一个边界框占 6 个 token，一条包含 10 个路径点的机械臂轨迹占 54 个，输出格式可以提前确定。VFlash 先按任务指定长度和坐标布局，再让一个轻量模型一次并行预测完整结构。轨迹需要多少个点可以变化，确定结构后就能整体生成。

关联一手材料：

- VFlash: Fast, Accurate Visual Planning via Flash Primitive Decoding（Yu-Cheng Chou, Shihao Wang, Jin Huang, Linxi "Jim" Fan, Jan Kautz, Zhiding Yu et al. / NVIDIA, Johns Hopkins University, HKPolyU, Purdue, HKU）· [原站](https://research.nvidia.com/labs/lpr/vflash/) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1E-b3yha4VNic3TjQprqkAr_OKWb7Rzdu/view?usp=drivesdk) · 版本 `digest-material-4850e501621a8d3c5d234dacad88a714335f51f887decb795af7616286387b95@1`
  > Figure 1: VFlash is a generalist decoding framework for fast, accurate visual planning across Physical AI tasks such as robotics and autonomous driving. — PDF p.1

### [Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)

2026-01-22 · 来源：NVIDIA · Stanford University (arXiv:2601.16163) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md) · [微信原件](../../../../raw/88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150) · 固定版本 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150@1`

> Abstract:Recent video generation models demonstrate remarkable ability to capture complex physical interactions and scene evolution over time.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning (arXiv:2601.16163v1) · NVIDIA（Stanford University）· [原站](https://arxiv.org/html/2601.16163v1) · [本地原件](../../../../raw/5cd4e6ef84f6b100c7ab0ac33be0d0fb4dedbb88abc6a125114ef15da7019752) · 版本 `digest-material-5cd4e6ef84f6b100c7ab0ac33be0d0fb4dedbb88abc6a125114ef15da7019752@1`
  > Recent video generation models demonstrate remarkable ability to capture complex physical interactions and scene evolution over time. — 原文提取
- NVlabs/cosmos-policy Official GitHub Repository（NVlabs (NVIDIA Research)）· [原站](https://raw.githubusercontent.com/NVlabs/cosmos-policy/main/README.md) · [本地原件](../../../../raw/3588649aa825506930f14fbc78daf23ea579dbb87f1c822e50817251484cb99f) · 版本 `digest-material-3588649aa825506930f14fbc78daf23ea579dbb87f1c822e50817251484cb99f@1`
  > Training: \* Generally, it is recommended to have at least 1 node of 8 80GB GPUs. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型…》

- 这个蛮有趣的，实现约 12 倍的视觉规划解码加速，我感觉是不是比VFA和VLM快了，怎么做到进步这么快的

关联文章：[《英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型提速12倍》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%20VFlash%EF%BC%9AJim%20Fan%E5%AE%A3%E5%91%8A%E2%80%9CSystem-1%E8%A7%86%E8%A7%89%E6%96%B0%E6%97%B6%E4%BB%A3%E2%80%9D%EF%BD%9C%E6%A8%A1%E5%9E%8B%E6%8F%90%E9%80%9F12%E5%80%8D.md)

> 追查结论摘要：VFlash 是什么（核心定义）：VFlash 是面向具身操作与自动驾驶等物理 AI（Physical AI）任务的通用视觉规划并行解码框架，通过核心算法 Flash Primitive Decoding（FPD）将边界框、变长 2D/3D 轨迹及单帧稠密 3D 点运动作为完整几何原语进行单次前向并行生成并跳过逐 token 一致性核对直接接受，从而打破自回归视觉语言模型（AR VLM）逐坐标串行解码的吞吐与空间精度瓶颈（详细设计见 VFlash 技术报告与官方项目页）。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：论文与项目页指向的 GitHub 代码入口（https://github.com/NVlabs/Eagle/tree/main/Embodied）经核查目前仅包含前序工作 LocateAnything（ECCV 2026）及 nvidia/LocateAnything-3B 权重，VFlash 的 4B 具身底座权重、537M 扩散草稿器（Drafter）权重、训练配方脚本以及定制修改的 TensorRT-Edge-LLM 0.9.0/0.10.1 C++ 运行时插件尚未正式上传开源。 [线索](https://github.com/NVlabs/Eagle/tree/main/Embodied)（关联：[《英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型提速12倍》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%20VFlash%EF%BC%9AJim%20Fan%E5%AE%A3%E5%91%8A%E2%80%9CSystem-1%E8%A7%86%E8%A7%89%E6%96%B0%E6%97%B6%E4%BB%A3%E2%80%9D%EF%BD%9C%E6%A8%A1%E5%9E%8B%E6%8F%90%E9%80%9F12%E5%80%8D.md)）
- `pending_verification`：VFlash 报告的 12–49 倍加速仅针对 VLM 解码子阶段（计入 ViT、Prefill 与下游动作头后模型流水线整体提速为 2.6–5.7 倍，且评测中声明长度的 Tool-Call JSON 为预置提供、不含相机 I/O 与反 token 化耗时）；同时其 1 cm 空间量化网格（\[-5,5\]×\[-5,5\]×\[0,10\] m 内 1,001 个 bin）下的下游控制实验（MolmoSpaces、LIBERO-PRO、NAVSIM、Waymo）均在仿真器或离线数据集上完成，在真实物理机器人接触密集型任务与实车闭环控制中的鲁棒性有待跨本体真机独立验证。（关联：[《英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型提速12倍》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%20VFlash%EF%BC%9AJim%20Fan%E5%AE%A3%E5%91%8A%E2%80%9CSystem-1%E8%A7%86%E8%A7%89%E6%96%B0%E6%97%B6%E4%BB%A3%E2%80%9D%EF%BD%9C%E6%A8%A1%E5%9E%8B%E6%8F%90%E9%80%9F12%E5%80%8D.md)）
- `not_disclosed`：模型权重虽已公开于 Hugging Face，但受 NVIDIA One-Way Noncommercial License (NSCLv1) 约束严禁用于商业场景，商用需另行向 cosmos-license@nvidia.com 申请定制授权。 [线索](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B)（关联：[《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)）
- `pending_verification`：ALOHA 真机 101 次评估全部在静态桌面双臂 25 Hz 节拍下执行（每次动作块 2 秒对应 0.95 秒停顿推理，规划模式需 8 张 H100 并行 4.9 秒搜索），且论文中 Cosmos Policy 未跨入多指灵巧手（如 20-DoF）或高速动态接抛/移动全身控制测试；端侧 Jetson 量化延迟与真实 OOD 分布下对 π0.5 的泛化短板（89.3 vs 92.5）有待后续 2.5 代骨干与端侧版本检验。 [线索](https://arxiv.org/html/2601.16163v1)（关联：[《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)）

- [《英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型提速12倍》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%20VFlash%EF%BC%9AJim%20Fan%E5%AE%A3%E5%91%8A%E2%80%9CSystem-1%E8%A7%86%E8%A7%89%E6%96%B0%E6%97%B6%E4%BB%A3%E2%80%9D%EF%BD%9C%E6%A8%A1%E5%9E%8B%E6%8F%90%E9%80%9F12%E5%80%8D.md)：完成一手信源追溯与深度分诊：获取 NVIDIA LPR / GEAR 实验室发布的《VFlash: Fast, Accurate Visual Planning via Flash Primitive Decoding》28页完整技术报告 PDF 与官方项目页，核查 NVlabs/Eagle GitHub 仓库开源状态；围绕用户关于“12倍视觉规划解码加速机制及与 VLA/VLM 对比”的提问完成逐页逐表拆解（明确 12x 解码加速 vs 5.1x 全流水线加速口径、对比 Qwen-Drive-1.0 与 Fast-dDrive 的端到端优势、以及免逐 token 验证整块接受+边界/位置对齐+537M 双向草稿器直接拟合真实几何标注超越 AR 底座 42.6% 的四大机制）；登记 NVIDIA GEAR Lab、NVIDIA LPR Lab、NVlabs、Jim Fan、Yu-Cheng Chou、Zhiding Yu 6 个发布主体入口并完成向上分组。
- [《Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning》](../../blogs/Cosmos%20Policy_%20Fine-Tuning%20Video%20Models%20for%20Visuomotor%20Control%20and%20Planning.md)：NVIDIA × Stanford University 于 2026-01-22 发布 Cosmos Policy（arXiv:2601.16163v1），验证了无需魔改视频扩散模型结构、仅凭隐空间帧注入（Latent Frame Injection）即可把 2B 预训练视频模型 Cosmos-Predict2-2B-Video2World 单阶段微调为兼具「动作策略 + 世界模型 + 价值函数」的统一具身策略。实证层面，在 LIBERO（6,000 次试验）达 98.5%、RoboCasa 仅用 50 条人类示范/任务达 67.1%（超越 300 条示范的 GR00T-N1.5 与 FLARE）、ALOHA 双臂真机 101 次试验全集平均 93.6 分（领先 π0.5 的 88.6 分），并在 648 条回放微调后靠 Best-of-8 模型规划再涨 12.5 分；关键局限在于全参数微调高算力门槛（LIBERO 需 64× H100 跑 48 小时）、串行 chunk 间推理停顿（单 H100 0.95 秒/规划 8× H100 4.9 秒）、ALOHA OOD 分布下略逊 π0.5（89.3 vs 92.5），以及权重受限于 NSCLv1 非商用协议。
