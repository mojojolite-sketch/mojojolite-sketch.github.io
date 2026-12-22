---
title: "Robot Policies 八篇里程碑论文谱系拆解：从 DAgger/ACT 模仿学习到 RT-2/FAST/OpenVLA-OFT/MolmoAct"
type: blog_digest
sector: "具身智能"
source: "human five（Physical AI 课程实录整理 · 穿透 ACT / DAgger / RT-2 / FAST / OpenVLA-OFT / MolmoAct 八篇原论文）"
published_at: "2026-11-24"
raw_sha256: "67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70"
material_version: "digest-material-67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70@1"
origin_url: "https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ"
trigger_title: "Robot Policies：从 Imitation Learning 到 Token VLA"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9622
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "press"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "OpenVLA-OFT / FAST / MolmoAct", "entity": "Stanford / Physical Intelligence / Ai2", "mechanism": "对比离散 Token VLA（RT-2 256-bin）、DCT+BPE 动作压缩（FAST）、空间深度轨迹推理（MolmoAct）与并行连续 Action Head（OpenVLA-OFT）。", "metric_or_tradeoff": "OpenVLA-OFT 用并行解码+L1 连续头将 LIBERO 均分从 76.5% 提至 97.1%、吞吐升 26 倍；50 Hz 下朴素离散化易复读。", "source_url": "https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "ACT / DAgger / HG-DAgger", "entity": "Stanford University / CMU", "mechanism": "ACT 用 Transformer 一次预测 H 步 Action Chunk 并行 Temporal Ensembling 降误差累积；DAgger/HG-DAgger 引入专家介入纠偏录制恢复轨迹。", "metric_or_tradeoff": "ALOHA 双臂约 10 分钟示范在 6 项精细任务达 80%–90%；Chunk 越长开环越多，需预测 16 步仅执行 4 步折中。", "source_url": "https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Sim-to-Real Four-Path Pipeline", "entity": "Physical AI Course / ResearchBench", "mechanism": "通过 Domain Randomization、真机协同训练（Co-training）、世界模型光照纹理增强及真机关节残差标定（Measure the Gap）弥合虚实差距。", "metric_or_tradeoff": "纯仿真未标定摩擦与执行延迟时，Co-training 与残差测量是跨越物理接触误差的必要条件。", "source_url": "https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ"}]
---

<a id="digest-67f2fa935195a16e"></a>
# Robot Policies 八篇里程碑论文谱系拆解：从 DAgger/ACT 模仿学习到 RT-2/FAST/OpenVLA-OFT/MolmoAct

2026-11-24 · human five（Physical AI 课程实录整理 · 穿透 ACT / DAgger / RT-2 / FAST / OpenVLA-OFT / MolmoAct 八篇原论文） · 有来源缺口

[本地原件归档](../../../raw/67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70) · 固定材料版本 `digest-material-67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70@1` · [一手原站](https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ)

## 观点

