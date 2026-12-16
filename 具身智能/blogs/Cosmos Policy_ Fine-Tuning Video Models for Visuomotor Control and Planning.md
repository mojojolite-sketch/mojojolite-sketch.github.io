---
title: "Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning"
type: blog_digest
sector: "具身智能"
source: "NVIDIA · Stanford University (arXiv:2601.16163)"
published_at: "2026-01-22"
raw_sha256: "88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150"
material_version: "digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150@1"
origin_url: "https://arxiv.org/html/2601.16163v1"
trigger_source: "Yunhao Ge"
trigger_url: "https://arxiv.org/abs/2601.16163v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9786
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Cosmos Policy (Cosmos-Predict2-2B Latent Injection)", "entity": "NVIDIA", "mechanism": "不改动 Cosmos-Predict2-2B 扩散 Transformer 结构，通过隐空间帧注入将归一化复制后的本体状态、动作块与价值标量直接写入 VAE 占位隐帧，单阶段联合训练策略、世界模型与价值函数。", "metric_or_tradeoff": "LIBERO 均分 98.5%、RoboCasa 仅用 50 条示范/任务达 67.1%、ALOHA 真机 93.6；但 10 步推理耗 0.95 秒且规划需 8× H100 4.9 秒，权重限非商用 NSCLv1。", "source_url": "https://arxiv.org/html/2601.16163v1"}]
---

<a id="digest-88ec9eecf87c6fe3"></a>
# Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning

2026-01-22 · NVIDIA · Stanford University (arXiv:2601.16163) · 有来源缺口

