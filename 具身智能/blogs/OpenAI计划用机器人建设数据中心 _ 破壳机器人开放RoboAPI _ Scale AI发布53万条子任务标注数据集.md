---
title: "OpenAI计划用机器人建设数据中心 / 破壳机器人开放RoboAPI / Scale AI发布53万条子任务标注数据集"
type: blog_digest
sector: "具身智能"
source: "Scale AI & Hugging Face / PRIME W0 / AcrossDEX / 破壳机器人 / Nua / EU-Startups (Bleu Robotics)"
published_at: "2026-10-30"
raw_sha256: "2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d"
material_version: "digest-material-2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d@1"
origin_url: "https://arxiv.org/html/2609.36416v1"
trigger_source: "SourceMind"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.323
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "FineART-VLA", "entity": "Scale AI", "mechanism": "基于 π0.5 扩展双系统层次结构，System-2(2B Gemma+SigLIP) 先预测语言子任务，System-1(300M) 通过 Knowledge Insulation 隔断反向梯度输出动作。", "metric_or_tradeoff": "空间消歧任务由 32.0% 升至 100%，但无人工提示下自主长程 Run 1.3/1.4 成功率为 0.0%", "source_url": "https://arxiv.org/html/2609.36416v1"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Artificer 4B", "entity": "Nua AI, Inc.", "mechanism": "以 4B 参数轻量评估器替代高价闭源前沿模型，对机器人操作视频执行任务进度与成败状态判定，提供训练与部署期反馈。", "metric_or_tradeoff": "ArmNet268 平衡准确率 92.84%、RoboReward MAE 0.4308，缺独立长尾 OOD 审计", "source_url": "https://arxiv.org/html/2609.36416v1"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "AcrossDEX 1.0", "entity": "Xiaoyu Yang & Nan Wu", "mechanism": "用 HOT3D 人类手眼轨迹预训练共享腕部编码器，在 Genesis 仿真用 DexMachina 训练 PPO 专家并以 4:1 回放比映射跨多构型灵巧手控制。", "metric_or_tradeoff": "纯仿真验证；开盖任务中直接 BC(40.6%) 反超 Flow(18.8%) 与 Diffusion(9.4%)", "source_url": "https://arxiv.org/html/2609.36416v1"}]
---

<a id="digest-2b182ce9bb5eb028"></a>
# OpenAI计划用机器人建设数据中心 / 破壳机器人开放RoboAPI / Scale AI发布53万条子任务标注数据集

2026-10-30 · Scale AI & Hugging Face / PRIME W0 / AcrossDEX / 破壳机器人 / Nua / EU-Startups (Bleu Robotics) · 有来源缺口

