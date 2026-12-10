---
title: "Robot Policies：从 Imitation Learning 到 Token VLA"
type: blog_digest
sector: "具身智能"
source: "human five（Physical AI 课程实录整理 · 穿透 ACT / DAgger / RT-2 / FAST / OpenVLA-OFT / MolmoAct 八篇原论文）"
published_at: "2026-11-24"
raw_sha256: "67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70"
material_version: "digest-material-67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70@1"
origin_url: "https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ"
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
# Robot Policies：从 Imitation Learning 到 Token VLA

2026-11-24 · human five（Physical AI 课程实录整理 · 穿透 ACT / DAgger / RT-2 / FAST / OpenVLA-OFT / MolmoAct 八篇原论文） · 有来源缺口

[本地原件归档](../../../raw/67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70) · 固定材料版本 `digest-material-67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70@1` · [一手原站](https://mp.weixin.qq.com/s/wKuYZE3P4yK-EX_v_69uBQ)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Robot Policies（从 Imitation Learning 到 Token VLA）是什么（核心定义）==：指机器人控制策略从早期克服协变量偏移的在线模仿学习（DAgger / HG-DAgger）与动作分块序列生成（ACT / AMP），演进至将视觉语言模型（Vision-Language Models, VLMs）联合微调为闭环控制策略的视觉-语言-动作模型（Vision-Language-Action, RT-2 VLA），再通过频域动作分词（FAST）、并行连续回归（OpenVLA-OFT）与空间推理中间态（MolmoAct）解决高频灵巧控制延迟与空间泛化缺口的技术谱系。
- 背景与归属：本专题综合 8 篇 arXiv 一手原始论文（标注各篇完整英文标题、arXiv 学科分类 `cs.RO` / `cs.LG` / `cs.AI` / `cs.GR` / `cs.CV` / `stat.ML`、提交修订日期与完整作者署名）：
  - ACT（[arXiv:2304.13705](https://arxiv.org/abs/2304.13705)，Submitted 23 Apr 2023，Stanford University）：Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware，作者 Tony Z. Zhao、Vikash Kumar、Sergey Levine、Chelsea Finn。
  - DAgger（[arXiv:1011.0686](https://arxiv.org/abs/1011.0686)，Submitted 2 Nov 2010，last revised 16 Mar 2011，Carnegie Mellon University (CMU)，AISTATS 2011 / 14th International Conference on Artificial Intelligence and Statistics）：A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning，作者 Stephane Ross、Geoffrey J. Gordon、J. Andrew Bagnell。
  - HG-DAgger（[arXiv:1810.02890](https://arxiv.org/abs/1810.02890)，Submitted 5 Oct 2018，last revised 11 Mar 2019，Stanford University）：HG-DAgger: Interactive Imitation Learning with Human Experts，作者 Michael Kelly、Chelsea Sidrane、Katherine Rose Driggs-Campbell、Mykel J. Kochenderfer。
  - AMP（[arXiv:2104.02180](https://arxiv.org/abs/2104.02180)，Submitted 5 Apr 2021，last revised 12 May 2022，BAIR，DOI `10.1145/3450626.3459670`）：AMP: Adversarial Motion Priors for Stylized Physics-Based Character Control，作者 Xue Bin Peng、Ze Ma、Pieter Abbeel、Sergey Levine、Angjoo Kanazawa。
  - RT-2（[arXiv:2307.15818](https://arxiv.org/abs/2307.15818)，Submitted 28 Jul 2023 / 2023-8-1，Google DeepMind）：RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control，通信作者 Yevgen Chebotar、Tianhe Yu、Karol Hausman，全员按字母序署名 Anthony Brohan、Noah Brown、Justice Carbajal、Xi Chen、Krzysztof Choromanski、Tianli Ding、Danny Driess、Avinava Dubey、Chelsea Finn、Pete Florence、Chuyuan Fu、Montse Gonzalez Arenas、Keerthana Gopalakrishnan、Kehang Han、Alexander Herzog、Jasmine Hsu、Brian Ichter、Alex Irpan、Nikhil Joshi、Ryan Julian、Dmitry Kalashnikov、Yuheng Kuang、Isabel Leal、Lisa Lee、Tsang-Wei Edward Lee、Sergey Levine、Yao Lu、Henryk Michalewski、Igor Mordatch、Karl Pertsch、Kanishka Rao、Krista Reymann、Michael Ryoo、Grecia Salazar、Pannag Sanketi、Pierre Sermanet、Jaspiar Singh、Anikait Singh、Radu Soricut、Huong Tran、Vincent Vanhoucke、Quan Vuong、Ayzaan Wahid、Stefan Welker、Paul Wohlhart、Jialin Wu、Fei Xia、Ted Xiao、Peng Xu、Sichun Xu、Brianna Zitkovich。
  - FAST（[arXiv:2501.09747](https://arxiv.org/abs/2501.09747)，Submitted 16 Jan 2025，Physical Intelligence）：FAST: Efficient Action Tokenization for Vision-Language-Action Models，作者 Karl Pertsch、Kyle Stachowicz、Brian Ichter、Danny Driess、Suraj Nair、Quan Vuong、Oier Mees、Chelsea Finn、Sergey Levine。
  - OpenVLA-OFT（[arXiv:2502.19645](https://arxiv.org/abs/2502.19645)，Submitted 27 Feb 2025，last revised 28 Apr 2025，Stanford University，RSS 2025）：Fine-Tuning Vision-Language-Action Models: Optimizing Speed and Success，作者 Moo Jin Kim、Chelsea Finn、Percy Liang。
  - MolmoAct（[arXiv:2508.07917](https://arxiv.org/abs/2508.07917)，Submitted 11 Aug 2025，last revised 18 Sep 2025，Allen Institute for AI (Ai2)）：MolmoAct: Action Reasoning Models that can Reason in Space，作者 Jason Lee、Jiafei Duan、Haoquan Fang、Yuquan Deng、Shuo Liu、Boyang Li、Bohan Fang、Jieyu Zhang、Yi Ru Wang、Sangho Lee、Winson Han、Wilbert Pumacay、Angelica Wu、Rose Hendrix、Karen Farley、Eli VanderBilt、Ali Farhadi、Dieter Fox、Ranjay Krishna。
- 核心实证与边界：仅 RT-2 本地归档了完整 26 页 PDF 全文（82,146 字符），其余 7 篇论文当前仅归档 arXiv 摘要与元数据页（完整 PDF 消融表、训练超参数附录及外部课程幻灯片/多机协作演示日志未归档）。在可核实实证上：ACT 在 6 项真实双手精细操作上仅用 10 分钟示范达到 80%–90% 成功率；RT-2 在约 6,000 次真机评测（Evaluations）中实现 91%–93% 已见任务成功率与 62% 未见场景平均成功率（约 2 倍于 RT-1 与 MOO、约 6 倍于 VC-1 与 R3M），但 55B 参数版本无法在机载桌面 GPUs 上运行，依赖多 TPU 云端服务且控制频率仅 1–3 Hz，同时受限于机器人 Action Data 分布而无法习得新物理动作且依赖闭源 VLM 微调 APIs；FAST+ 基于 100 万条轨迹训练，配合 π0 扩展至 10k 小时数据时将训练时间压缩最高 5 倍；OpenVLA-OFT 将 LIBERO 平均成功率由 76.5% 提升至 97.1%、吞吐提升 26 倍，并在 ALOHA 真机上最高领先默认微调的 π0、RDT-1B 及 Diffusion Policy/ACT 达 15% 绝对成功率；MolmoAct-7B-D 在 SimplerEnv Visual Matching 取得 70.5% 零样本准确率，LIBERO 达 86.6%，并在真机微调任务进度上分别超出 Pi-0-FAST 10%（单臂）与 22.7%（双臂）。

> 口径与利益披露：8 篇一手信源均来自高校实验室与具身基础模型研发机构公开论文；其中 Google DeepMind 保留 RT-2（© 2023 Google DeepMind）全部版权并在内部多 TPU 云架构上部署评测（论文末尾致谢 Fred Alcober、Jodi Lynn Andres、Carolina Parada、Joseph Dabis、Rochelle Dela Cruz、Jessica Gomez、Gavin Gonzalez、John Guilyard、Tomas Jackson、Jie Tan、Scott Lehrer、Dee M、Utsav Malla、Sarah Nguyen、Jane Park、Emily Perez、Elio Prado、Jornell Quiambao、Clayton Tan、Jodexty Therlonge、Eleanor Tomlinson、Wenxuan Zhou 等团队成员），Physical Intelligence 同时研发闭源基础策略 π0 并公开发布 FAST+ 分词器，Stanford University、CMU、BAIR 与 Ai2 则以学术研究与开源权重/数据集（OpenVLA-OFT、MolmoAct）发布为主。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Fig. 3: Left: Camera viewpoints of the front, top, and two wrist cameras, together wi…](assets/auto_pdf_67f2fa93_fig3.webp)
![原论文 p.4 · Fig. 4: Architecture of Action Chunking with Transformers (ACT). We train ACT as a Co…](assets/auto_pdf_67f2fa93_fig4.webp)
![原论文 p.4 · Fig. 5: We employ both Action Chunking and Temporal Ensembling when applying actions…](assets/auto_pdf_67f2fa93_fig5.webp)
![原论文 p.8 · Fig. 7: Simulated Task Deﬁnitions. For each of the 2 simulated tasks, we illustrate t…](assets/auto_pdf_67f2fa93_fig7.webp)
![原论文 p.10 · Fig. 8: (a) We augment two baselines with action chunking, with different values of…](assets/auto_pdf_67f2fa93_fig8.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

1. 序列模仿学习与人类在环纠偏：DAgger 与 HG-DAgger

- DAgger（[arXiv:1011.0686](https://arxiv.org/abs/1011.0686)，CMU）：在模仿学习（Imitation Learning）与结构化预测（Structured Prediction）等顺序决策问题中，未来观测依赖历史预测动作，打破了统计学习常见的 i.i.d. 假设。DAgger 将模仿学习归约为在线学习中的无悔（No-Regret Online Learning）算法，通过迭代在策略自身诱导的观测分布上聚合专家标签，训练平稳确定性策略（stationary deterministic policy），在两项复杂模仿学习任务与序列标注基准上超越先前方法。
- HG-DAgger（[arXiv:1810.02890](https://arxiv.org/abs/1810.02890)，Stanford University）：行为克隆存在数据分布失配与误差累积问题，而标准 DAgger 要求人类专家（Human Experts）在未完全控制系统的情况下提供纠偏动作标签，既降低安全性，又会因人类感知到的执行器滞后（actuator lag）降低标注质量。HG-DAgger 改为由人类专家在真实系统中直接接管控制权（Intervention），并额外学习基于模型不确定性风险指标的安全阈值，以预测训练完成策略在状态空间不同区域的性能；在仿真与真实自动驾驶任务上均超越 DAgger 与行为克隆。

2. 低成本精细操作与对抗运动先验：ACT 与 AMP

- ACT（[arXiv:2304.13705](https://arxiv.org/abs/2304.13705)，Stanford University）：面向穿扎带、装电池、打开半透明调料杯等需要高精度、接触力协调与闭环视觉反馈的双手精细操作（Fine-Grained Bimanual Manipulation），ACT（Action Chunking with Transformers）依托低成本硬件（Low-Cost Hardware）与定制遥操作接口采集真实示范，通过 Transformer 与条件变分自编码器（CVAE）学习动作序列块（Action Chunking）生成模型，并结合时间集成（Temporal Ensembling）抑制策略误差累积与人类示范的非平稳性。仅凭 10 分钟示范即可在 6 项真实难题上取得 80%–90% 成功率。
- AMP（[arXiv:2104.02180](https://arxiv.org/abs/2104.02180)，BAIR）：在物理仿真角色风格化控制（Stylized Physics-Based Character Control）中，传统动作跟踪方法（motion tracking）依赖手工设计模仿目标函数与片段筛选逻辑。AMP（Adversarial Motion Priors）用简单奖励函数定义高层任务目标，同时利用非结构化动作捕捉片段集训练对抗运动先验判别器，为强化学习（RL）输出低层风格奖励，从而无需高层运动规划器或任务注释即可自动完成技能插值与跨技能组合。

3. 将互联网知识直接迁移至闭环控制：RT-2（[arXiv:2307.15818](https://arxiv.org/abs/2307.15818)，Google DeepMind）

- 从 VLM 到 VLA 的文本动作编码与输出约束（Output Constraint）：与仅用大型语言模型（LLMs）或视觉语言模型（VLMs）做高层规划（如 Ahn 等 SayCan、Driess 等 PaLM-E、Vemprala 等 ChatGPT for Robotics）或依赖结构化二维像素动作空间与标定相机的 CLIPort（Shridhar et al.）、MOO（Stone et al.）及从头训练的 Gato（Reed et al.）不同，RT-2 直接复用在互联网规模（Internet-scale）数据上预训练的 VLM（PaLI-X 与 PaLM-E）作为 VLA 主干，无需新增仅用于动作的网络层参数。模型沿用 RT-1（Brohan et al., 2022）的动作离散化格式，将笛卡尔（Cartesian）6-DoF 末端执行器平移增量、旋转增量、夹爪伸展度与离散回合终止指令（terminate）均匀离散为 256 个桶（bins），拼接为 8 个整数文本字符串，构成标准 VQA 多模态句子输出。PaLI-X（ViT-22B 接 32B 参数、50 层 UL2 编解码器，Tay et al.）直接复用 0 至 1000 整数对应的独立 token；PaLM-E-12B（ViT-4B 接 decoder-only LLM）则通过符号调优（symbol tuning，Wei et al., 2023）覆写词表中最冷门的 256 个 token。推理时对机器人动作提示施加解码词表约束，仅允许输出有效动作 token，同时在普通 VQA 任务上保持自然语言词表完整。
- 联合微调（Co-Fine-Tuning）配方与实时推理（Real-Time Inference）：网络预训练混合物以 WebLI（109 种语言约 10B 图文对经跨模态相似度前 10% 过滤至 1B 样本）及 VQA/图像描述数据为核心（RT-2-PaLI-X 未使用 Episodic WebLI）；机器人数据沿用 13 台移动机械臂在办公室厨房历时 17 个月采集的 7 类技能轨迹。Co-Fine-Tuning 通过调整采样权重平衡批次：RT-2-PaLI-X 系列机器人数据占比约 50%（55B 模型 lr=1e-3、batch size 2048 训练 80K 步；5B 模型训练 270K 步），RT-2-PaLM-E-12B 占比约 66%（lr=4e-4、batch size 512 训练 1M 步），RT-2-PaLI-3B（ViT-G/14 2B + UL2-3B）采用 lr=1e-3、batch size 128 训练 300K 步。由于 55B 参数超出机载桌面 GPUs 算力，系统部署于多 TPU 云服务并经网络查询：RT-2-PaLI-X-55B 闭环控制频率达 1–3 Hz，RT-2-PaLI-X-5B 与 RT-2-PaLI-3B 约为 5 Hz。
- 基线对比与约 6,000 次真机定量评测（Evaluations）：实验在同一套机器人数据上对比 35M 参数的 RT-1、基于 CLIP/ImageNet/Ego4D 等预训练视觉表征的 VC-1（Majumdar et al.，ViT-L 接 Universal Sentence Encoder 与 TokenLearner，Ryoo et al.）与 R3M（Nair et al.，ResNet50）、以及将 VLM 作为独立像素标注模块的 MOO（Stone et al.）。
  - 跨分布泛化（Table 4，Unseen Objects / Unseen Backgrounds / Unseen Environments）：在 200+ 已见任务上，RT-2-PaLI-X-55B（91%）与 RT-2-PaLM-E-12B（93%）与 RT-1（92%）接近，明显领先 MOO（75%）、VC-1（63%）与 R3M（45%）；在 280+ 未见任务均值上，RT-2-PaLI-X-55B 与 RT-2-PaLM-E-12B 均达到 62%（前者在未见物体 Easy/Hard 为 70%/62%，未见背景 Easy/Hard 为 96%/48%，未见环境 Easy/Hard 为 63%/35%；后者分别为 84%/76%、75%/71%、36%/33%），约为 RT-1（32%）与 MOO（35%）的 2 倍、R3M（12%）与 VC-1（10%）的 6 倍。在开源 Language-Table 仿真基准（Source Language Table Benchmark，Table 1）上，将 2D 笛卡尔增量编码为 {-10, ..., +10} 文本的 RT-2-PaLI-3B 以 5 Hz 推理取得 90 ± 10 得分，超越 LAVA（77 ± 4，Lynch et al.）、RT-1（74 ± 13）与 BC-Zero（72 ± 3，Jang et al.）。
  - 涌现能力与思维链推理（Table 5 & Section 4.4）：采用 A/B 测试框架评测未在机器人数据中出现的符号理解（Symbol 1/2/3）、推理（Math/Logos/Nutrition/Color & Multilingual）与人物识别（Celebrities/CelebA）任务，RT-2-PaLI-X-55B 总均分达 60%（符号理解 82%、推理 46%、人物识别 53%），PaLM-E-based RT-2-PaLM-E-12B 总均分 40%，分别超过 RT-1（17%）3 倍以上及 VC-1（11%）；PaLM-E-12B 在数学推理子项优于 PaLI-X-55B（35% 对 25%）。对 RT-2-PaLM-E 增补数百步「Plan + Action」思维链（Wei et al., 2022）微调后，模型可先生成计划文本再输出动作 token（如选择石头替代锤子、为疲惫者选取能量饮料）。
  - 规模与策略消融（Ablations，Table 6）及失败案例（Appendix G）：基于 RT-2-PaLI-X 的对比显示，5B 从头训练未见平均仅 9%，纯机器人微调（Fine-tuning）升至 42%，Co-Fine-Tuning 达 44%；放大至 55B 后，Fine-tuning 为 52%，Co-Fine-Tuning 升至 63%。局限与失败模式集中在未见物体推动动力学（如 Language-Table 中马克笔滚落、香蕉质心偏移）、特定部件（如手柄）抓取、数据外新动作（擦拭或叠毛巾、工具使用）以及多层间接推理，同时可微调开源或开放 APIs 的大型 VLM 数量仍有限（文中提及 LLaVA 与 OpenAI GPT-4 / Anil 等 PaLM 2 背景对比）。

4. 破除高频动作分词退化与自回归推理瓶颈：FAST 与 OpenVLA-OFT

- FAST（[arXiv:2501.09747](https://arxiv.org/abs/2501.09747)，Physical Intelligence）：针对按维度、按时间步简单分箱在高频灵巧数据上失效的问题，FAST（Frequency-space Action Sequence Tokenization）基于离散余弦变换（DCT）、量化与 BPE 对连续动作序列做压缩分词，并基于 100 万条真实机器人动作轨迹发布通用黑盒分词器 FAST+，适配不同动作空间与控制频率。与 π0 VLA 结合并扩展至 10k 小时机器人数据训练时，可在匹配扩散 VLA 性能的同时最高减少 5 倍训练时间。
- OpenVLA-OFT（[arXiv:2502.19645](https://arxiv.org/abs/2502.19645)，Stanford University，RSS 2025）：Optimized Fine-Tuning（OFT）在 OpenVLA 底座上整合并行解码、Action Chunking、连续动作表示与 L1 回归目标，消除逐 token 自回归瓶颈。在 LIBERO 四个仿真任务套件上将 OpenVLA 平均成功率从 76.5% 推高至 97.1%、动作生成吞吐提升 26 倍；在双臂 ALOHA 真实高频灵巧任务上，超越按默认配方微调的 π0 与 RDT-1B，并较从头训练的 Diffusion Policy 与 ACT 最高提升 15% 绝对成功率。

5. 空间推理与可编辑轨迹规划：MolmoAct（[arXiv:2508.07917](https://arxiv.org/abs/2508.07917)，Ai2）

- 三阶段 Action Reasoning Models（ARMs）与开源中训练数据：MolmoAct 将感知、规划与控制拆分为三阶段流水线——先将观测与指令编码为深度感知 token，再生成可编辑的中层空间轨迹（trajectory traces），最后输出低层精确动作，使策略具备可解释性与轨迹可引导性（steerable）。MolmoAct-7B-D 在 SimplerEnv Visual Matching 取得 70.5% 零样本准确率（优于闭源 Pi-0 与 GR00T N1.5），在 LIBERO 达到 86.6% 平均成功率（长程任务较 ThinkAct 高 6.3%）；真机微调任务进度较 Pi-0-FAST 单臂高 10%、双臂高 22.7%，OOD 泛化高出 23.3%。Ai2 同步开源权重、代码、动作推理数据集与包含 10,000+ 条轨迹的 MolmoAct Dataset（中训练带来平均 5.5% 通用性能提升）。

### 横向对比

| 模型 / 方法 | 机构与发表 | 核心机制与动作接口 | 一手关键量化结果 | 主要边界与代价 |
| :--- | :--- | :--- | :--- | :--- |
| DAgger / HG-DAgger | CMU (2010) / Stanford (2018) | 在线无悔聚合 / 人类专家干预接管 + 不确定性风险阈值 | 仿真与真车驾驶显著优于行为克隆与标准 DAgger | 依赖专家实时在环接管标注成本（仅摘要归档） |
| ACT | Stanford (2023) | CVAE + Transformer 动作分块 + Temporal Ensembling | 6 项真机精细双手任务 10 分钟示范达 80%–90% 成功率 | 单任务从头模仿，依赖遥操作示范（仅摘要归档） |
| AMP | BAIR (2021) | 对抗运动先验判别器风格奖励 + RL 任务奖励 | 无需规划器与任务注释实现多技能自动插值与组合 | 面向物理仿真角色控制，未直接验证真机机械臂 |
| RT-2 (PaLI-X / PaLM-E) | Google DeepMind (2023) | 256-bin 动作文本化 + Co-Fine-Tuning（50%/66% 权重）+ 词表约束 | 6k 评测：已见 91%–93%，未见 62%（2x RT-1）；涌现 60%；Language-Table 90 ± 10 | 55B 需多 TPU 云端 1–3 Hz 推理；无新物理动作习得 |
| FAST / FAST+ | Physical Intelligence (2025) | DCT 频域变换 + 量化 + BPE 压缩动作块（1M 轨迹预训练） | 扩展至 10k 小时数据，训练耗时最高降低 5 倍并对齐扩散 VLA | 自回归解码仍受序列推理步数制约（仅摘要归档） |
| OpenVLA-OFT | Stanford (2025) | 并行解码 + Action Chunking + 连续表示 + L1 回归头 | LIBERO 76.5% → 97.1%，吞吐 26 倍；ALOHA 真机最高超基线 15% | 面向新本体微调优化，非零样本即插即用（仅摘要归档） |
| MolmoAct-7B-D | Ai2 (2025) | 深度感知 token → 可编辑空间轨迹 → 动作 token（三阶段 ARM） | SimplerEnv 70.5%；LIBERO 86.6%；真机进度超 Pi-0-FAST 10% / 22.7%；OOD +23.3% | 引入中层空间规划阶段的计算编排开销（仅摘要归档） |

### 核心观点

- ==观点==：本工作台推断，从模仿学习到 Token VLA 的演进主线围绕「动作表示带宽与推理控制频率的工程平衡」展开——RT-2 用 55B 参数与 50%–66% 联合微调配比证明了 Web 语义可无需新增架构参数直接迁移至底层控制（未见泛化翻倍），但其 1–3 Hz 云端延迟与无法突破已有物理动作分布的缺陷决定了单纯自回归离散分箱无法胜任高频灵巧操作；FAST（DCT+BPE 将训练提速 5 倍）与 OpenVLA-OFT（并行解码与连续 L1 回归将吞吐推高 26 倍且在真机反超扩散策略）揭示了下游收敛方向：以紧凑动作表征保留 VLM 语义主干，同时在输出端解除逐 token 自回归瓶颈，而 MolmoAct 引入的深度与空间轨迹中间态则代表了向可编辑、可干预物理规划层演进的另一条开放路径。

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
