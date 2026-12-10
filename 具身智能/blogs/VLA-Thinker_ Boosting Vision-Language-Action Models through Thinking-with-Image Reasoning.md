---
title: "VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning"
type: blog_digest
sector: "具身智能"
source: "arXiv:2603.14523 · VLA-Thinker (UCF / NVIDIA Research)"
published_at: "2026-03-15"
raw_sha256: "9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f"
material_version: "digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f@1"
origin_url: "https://arxiv.org/abs/2603.14523v1"
trigger_source: "Yunhao Ge"
trigger_url: "https://arxiv.org/abs/2603.14523v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9609
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "VLA-Thinker (OpenVLA-OFT + ZOOM-IN CoT)", "entity": "University of Central Florida / NVIDIA Research", "mechanism": "在 OpenVLA-OFT（LLaMA2-7B + 并行连续/块解码）上引入动态 ZOOM-IN 工具调用，使文本推理与局部视觉重采样在单次轨迹内交错执行，并按夹爪开合切分关键帧。", "metric_or_tradeoff": "LIBERO 四套件均分 97.5%（Long 96.9%、Spatial 98.7%），但单视角推理耗时较 OpenVLA-OFT 增加 19%，且尚未做真机验证。", "source_url": "https://arxiv.org/html/2603.14523v1"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Qwen3-VL-30B-A3B CoT Synthesis + GRPO", "entity": "University of Central Florida", "mechanism": "先用 Qwen3-VL-30B-A3B-Instruct 对夹爪转换关键帧合成 48.9 万条视觉 CoT 数据做 SFT 冷启动，再以稀疏成功率奖励与格式正则驱动 GRPO 在线对齐完整推理—动作轨迹。", "metric_or_tradeoff": "SFT 冷启动将均分从 91.0% 提至 95.0%，GRPO 再提至 97.5% 并压缩冗余工具长度；跳过 SFT 直接 GRPO 会跌至 88.2%。", "source_url": "https://arxiv.org/html/2603.14523v1"}]
---

<a id="digest-9e4ce44575e91491"></a>
# VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning

2026-03-15 · arXiv:2603.14523 · VLA-Thinker (UCF / NVIDIA Research) · 有来源缺口