[本地原件归档](../../../raw/88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150) · 固定材料版本 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150@1` · [一手原站](https://arxiv.org/html/2601.16163v1) · [触发线索（Yunhao Ge）](https://arxiv.org/abs/2601.16163v1)

## 观点
- 观点：作为直接策略（无规划）时，Cosmos Policy 在 LIBERO 四套仿真基准（Franka Emika Panda 单臂，6,000 次试验，LIBERO-Spatial / LIBERO-Object / LIBERO-Goal / LIBERO-Long 即 LIBERO-10）取得 98.5% 平均成功率 SR（Object 100.0%、Long 97.6%）。
- 续前：在 RoboCasa 24 项厨房任务（Franka Emika Panda，3,600 次试验）仅用每任务 50 条人类示范（不依赖 MimicGen 1,000 条合成扩增）即取得 67.1% 成功率（超越使用 300 条示范的 FLARE 66.4% 与 GR00T-N1.5 64.1%。
- 续前：以及 UWM 60.8%、DP-VLA 57.3%、GR00T-N1 + DreamGen 57.6%、GR00T-N1 + DUST 58.5%），在真机双臂 ALOHA（185 条多任务示范、101 次评估）全集（ID+OOD）平均完成分达 93.6（对比 π0.5 为 88.6、OpenVLA-OFT+ 为 62.0）；
- 续前：叠加 648 条实机回放微调规划模型并启用 Best-of-8 树搜索后，在两项高难度任务上进一步提升 12.5 个百分点。
- 续前：关键边界在于：ALOHA 分布外（OOD）测试集上 Cosmos Policy（89.3）略低于 π0.5（92.5），25 Hz 实机运行中每执行 2 秒动作块须停顿 0.95 秒作 10 步去噪推理（Best-of-8 规划需 8 张 H100 并行 4.9 秒），全参数微调算力消耗较大（8 至 64 张 H100 跑 48 小时）。
- 续前：且开源模型权重受 NVIDIA One-Way Noncommercial License (NSCLv1) 约束不可商用。
- 定义：Cosmos Policy（arXiv:2601.16163，2026-01-22）是一种将预训练视频生成基础模型（NVIDIA Cosmos-Predict2-2B-Video2World）通过单阶段微调转化为统一机器人控制策略与规划器的方法——在不修改原视频扩散 Transformer 架构的前提下。
- 续前：利用隐空间帧注入（Latent Frame Injection）把机器人本体状态、动作块与未来状态价值直接编码为扩散序列中的隐空间帧，从而在同一套视频去噪目标下联合学出策略、世界模型与价值函数，解决过往视频策略依赖多阶段训练或外挂动作头导致的结构割裂问题。
- 背景与归属：论文由 [Moo Jin Kim](../entities/people/Moo%20Jin%20Kim.md)（第一与通讯作者，[Stanford University](../entities/labs/Stanford%20University.md) 博士生、OpenVLA 系列一作。
- 续前：工作完成于 NVIDIA 实习期间）与 [Yihuai Gao](../entities/people/Yihuai%20Gao.md)、[Tsung-Yi Lin](../entities/people/Tsung-Yi%20Lin.md)、[Yen-Chen Lin](../entities/people/Yen-Chen%20Lin.md)。
- 续前：[Yunhao Ge](../entities/people/Yunhao%20Ge.md)（论文发表时任职于 [NVIDIA](../entities/companies/NVIDIA.md)。
- 续前：后续联合创立 [Dream Labs](../entities/companies/Dream%20Labs.md)）、[Grace Lam](../entities/people/Grace%20Lam.md)、Percy Liang、[Shuran Song](../entities/people/Shuran%20Song.md)。
- 续前：[Ming-Yu Liu](../entities/people/Ming-Yu%20Liu.md)（NVIDIA VP of Research）。
- 续前：[Chelsea Finn](../entities/people/Chelsea%20Finn.md)（[Physical Intelligence](../entities/companies/Physical%20Intelligence.md) 联合创始人、π0.5 共同作者）及 [Jinwei Gu](../entities/people/Jinwei%20Gu.md) 联合发表。
- 续前：代码托管于 [NVlabs/cosmos-policy](https://github.com/NVlabs/cosmos-policy)（[NVlabs](../entities/labs/NVlabs.md)）。
- 续前：研究主体与骨干底座均属于 NVIDIA Cosmos 生态，同时由两位核心 VLA 学者（Chelsea Finn 与 Moo Jin Kim）深度参与把关对比基准公平性（ALOHA 对比组统一匹配 8 张 H100 × 48 小时微调预算）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: We present Cosmos Policy, a state-of-the-art robot policy fine-tuned from t…](assets/auto_pdf_88ec9eec_fig1.webp)
![原论文 p.4 · Figure 2: The latent diffusion sequence of Cosmos Policy. We illustrate latent frame…](assets/auto_pdf_88ec9eec_fig2.webp)
![原论文 p.6 · Figure 3: Cosmos Policy in the ALOHA robot tasks. Cosmos Policy can successfully exec…](assets/auto_pdf_88ec9eec_fig3.webp)
![原论文 p.8 · Figure 4: Real-world ALOHA robot evaluation results. We evaluate state-of-the-art pol…](assets/auto_pdf_88ec9eec_fig4.webp)
![原论文 p.9 · Figure 5: Common failure modes of π0.5 and OpenVLA-OFT+ on two challenging ALOHA robo…](assets/auto_pdf_88ec9eec_fig5.webp)
![原论文 p.10 · Figure 7: Model-based planning results. We evaluate the base Cosmos Policy on challe…](assets/auto_pdf_88ec9eec_fig7.webp)
<!-- primary-visual-gallery:end -->

### 一、隐空间帧注入机制与三项关键工程改造

对照 [arXiv:2601.16163v1 HTML 全文](https://arxiv.org/html/2601.16163v1)第 3–4 节与附录 A.1–A.2，Cosmos Policy 能够零架构改动跑通连续高精度控制的关键落在以下四步：

- ✅ 隐空间帧注入（Latent Frame Injection）与多视角适配：原版 `Cosmos-Predict2-2B-Video2World` 使用 Wan2.1 时空 VAE（将 `(1+T)×H×W×3` 压缩为 `(1+T/4)×H'×W'×16`，其中首帧不做时间压缩），文本条件通过 T5-XXL 嵌入交叉注意力注入、噪声步 `σ` 通过自适应层归一化 AdaLN 注入。
- 续前：原生仅支持单目首帧 + 文本输入。作者在图像序列前端保留 1 帧全零占位（适配首帧不压缩对齐），将多视角相机图（如 ALOHA 顶视 + 左右腕视 224×224 RGB）各自复制 4 份填入序列以换取独立隐帧，再为本体状态 `s`、动作块 `a`、未来状态与以有限长 MDP 下 Monte Carlo 回报估计的未来价值 `V(s')` 插入全零占位图；
- 续前：VAE 编码后直接用归一化至 `[-1, +1]` 并空间平铺复制的张量覆写对应隐帧，构成 11 帧隐空间序列 `(s, a, s', V(s'))`。推理提取动作或价值时直接对生成隐体积内的重复副本求均值并反归一化，完全绕开 VAE 解码器，且仅预测 `t+K` 步结果状态，不生成中间视频帧以控制序列长度。
- ✅ EDM 噪声分布重塑（Appendix A.2.1）：原生 Cosmos-Predict2 采用 `ln(σ) ~ N(1.39, 1.2^2)` 对数正态噪声采样，权重过度集中在低噪声区间，导致高噪声起始去噪阶段的动作全局轨迹误差层层放大。
- 续前：作者在训练期改为混合分布（70% 原对数正态 + 30% `Uniform[1.0, 85.0]` 强化高噪声去噪），推理期将终末噪声下界从 `σ_min = 0.002` 抬高至 `σ_min = 4`（保持 `σ_max = 80`），避开极低噪声尾步的低信噪比抖动。
- ✅ 50/25/25 联合批训练与双模型规划（4.2–4.3 节）：不同于传统 VLAs（如 RT-2、OpenVLA、π0.5）依赖静态图文预训练或过往世界模型（Dyna、MBPO、TD-MPC、Dreamer 系列以及外挂 MPPI / 独立奖励模型的 SAILOR 与 Latent Policy Steering、以及 Unitree Unifolm-WMA-0）拆分为独立模块的路线。
- 续前：Cosmos Policy 基础训练阶段在同一扩散架构内将每批次 50% 样本从成功示范采样以训练带辅助目标的策略 `p(a, s', V(s') | s)`，25% 从含失败轨迹的全量回放集采样训练世界模型 `p(s', V(s') | s, a)`，25% 训练价值函数 `p(V(s') | s, a, s')`。
- 续前：进入规划阶段时，将收集到的 648 条实机回放数据（505 条基线评测旧轨迹 + 143 条夹链袋补采轨迹）按 90% 世界模型与价值函数（各 45%）+ 10% 策略的配比微调出独立「规划模型」，并遮蔽 `(s, a)` 让价值函数只依赖想象出的 `s'`（对照实验亦测试遮蔽 `s'` 直接预测 Q-value 的无模型 Q-function 变体 `Q(s,a)`）；
- 续前：推理时采用「双模型部署（Dual Deployment）」——原策略模型并行采样 8 个候选动作块（10 步去噪），规划模型对每个候选自回归想象 3 个未来状态（5 步去噪）× 5 个价值估计（5 步去噪），用「多数派均值（majority mean）」抗双峰离群点选优执行。

### ✅ 三大基准实测成绩与 OOD 细项反差（表 1–表 3）
- LIBERO 仿真（6,000 次试验，chunk `K=16`）：LIBERO-Spatial 98.1%、LIBERO-Object 100.0%、LIBERO-Goal 98.2%、LIBERO-Long 97.6%（总均分 98.5%）。
- 续前：高于 CogVLA 97.4%、OpenVLA-OFT 97.1%、[π0.5](%CF%800.5%20%28pi0.5%29_%20A%20Vision-Language-Action%20Model%20with%20Open-World%20Generalization%20%28arXiv_2504.16054%29.md) 96.9%、UniVLA 95.2%、π0 94.2%。
- 续前：Video Policy 94.0%（Long）、Dita 92.3%、UVA 90.0%（Long）与 Diffusion Policy 72.4%。
- RoboCasa 仿真（24 任务、3,600 次试验，含未见物体与 2 套未见厨房风格）：Cosmos Policy 仅用每任务 50 条人类遥操示范即达 67.1%。
- 续前：超越使用 300 条示范的 [GR00T-N1.5](GR00T%20N1%20%26%20N1.5_%20An%20Open%20Foundation%20Model%20for%20Generalist%20Humanoid%20Robots%20%28arXiv_2503.14734%29.md) + HAMLET（66.4%）、FLARE（66.4%）、Video Policy（66.0%）。
- 续前：GR00T-N1.5（64.1%）、π0（62.5%）、使用 1,000 条示范的 UWM（60.8%）、GR00T-N1 + DUST（58.5%）、GR00T-N1 + DreamGen（57.6%，300+10k 合成）、DP-VLA（57.3%，3,000 条）及使用 50 条示范的 UVA（50.0%）。
- ALOHA 真机双臂（ViperX 300 S、25 Hz、4 项任务共 185 条示范、101 次评估，按阶段 0–100 计分）：全集（ID+OOD）均分 Cosmos Policy 93.6 > π0.5 88.6 > π0 77.9 > OpenVLA-OFT+ 62.0 > Diffusion Policy 33.6。
- 续前：但按表 3 拆开分布内与分布外可见明显分化：分布内（ID）Cosmos Policy 以 96.3 大幅领先 π0.5 的 87.8（尤其毫米级「装糖进夹链袋」86.0 vs 56.0）；
- 续前：而在分布外（OOD）条件下 π0.5 反超至 92.5 vs Cosmos Policy 89.3（`put candies in bowl` 未见橙色小碗等场景下 π0.5 得 90.0，Cosmos Policy 跌至 74.0），反映静态图文 VLM 预训练在未见物体视觉泛化上仍具结构优势，而视频模型在多模态抓握精确度（avoiding OpenVLA-OFT+ 的两颗糖果间取均值塌缩）上更强。

### ✅ 消融实验定位真正有效变量（表 4–表 5）
- 视频预训练先验与辅助未来状态预测缺一不可：在 LIBERO 上去掉辅助损失降至 97.0%（-1.5%），从零随机初始化训练降至 94.6%（-3.9%，Long 任务暴跌至 88.6%），在 ALOHA 叠衬衫上从零训练从 99.5 跌至 80.8 且动作剧烈抖动被迫中止测试；
- 续前：在 RoboCasa（表 5）中，若把联合目标中的「未来状态 `s'` 与价值 `V(s')` 辅助预测」全部剥离，仅训练纯动作条件策略 `π(a|s)`，成功率会从 67.1% 断崖暴跌 22.7 个百分点至 44.4%——直接证明迫使视频模型同时预测未来状态 `s'` 是激活其物理时空先验的核心杠杆。
- 1 步去噪极速折衷可用：在 RoboCasa 上将推理去噪从 5 步压缩至 1 步，单 chunk 推理延迟从 0.61 秒骤降至 0.16 秒（提速近 4 倍），成功率仅微降 0.7 个百分点至 66.4%（仍与 FLARE / HAMLET 持平）。
- 模型规划优于无模型 Q 函数：在两项高难度 ALOHA 任务上，利用 648 条回放微调出的 `V(s')` 世界模型规划比直接策略平均高 12.5 分，且显著高于遮蔽未来状态图像直接预测 `Q(s,a)` 的无模型变体（避免有限回放样本下对高维状态动作的过拟合）。

### ⚠️ 工程延迟、算力成本与商用许可红线（核自 [GitHub README](https://raw.githubusercontent.com/NVlabs/cosmos-policy/main/README.md) 与 [Hugging Face 模型卡](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B/raw/main/README.md)）
- 本工作台核查：直接策略推理显存门槛极低（LIBERO 需 6.8 GB VRAM、RoboCasa 需 8.9 GB VRAM、ALOHA 需 6.0 GB VRAM，规划串行最低 10.0 GB VRAM），但直接策略单块延迟仍达 0.61 秒（5 步）至 0.95 秒（10 步），导致真机每执行 2 秒开环动作必须静止等待 0.95 秒。
- 续前：而 Best-of-8 模型规划需 8 张 H100 并行耗时 4.9 秒，明确无法胜任高速动态接抛或双足全身运控。微调训练方面，论文分别动用 64× H100 × 48h（LIBERO）、32× H100 × 48h（RoboCasa）与 8× H100 × 48h（ALOHA）全参数更新 2B 底座。
- 续前：更为关键的是，虽然 `NVlabs/cosmos-policy` 代码库采用 Apache-2.0，但 Hugging Face 公开的 4 套模型权重全部绑定 NVIDIA One-Way Noncommercial License (NSCLv1)，明确禁止任何商业用途。

### 三、横向架构对比（视频驱动 WAM vs 传统 VLA）

- 跨主体与同业对照：将 Cosmos Policy 与 NVIDIA 后续演进的。
- 续前：[GR00T 2](GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md)（2026-11）。
- 续前：同期 VLA 代表 [π0.5](%CF%800.5%20%28pi0.5%29_%20A%20Vision-Language-Action%20Model%20with%20Open-World%20Generalization%20%28arXiv_2504.16054%29.md) 及独立世界模型规划代表 FLARE 对照如下：

| 对照维度 | Cosmos Policy (本文 · 2026-01) | [GR00T 2 / Turbo](GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md) (NVIDIA GEAR · 2026-11) | [π0.5](%CF%800.5%20%28pi0.5%29_%20A%20Vision-Language-Action%20Model%20with%20Open-World%20Generalization%20%28arXiv_2504.16054%29.md) (Physical Intelligence · 2025-04) | FLARE (NVIDIA 等 · 2025-05) |
| :--- | :--- | :--- | :--- | :--- |
| 预训练骨干与先验来源 | Cosmos-Predict2-2B (Wan2.1 VAE 视频生成) | Cosmos-Predict2.5-2B (Wan2.2 VAE + 40.27万h人类视频) | 3B 级 VLM (静态图文语义 + 跨本体 VLA 预训练) | 视觉—语言—动作底座 + 隐式未来特征头 |
| 动作与世界模型融合方式 | 零改架构隐帧注入，单阶段联合去噪 `(s,a,s',V)` | 统一序列掩码流匹配 (X-Adapt + DreamDojo/Zero 演进) | 独立流匹配动作专家 (Action Expert) | 外挂可学习未来 token 预测隐式特征 |
| 核心强项与代表分值 | RoboCasa 50 示范达 67.1%；ALOHA 全集 93.6；ID 毫米级抓取强 | 端侧 Jetson Thor 124 ms 闭环，打通大规模人类无标签视频 | ALOHA OOD 均分 92.5 反超本文 (89.3)，语义/新物体泛化强 | RoboCasa 300 示范 66.4% |
| 关键短板与许可约束 | 开环 chunk 停顿 0.95 s；OOD 弱于 π0.5；权重限非商用 NSCLv1 | 依赖重度预筛选可学任务池；核心代码与权重待完全释放 | 高精度多模态抓握易塌缩（夹链袋 61.5 vs 本文 85.4） | 需额外设计未来特征对齐与多阶段训练 |

### 观点与可反驳条件

- 观点：Cosmos Policy 是视频世界模型迈向统一机器人策略（WAM）进程中工程简洁度最高的转折点——它通过「隐空间帧覆写 + 高噪声混合调度 + 强制未来状态辅助监督」三项轻量设计，证明 2B 视频扩散底座不必经历多阶段训练或外挂逆动力学模块，就能在少样本（RoboCasa 50 条）与毫米级高精度真机任务上超越经过海量动作预训练的 π0.5 与 OpenVLA-OFT+；
- 续前：但它同时暴露了早期视频策略的两个硬天花板：其一为跨帧扩散去噪带来的动作块停顿（0.95 秒）与规划高昂算力（8× H100 4.9 秒）限制了高频动态部署，其二为静态语义与未见物体 OOD 泛化仍略逊于 VLM 底座 VLA（89.3 vs 92.5）。
- 续前：这也直接解释了为何 NVIDIA 后续在 2026-11 的 GR00T 2 中必须引入 Wan 2.2 压缩与 40 万小时人类视频重构端侧 124 ms 闭环。
- 推翻条件：若截至 2027-06-30，基于纯视频扩散隐帧注入范式（无 VLM 语义预训练底座、且不依赖外挂流匹配动作专家）的公开策略在 1 步去噪/端侧单卡（如 Jetson Thor）下将实机推理延迟压低至 150 ms 以内且在多物体未见 OOD 基准上连续超越同量级 VLM-VLA 基线 5 个百分点以上。
- 续前：同时 NVIDIA 开放基于 Cosmos-Predict2/2.5 商用级机器人策略权重（解除 NSCLv1 限制），则本文关于「视频隐帧策略在端侧实时性与 OOD 语义泛化上需混合 VLM/高速流匹配重构」的判断应予修正。

---

## 原文摘录与一手信源存证

> Abstract:Recent video generation models demonstrate remarkable ability to capture complex physical interactions and scene evolution over time.
> — 原文摘录，文字段落 1；证据 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150-excerpt-2@1`

一手材料：

- Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning (arXiv:2601.16163v1) · NVIDIA · Stanford University · [原站](https://arxiv.org/html/2601.16163v1) · [主体档案：NVlabs](../entities/labs/NVlabs.md) / [主体档案：Moo Jin Kim](../entities/people/Moo%20Jin%20Kim.md) · [本地原件](../../../raw/5cd4e6ef84f6b100c7ab0ac33be0d0fb4dedbb88abc6a125114ef15da7019752)
  材料版本 `digest-material-5cd4e6ef84f6b100c7ab0ac33be0d0fb4dedbb88abc6a125114ef15da7019752@1`；获取方式 `http_full_text`。
  > Recent video generation models demonstrate remarkable ability to capture complex physical interactions and scene evolution over time. — 原文提取
  > We present Cosmos Policy, a state-of-the-art robot policy fine-tuned from the NVIDIA Cosmos-Predict2-2B video foundation model. — 原文提取
- NVlabs/cosmos-policy Official GitHub Repository · NVlabs (NVIDIA Research) · [原站](https://raw.githubusercontent.com/NVlabs/cosmos-policy/main/README.md) · [主体档案：NVlabs](../entities/labs/NVlabs.md) · [本地原件](../../../raw/3588649aa825506930f14fbc78daf23ea579dbb87f1c822e50817251484cb99f)
  材料版本 `digest-material-3588649aa825506930f14fbc78daf23ea579dbb87f1c822e50817251484cb99f@1`；获取方式 `notebooklm_indexed_text`。
  > Training: \* Generally, it is recommended to have at least 1 node of 8 80GB GPUs. — 原文提取
  > First, set up a Docker container following the instructions in SETUP.md. — 原文提取
- nvidia/Cosmos-Policy-ALOHA-Predict2-2B Model Card · NVIDIA · [原站](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B/raw/main/README.md) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/8537c3c114ed433aa5e68e407be04c222e0d0a65d7748328a1b8acd49edf9abe)
  材料版本 `digest-material-8537c3c114ed433aa5e68e407be04c222e0d0a65d7748328a1b8acd49edf9abe@1`；获取方式 `http_full_text`。
  > Cosmos-Policy-ALOHA-Predict2-2B is a 2B-parameter bimanual robot manipulation policy model fine-tuned from the \[NVIDIA Cosmos-Predict2-2B-Video2World\](https://huggingface.co/nvidia/Cosmos-Predict2-2B-Video2World) video foundation model. — 原文提取
  > This model is for research and development only. — 原文提取

归属与范围：NVIDIA × Stanford University 于 2026-01-22 发布 Cosmos Policy（arXiv:2601.16163v1），验证了无需魔改视频扩散模型结构、仅凭隐空间帧注入（Latent Frame Injection）即可把 2B 预训练视频模型 Cosmos-Predict2-2B-Video2World 单阶段微调为兼具「动作策略 + 世界模型 + 价值函数」的统一具身策略。实证层面，在 LIBERO（6,000 次试验）达 98.5%、RoboCasa 仅用 50 条人类示范/任务达 67.1%（超越 300 条示范的 GR00T-N1.5 与 FLARE）、ALOHA 双臂真机 101 次试验全集平均 93.6 分（领先 π0.5 的 88.6 分），并在 648 条回放微调后靠 Best-of-8 模型规划再涨 12.5 分；关键局限在于全参数微调高算力门槛（LIBERO 需 64× H100 跑 48 小时）、串行 chunk 间推理停顿（单 H100 0.95 秒/规划 8× H100 4.9 秒）、ALOHA OOD 分布下略逊 π0.5（89.3 vs 92.5），以及权重受限于 NSCLv1 非商用协议。

来源缺口：

- `not_disclosed`：模型权重虽已公开于 Hugging Face，但受 NVIDIA One-Way Noncommercial License (NSCLv1) 约束严禁用于商业场景，商用需另行向 cosmos-license@nvidia.com 申请定制授权。 [线索](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B)
- `pending_verification`：ALOHA 真机 101 次评估全部在静态桌面双臂 25 Hz 节拍下执行（每次动作块 2 秒对应 0.95 秒停顿推理，规划模式需 8 张 H100 并行 4.9 秒搜索），且论文中 Cosmos Policy 未跨入多指灵巧手（如 20-DoF）或高速动态接抛/移动全身控制测试；端侧 Jetson 量化延迟与真实 OOD 分布下对 π0.5 的泛化短板（89.3 vs 92.5）有待后续 2.5 代骨干与端侧版本检验。 [线索](https://arxiv.org/html/2601.16163v1)

[返回赛道总览](../赛道总览.md#digest-88ec9eecf87c6fe3) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
