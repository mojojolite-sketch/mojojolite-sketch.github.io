---
title: "SuperMimic（UC Berkeley BAIR / CoRL 2026）：单个可微世界模型将人形全身控制算力降低超 1,000 倍"
type: blog_digest
sector: "具身智能"
source: "BAIR (UC Berkeley) · SuperMimic (arXiv:2610.28480)"
published_at: "2026-10-20"
raw_sha256: "86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207"
material_version: "digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207@1"
origin_url: "https://arxiv.org/abs/2610.28480"
trigger_source: "BAIR"
trigger_url: "https://arxiv.org/abs/2610.28480"
trigger_title: "SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9686
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "SuperMimic", "entity": "BAIR", "mechanism": "用单个在线同步更新的确定性可微世界模型（MLP 2048×3，k=8 步自回归）对 H=32 步想象轨迹执行 BPTT 获取一阶策略梯度，辅以软存活权重与 GAE Critic 自举。", "metric_or_tradeoff": "1 张 H100 训练 3 小时（3 GPU-h）超越 128 张 L40 训 7 天的 SONIC（算力降 >1,000 倍）；确定性模型难拟合瞬态碰撞跃变。", "source_url": "https://arxiv.org/abs/2610.28480"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "SuperMimic Whole-Body Controller", "entity": "BAIR", "mechanism": "Motion Encoder 读取 K=10 未来帧输出 32 维潜变量，由 Shared Decoder 在 50 Hz 控制下输出全身关节动作并零样本部署至 Unitree G1。", "metric_or_tradeoff": "2 卡 H100 训 9.8 小时在 129,514 段动捕库达 0 失败并跑通空翻与侧滚，但限平地无物体交互且 129K 为训练集覆盖评测。", "source_url": "https://arxiv.org/abs/2610.28480"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "SuperMimic Dyna Loop (MuJoCo Warp)", "entity": "BAIR", "mechanism": "在 MuJoCo Warp（单卡 4,096 并行环境，50 Hz）按基于回报的重置采样（40% 聚焦低分难点）收集轨迹进池，并向世界模型输入域随机化参数以解耦随机源。", "metric_or_tradeoff": "在 2k–16k 批大小下想象推演比 MuJoCo Warp 快 10 倍以上，达最优回报所需想象步数较 PPO-WM 降约 64 倍。", "source_url": "https://arxiv.org/abs/2610.28480"}]
---

<a id="digest-86303046c579baa2"></a>
# SuperMimic（UC Berkeley BAIR / CoRL 2026）：单个可微世界模型将人形全身控制算力降低超 1,000 倍

2026-10-20 · BAIR (UC Berkeley) · SuperMimic (arXiv:2610.28480) · 有来源缺口

