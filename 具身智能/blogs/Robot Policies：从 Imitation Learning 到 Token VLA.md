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

- 观点：机器人策略十年演进历经四级跃迁：从纠偏分布漂移（DAgger/HG-DAgger）与时序动作分块（ACT），到视觉语言动作统一 Token（RT-2），再演进至频域压缩与连续并行解码（FAST/OpenVLA-OFT/MolmoAct）；RT-2 将未见泛化翻倍至 62%，但推理频率（1–5 Hz）直到 2025 年才获突破。
- 定义：串联 CMU、Stanford、BAIR、DeepMind、Physical Intelligence（PI）与 Ai2 八篇 arXiv 论文的具身控制策略技术谱系，涵盖模仿学习、对抗运动先验与多代 VLA 架构。
- 背景与归属：本导读基于 8 篇 arXiv 一手文献核查整理，其中 DeepMind RT-2（arXiv:2307.15818）完整核验 26 页 PDF 全文，其余 7 篇依据 arXiv 摘要与官方元数据页交叉核对。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Fig. 3: Left: Camera viewpoints of the front, top, and two wrist cameras, together wi…](assets/auto_pdf_67f2fa93_fig3.webp)
![原论文 p.4 · Fig. 4: Architecture of Action Chunking with Transformers (ACT). We train ACT as a Co…](assets/auto_pdf_67f2fa93_fig4.webp)
![原论文 p.4 · Fig. 5: We employ both Action Chunking and Temporal Ensembling when applying actions…](assets/auto_pdf_67f2fa93_fig5.webp)
![原论文 p.8 · Fig. 7: Simulated Task Deﬁnitions. For each of the 2 simulated tasks, we illustrate t…](assets/auto_pdf_67f2fa93_fig7.webp)
![原论文 p.10 · Fig. 8: (a) We augment two baselines with action chunking, with different values of…](assets/auto_pdf_67f2fa93_fig8.webp)
<!-- primary-visual-gallery:end -->

## 模仿学习与动作分块底座：DAgger、HG-DAgger、AMP 与 ACT

- DAgger（arXiv:1011.0686，CMU 2010 / AISTATS 2011，Ross/Gordon/Bagnell）：将序列模仿学习归约为无悔在线学习，通过在策略实际访问状态上迭代采集专家标签，根治行为克隆（BC）误差累积导致的协变量偏移。
- HG-DAgger（arXiv:1810.02890，Stanford 2018）：引入人类专家安全门控干预接管机制与不确定性安全阈值，只在不安全边界采集示范，兼顾样本效率与物理安全。
- AMP（arXiv:2104.02180，BAIR 2021）：以对抗运动先验判别器替代繁琐手工奖励工程，使强化学习直接从无标注动捕片段习得自然风格化全身控制。
- ACT（arXiv:2304.13705，Stanford 2023，Tony Zhao/Sergey Levine/Chelsea Finn）：采用 CVAE + Transformer 预测多步动作块（Action Chunking）并配 Temporal Ensembling，仅凭 10 分钟真机示范即在 6 项双手精细操作任务取得 80%–90% 成功率。

## RT-2 全文实证与 2025 三代 VLA 效率突破

DeepMind RT-2（arXiv:2307.15818）将 6-DoF 末端增量、夹爪开合与 terminate 标志离散化为 256 bins 编码为文本 token（PaLI-X 55B 复用 0–1000 整数 token，PaLM-E-12B 以 symbol tuning 覆写 256 个冷门 token），将 WebLI（1B 过滤图文）与 13 台机械臂 17 个月采集的 7 项技能数据按 50%/66% 比例联合微调（Co-Fine-Tuning）。在约 6,000 次真机评测中，RT-2 已见任务达 91%–93%（持平 RT-1 的 92%），未见泛化跃升至 62%（为 RT-1 32%/MOO 35% 的 2×、VC-1 10%/R3M 12% 的 6×）；Language-Table 达 90±10（5 Hz）；涌现能力综合 60%（符号理解 82%、推理 46%、人物识别 53%，远超 RT-1 的 17%）。

消融实验进一步剥离了规模与联合训练的边际贡献：5B 模型从头训练仅 9%、单微调升至 42%、Co-FT 达 44%，而 55B 模型由单微调 52% 跳升至 Co-FT 63%，证明大模型容量只有在与大规模图文语料共训时才能防止遗忘世界知识。但 RT-2 工程短板同样尖锐：55B 须依托多 TPU 云端服务且控制频率仅 1–3 Hz（5B/3B 为 5 Hz），无法凭视觉先验习得训练集中不存在的新物理运动原语，且高度绑定闭源 VLM APIs。

2025 年三篇后继工作直击 RT-2 的频宽、离散化冗余与可解释性瓶颈，推动 VLA 从低频云端演示走向高频端侧闭环：

| 论文与机构 | 关键机制创新 | 公开基准与真机实测表现 |
| --- | --- | --- |
| FAST / FAST+（arXiv:2501.09747，PI 2025） | 离散余弦变换（DCT）+ 量化 + BPE，1M 轨迹预训练动作分词器 | 配合 π0 扩至 10k 小时机器人数据时，训练耗时最高下降 5× |
| OpenVLA-OFT（arXiv:2502.19645，Stanford RSS 2025） | 并行解码 + Action Chunking + 连续 L1 回归替代自回归离散 token | LIBERO 成功率由 76.5% 跃升至 97.1%、吞吐提速 26×；ALOHA 真机最高超 π0/RDT-1B/ACT 15% |
| MolmoAct-7B-D（arXiv:2508.07917，Ai2 2025） | 深度感知 token、可编辑空间轨迹与动作三阶段 ARM，开源 10,000+ 轨迹 | SimplerEnv 70.5%、LIBERO 86.6%；真机任务进度超 Pi-0-FAST 单臂 10%、双臂 22.7%、OOD +23.3% |

从工程演进脉络看，八篇文献共同勾勒出一条清晰的取舍轴线：早期 DAgger 与 HG-DAgger 聚焦在线纠偏协变量偏移，AMP 与 ACT 转向以判别器与多步动作分块吸收人类示范的多模态分布；RT-2 首次把互联网图文先验直接映射至低层动作 token 空间，而 FAST、OpenVLA-OFT 与 MolmoAct 则分别从频域分词、连续并行回归和显式三维空间轨迹三个切面解决高频端侧部署与泛化成本。

## 交叉核查与口径边界

本工作台核查确认上述 8 篇 arXiv 编号、作者机构与主要基准数值均与原文献一致；口径边界在于本库仅归档了 RT-2 的 26 页完整 PDF，其余 7 篇（含 FAST、OpenVLA-OFT、MolmoAct）的细分超参、真机硬件配置与失败案例分布仍待补采全文；本工作台推断，高频连续动作块（OFT/扩散）叠加显式空间轨迹中间层（MolmoAct）正成为下一代端侧 VLA 的主流折中。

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
