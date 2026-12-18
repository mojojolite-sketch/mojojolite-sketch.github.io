---
title: "具身智能六项前沿进展：FineART、PRIME W0 与灵巧手跨本体迁移实测"
type: blog_digest
sector: "具身智能"
source: "Scale AI & Hugging Face / PRIME W0 / AcrossDEX / 破壳机器人 / Nua / EU-Startups (Bleu Robotics)"
published_at: "2026-10-30"
raw_sha256: "2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d"
material_version: "digest-material-2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d@1"
origin_url: "https://arxiv.org/html/2609.36416v1"
trigger_source: "SourceMind"
trigger_url: ""
trigger_title: "OpenAI计划用机器人建设数据中心 / 破壳机器人开放RoboAPI / Scale AI发布53万条子任务标注数据集"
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
# 具身智能六项前沿进展：FineART、PRIME W0 与灵巧手跨本体迁移实测

2026-10-30 · Scale AI & Hugging Face / PRIME W0 / AcrossDEX / 破壳机器人 / Nua / EU-Startups (Bleu Robotics) · 有来源缺口

[本地原件归档](../../../raw/2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d) · 固定材料版本 `digest-material-2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d@1` · [一手原站](https://arxiv.org/html/2609.36416v1)

## 观点

- 观点：六项近期具身开源与商业进展共同印证，行业瓶颈已从「堆叠单一遥操作时长」转向==细粒度子任务标注密度、异构多源世界模型、仿真辅助灵巧手重定向与专用进度验证器的全链路提效==，但脱离人工子任务提示的纯自主长程规划仍接近归零。
- 定义：横评 FineART/FineART-VLA、PRIME W0、AcrossDEX 1.0、破壳机器人 RoboAPI/Poke-Aurora、Nua Artificer 及 Bleu Robotics 六项具身基础设施进展。
- 背景与归属：综合 arXiv 预印本（2609.36416v1、2610.39528、2610.40210）、Scale AI 博客与欧洲融资披露（EU-Startups），覆盖学术开源与商业初创两类证据口径。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Representative demonstrations from FineART dataset. FineART is the largest…](assets/auto_pdf_2b182ce9_fig1.webp)
![原论文 p.4 · Figure 2. FineART dataset overview. (a) Distinct object classes represented in FineAR…](assets/auto_pdf_2b182ce9_fig2.webp)
![原论文 p.5 · Figure 3. FineART annotation schema. A multi-stage task with demonstration-level and…](assets/auto_pdf_2b182ce9_fig3.webp)
![原论文 p.8 · Figure 4. Success rate of FineART-VLA by task regime (ID, partial ID, OOD) with subta…](assets/auto_pdf_2b182ce9_fig4.webp)
![原论文 p.10 · Figure 5. Evaluation of subtask training on instruction following tasks (Run 1.3 aga…](assets/auto_pdf_2b182ce9_fig5.webp)
![原论文 p.11 · Figure 6. FineART-VLA cross-embodiment YAM evaluation. Policies are mid-trained for…](assets/auto_pdf_2b182ce9_fig6.webp)
<!-- primary-visual-gallery:end -->

## 领域运行图景与关键约束锚点

2026 年底工业与开源具身栈面临四道现实工程约束，Interact Analysis 统计显示去年全球生产的 2 万余台人形机器人仅约 10% 进入真实场景应用，症结集中在数据效率与长程可靠性：
- 单一任务标签粒度过粗：传统开源数据常把整段操作只标为一句「拆箱」，导致底层策略在多步依赖任务中漏步即崩；提高「子任务级时间戳标注密度」成为撬动 10 倍数据效率的新杠杆。
- 前馈 VLA 的「动力学—语义断层」：传统视觉-语言-动作模型每步只看当前帧，存在时间近视（难处理遮挡与多阶段接触歧义，而逐帧重跑 VLM 算力过高）与语义压缩（单层瓶颈丢弃 VLM 中间层空间几何特征）两大短板。
- 跨本体灵巧手数据稀缺与闭环验错缺口：高自由度灵巧手遥操极慢，需借人手视频仿真重定向跨本体复用；同时通用大模型做执行进度裁判易发幻觉，催生专用小参数进度验证器（progress verifier）。
- 工厂端黑箱不可解释与小样本诉求：制造业难以提供数百小时示教且要求 99%+ 良率与安全可解释，推动部分欧洲初创绕开端到端黑箱，尝试溯因学习（abductive learning，结合符号规则推理与小样本归纳的混合学习范式）。

## 细粒度子任务与异构世界模型主线（FineART 与 PRIME W0）

- FineART 与 FineART-VLA（Scale AI & Hugging Face，arXiv:2609.36416v1）：基于 Trossen ALOHA2 采得 40,543 条轨迹、1,718 小时、1.855 亿帧与 151 项任务，标注 533,913 条细粒度子任务（为 ABC-130K 的 2.5 倍），其中 22.8% 属接触密集长尾操作。模型在 π0.5 基础上耦合 2B Gemma 骨干与 300M 动作专家，借助 Knowledge Insulation（知识隔离，冻结或隔离预训练 VLM 语义梯度免受动作头破坏）实现 7.5 倍训练加速 → ==在 3,400 次真机 rollout 中将空间消歧由 32% 拉升至 100%，并在 Mobile YAM 上跑出 10 倍数据效率（125 条达 26.4%，超越基线 1,250 条的 18.4%）==；但论文坦承完全脱离人工子任务提示的纯自主长程成功率仍为 0.0%。
- PRIME W0（Lumos 联合清华、CUHK、NTU，arXiv:2610.39528v1）：整合 10,000 小时异构数据（60% 遥操作、30% UMI 便携采集、10% 仿真），以三项机制打通动力学—语义断层：
  - 逐层 KV 注入（per-layer KV injection）：将预训练 VLM 各中间层键值对直接送入 Adaptive Top-2 MoE 动作专家，保留全局意图到局部几何的多尺度表征。
  - 动力学感知条件化：结合异步世界模型子目标图像预测（async subgoal WM）与 DINOv2 历史帧语义桥接，以低算力同时补齐向前视觉锚点与长程历史趋势。
  - 动作动力学流形流匹配（Cholesky ADM）：用带协方差结构的噪声建模关节运动学耦合约束，使生成轨迹贴合低维物理可行流形。
- PRIME W0 四阶段训练与实测：先完成通用 VLM 预训练与几何感知动作分词（DAT）下词预测，再冻结 VLM 训练 DiT 流匹配解码器与 Adaptive MoE，最后解冻联合端到端 SFT（可选动作前缀压缩去噪步数） → ==在 LIBERO 达 99.1%（Long 98.6%），真机实测 78.1% 领先 π0.5 的 69.1%==。

## 六项进展横向对标与证据分层

| 项目 / 机构 | 切入层与核心机制 | 已公开量化实测 | 证据等级与核心短板 |
| --- | --- | --- | --- |
| FineART-VLA（Scale AI / HF） | 53.4 万细粒度子任务 + 知识隔离 | 空间消歧 32%→100%；Mobile YAM 10 倍样本效率 | arXiv 论文 + 开源数据；无人工提示自主长程 0.0% |
| PRIME W0（Lumos / 清华等） | 1 万小时异构混合 + 逐层 KV + ADM | LIBERO 99.1%；真机 78.1%（π0.5 69.1%） | arXiv 论文 + 消融完备；强依赖四阶段多源管线 |
| AcrossDEX 1.0（arXiv:2610.40210） | HOT3D 99 段人手视频重定向至 Inspire/Allegro | 开盒 BC 40.6% 胜 Flow 18.8%/Diff 9.4%；旋转 100%/93.3% | 纯 Genesis 仿真（sim-only），尚未过真机迁移关 |
| 破壳机器人（许华哲团队） | RoboAPI / Poke-Aurora（主从控制 MRC + UMI 鱼眼） | 自建基准 86.0% / 54.1% / 87.7%，胜内部 Astra/π0.5 | 仅自建内部基准，缺少第三方开源复现 |
| Nua Artificer | 4B 专用操作进度验证器（替代通用大模型） | 仅以展示图表披露进度打分与失败截断 | 无技术报告、无公开权重与独立评测 |
| Bleu Robotics（巴黎，€5M Pre-Seed） | 溯因学习小样本可解释产线控制 | 宣称 10 次演示、1 小时即达 99%+ 产线准确率 | 创始人单方路演口径，缺第三方工业审计 |
- System 1–System 2 生态切入与欧洲工业对照：FineART-VLA 作为 Hugging Face LeRobot 生态首个开源双系统（System 1 执行动作专家 + System 2 子任务推理骨干）实现，把「开箱—掀盖—取出物品」拆成带起止时间戳的细粒度动作切片，直接瞄准多步操作缺步即崩的痛点；商业侧则呈现明显分化——据 Interact Analysis 统计，去年量产的 20,000 余台人形机器人中仅 10% 落地真实作业，端到端黑盒动辄需要数百小时训练数据且难保产线安全，这正是 Bleu Robotics（€5M Pre-Seed）押注 10 次示教可解释溯因学习的现实背景，同期欧洲工业具身融资亦向垂直软件与技能栈集中（法国 Inbolt 融资 €11M、挪威/美国 Trener Robotics 融资 €26M、比利时 Motion 融资 €1.7M）。
- 动力学—语义断层拆解：PRIME W0 论文（arXiv:2610.39528v1，Lumos SZ Lab 联合清华、CUHK、NTU）将传统前馈 VLA 瓶颈归为两项耦合缺陷——一是时间近视（temporal myopia），只看当前帧难解遮挡与接触歧义，逐帧重跑完整 VLM 又算力过载；二是语义压缩（semantic compression），单层特征丢失 VLM 中间层累积的层级语义与空间几何，削弱流匹配去噪早期的高层引导与后期精细控制，这解释了其同时引入逐层 KV 注入、异步子目标世界模型、DINOv2 历史语义桥接与 Cholesky ADM 协方差噪声的必要性。

## 工程边界与可复现条件

- 跨项目不可直接横向比拼：本工作台核查确认，六项进展在评测环境与披露透明度上分层显著——FineART 与 PRIME W0 具备完整预印本与真机消融，AcrossDEX 1.0 停留在纯仿真，破壳为内部自测，Nua 仅有图表而 Bleu 属融资通稿单方宣称，选型须严防将路演数字与公开基准混比。
- 原始汇总抓取缺口：本期原清单中的 Sam Altman Cheeky Pint 访谈因 403 访问受限、Logan Olson 的 X 帖文因平台拦截均未获正文，未纳入本篇结论。
- 产业演进判断：本工作台推断，2026 年底具身竞争焦点已转向「细粒度子任务切分 + UMI/仿真异构混合 + 专用进度验证器」组合拳，但完全脱离人工拆解的自主长程规划仍是全行业共同未解瓶颈。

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