[本地原件归档](../../../raw/86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207) · 固定材料版本 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207@1` · [一手原站](https://arxiv.org/abs/2610.28480)

## 观点

- 观点：UC Berkeley BAIR 提出的 SuperMimic 以单个可微世界模型摊销共享刚体动力学，1 张 H100 训 3 小时即超越 128 张 L40 训 7 天的 SONIC，==将 GPU 小时压低超 1,000 倍（实测约 7,200 倍），但扣除硬件与数据子集口径后，0 失败仍属训练集覆盖率==。
- 定义：面向人形机器人的 MBRL 全身动作跟踪框架，通过对短时域想象轨迹做 BPTT 替代无模型 PPO。
- 背景与归属：arXiv:2610.28480（CoRL 2026），Qiayuan Liao、Pieter Abbeel、Koushil Sreenath 等出品；获 Komatsu、Apple、RAI 与 Lambda 赞助。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: A learned differentiable world model trains a humanoid whole-body controlle…](assets/auto_pdf_86303046_fig1.webp)
![原论文 p.4 · Figure 2: SuperMimic training loop. (1) The current policy πθ collects transitions in…](assets/auto_pdf_86303046_fig2.webp)
![原论文 p.7 · Figure 3: SuperMimic surpasses SONIC’s tracking return with far fewer GPU-hours. (a)…](assets/auto_pdf_86303046_fig3.webp)
![原论文 p.7 · Figure 4: In controlled comparisons, SuperMimic reaches a higher return sooner than P…](assets/auto_pdf_86303046_fig4.webp)
![原论文 p.8 · Figure 5: Imagined rollouts are fast and differentiable. (a) On an H100, over the bat…](assets/auto_pdf_86303046_fig5.webp)
![原论文 p.9 · Figure 6: One general motion tracker, trained through the learned world model, transf…](assets/auto_pdf_86303046_fig6.webp)
![原论文 p.9 · Figure 7: The policy with the RL-trained velocity encoder tracks step commands more a…](assets/auto_pdf_86303046_fig7.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与 Dyna-BPTT 三阶段工程机制

以 SONIC 为代表的传统大规模动作跟踪完全依赖仿真器内无模型 PPO 试错，每增加新动作都需重新承受高方差策略梯度采样，最终演化为动辄两万 GPU 小时的算力堆砌。SuperMimic 将共享人形刚体动力学从策略优化中剥离，在总计 320,000 次迭代（更新数据比 0.4）中交替执行三步闭环：

1. 高难动作倾斜采样：策略在 MuJoCo Warp（50 Hz 控制步长，含 4 个 5 ms 子步）注入高斯噪声收集轨迹，写入每环境 1,000 步固定容量回放池，并采用回报驱动重置（50% 均匀采样、40% 偏向低回报片段的 softmax 采样、10% 历史权重采样）集中攻克高动态失败片段。
2. 非光滑接触兼容的世界模型：用 3 层 2048 宽确定性 MLP 拟合 8 步自回归状态转移、奖励、无噪声本体观测与可微终止概率，条件输入每回合随机化上下文（摩擦系数 0.3–1.2、关节校准偏置、躯干质心偏移），绕过物理引擎本身不可微的碰撞约束。
3. 批评家截断想象反向传播：冻结世界模型，在 H=32 步想象展开上对策略执行 BPTT 获取一阶解析梯度，并由基于 GAE（γ=0.99，λ=0.95）训练的批评家网络自举估计 H 步后的长期价值。消融表明，去掉批评家后策略在 0.5–4 m/s 速度扰动下持续踉跄并在 4 m/s 跌倒，保留批评家则能在 0.5–2.4 s 内恢复稳定。

## 算力压缩对照与三项量化来源

在 BONES-SEED 公开动捕库（原始 142,220 段经名称与 MuJoCo 运动学过滤留存 129,514 段，总长 264.56 小时）上，SuperMimic 与 SONIC 的实测对照如下：

| 对比维度 | SONIC（发布检查点） | SuperMimic（1× H100） | SuperMimic（2× H100） |
| --- | --- | --- | --- |
| 优化范式 | 仿真器内无模型 PPO | 可微世界模型 BPTT | 可微世界模型 BPTT |
| 硬件与耗时 | 128× NVIDIA L40 × 168 h | 1× NVIDIA H100 × 3 h | 2× NVIDIA H100 × 9.8 h |
| 总 GPU 小时 | 约 21,000 GPU-h | 3 GPU-h（降幅约 7,200 倍） | 19.6 GPU-h |
| 训练数据规模 | 611 小时动捕库 | 264.56 小时（BONES-SEED） | 264.56 小时（BONES-SEED） |
| 归一化回报 / 失败数 | 0.90 / 179 败（含全部 44 空翻、22 侧滚） | >0.90 / 25 败（空翻 1 败、侧滚 2 败） | 高于单卡 / 0 败（129,514 段全过） |

超 1,000 倍 GPU 小时压缩可拆解为三项独立机制贡献：
- 动力学跨动作摊销：数据规模从 1 小时增至 264 小时（264 倍）时，世界模型 8 步归一化状态误差始终锁定在 0.007–0.011，达标所需 GPU 小时增长极平缓。
- 想象推理吞吐跃迁：在 2k–16k 并行环境规模下，TF32 世界模型步进速度超 MuJoCo Warp 10 倍以上；推至 64k 并行环境时吞吐优势扩至 62 倍。
- 解析梯度样本效率：在 LAFAN1 跑跳同构世界模型对比中，SuperMimic 达成 PPO-WM 最佳回报所需想象步数减少约 64 倍；在完整 LAFAN1（40 段、2.45 小时）上，单卡 1.2 小时达 0.82 评估回报，优于 8 卡 PPO-Sim 训 18 小时的 0.72。

## 真机迁移、下游扩展与口径核查边界

单套通用策略可零样本部署到真机 Unitree G1，复现跨步跳、大面积躯干触地侧滚翻、90 度与原地 360 度空翻。在下游速度控制扩展测试中，复用共享世界模型与解码器训练的 RL 编码器在 672 组三平面阶跃响应中有 650 组稳态误差更低（中位相对误差 0.16 对比蒸馏基线 0.49），而蒸馏基线在 7 组 >=2.8 rad/s 急转弯中全部跌倒。

落地与复核需盯紧三项物理及口径边界：
- 硬件与数据分母校准：SONIC 使用 128 张 L40 训 611 小时数据，SuperMimic 用 1 张 H100（Tensor Core 峰值约 L40 的 5.5 倍）训 264.56 小时子集；折算硬件与数据差异后，纯算法级净效率增益仍稳超百倍。
- 训练集覆盖率与场景局限：129,514 段 0 失败衡量的是训练集覆盖率，尚未证明未见动作零样本泛化；世界模型完全基于平地仿真数据拟合，未引入真机在线校准、复杂地形、外力冲击与物体交互，下游编码器梯度也止步于冻结解码器。
- 获奖头衔核查：arXiv v3（2026-11-19）及项目页仅标注录用第 10 届 CoRL 2026（Austin TX），原件正文未见最佳论文奖项记载。
- 工程外推含义：SuperMimic 的价值不仅在把单次全库训练从 128 卡集群压回单机 H100，更在于证明共享刚体动力学模型可作为底层基础设施被下游任务编码器反复调用，后续若补齐真机在线动力学微调与带地形/接触物体的状态表征，将显著压低人形运控的研发试错门槛。

---

## 原文摘录与一手信源存证

> SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍  一手发布主体：BAIR 原始链接：https://arxiv.org/abs/2610.28480 发布日期：2026-10-20 归属赛道：具身智能  【信源巡检核心摘要】 BAIR（Qiayuan Liao、Pieter Abbeel、Koushil Sreenath 等）提出基于单个可微世界模型的人形机器人全身动作跟踪框架
> — 原文摘录，文字段落 1；证据 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207-excerpt-1@1`