[本地原件归档](../../../raw/9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f) · 固定材料版本 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f@1` · [一手原站](https://arxiv.org/abs/2603.14523v1)

## 深度拆解与复核

- ==核心定义==：VLA-Thinker 是一套面向具身操作任务的图像协同推理（Thinking-with-Image Reasoning）框架，将视觉感知建模为推理链中可按需动态调用的显式工具动作（当前实例化为 `ZOOM-IN` 局部放大），通过「视觉思维链冷启动监督微调 + 基于组相对策略优化（GRPO）的轨迹级强化学习」两阶段训练，把传统单次静态视觉编码改写为感知—推理—动作交替闭环的 Multimodal Embodied Chain-of-Thought。
- 背景与归属：论文（[arXiv:2603.14523v1](https://arxiv.org/abs/2603.14523v1)，2026-03-15 提交）由中佛罗里达大学（University of Central Florida）[Chaoyang Wang](../entities/people/Chaoyang%20Wang.md)、[Wenrui Bao](../entities/people/Wenrui%20Bao.md)、[Yu Tian](../entities/people/Yu%20Tian.md)、Yogesh S. Rawat 与通讯作者 [Yuzhang Shang](../entities/people/Yuzhang%20Shang.md)，联合维尔茨堡大学 [Sicheng Gao](../entities/people/Sicheng%20Gao.md)、南加州大学（[University of Southern California](../entities/labs/University%20of%20Southern%20California.md)）[Bingxin Xu](../entities/people/Bingxin%20Xu.md) 及 [NVIDIA](../entities/companies/NVIDIA.md) Research [Yunhao Ge](../entities/people/Yunhao%20Ge.md)（按本库时态本体边界：该论文署名机构为 NVIDIA Research，其后续已出任 Dream Labs 联合创始人兼 CTO）共同发表；实验以开源 `OpenVLA-OFT`（基于 `LLaMA2-7B`）为底座并在 8 张 NVIDIA H100 上训练完成。
- 核心实证与边界：在 `LIBERO` 四套件平均成功率达 97.5%（较单视角无腕部相机复现的 `OpenVLA-OFT` 基线 91.0% 提升 +6.5%，长程套件 `LIBERO-Long` 提升 +10.4% 至 96.9%），在双臂域随机化仿真基准 `RoboTwin 2.0` 的 12 项分层任务上短/中/长程平均成功率分别为 62.3% / 70.7% / 64.6%。实验边界在于：① 全文仅在 `LIBERO` 与 `RoboTwin 2.0` 仿真环境评测，无任何真机机械臂实验与 Sim-to-Real 验证；② 仅验证了单一 `ZOOM-IN` 裁切工具；③ 自回归推理使 H100 单步执行耗时较 `OpenVLA-OFT` 增加 19%；④ 项目主页列出的 GitHub 仓库（`https://github.com/CYWang735/VLAThinker`）截至 2026-12-03 返回 HTTP 404，仅 HuggingFace（[VLA-Thinker Org](https://huggingface.co/VLA-Thinker)）于 2026-03-20 上线了 `VLA-Thinker-SFT`、`VLA-Thinker-7B` 模型与 `Libero-cot`、`Robotwin2.0-cot` 两个数据集。
- 口径与利益：本研究属于高校与企业研究院联合发表的学术预印本，无商业融资或硬件销售利益绑定；但论文将主要增益对照对象锁定在作者自建的单视角简化版 `OpenVLA-OFT`（去掉了原版腕部相机输入，且在 `LIBERO` 上剔除了本体感觉状态），读者须结合原版多视角基线指标综合判断。

### 一、机制拆解：从静态视觉编码到可调用 `ZOOM-IN` 的交错推理

![原论文 p.2 · Figure 1. Comparison between text-based CoT Reasoning (left) and Thinking-with-Image…](assets/auto_pdf_9e4ce445_fig1.png)

| 模块维度 | 论文技术方案与超参配置 | 本工作台工程核查 |
| :--- | :--- | :--- |
| 状态—工具—动作轨迹 | 定义迭代轨迹 $\tau = \{T_1, C_1, V_1, \dots, T_k, A_k\}$：$T_k$ 为文本推理假设，$C_k$ 触发视觉工具调用并返回局部图像 $V_k$，$A_k$ 为最终环境执行动作；目前仅启用 `ZOOM-IN` 单个工具 | ⚠️ 本工作台核查：单目第三视角画面在遮挡或小物体抓取时可通过局部放大补盲，但静态裁切无法替代腕部相机的视角视差（parallax）与深度接触信息 |
| 底座与输入裁剪 | 基于公开 `OpenVLA-OFT` 权重初始化（视觉编码器 + `LLaMA2-7B` + Action Chunking 与并行解码），仅用单视角 RGB（`RoboTwin 2.0` 保留本体感觉状态，`LIBERO` 不含本体感觉状态），省略原版腕部相机以提升在线 RL 采样吞吐 | ⚠️ 本工作台核查（口径差异）：原论文 [Robot Policies 导读](Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md) 记载 Stanford 原版 `OpenVLA-OFT`（含腕部相机）在 `LIBERO` 均分为 97.1%，而本文单视角基线为 91.0%，+6.5% 增幅中一部分源于用主动裁切弥补腕部视角缺失 |
| SFT 冷启动阶段 | 利用夹爪状态变化识别语义关键帧，由 `Qwen3-VL-30B-A3B-Instruct` 合成含工具调用的视觉 Chain-of-Thought（非关键帧合成纯文本 CoT），经格式校验与时序一致性过滤生成 273,465 条 `LIBERO` 关键帧与 215,784 条 `RoboTwin 2.0` 关键帧；混合注意力掩码下以 batch size 64、lr 1e-5（`AdamW`）训练 100k 步（CoT token 自回归、动作 token 双向监督） | ✅ 本工作台核查：纯靠人工标注 48.9 万条轨迹级推理链不可行，用大模型基于夹爪开合状态自动切分子任务并做 schema 约束，是低成本激活 `<think></think><tool></tool>` 格式先验的实用工程路径 |
| GRPO 轨迹级强化学习 | 采样一组 $M$ 条轨迹，以稀疏结果奖励 $R(\tau)=\alpha_s I_{\text{success}}+\alpha_f I_{\text{format}}$ 计算组内相对优势（无独立 Critic 价值网络，参考 DeepSeek R1）；mini-batch 128、lr 2e-6、低/高 clip 比率 0.2 / 0.28 并施加对 SFT 参考模型的 KL 惩罚；在 8 张 NVIDIA H100 上全程训练约 3 天，推理采用 greedy decoding | ✅ 本工作台核查：Fig. 3 显示 RL 阶段任务成功率奖励从约 0.82 稳步升至约 0.96，同时平均响应长度下降——说明 GRPO 的核心作用不在增加推理步数，而在裁剪 SFT 阶段学到的冗余工具调用 |

