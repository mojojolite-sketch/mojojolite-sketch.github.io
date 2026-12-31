---
title: "Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation"
type: blog_digest
sector: "具身智能"
source: "arXiv:2612.46308v1 · NVIDIA (Peiran Wu 等)"
published_at: "2026-12-29"
raw_sha256: "5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9"
material_version: "digest-material-5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9@1"
origin_url: "https://arxiv.org/abs/2612.46308v1"
trigger_source: "Yecheng Wu"
trigger_url: "https://arxiv.org/abs/2612.46308v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.882
doc_kind: "paper"
research_lens: "tech_arch"
---

<a id="digest-5c72c3c51b6b9ca4"></a>
# Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation

2026-12-29 · arXiv:2612.46308v1 · NVIDIA (Peiran Wu 等) · 有来源缺口

[本地原件归档](../../../raw/5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9) · 固定材料版本 `digest-material-5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9@1` · [一手原站](https://arxiv.org/abs/2612.46308v1)

## 观点

- 观点：纯 RL 框架内的同源冻结教师特权蒸馏可同步压缩推理与训练算力，==以约三分之一算力追平 PEAR 且降低真图 3D 定位误差==。
- 定义：Robota-PD 让同族 VLM 教师独占更高推理预算或仿真真值，仅通过奖励与优势塑形在线指导学生。
- 背景与归属：NVIDIA 团队（Peiran Wu、Yunze Liu 等 16 人，Han Cai 通讯）2026-12-29 arXiv:2612.46308v1。

## 同源双分支特权蒸馏绕开外部教师模仿，用对象轨迹奖励和优势放大破局

![原论文 p.1 · Figure 1 | Robota-PD and its two uses. The frozen teacher has either a higher reasoni…](assets/auto_pdf_5c72c3c5_fig1.webp)

机器人使用智能体（Robot-Use Agents，RUA）把视觉语言模型（VLM）直接放入控制回路。纯强化学习（RL）无须人类演示，面临双高代价：长思维链（CoT）拖慢每步推理，二元成败信号令训练耗资超万卡时且难学准三维几何。

- 双分支在线采样：学生与同族冻结教师（基于 Qwen3.8-27B）从同一初始状态各采一组轨迹；教师输出屏蔽在损失与组均值/方差之外，学生绝不模仿教师文本或 logits，全部梯度来自自身采样。
- 对象轨迹奖励（Trajectory Reward）：教师成功而学生失败时，对齐被教师推动位移超阈值的活跃物体三维运动轨迹（不模仿机械臂关节动作） → 在二元任务奖励外给出稠密可解信号。
- 超越教师优势放大（Beyond-teacher Boost）：学生成功而教师全败时，组归一化（GRPO/DAPO）会随学生变强压低成功样本优势（群归一化压缩，成功占比超半数后优势低于 1） → 对该类样本乘以 (1+β) 并设下限，奖励值不变，学生可持续突破教师上限。
- 统一约束：额外奖励之和严格小于 1，任何成功轨迹收益均严格高于失败轨迹。

## Robota-PD-Fast 用 0.2k 卡时压缩冗余思考，低预算成功率飙升 33.1 个百分点

![原论文 p.6 · Figure 3 | Robota-PD-Fast. (a) Training: the teacher runs at xhigh effort and the stu…](assets/auto_pdf_5c72c3c5_fig3.webp)

![原论文 p.10 · Figure 5 | Robota-PD-Fast and PEAR at low reasoning effort: success rate (top) and m…](assets/auto_pdf_5c72c3c5_fig5.webp)

以 PEAR LIBERO-only checkpoint（第 225 步）同时初始化 xhigh 冻结教师与 low 预算学生，仅训练 40 步（约 0.2k 等效 H100 GPU-hours），叠加死区长度惩罚（超阈值才扣分）与有效成功精简奖励。

- LIBERO 四套件（2,000 回合，low 预算）：成功率从 13.3% 升至 46.3%（+33.1 点），单回合平均思考 token 从 0.92k 降至 0.37k（减少 2.5 倍）；分套件 Spatial 13.6% 升至 58.0%、Object 22.8% 升至 72.4%、Goal 15.8% 升至 40.0%、Long 0.8% 升至 14.8%。
- 零样本 RoboDojo（双臂新机器人，328 回合）：未在 RoboDojo 训练，整体成功率从 17.7% 升至 29.3%（General Pickup 28.2%→38.7%，Align Blocks 7.3%→20.0%）；思考 token 从 1.12k 降至 0.42k（减少 2.7 倍）。
- 典型案例：在 LIBERO-Spatial 单回合对照中，低预算 PEAR 失败，Robota-PD-Fast 以比 xhigh PEAR 少 8.2 倍思考 token 成功完成。

## 显式几何感知框架加两阶段蒸馏省下逾 2.7 倍算力，并逆转黑盒 RL 的真图退化

![原论文 p.7 · Figure 4 | The perception harness of Robota-PD-Lite. (a) What the VLM writes and what…](assets/auto_pdf_5c72c3c5_fig4.webp)

![原论文 p.11 · Figure 6 | Training on LIBERO three-suite. (a) Unfiltered training success rate, smo…](assets/auto_pdf_5c72c3c5_fig6.webp)

Robota-PD-Lite 取消黑盒直接输出位姿，改为纯几何工具协议（不含外部检测、分割或 depth 估计网络）：VLM 基于双视角标定 RGB（cam_high 与 cam_right_wrist）调用 `locate`（多视角射线三角化）、`measure`（平面最小面积包围盒）、`look`、`reach`（IK 可行性）、`note`、`finish`。

- 零训练基线增益：基座 Qwen3.8-27B 在 LIBERO 三套件上，黑盒直出仅 1.9%，切换几何框架即升至 10.8%（Object 1.8%→11.8%，Goal 2.8%→14.4%）；反向将 20k+ 卡时黑盒 PEAR 套入该框架则从 81.4% 跌至 21.3%，证明工具协议须在 RL 中联合习得。
- 两阶段算力账：第一阶段教师用仿真真值坐标替代工具输入，仅 0.6k 卡时达 72.0%；学生纯 RGB 冷启 2k 卡时达 46.3%（高于同预算 PEAR 复现的 33.9%）。第二阶段冻结教师做双分支蒸馏再耗 2k 卡时（另加三维感知奖励 Sperc），总计 4k+ 卡时。

| 模型 / 阶段 | 协议与算力 | LIBERO 三套件 | LIBERO 四套件 | 备注 |
|---|---|---|---|---|
| Qwen3.8-27B 基座 | 黑盒 / 0 | 1.9% | - | 零样本 |
| Qwen3.8-27B 基座 | 几何框架 / 0 | 10.8% | - | 零样本 |
| PEAR 复现 | 黑盒 / 4k+ 卡时 | 33.9% | - | 同预算对照 |
| PEAR 官方权重† | 黑盒 / 13k+ 卡时 | 73.6% | 64.9% | step 148 |
| PEAR 最终权重 | 黑盒 / 20k+ 卡时 | 81.4% | 74.4% | 全量基线 |
| Robota-PD-Lite | 几何框架 / 4k+ 卡时 | 72.7% | 62.9% | Goal 64.0% 超 PEAR |
| Robota-PD-Lite（含 Long） | 几何框架 / 6k+ 卡时 | - | 71.3% | Goal 69.0% 超 PEAR |

- 扰动鲁棒性短板与强项：LIBERO-Plus 上初始臂姿扰动（Initial State）大幅领先 PEAR（61.7% vs 37.9%）；视觉噪声（Noise）明显落后（46.0% vs 60.0%），因噪声削弱三角化前二维点预测精度。整体掉分小于 PEAR（Plus 10.0 vs 12.2 点，Pro 9.6 vs 12.3 点）。
- 真图 3D 定位（BOP YCB-Video 500 对双目）：PEAR 相比基座退化（3DMAE 从 3.11 升至 3.30 厘米，DepMAE 从 1.72 升至 1.89 厘米），Robota-PD-Lite 全部改善（==3DMAE 2.85 厘米、DepMAE 1.58 厘米==，重投影误差从 7.94 降至 6.96）。
- 通用能力无遗忘：四项文本推理均分 89.0%（基座 87.2%、PEAR 87.3%），AIME 2026 达 100.0%、LiveCodeBench v6 达 91.4%、IFBench 达 75.7%、MMMU 达 82.7%；五项多模态均分 77.0% 持平基座（77.2%），最大回落仅 ERQA 1.5 点（68.5%→67.0%）。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 算力口径对比 | 四套件 6k+ vs PEAR 20k+ 卡时 | 本工作台核查：Robota-PD-Lite 累计计入第一阶段教师 0.6k 与学生 2k 卡时，但仍未报告真机部署验证成本 |
| 感知退化归因 | 黑盒 RL 易拟合仿真几何 | 本工作台核查：真图验证仅用 500 对静态双目 BOP YCB-Video，未覆盖遮挡与动态接触，无法替代真机评估 |
| 噪声敏感性 | Noise 维度落后 PEAR 14.0 点 | 本工作台推断：显式二维点三角化放大了单帧视觉噪声，部署到低光或运动模糊相机时需配套重采样或去噪 |

---

## 原文摘录与一手信源存证

> Abstract:Robot-use agents place a vision-language model (VLM) inside the control loop, where long chains of thought slow each step and reinforcement learning (RL) is expensive.
> — 原文摘录，文字段落 1；证据 `digest-material-5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9-excerpt-3@1`

一手材料：

- Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation · Yecheng Wu · [原站](https://arxiv.org/abs/2612.46308v1) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9)
  材料版本 `digest-material-5c72c3c51b6b9ca43b290676107e64ed6ae6a7f76e106c104f5e49f80dab2fd9@1`；获取方式 `tg_approved_full_text`。
  > Abstract:Robot-use agents place a vision-language model (VLM) inside the control loop, where long chains of thought slow each step and reinforcement learning (RL) is expensive. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Robota-PD (HTML full text) · arXiv HTML · [原站](https://arxiv.org/html/2612.46308v1) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/e3b8826f6ac04a48f00c9b30a231f642bc0c7483285377d90e5f00ed3331e795)
  材料版本 `digest-material-e3b8826f6ac04a48f00c9b30a231f642bc0c7483285377d90e5f00ed3331e795@1`；获取方式 `http_full_text`。
  > Robot-use agents place a vision-language model (VLM) inside the control loop, where long chains of thought slow each step and reinforcement learning (RL) is expensive. — 原文提取
  > We introduce Robota-PD, a privileged distillation method that reduces both costs within pure RL. — 原文提取
- Robota-PD Project Page · NVIDIA Robota AI · [原站](https://robota-ai.github.io/robota-pd/) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/b3bd0f8fbdaf2ef2b4712ef6da5bcccfa87023ff3700fe648ea0d8f51aa5d6d0)
  材料版本 `digest-material-b3bd0f8fbdaf2ef2b4712ef6da5bcccfa87023ff3700fe648ea0d8f51aa5d6d0@1`；获取方式 `http_full_text`。
  > Teacher and student attempt the same task from the same start. When only one of them succeeds, the student gets something extra to learn from. When the outcomes agree, only the usual rewards apply. — 原文提取
  > It compares how the objects moved, not how the arm moved. It scores the progress toward the goal, the similarity of the 3D paths, and how close the gripper came. — 原文提取

归属与范围：已从 arXiv HTML 原文完整提取正文与全部 4 张核心评测表（Table 1–4），重点对照 PEAR 基线拆解双分支特权蒸馏与显式几何感知框架。

来源缺口：

- `not_disclosed`：论文实验全在仿真（LIBERO、RoboDojo）与静态真图（BOP YCB-Video 500 对）完成，未报告真机闭环机械臂抓取成功率与端到端实测延迟。 [线索](https://arxiv.org/html/2612.46308v1)
- `not_disclosed`：基线权重依赖外部 Qwen3.8-27B 与 PEAR LIBERO-only checkpoint；论文亦未验证跨不同 VLM 家族蒸馏或接触密集型操作场景。 [线索](https://arxiv.org/html/2612.46308v1)
- `unverified_claim`：实体关系入库跳过 (NVIDIA --develops--\> Robota-PD)：受控谓词拒绝: 'develops' -\> 'develops'

[返回赛道总览](../赛道总览.md#digest-5c72c3c51b6b9ca4) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