> Liao、Pieter Abbeel、Koushil Sreenath 等）提出基于单个可微世界模型的人形机器人全身动作跟踪框架 SuperMimic：通过对短时域想象轨迹进行时间反向传播（BPTT）获取解析梯度，仅在 1 张 GPU 上训练 3 小时即可超越需 128 张 GPU 训练 7 天的 SOTA 无模型 PPO 基线（GPU 小时算力消耗减少超 1,000 倍）；在 129,514 段动捕动作基准上经 2 张 GPU 训练 9.8 小时实现
> — 原文摘录，文字段落 2；证据 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207-excerpt-2@1`

> 无模型 PPO 基线（GPU 小时算力消耗减少超 1,000 倍）；在 129,514 段动捕动作基准上经 2 张 GPU 训练 9.8 小时实现 0 跟踪失败，并完成对 Unitre…  【分诊与中枢定位】 【具身智能】BAIR：涉及 BAIR, Pieter Abbeel；含指标 000 倍, 3 小时, 9.8
> — 原文摘录，文字段落 3；证据 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207-excerpt-3@1`

一手材料：

- SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model · Qiayuan Liao, Pieter Abbeel, Koushil Sreenath et al. (UC Berkeley BAIR) · [原站](https://arxiv.org/abs/2610.28480) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：Qiayuan Liao](../entities/people/Qiayuan%20Liao.md) · [本地原件](../../../raw/beba569fed61f92d6d54d6581c4fc0701862da6416310218f3ab26c831fd4e92)
  材料版本 `digest-material-beba569fed61f92d6d54d6581c4fc0701862da6416310218f3ab26c831fd4e92@1`；获取方式 `http_full_text`。
  > \[Page 2\] policies to track reference motion clips \[2\] drawn from large motion-capture (mocap) datasets \[1\]. — 原文提取
  > \[Page 4\] (1)Collect data (2)Fit world model (3)Improve policy Replay bufferB Sim πθ gt at+ϵt ot+1 (st,a t+ϵt,ξ) fω LWM (Eq. 1) ˆsj sj ∇ω (s0,a 0:k−1,ξ) fω πθ gt ˆJ(θ) (Eq. — 原文提取
- SuperMimic Official Project Page & Compute Accounting FAQ · UC Berkeley BAIR · SuperMimic · [原站](https://supermimic.github.io/) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：UC Berkeley Hybrid Robotics Lab](../entities/labs/UC%20Berkeley%20Hybrid%20Robotics%20Lab.md) · [本地原件](../../../raw/d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0)
  材料版本 `digest-material-d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0@1`；获取方式 `http_full_text`。
  > Humanoid whole-body control, trained with one differentiable world model. — 原文提取
  > SONIC, a state-of-the-art motion tracker, trains for 7 days on 128 GPUs. — 原文提取

归属与范围：已抓取并归档 SuperMimic 19 页 arXiv:2610.28480v3 论文 PDF 全文及官方项目页 supermimic.github.io；穿透核查 SONIC（128 张 L40 GPU 训练 168 小时、约 21,000 GPU-h、611 小时数据）与 SuperMimic（1 张 H100 训练 3 小时超越 0.90 归一化回报，2 张 H100 训练 9.8 小时在 129,514 段 BONES-SEED 264.56 小时动作实现 0 失败）的硬件与数据口径折算，拆解 0.007–0.011 动力学误差稳定性、\>10 倍至 62 倍想象吞吐加速与 ~64 倍步数降幅，并标注仅平地无地形物体交互、129,514 片段仅测训练集覆盖率与省略外力冲击扰动等边界。

来源缺口：

- `pending_verification`：129,514 段动作（BONES-SEED 264.56 小时）上对比 SONIC 的 0 失败（vs 179 失败）测试均为两者的训练集动作且锁定了确定性仿真环境（摩擦 1.0、无观测噪声与域随机化），仅证明动作库记忆覆盖能力而非未见动作泛化能力；另官方尚未开放可复现的完整训练代码仓与多随机种子真机连续稳定性日志。 [线索](https://arxiv.org/abs/2610.28480)

[返回赛道总览](../赛道总览.md#digest-86303046c579baa2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