### 二、核心基准数据与消融结果核查

![原论文 p.4 · Figure 2. The upper panel illustrates the main process of our proposed Thinking-with…](assets/auto_pdf_9e4ce445_fig2.png)

1. `LIBERO` 四套件成功率（Table 2，每项任务 50 个随机初始条件）：
   - `VLA-Thinker`：Spatial 98.7%（+7.1）、Object 99.0%（+3.7）、Goal 95.2%（+4.6）、Long 96.9%（+10.4）、总均分 97.5%（+6.5 vs `OpenVLA-OFT` 91.0%）。
   - 横向对照同表基线：`UnifiedVLA` 95.5%、`UniVLA` 95.2%、`PD-VLA` 94.7%、$\pi_0$ 94.2%、`GR00T N1` 93.9%、`GraspVLA` 89.1%、`SmolVLA` 88.8%、`4D-VLA` 88.6%、`NORA` 87.9%、`MolmoAct` 86.6%、`VLA-OS` 85.6%、$\pi_0$-FAST 85.5%、`ThinkAct` 84.4%、`WorldVLA` 81.8%、`CoT-VLA` 81.1%、`Seer` 78.7%、`SpatialVLA` 78.1%、`OpenVLA` 76.5%、`TraceVLA` 74.8%、`Diffusion Policy` 72.4%、`FlowVLA` 88.1%。
   - ⚠️ 本工作台核查：`LIBERO-Goal` 子项中 `VLA-Thinker`（95.2%）略低于同表中的 $\pi_0$（95.8%）与 `UniVLA`（95.6%），优势主要集中在对空间定位和长程记忆更敏感的 Spatial（98.7%）与 Long（96.9%）。
2. `RoboTwin 2.0` 双臂域随机化基准（Table 3，从 50 项任务中抽取 12 项分层评测，每项 100 次测试）：
   - 短程（4 项，112–130 步，均值 121 步）：`VLA-Thinker` 62.3%（`lift_pot` 64.8%、`beat_block_hammer` 82.5%、`pick_dual_bottles` 65.4%、`place_phone_stand` 36.6%），领先 `DeepThinkVLA`（55.0%）、$\pi_0$（45.5%）、$\pi_0$-FAST（27.3%）、`RDT`（24.5%）与 `OpenVLA-OFT`（21.3%）。
   - 中程（4 项，151–223 步，均值 176 步）：`VLA-Thinker` 70.7%（`move_can_pot` 61.0%、`place_a2b_left` 39.1%、`place_empty_cup` 92.7%、`handover_mic` 89.9%），高于 `DeepThinkVLA` 65.3% 与 $\pi_0$ 58.8%（注：Handover Mic 单项 $\pi_0$ 96.0%、RDT 95.0% 高于 `VLA-Thinker` 89.9%）。
   - 长程与超长程（4 项，283–637 步）：`VLA-Thinker` 64.6%（`handover_block` 52.8%、`stack_bowls_two` 71.1%、`blocks_rank_rgb` 79.3%、`put_bottles_dustbin` 55.4%），高于 `DeepThinkVLA` 57.8%、`OpenVLA-OFT` 46.5% 与 $\pi_0$ 43.3%。