[本地原件归档](../../../raw/2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d) · 固定材料版本 `digest-material-2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d@1` · [一手原站](https://arxiv.org/html/2609.36416v1)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==本组具身智能数据、策略与评测基建是什么（核心定义）==：本条记录汇聚 2026 年 10 月下旬发布的六项具身智能工程与融资一手材料，围绕长程双手操作密集子任务监督（Scale AI 与 Hugging Face 的 FineART 与 FineART-VLA）、世界模型前瞻子目标异步注入（Lumos 的 PRIME W0）、人类第一视角运动到异构灵巧手迁移（AcrossDEX 1.0）、UMI 化零样本云端策略接口（破壳机器人 RoboAPI 与 Poke-Aurora）、4B 轻量级任务进度评测模型（Nua Artificer）以及工业人形机器人少样本溯因学习（Bleu Robotics），核心目标是突破扁平视觉-语言-动作模型（VLA）在长程时序退化、跨本体运动学割裂与真机评测不可复现上的瓶颈。
- 背景与归属：FineART 由 Scale AI（Jade Choghari、Mansi Agarwal、Yusuf Umut Ciftci、Aseem Doriwala、Catherine Weaver、Mouli Sivapurapu、Kai Yang、Jackson Lee、Pragna Mannam；第一作者 Choghari 曾任 Hugging Face LeRobot 创始成员）与 Hugging Face LeRobot 团队（Pepijn Kooijmans、Thomas Wolf）联合发布，依托 Scale AI 数据标注引擎与 Hugging Face 开源生态；PRIME W0 来自 Lumos SZ Lab Team、Lumos Robotics、清华大学、香港中文大学与新加坡国立大学团队（通讯作者 Tengfei Ma，团队负责人 Fagang Jin）；AcrossDEX 1.0 由 Xiaoyu Yang 与 Nan Wu 发布；RoboAPI 与基座模型 Poke-Aurora 由破壳机器人（pokebot，许华哲创立）推出，技术预览期非商用免费开放；Artificer 由初创团队 Nua 发布；Bleu Robotics 于 2025 年在巴黎创立（两名 INRIA 研究员与一名前雷诺制造经理，联合创始人 Benoît Berkoukchi），2026 年 10 月 29 日获 500 万欧元 Pre-Seed 轮融资，由 Contrarian Ventures 与 OVNI Capital 领投，Kvanted、WEPA Ventures、Motier Ventures、Charlie Songhurst 及 Meta 董事会成员参投。
- 核心实证与边界：FineART 覆盖 40,543 段遥操作轨迹（1,718 小时、185.5M 帧、151 项任务、533,913 条子任务标注），FineART-VLA 经 3,400 次真机评测将空间消歧任务成功率从 32.0% 提至 100.0%，并在仅用 1/10 下游数据时迁移至跨本体 YAM 机械臂，但受限于单一采集平台、仅训练约 10% epoch（300k 步）以及自主长程任务在无人工子任务引导时成功率 0.0%；PRIME W0 在 LIBERO 四套件平均成功率达 99.1%、自建真机套件平均 78.1%，但论文自述仍依赖世界模型生成保真度且缺少腕部力觉/触觉传感；AcrossDEX 1.0 仅在 Genesis 物理仿真中验证开盒与闭合旋转（最高 40.6% 与 100.0% / 93.3%），尚未开展真机实验。关键信息缺口：Sam Altman 在 Cheeky Pint 访谈页面（cheekypint.substack.com/p/why-sam-altman-is-against-a-single）触发 Cloudflare 403 阻断，未能取得访谈原话全文；开发者 Logan Olson 第 5 版抓糖果演示（x.com/jloganolson/status/2115920901791449142）因 X 页面抓取受限，未取得一手原帖与视频；Bleu Robotics 声称的 10 次示范、1 小时内部署与 99%+ 准确率仅源自创始人 EU-Startups 采访口述，RoboAPI 与 Nua Artificer 均缺乏独立第三方的跨场景复现评测报告。

> 口径与利益披露：FineART 博客与论文由商业数据标注与开源基础设施提供方 Scale AI 与 Hugging Face 发布（含数据标注合作邮箱导流）；RoboAPI 与 Artificer 为各自团队官方产品发布页且基准测试为自建框架；Bleu Robotics 数据出自融资新闻稿中创始人与投资人访谈口径；PRIME W0 与 AcrossDEX 1.0 为尚未经同行评审的 arXiv 预印本。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Representative demonstrations from FineART dataset. FineART is the largest…](assets/auto_pdf_2b182ce9_fig1.webp)
![原论文 p.4 · Figure 2. FineART dataset overview. (a) Distinct object classes represented in FineAR…](assets/auto_pdf_2b182ce9_fig2.webp)
![原论文 p.5 · Figure 3. FineART annotation schema. A multi-stage task with demonstration-level and…](assets/auto_pdf_2b182ce9_fig3.webp)
![原论文 p.8 · Figure 4. Success rate of FineART-VLA by task regime (ID, partial ID, OOD) with subta…](assets/auto_pdf_2b182ce9_fig4.webp)
![原论文 p.10 · Figure 5. Evaluation of subtask training on instruction following tasks (Run 1.3 aga…](assets/auto_pdf_2b182ce9_fig5.webp)
![原论文 p.11 · Figure 6. FineART-VLA cross-embodiment YAM evaluation. Policies are mid-trained for…](assets/auto_pdf_2b182ce9_fig6.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. Scale AI & Hugging Face：FineART 数据集与 FineART-VLA 分层策略
- 数据采集与标注流水线（[Scale Labs](https://labs.scale.com/blog/fineart)，[arXiv:2609.36416v1](https://arxiv.org/html/2609.36416v1)）：
  - 硬件与采集协议（Collection Protocol）：全部数据在 Trossen Stationary AI 双臂主从遥操作平台（ALOHA2 夹爪，单臂额定载荷 1 kg，50 Hz 控制回路，300 Hz 关节遥测）采集，配备 4 台 Intel RealSense D405 相机（30 fps、1280×720），分别覆盖俯视全局、低角度仰视接触物理及双腕第一视角。策略实际消费其中 3 路（224×224 俯视与双腕），仰视流仅录制不输入。每 5 个 Episode 为任务-操作员组合轮换新物体并随机重置位姿。
  - 三段式人工质控：采集员、独立标注员（无 VLM 辅助的自由文本分段标注）与第三组人工质检员分离作业，输出两级粒度（整段 Demonstration Label 与连续不重叠 Subtask Labels），集成于 LeRobot 的 LeRobotDataset（提供 lerobot-annotate 与 lerobot-train 工具链）。
  - 数据规模与长尾分布（Table 1）：共计 40,543 段轨迹、1,718 小时（100% 覆盖子任务时长，平均每段 152.5 秒、中位数 2.0 分钟，含超过 10 分钟长程样本）、533,913 条子任务（平均 13.17 条/任务，中位数 8.6 秒，约为 ABC-130K 的 2.5 倍）。按 31 个核心动词分为 7 类操作原语：77.2% 时长（1,326.2 小时）为粗粒度抓取放置（572.7 小时）与语义整理（753.5 小时），其余 22.8%（391.8 小时）为接触密集长尾技能（可变形织物 126.0 小时、工具辅助装配 111.9 小时、柔性线缆布线 59.4 小时、柔顺对准 50.8 小时、高精度插接 43.7 小时）。全集覆盖 657 个物体类别、110,299 条去重子任务文本与 23,589 个指代短语；颜色修饰词出现率 81.1%（ABC-130K 低于 0.01%），空间修饰词 14.8%（ABC-130K 为 0.80%），同类双物体指代消歧率 81.4%（ABC-130K 为 44.0%）。对比基线包括 MT-Opt（800,000 条、5,556 小时、0 子任务小时）、RH20T（110,000 条、1,111 小时）、RoboSet（7,500 条）、BridgeData V2（60,096 条、127 小时）、Open X-Embodiment（1M+ 条）、DROID（76,000 条、350 小时）、MolmoAct2 Bimanual YAM（34,500 条、720 小时）与 ABC-130K（134,806 条、3,553 小时中仅 1,552 小时带子任务标注）。
- FineART-VLA 模型架构与消融（[FineART-VLA-subtask-midtrained](https://huggingface.co/lerobot/FineART-VLA-subtask-midtrained)）：
  - 单模型双系统设计：基于 LeRobot 开源的 pi0.5 扩展，融合 2B 参数 Gemma 骨干网络、SigLIP 视觉编码器与 300M 参数 Gemma-style 动作专家，接收 14 维双臂关节状态与 3 路图像，单次前向同步预测下一条自然语言子任务（System-2）、FAST-tokenized 离散动作序列与 H=50 连续流匹配动作块（System-1）。
  - 知识隔离（Knowledge Insulation, KI）：动作专家仅对骨干网络的 Key/Value 止梯度（stop-gradient）拷贝做交叉注意力，使连续流匹配梯度不回传破坏预训练 VLM 语言理解，收敛加速约 7.5 倍。中期训练（Mid-Training）以全局批次 64、AdamW（学习率 2.5e-5 衰减至 5e-6、bfloat16）、任务均衡采样指数 alpha=0.5 训练 300k 步（仅占 185.5M 帧的约 10% epoch），其中 30% 批次训练子任务预测、70% 训练动作块。
  - 同本体与跨本体实验（Tables 2–4，累计 3,400 次真机 Rollout）：在 Trossen ALOHA 6 任务套件（各 25 次测试，进度率 PR / 成功率 SR）中，Run 1.1（子任务训练 + KI）综合平均 PR/SR 达 72.6% / 28.0%，高于无 KI 的 Run 1.3（67.6% / 24.7%）、无子任务的 Run 1.2（67.1% / 26.0%）与基线 Run 1.4（59.1% / 17.3%）；剔除 22.8% 长尾数据（Run 2.1，保留 106/151 类任务即 71.0% 有效帧）后，平均成功率从 24.7% 跌至 14.0%。在空间指令消歧任务（左/右/中篮放甜甜圈）上，子任务训练将 SR 从 32%（Run 1.4）提升至 100.0%（Run 1.3）；在长程任务 prepare breakfast 上，自主执行 SR 均为 0.0%（PR 54.9% 与 54.3%），接入人工逐步子任务提示后 Run 1.3 达到 76.0% 对 Run 1.4 的 16.0%。跨本体迁移至构型完全不同的移动双臂 Mobile YAM（微调 5k 步）后，FineART-VLA 在每任务 25 条轨迹（总 125 条）下达到 26.4% 五任务平均 SR，优于无中期训练 pi0.5 在 250 条/任务（总 1,250 条）下的 18.4%，实现 10 倍数据效率提升；在 10 条/任务冷启动时为 14.4%（低于含 YAM 原生数据的 ABC XDOF 24.8% 与 Ai2 MolmoAct2 20.8%，二者零样本 ZS 均为 0.0%），但 FineART-VLA 是唯一随微调数据增加至 1,250 条单调升至 33.6% SR 的模型（ABC 在 250 条达 34.4% 后跌回 24.0%，MolmoAct2 停滞于 24.8%）；在未见线缆入箱干扰物任务上从 36.0% 升至 60.0%（ABC 从 52.0% 跌至 20.0%），并在仅微调 5 个基础任务的 YAM 上零样本完成未见长程任务 prepare breakfast（28.0% SR、78.3% PR）与 sort tools（12.0% SR、60.0% PR）。

#### 2. PRIME W0：异步世界模型前瞻与流形约束控制
- 核心机制（[arXiv:2610.39528](https://arxiv.org/abs/2610.39528)）：
  - 四阶段训练管线与约 10,000 小时混合语料：Stage 1 通用 VLM 预训练；Stage 2 采用几何感知离散动作编解码器 DAT（Finite Scalar Quantisation，输出固定长度定长动作 token，联合 Smooth L1 位置/夹爪损失、SO(3) 测地线旋转损失、DCT 频域损失、夹爪开合方向二元交叉熵与双臂末端距损失）在约 10,000 小时 20 维双臂末端 SE(3) 语料（遥操作 60% 约 6,000 小时、便携 UMI 第一视角 30% 约 3,000 小时、程序化仿真 10% 约 1,000 小时）上做 NTP 预训练；Stage 3 冻结 VLM 装配 DiT 动作解码器与异步世界模型；Stage 4 端到端联合 SFT。
  - 三大协同架构层：① 逐层 KV 注入：提取 VLM 骨干每一层的 Key/Value 投影供 6 层、512 维动作专家做交叉注意力；② 动力学前瞻条件：基于上一帧观测异步预测当前子目标 RGB 图像（5M–300M 参数时空 VAE + 流匹配生成器），与实时观测并行处理（总延迟为 max(Twm, Tvision) 而非串行叠加），并由冻结 DINOv2 编码器将过去 8 帧历史画面投影至 4096 维语言嵌入空间，避免对历史帧重复运行 VLM；③ 动作动态流形（ADM）与自适应 MoE：每层设置 8 个专家激活 Top-2，路由网络与权重网络解耦并引入历史聚合特征门控，以 100 万条示范动作块离线估计经验协方差并做 Cholesky 分解生成相关噪声（替代各向同性高斯噪声），通过 8 步 Euler ODE 积分输出 16 步动作块并执行前 8 步。
- 量化表现（Tables 1–4）：
  - LIBERO 四套件平均成功率 99.1%（LIBERO-Object 100.0%、Spatial 98.8%、Goal 99.0%、Long 98.6%），优于 EO-1（98.4%，Long 为 94.8%，+3.8%）、pi0.5（96.9%）、FLOWER（96.9%）、OpenVLA-OFT（97.1%）、MemoryVLA（96.7%）、GR00T-N1（93.9%）、OpenVLA（76.5%，差距 +22.6%）。
  - 自建真机 5 类任务平均 78.1%，高于 pi0.5（69.1%）、GR00T-N1.6（41.4%）与 OpenVLA（15.7%），其中装配任务达 75.9%（比 pi0.5 的 51.8% 高 +24.1%）、叠衣 89.1%（+3.7%）、小物体抓取 61.8%（+2.6%）。
  - 动力学行为分析与消融：预测子目标与真实下一帧的 DINOv2 余弦相似度与任务成功率 Pearson 相关系数 r=0.79（OpenVLA 为 0.09）；历史帧编码器使 LIBERO-Long 末端抖动（jerk）降低 34%、真机叠衣降低 41%；接触阶段 MoE 路由熵下降 47%；LIBERO-Long 逐项累加消融从 OpenVLA 基线 53.7% 升至 98.6%（其中 ADM+MoE 贡献 +20.4%），世界模型参数由 5M 扩至 50M 带来 +5.9% 提升。

#### 3. AcrossDEX 1.0：人类视频预训练到异构双灵巧手迁移
- 跨本体表示与三阶段管线（[arXiv:2610.40210](https://arxiv.org/abs/2610.40210)）：
  - 人类运动预训练：采用 HOT3D Aria 99 段训练集（195,300 帧、30 Hz 约 108.5 分钟，500 epoch 采样 1,638.4 万窗口），用 ImageNet 预训练 ResNet-18（5 帧 224×224 输入输出 245 视觉 token）与 4 层编码/4 层解码 Transformer（宽度 256）预测未来 1 秒（30 步）双手腕部 9 维与 MANO 15 关节 90 维（单手 99 维）局部运动，加入生物力学约束损失（权重 0.01）。
  - 仿真专家与异构手适配：在 Genesis 仿真中复用 DexMachina 资产以 PPO（4,096 并行环境，Inspire 与 Allegro 分别训练 6.55 亿与 1.97 亿次交互，单卡 40 GB GPU）训练带特权状态的专家并采集 60 Hz 零辅助 PD 控制目标，以 4:1 的机器人与人类数据回放比例微调视觉策略。策略保留共享腕部几何与时间主干，通过掩码分别扩展 6 通道欠驱动 Inspire 手（单手 105 维、双臂 24 维）与 16 关节全驱动 Allegro 手（单手 115 维、双臂 44 维），并将 30 步人类查询插值为 60 步（1 秒）控制输出，每执行 K=6 步重规划。
- 闭环仿真对比（BC vs Flow vs Diffusion）：
  - Inspire 开盒并合盖（200 步、约 3.33 秒，1,413 条训练轨迹）：直接回归 BC 成功率 40.6%，高于 Flow（18.8%）与 Diffusion（9.4%）。
  - 闭合箱体旋转（40 步、约 0.67 秒，63.96° 旋转，Inspire 239 条 / Allegro 233 条训练轨迹）：Inspire 上 BC / Flow / Diffusion 分别为 100.0% / 79.3% / 70.0%；Allegro 上分别为 93.3% / 90.0% / 80.0%。
  - 动作块连续性指导（RTC）：对生成式策略施加前缀软约束后，开盒任务 Flow 从 0.0% 升至 18.8%、Diffusion 从 3.1% 升至 9.4%；Inspire 旋转任务 Flow 从 51.7% 升至 79.3%、Diffusion 从 41.4% 升至 62.1%。

#### 4. 破壳机器人 RoboAPI、Nua Artificer 与 Bleu Robotics
- 破壳机器人 RoboAPI 与 Poke-Aurora（[pokebot.com/ai](https://pokebot.com/ai)）：将具身策略封装为类 GPT-3 的零样本云端 API，底层模型 Poke-Aurora 在预训练中引入调制残差耦合（MRC）对齐视频预测与动作预测的梯度方向；后训练采用 UMI 化极简硬件构型（腕部消费级鱼眼运动相机如 Insta360 Ace Pro2 或 DJI Action 6 + 末端位姿控制），只要机械臂具备逆运动学（IK）求解能力即可接入（测试覆盖 UR7e/UR5e + Robotiq 2F-85、Franka FR3/Panda + Robotiq 2F-85、YAM Standard、浮动基座天机 Tianji）。在团队自建覆盖近 1,000 个物体实例、近 10,000 条指令的三类测试集上，Poke-Aurora 对比 Astra、pi0.5 与 MolmoAct2 的成功率为：物品转移与整理 86.0%（Astra 71.3%、pi0.5 30.9%、MolmoAct2 26.9%）、姿态与形状对齐 54.1%（36.3%、14.8%、7.9%）、环境交互 87.7%（67.9%、32.9%、23.6%）。页面同时披露局限：单目腕部相机易受手部抓取物体遮挡、长程复杂任务需人工拆分为原子英文指令、且未保证外部真实环境复现统计指标。
- Nua Artificer 与 Bleu Robotics（[usenua.com/blog/artificer](https://usenua.com/blog/artificer)，[EU-Startups](https://www.eu-startups.com/2026/10/french-startup-bleu-robotics-secures-e5-million-to-teach-humanoid-robots-new-tasks-with-fewer-demonstrations/)）：Nua 发布 4B 参数机器人任务完成度与进度评估模型 Artificer，用于给控制回路提供重试/切换反馈，自称在 RoboReward（加权平均绝对误差）与 ArmNet268（视频成功率平衡准确率）上超越 Opus 5.5、GPT-6.1 Sol 与 GPT-6 Astra（原文仅嵌图未列具体数值表）；Bleu Robotics 获 500 万欧元融资（2026 年欧洲机器人软件与物理 AI 融资总额达 3.777 亿欧元），针对制造端高混线小批量产线痛点（引用 Interact Analysis 称去年生产的超 20,000 台人形机器人仅 10% 进入真实应用），主张以可解释溯因学习（abductive learning）替代黑盒端到端大模型，口头声称仅需 10 次示范、1 小时内部署并满足 99%+ 产线精度。

### 横向对比

| 系统 / 数据 | 机构 / 作者 | 核心路径与关键机制 | 一手量化指标 | 实证边界与局限 |
|---|---|---|---|---|
| FineART & FineART-VLA | Scale AI & Hugging Face | 40,543 段双臂密集子任务标注 + 单模型 System-2/1 知识隔离 | 空间消歧 100.0% vs 32%；YAM 10 倍数据节省；长尾移除平均 SR 24.7%→14.0% | 单一硬件；仅训 10% epoch；无人工子任务引导时自主长程任务 0.0% SR |
| PRIME W0 | Lumos / THU / CUHK / NTU | 逐层 VLM KV 注入 + 异步子目标图像预测 + 协方差流形 MoE | LIBERO 平均 99.1%（Long 98.6%）；自建真机 78.1%（装配 75.9%） | 依赖世界模型生成保真度；缺力觉/触觉；定长历史窗口 |
| AcrossDEX 1.0 | Xiaoyu Yang & Nan Wu | HOT3D 人类预训练 + 共享腕部/分体灵巧手掩码 + RTC 连续性约束 | Inspire 开盒 BC 40.6%；旋转 Inspire 100.0% / Allegro 93.3% | 仅 Genesis 仿真验证，无真机数据；各任务与手型单独微调 |
| RoboAPI & Poke-Aurora | 破壳机器人（pokebot） | MRC 视频-动作梯度对齐 + 腕部鱼眼 UMI 构型云端零样本 API | 自建万条指令库三类任务 86.0% / 54.1% / 87.7%（自测高于 Astra/pi0.5） | 单腕视角遮挡明显；英文短原子指令敏感；缺第三方复现评测 |
| Artificer / Bleu Robotics | Nua / Bleu Robotics | 4B 视频进度评估反馈 / 可解释溯因学习替代端到端大模型 | Artificer 称超越 Opus 5.5 与 GPT-6 Astra；Bleu 融 500 万欧元 | Artificer 原文未列具体分值；Bleu 10 次示范与 99%+ 仅为创始人采访口述 |

### 核心观点

- ==观点==：本工作台推断，具身智能的工程瓶颈正从单段抓取数据堆叠转向「密集时序语义监督、低延迟前瞻动力学与可信跨本体评测」三者的解耦协同——FineART 用 22.8% 长尾数据与 100.0% 子任务时间轴证伪了单纯堆量短轨迹的收益，PRIME W0 与 RoboAPI 分别在模型端和接口端验证了「显式未来视觉锚点 + UMI 末端中心化」对跨构型泛化的杠杆，但当前各类 85%–99% 的高分均集中在实验室或自建单臂/桌面基准，真正决定商业化斜率的是第三方不可调参黑盒真机基准（如 RoboAPI 开放外测与独立 4B 进度裁判）能否消除自测样本与真实长程产线（如工业装配、双灵巧手真机接触）之间的巨大落差。

---

## 原文摘录与一手信源存证

> Altman 透露 OpenAI 机器人计划：参与数据中心建设，扩大算力供给10 月 29 日发布的 Cheeky Pint 访谈中，OpenAI 首席执行官 Sam Altman 表示，将把公司的机器人项目用于建设数据中心\[1\]。他设想让 AI 控制机器人参与晶圆厂运作、涡轮机或太阳能板制造，再扩大数据中心供给。面对零部件供应瓶颈，他提出用机器人制造更多组件，并将这条降低算力成本的路径定位为长期计划。
> — 原文摘录，PDF p.1；证据 `digest-material-2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d-excerpt-1@1`

> 破壳机器人开放 RoboAPI 技术预览，用语言指令调用 Poke-Aurora 控制机械臂10 月 30 日，破壳机器人（PokeBot）开放 RoboAPI 技术预览\[2\]，让开发者调用 Poke- Aurora 控制机械臂。接口根据相机观测、机器人状态和语言指令预测动作块；配套腕部鱼眼相机与末端位姿控制，官方展示了 UR、Franka 等配置。
> — 原文摘录，PDF p.2；证据 `digest-material-2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d-excerpt-2@1`

> 10 月 29 日，Scale AI 与开源机器人项目 LeRobot 发布 FineART 数据与模型\[3\]。数据含 40,543 段双臂示范，共 1,718 小时、151 项任务，附有 533,913 条子任务标注。
> — 原文摘录，PDF p.3；证据 `digest-material-2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d-excerpt-3@1`

一手材料：

- FineART: Scale AI’s First Open-Source Robotics Dataset and Model | Scale Labs · Scale AI / Hugging Face · [原站](https://labs.scale.com/blog/fineart) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1OX3Wqa7OsP0tTAdK07ksGxRjuCINuoY6/view?usp=drivesdk)
  材料版本 `digest-material-c9e95a68803418d8d32183d48b236ff21ba81f4e3cb22435dd8867eb7d42c3e2@1`；获取方式 `http_full_text`。
  > In multi-step tasks, each action depends on the last. Missing one step can cause failure in the task. — 原文提取
  > open the box with a box cutter, unfold the flaps, remove the items. — 原文提取
- FineART: Fine-grained Annotated Robotic Trajectory Dataset and Vision-Language-Action Model for Bimanual Manipulation · Jade Choghari et al. (Scale AI & Hugging Face) · [原站](https://arxiv.org/html/2609.36416v1) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) / [主体档案：Jade Choghari](../entities/people/Jade%20Choghari.md) · [本地原件](../../../raw/e3cbd248d636cc9867a1d8190fc91eabb65494a69b6ffd02b03971340fdda9fa)
  材料版本 `digest-material-e3cbd248d636cc9867a1d8190fc91eabb65494a69b6ffd02b03971340fdda9fa@1`；获取方式 `http_full_text`。
  > Robots operating in real-world environments must execute complex, multi-step bimanual tasks over long horizons rather than single, isolated actions. — 原文提取
  > tasks. We also introduce FineART-VLA, a vision-language-action policy that predicts its own next subtask, and show that mid-training it this way yields substantial gains. — 原文提取
- pokebot | 破壳机器人 · 破壳机器人 · [原站](https://pokebot.com/ai) · [主体档案：破壳机器人（pokebot）](../entities/companies/%E7%A0%B4%E5%A3%B3%E6%9C%BA%E5%99%A8%E4%BA%BA%EF%BC%88pokebot%EF%BC%89.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1IPLKJV4XpsyDiYoR7HXwDVBUVywQeiMb/view?usp=drivesdk)
  材料版本 `digest-material-0a4a01d2dc53175d9ec23c9e535f2fe18fdb26a886daaba57c4b8487b40d866d@1`；获取方式 `http_full_text`。
  > Physical AI has advanced at an unprecedented pace over the past few years. As embodied models become more capable and robots learn increasingly complex tasks, generalization has become one of the most important challenges. — 原文提取
  > The development of language models offers a useful parallel. GPT-3 first demonstrated that language models could evolve from task-specific NLP tools into general-purpose foundation models capable of handling a wide range of tasks. — 原文提取
- Artificer by Nua: Frontier robotics task evaluation in 4B parameters · Nua · [原站](https://usenua.com/blog/artificer) · [主体档案：Nua AI, Inc.](../entities/companies/Nua%20AI%2C%20Inc..md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1mtpPE_-FnzMTJDzP_bjir2NC2UGh8-ip/view?usp=drivesdk)
  材料版本 `digest-material-3083ebf8a07ed04b44bc799bc2fb652f32bc8f0d6821fe5db27bdb52d2d80239@2`；获取方式 `http_full_text`。
  > Robot systems need feedback during training, evaluation, and deployment. An arm might grasp the right object, but place it in the wrong bin. A robot might have only completed part of its task before it stopped. — 原文提取
  > frontier level, beating out Opus 5.5 and GPT-6.1 Sol and GPT-6 Astra. — 原文提取
- PRIME W0: Physical Priors from World Models for Embodied Manipulation · PRIME W0论文作者 · [原站](https://arxiv.org/abs/2610.39528) · [主体档案：Huabin Peng](../entities/people/Huabin%20Peng.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1FxMJARiX00RzA6KhyhcZseDFlaGGl_Qx/view?usp=drivesdk)
  材料版本 `digest-material-0b0a472aa1b06d3ffe14a6c280b2022fd5b058b55937f62812f37944a40f51c0@1`；获取方式 `http_pdf`。
  > Vision-Language-Action (VLA) models \[6, 15, 5\] have emerged as a dominant paradigm for generalist robot policies, casting manipulation as conditional generation over visual and language tokens. — PDF p.1
  > Flow-matching action decoders exacerbate both issues. During denoising, early steps benefit from high-level task semantics while late steps require precise perceptual grounding and kinematically consistent trajectories. — PDF p.1
- AcrossDEX 1.0: From Human Motion Pretraining to Bimanual Dexterous Manipulation across Hand Embodiments · AcrossDEX论文作者 · [原站](https://arxiv.org/abs/2610.40210) · [主体档案：Xiaoyu Yang](../entities/people/Xiaoyu%20Yang.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1u5KBRJvz0Yt74FcvvdES3FKO9LdF0wOU/view?usp=drivesdk)
  材料版本 `digest-material-0461d6972d69b28ce383033adf529cfc374eb66a1db203b3dfd113c71d133942@1`；获取方式 `http_pdf`。
  > Abstract—Bimanual dexterous manipulation requires contin- uous coordination of wrist motion, finger contact, and object motion. Human videos provide rich manipulation experience. — PDF p.1
  > Index Terms—Bimanual dexterous manipulation, human mo- tion pretraining, cross-embodiment adaptation, imitation learn- ing, action chunking, reinforcement learning. — PDF p.1
- French startup Bleu Robotics secures €5 million to teach humanoid robots new tasks with fewer demonstrations · EU-Startups (引述 Benoît Berkoukchi 及 Contrarian Ventures) · [原站](https://www.eu-startups.com/2026/10/french-startup-bleu-robotics-secures-e5-million-to-teach-humanoid-robots-new-tasks-with-fewer-demonstrations/) · [主体档案：EU-Startups](../entities/labs/EU-Startups.md) · [本地原件](../../../raw/f9af44a1370cda067def75514671124c81e493518a53a8d99dc8dc2a8132035d)
  材料版本 `digest-material-f9af44a1370cda067def75514671124c81e493518a53a8d99dc8dc2a8132035d@1`；获取方式 `http_full_text`。
  > French startup Bleu Robotics secures €5 million to teach humanoid robots new... — 原文提取
  > , a Paris-based startup building AI models for industrial humanoid robots, has raised a €5 million pre-Seed round, to reach its goal of reducing the full humanoid robot deployment process to one hour or shorter. — 原文提取

归属与范围：SourceMind八条行业动态全面穿透：除保留Scale AI FineART博客、破壳机器人RoboAPI、Nua博客、PRIME W0与AcrossDEX 1.0论文外，新抓取并快照arXiv:2609.36416v1论文正文（含Tables 1-4与局限声明）、EU-Startups关于Bleu Robotics 500万欧元融资全文以及Nua官网完整SVG实测榜单(ArmNet268 92.84%、RoboReward 0.4308)；Cheeky Pint Altman播客页面返回403且Logan Olson X原帖无法直采，相关未得原件与缺少第三方基准的宣称保留在gaps中。

来源缺口：

- `unavailable`：Cheeky Pint访谈页面(cheekypint.substack.com/p/why-sam-altman-is-against-a-single)触发Cloudflare 403阻断，未取得Altman原话全文记录，仅能依据外部公开新闻转述确认大意。
- `unavailable`：开发者Logan Olson第5版抓糖果演示(x.com/jloganolson/status/2115920901791449142)因X页面抓取受限，未取得一手原帖正文与演示视频。
- `pending_verification`：Bleu Robotics声称的10次示范少样本、\<=1小时部署与99%+准确率仅源自创始人在EU-Startups采访口述；破壳机器人RoboAPI与Nua Artificer亦缺乏独立第三方的跨场景复现评测报告。

[返回赛道总览](../赛道总览.md#digest-2b182ce9bb5eb028) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