- 观点：==机器人策略十年演进历经在线纠偏、动作分块、视觉语言动作统一 Token 到频域压缩与连续并行解码四级跃迁==；RT-2 将未见泛化翻倍至 62%，但 1–5 Hz 频宽瓶颈直到 2025 年才获突破。
- 定义：串联 CMU、Stanford、BAIR、DeepMind、PI 与 Ai2 八篇 arXiv 论文的具身控制策略谱系，覆盖模仿学习、运动先验与多代 VLA。
- 背景与归属：基于 8 篇 arXiv 一手文献核查整理，其中 DeepMind RT-2 核验 26 页全文，其余 7 篇据 arXiv 摘要与元数据页交叉核对。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Fig. 3: Left: Camera viewpoints of the front, top, and two wrist cameras, together wi…](assets/auto_pdf_67f2fa93_fig3.webp)
![原论文 p.4 · Fig. 4: Architecture of Action Chunking with Transformers (ACT). We train ACT as a Co…](assets/auto_pdf_67f2fa93_fig4.webp)
![原论文 p.4 · Fig. 5: We employ both Action Chunking and Temporal Ensembling when applying actions…](assets/auto_pdf_67f2fa93_fig5.webp)
![原论文 p.8 · Fig. 7: Simulated Task Deﬁnitions. For each of the 2 simulated tasks, we illustrate t…](assets/auto_pdf_67f2fa93_fig7.webp)
![原论文 p.10 · Fig. 8: (a) We augment two baselines with action chunking, with different values of…](assets/auto_pdf_67f2fa93_fig8.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

在面向物理机械臂末端位姿与关节轨迹的底层 Robotic Control（机器人控制）领域，传统数据驱动策略长期受困于三道物理与工程瓶颈，导致早期主流基线各自卡在明显的失效边界：

- 行为克隆（BC）基线的协变量偏移短板：经典监督模仿学习假设训练与测试状态独立同分布，一旦真机执行出现微小误差，策略便偏离示范轨迹并引发误差逐帧累积崩溃；而早期高精度双手操作则被迫依赖昂贵工业臂与严苛标定。
- 强化学习手工奖励与高层规划割裂短板：传统运动跟踪需耗费大量人力设计目标函数与动作检索器；即便接入大语言模型做任务规划（如 SayCan 或 PaLM-E），大模型也仅充当输出离散原语的高层状态机，底层控制器无法共享互联网预训练语义，面对新物体与新环境泛化薄弱（如 VC-1 仅 10%、R3M 仅 12%、RT-1 仅 32%）。
- 早期自回归离散 VLA 的频宽冗余短板：2023 年开启视觉语言动作统一架构后，逐维逐帧离散分箱编码虽打通了语义泛化，却让 55B 级大模型被锁死在 1–3 Hz 云端推理，且高频控制下相邻帧高度冗余导致训练效率骤降。

围绕上述三大痛点，2010 至 2025 年间的八篇里程碑文献（arXiv 论文页侧边栏常由 CORE 等 Recommender 即学术关联文献推荐工具串联索引）构建出一条清晰的四级代价转换主线：从在线纠偏分布漂移（DAgger / HG-DAgger），到吸收人类多模态示范的对抗先验与动作分块（AMP / ACT），再到将互联网知识直接映射至低层动作的 VLA（RT-2），最终演进至频域压缩、连续并行回归与显式空间轨迹推理（FAST / OpenVLA-OFT / MolmoAct）。

## 模仿学习纠偏与动作分块底座：DAgger、HG-DAgger、AMP 与 ACT

第一与第二阶段聚焦在有限真实示范下解决分布漂移、物理安全与高频精细操控：

- DAgger（arXiv:1011.0686，CMU / AISTATS 2011，Ross 等）：将序列模仿学习归约为无悔在线学习，通过在当前策略实际访问的状态分布上迭代询问专家标签并聚合训练，以确定性平稳策略根治行为克隆的误差累积。
- HG-DAgger（arXiv:1810.02890，Stanford 2018，Kelly 等）：针对原生 DAgger 要求人类在不掌握控制权时被动标定、易因执行器延迟产生低质标签与安全隐患的缺陷，引入人类专家主动门控接管机制，并同步学习基于模型不确定性的风险安全阈值，在仿真与真车自动驾驶任务中同时优于 DAgger 与 BC。
- AMP（arXiv:2104.02180，BAIR 2021，Peng 等）：用对抗运动先验判别器替代手工模仿奖励与片段检索器，使强化学习直接从海量无标注动捕片段中自动组合风格化全身动作，兼顾高层任务目标与底层物理自然度。
- ACT（arXiv:2304.13705，Stanford 2023，Tony Zhao / Sergey Levine / Chelsea Finn）：面向低成本非精密双手硬件，提出基于 CVAE 与 Transformer 的动作分块（Action Chunking）机制，一次预测多步动作序列并配合时间集成平滑抖动，有效压缩决策步数并吸收人类示范的非平稳性。

- 行为克隆误差累积与高精度硬件高成本瓶颈 → ACT 以 CVAE 生成式多步动作分块搭配低成本遥操作硬件 → ==仅凭 10 分钟真机示范即在穿扎带、装电池等 6 项双手精细任务录得 80%–90% 成功率==（失效边界：纯从头训练的模仿策略缺乏互联网语义先验，跨物体与开放指令泛化受限）。

## RT-2 全文实证：互联网知识向底层控制的迁移与边界

2023 年 7 月，Google DeepMind 的 Anthony Brohan（简称 Brohan，RT-1 与 RT-2 第一作者）与 Danny Driess（简称 Driess，PaLM-E 与多模态具身关键作者）等人在论文《RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control》（arXiv:2307.15818，副题阐明 Models Transfer 即视觉语言模型跨模态迁移、具体体现为 Models Transfer Web Knowledge 即把互联网图文知识直接迁移至底层机器人控制）中，首次系统定义 VLA 范式。

其机制是将 6 自由度末端增量、夹爪开合与终止标志离散化为 256 个区间并编码为文本 token（旗舰实例 RT-2-PaLI-X 即基于 55B 参数 PaLI-X 骨干的 RT-2 变体直接复用 0–1000 整数 token，RT-2-PaLM-E-12B 则以符号微调覆写 256 个冷门词表 token），再将 1B 过滤图文 WebLI 与 13 台机械臂历时 17 个月采集的 7 项技能数据按 50% 或 66% 比例联合微调（Co-Fine-Tuning）。

- 约 6,000 次真机评测表现：RT-2 在已见任务达 91%–93%（持平 RT-1 的 92%）；未见物体、背景与环境综合泛化跃升至 62%，达到 RT-1（32%）与 MOO（35%）的约 2×、VC-1（10%）与 R3M（12%）的约 6×；在 Language-Table 仿真基准中，RT-2-PaLI-3B 以 5 Hz 频率录得 90±10（对比 BC-Zero 72±3、RT-1 74±13、LAVA 77±4）。
- 涌现语义与思维链推理：在符号理解（如把苹果移到数字 3 或心形图标）、多语种与基础视觉推理、人物识别三大涌现评测中，RT-2-PaLI-X 综合达 60%（符号 82%、推理 46%、人物 53%，超 RT-1 的 17% 三倍以上）；补充数百步含 Plan 字段的数据微调后，模型可先用自然语言推理再输出动作（例如判断用石头充当锤子、为疲惫者递上能量饮料）。
- 规模与共训消融：5B 模型从头训练仅 9%、单微调升至 42%、联合微调达 44%；55B 模型由单微调 52% 跳升至联合微调 63%，印证只有将大模型容量与原始图文语料共训，才能防止微调遗忘互联网先验。
- 物理与算力边界：RT-2 仅能以新语义重组已有技能，无法凭视觉先验习得数据集中从未出现的新物理运动原语；且 55B 须依赖多 TPU 云端部署，控制频率仅 1–3 Hz（5B/3B 为 5 Hz），难以胜任高频接触控制。

- 底层动作与互联网图文模态割裂 → 将 256 分箱动作编码为文本 token 并与 WebLI 联合微调 → ==55B 联合微调将未见泛化推至 62%–63% 且涌现能力达 RT-1 的 3× 以上==（失效边界：无法习得新运动原语，云端多 TPU 仅 1–3 Hz 且绑定闭源 VLM）。

## 2025 三代 VLA 效率突破与架构收敛

针对 RT-2 的逐帧分箱冗余、低频自回归阻塞与缺乏显式空间推理三大短板，2025 年三项代表工作分别从频域分词、连续并行回归与三维轨迹中间层切入，推动 VLA 迈向高频端侧闭环：

| 论文、机构与 arXiv 编号 | 架构机制创新 | 公开基准与真机实测结果 | 工程边界与开源状态 |
| :--- | :--- | :--- | :--- |
| FAST / FAST+（PI，2501.09747） | 基于离散余弦变换（DCT）+ 量化 + BPE 压缩高频连续动作，1M 真机轨迹预训练通用分词器 | 配合 π0 扩至 10k 小时数据，匹配扩散 VLA 表现同时训练耗时最高降 5× | 解决逐帧分箱在高频灵巧任务上的彻底失效，仍属离散分词范式 |
| OpenVLA-OFT（Stanford RSS 2025，2502.19645） | 并行解码 + 动作分块 + 连续动作表征 + 简单 L1 回归替代自回归离散 token | LIBERO 成功率由 76.5% 跃升至 97.1%、动作生成吞吐提速 26×；ALOHA 双臂真机超 π0、RDT-1B、ACT 与扩散策略最高 15% | 开源 OFT 代码与权重，显著打通高频连续端侧推理瓶颈 |
| MolmoAct-7B-D（Ai2，2508.07917） | 动作推理模型（ARM）：三维距感 token → 可编辑中层空间轨迹 → 底层动作三阶段管线 | SimplerEnv 零样本 70.5%（超 Pi-0 与 GR00T N1.5）；LIBERO 86.6%（长程超 ThinkAct 6.3%）；真机超 Pi-0-FAST 单臂 10%、双臂 22.7%、OOD +23.3% | 开源权重、代码与 10,000+ 轨迹数据集（中训均值再提 5.5%） |

- 逐维逐帧离散分箱导致高频冗余与自回归低吞吐 → FAST 以 DCT 频域压缩降本 5×，OpenVLA-OFT 改用并行解码加连续 L1 回归，MolmoAct 引入可编辑空间轨迹中间层 → ==LIBERO 成功率升至 97.1% 且吞吐提速 26×，真机双臂任务进度超基线 22.7%==（失效边界：各家评测基准与真机硬件不完全对齐，跨本体统一闭环标准尚待建立）。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| :--- | :--- | :--- |
| 文献核验范围 | 覆盖 8 篇 arXiv 具身策略论文 | 本工作台核查：本库仅归档 RT-2 的 26 页完整 PDF，其余 7 篇（含 FAST、OpenVLA-OFT、MolmoAct）系据 arXiv 摘要与官方元数据页核对，细分超参与失败分布待补全文 |
| 演进方向判断 | 频域分词、连续并行回归与空间轨迹并行发展 | 本工作台推断：高频连续动作块（OFT 或扩散策略）叠加可编辑显式空间轨迹中间层（MolmoAct）正成为下一代端侧 VLA 的主流架构折中 |

---

## 原文摘录与一手信源存证

> 今天我想介绍一下 Physical AI，主要讨论如何将你们已经学过的 Vision-Language Model（VLM）、Reinforcement Learning（RL）等技术与机器人结合起来，以及这些技术究竟是如何控制机器人的。
> — 原文摘录，文字段落 1；证据 `digest-material-67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70-excerpt-1@2`

> Policy 输出目标 Action 的频率，通常远低于底层 Controller 实际运行的频率。
> — 原文摘录，文字段落 2；证据 `digest-material-67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70-excerpt-2@2`

一手材料：

- Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware (ACT) · Stanford University · [原站](https://arxiv.org/abs/2304.13705) · [主体档案：Stanford University](../entities/labs/Stanford%20University.md) / [主体档案：tonyzhaozh (Tony Z. Zhao)](../entities/people/tonyzhaozh%20%28Tony%20Z.%20Zhao%29.md) · [本地原件](../../../raw/9b4e085b591222103d922dfb190ed44500c740b7f7801a422394aea47dcedac8)
  材料版本 `digest-material-9b4e085b591222103d922dfb190ed44500c740b7f7801a422394aea47dcedac8@1`；获取方式 `http_full_text`。
  > Abstract:Fine manipulation tasks, such as threading cable ties or slotting a battery, are notoriously difficult for robots because they require precision, careful coordination of contact forces, and closed-loop visual feedback. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning (DAgger) · Carnegie Mellon University (CMU) · [原站](https://arxiv.org/abs/1011.0686) · [主体档案：Carnegie Mellon University (CMU)](../entities/labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · [本地原件](../../../raw/aa3f7af165932d57551ffa35b88c642ffa988e8407f1ad08e60851cdfbc88acc)
  材料版本 `digest-material-aa3f7af165932d57551ffa35b88c642ffa988e8407f1ad08e60851cdfbc88acc@1`；获取方式 `http_full_text`。
  > Abstract:Sequential prediction problems such as imitation learning, where future observations depend on previous predictions (actions), violate the common i.i.d. assumptions made in statistical learning. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- HG-DAgger: Interactive Imitation Learning with Human Experts · Stanford University · [原站](https://arxiv.org/abs/1810.02890) · [主体档案：Stanford University](../entities/labs/Stanford%20University.md) · [本地原件](../../../raw/17f98f3392f2e3c7e00653411c50737188cccb1e9c92f81e9c63c95b34c41401)
  材料版本 `digest-material-17f98f3392f2e3c7e00653411c50737188cccb1e9c92f81e9c63c95b34c41401@1`；获取方式 `http_full_text`。
  > Abstract:Imitation learning has proven to be useful for many real-world problems, but approaches such as behavioral cloning suffer from data mismatch and compounding error issues. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- AMP: Adversarial Motion Priors for Stylized Physics-Based Character Control · BAIR · [原站](https://arxiv.org/abs/2104.02180) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) · [本地原件](../../../raw/d0cbed5110a8e3439af506e75899e408ab84d85917cce544add880dc93015d57)
  材料版本 `digest-material-d0cbed5110a8e3439af506e75899e408ab84d85917cce544add880dc93015d57@1`；获取方式 `http_full_text`。
  > Abstract:Synthesizing graceful and life-like behaviors for physically simulated characters has been a fundamental challenge in computer animation. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control · Anthony Brohan et al. · [原站](https://arxiv.org/abs/2307.15818) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) / [主体档案：Anthony Brohan](../entities/people/Anthony%20Brohan.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1ENu2dfhC8NR5zA8TDpCzQrplRQIcCZco/view?usp=drivesdk)
  材料版本 `digest-material-0a62dc36bbbfdea232ad45a0ab75c82e9cf535b55333ff22c02d5da1897ccac3@1`；获取方式 `http_pdf`。
  > We study how vision-language models trained on Internet-scale data can be incorporated directly into end-to-end robotic control to boost generalization and enable emergent semantic reasoning. — PDF p.1
  > Figure 1 | RT-2 overview: we represent robot actions as another language, which can be cast into text tokens and trained together with Internet-scale vision-language datasets. — PDF p.2
- FAST: Efficient Action Tokenization for Vision-Language-Action Models · Physical Intelligence · [原站](https://arxiv.org/abs/2501.09747) · [主体档案：Physical Intelligence](../entities/companies/Physical%20Intelligence.md) · [本地原件](../../../raw/0c34a1580ed63be7707ff17b36ec6245c443176e6e2b6a9d4669f9b5943b4ce7)
  材料版本 `digest-material-0c34a1580ed63be7707ff17b36ec6245c443176e6e2b6a9d4669f9b5943b4ce7@1`；获取方式 `http_full_text`。
  > Abstract:Autoregressive sequence models, such as Transformer-based vision-language action (VLA) policies, can be tremendously effective for capturing complex and generalizable robotic behaviors. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Fine-Tuning Vision-Language-Action Models: Optimizing Speed and Success (OpenVLA-OFT) · Stanford University · [原站](https://arxiv.org/abs/2502.19645) · [主体档案：openvla](../entities/companies/openvla.md) / [主体档案：Stanford University](../entities/labs/Stanford%20University.md) · [本地原件](../../../raw/4891d285a1d9c03837cf6d14cd08fa3bfc41bcceb89cf1d25b0800265d8febdb)
  材料版本 `digest-material-4891d285a1d9c03837cf6d14cd08fa3bfc41bcceb89cf1d25b0800265d8febdb@1`；获取方式 `http_full_text`。
  > Abstract:Recent vision-language-action models (VLAs) build upon pretrained vision-language models and leverage diverse robot datasets to demonstrate strong task execution, language following ability, and semantic generalization. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- MolmoAct: Action Reasoning Models that can Reason in Space · Allen Institute for AI (Ai2) · [原站](https://arxiv.org/abs/2508.07917) · [主体档案：Allen Institute for AI (Ai2)](../entities/labs/Allen%20Institute%20for%20AI%20%28Ai2%29.md) / [主体档案：allenai](../entities/labs/allenai.md) · [本地原件](../../../raw/a94808b7df780f5fa6d144cdc06f1df4947925b92c9d5e58a4847d599dacddf5)
  材料版本 `digest-material-a94808b7df780f5fa6d144cdc06f1df4947925b92c9d5e58a4847d599dacddf5@1`；获取方式 `http_full_text`。
  > Abstract:Reasoning is central to purposeful action, yet most robotic foundation models map perception and instructions directly to control, which limits adaptability, generalization, and semantic grounding. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：触发线索为微信公众号 human five 于 2026-11-24 发布的《Robot Policies：从 Imitation Learning 到 Token VLA》（未披露原英文课程编号、讲师及原始 PPT/录音链接，且因微信 HTML 转写丢失行内 LaTeX 数学符号）。本工作台穿透核查并归档讲授脉络中 8 篇一手核心论文（ACT arXiv:2304.13705、DAgger arXiv:1011.0686、HG-DAgger arXiv:1810.02890、AMP arXiv:2104.02180、RT-2 arXiv:2307.15818、FAST arXiv:2501.09747、OpenVLA-OFT arXiv:2502.19645、MolmoAct arXiv:2508.07917），为各发布机构与代码仓补齐主页级 publisher\_accounts，补全缺失数学公式并联动站内 VLA 简史、RT-H、π0.5、MDP 五步闭环与 VLA 内部物理表征等已有导读；未公开的原始课堂录音/PPT 及定性省略的超参实验表保留规范缺口。

来源缺口：

- `unavailable`：原课程授课讲师、所属高校课程编号及英文原版 PPT / 课堂录音 URL 未在微信转载稿（human five）中披露，公网检索亦未定位到可直采的原始课程页面；文中提到的 GPT-5 / GPT-5.4 多机器人协作演示与 PPT 中 Gemini Robotics 2 作为 Planner 的案例缺完整课程视频与实验配置日志。
- `not_disclosed`：微信正文多处以定性示例替代原始论文量化基准（如未披露 ACT 实际动作块长 K=100、OpenVLA-OFT 在 LIBERO 76.5% 至 97.1% 与 26 倍吞吐提升、FAST 5 倍训练加速与 10k 小时扩展曲线），且原稿因 HTML 转写丢失全部行内 LaTeX 公式。

[返回赛道总览](../赛道总览.md#digest-67f2fa935195a16e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