3. 训练阶段消融（Table 4，`LIBERO`）：
   - `OpenVLA-OFT` 基线 91.0% → 仅 SFT 冷启动（`VLA-Thinker-SFT`）95.0%（Spatial 95.9% / Object 96.7% / Goal 93.4% / Long 94.0%）→ 跳过 SFT 直接做 GRPO（`VLA-Thinker-GRPO`）反降至 88.2%（90.6% / 88.5% / 87.2% / 86.7%）→ 两阶段联合（`VLA-Thinker`）达 97.5%。
   - ✅ 本工作台核查：两阶段不可或缺的实证清晰成立——稀疏二值奖励下无 SFT 先验的纯 RL 会发生格式与工具策略崩溃，SFT 贡献了 +4.0% 的主要涨幅，GRPO 进一步贡献 +2.5% 并压缩了无效推理长度。
- 本工作台核查：本工作台直接穿透 [arXiv:2603.14523v1 HTML 全文](https://arxiv.org/html/2603.14523v1)、[项目主页](https://cywang735.github.io/VLA-Thinker/)、[HuggingFace 组织页](https://huggingface.co/VLA-Thinker) 与 GitHub API，核实全部 8 位作者机构、Table 1–4 原始指标、超参及开源交付状态；发现 `VLA-Thinker-SFT` / `VLA-Thinker-7B` 权重与两套 CoT 数据集已于 2026-03-20 上传至 HuggingFace，但项目页所链 GitHub 代码库 `CYWang735/VLAThinker` 返回 404，存在训练与评测脚本不可直接拉取的复现缺口。
- 跨主体与同业对照：对照库内已拆解的 [Robot Policies 脉络](Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md) 与 [VLA 演进：从 RT1 到 MolMoAct2](VLA%E7%AE%80%E5%8F%B2%EF%BC%9A%E4%BB%8ERT1%E5%88%B0MolMoAct2.md)，以及论文关联的 `Open X-Embodiment`、`SayCan`、`Gato`、`RT-1`、`PaLM-E`、`Octo`、`Helix`、`ECoT`、`RoboBrain`、`Robix`、`Robot-R1`、`Embodied-R1`、`VLA-RL` 与 `SimpleVLA-RL` 谱系，当前具身推理呈现两条分化路线——[Physical Intelligence](../entities/companies/Physical%20Intelligence.md)（$\pi_0$ / FAST）与 [Stanford University](../entities/labs/Stanford%20University.md) `OpenVLA-OFT` 侧重高频连续/压缩动作头（压低端侧延迟），`CoT-VLA` / `MolmoAct` 依赖静态子目标图像或深度 trace 预生成（单步延时长），而 `VLA-Thinker` 把 VLM 领域的「图像工具调用 + GRPO 自适应停止」引入 `LLaMA2-7B` 策略，证明了测试时按需缩放视觉注意力的可行性；但 19% 推理额外耗时在真机高频闭环（>=20 Hz）与接触密集任务下的实时稳定性仍缺乏物理验证。

### 观点与可反驳条件
- ==观点==：VLA-Thinker 的实质贡献在于用「SFT 激活视觉工具格式 + GRPO 裁剪冗余调用」证明了主动局部重采样可显著抬升单视角 VLA 在长程仿真任务上的成功率上限（`LIBERO-Long` +10.4%），但其在单视角裁剪设置与纯仿真环境下的胜出，尚不足以证明端到端交错推理在真机高频闭环中优于「腕部相机多视角连续策略 + 异步慢系统规划」架构。
- ==推翻条件==：若截至 2027-06-30 作者团队或独立第三方公开可复现仓库，在包含真机高频（>=20 Hz）精细操作与强遮挡接触任务的多视角真机基准上，实测单视角 `VLA-Thinker` 成功率持续高于配备腕部相机的 `OpenVLA-OFT` 或 $\pi_0$ 超过 5 个百分点且端到端控制延迟增幅控制在 20% 以内，则本工作台关于「主动裁切难替物理多视角且推理耗时限制高频真机部署」的保留判断将被推翻。

---

## 原文摘录与一手信源存证

> Abstract:Vision-Language-Action (VLA) models have shown promising capabilities for embodied intelligence, but most existing approaches rely on text-based chain-of-thought reasoning where visual inputs are treated as static context.
> — 原文摘录，文字段落 1；证据 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f-excerpt-3@1`

一手材料：

- VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning (Full Paper HTML) · University of Central Florida · NVIDIA Research · [原站](https://arxiv.org/html/2603.14523v1) · [主体档案：VLA-Thinker](../entities/companies/VLA-Thinker.md) / [主体档案：Bingxin Xu](../entities/people/Bingxin%20Xu.md) / [主体档案：Chaoyang Wang](../entities/people/Chaoyang%20Wang.md) · [本地原件](../../../raw/ca1987081b4419b047533a5c5b3ff333baa08d191928627e729b5859b02178d9)
  材料版本 `digest-material-ca1987081b4419b047533a5c5b3ff333baa08d191928627e729b5859b02178d9@1`；获取方式 `http_full_text`。
  > Enabling Vision–Language–Action (VLA) models to “think before acting” via Chain-of-Thought (CoT) reasoning has emerged as a promising direction for improving data efficiency and decision robustness in embodied intelligence. — 原文提取
  > To address these challenges, we propose VLA-Thinker, a thinking-with-image reasoning framework for embodied intelligence that aims to break away from text-based chain-of-thought reasoning by treating visual perception as an explicit component of the reasoning process. — 原文提取

归属与范围：已穿透 arXiv:2603.14523v1 全文、项目主页与 HuggingFace 模型/数据集仓库：VLA-Thinker 基于 OpenVLA-OFT (LLaMA2-7B) 构建动态 ZOOM-IN 交错视觉推理，经 Qwen3-VL-30B-A3B-Instruct 合成 48.9 万条关键帧 CoT 冷启动与 GRPO 在线 RL（8x H100），在 LIBERO 达 97.5%（Long 96.9%）、RoboTwin 2.0 达 62.3%/70.7%/64.6%；核查发现项目主页 GitHub 链接当前 404 且无真机测试。

来源缺口：

- `unavailable`：论文项目主页链接的 GitHub 代码仓库（https://github.com/CYWang735/VLAThinker）截至 2026-12-03 返回 HTTP 404 Not Found，训练与评测代码尚未公开可拉取；HuggingFace 已可访问 VLA-Thinker-SFT / VLA-Thinker-7B 模型与 CoT 数据集。 [线索](https://github.com/CYWang735/VLAThinker)
- `not_disclosed`：论文未披露真实物理机械臂实测数据（仅覆盖 LIBERO 与 RoboTwin 2.0 仿真基准），且未给出配备腕部双视角的完整 OpenVLA-OFT 在相同 SFT+GRPO 管线下的对照消融。 [线索](https://arxiv.org/html/2603.14523v1)

[返回赛道总览](../赛道总览.md#digest-9e4ce44575e91491) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
