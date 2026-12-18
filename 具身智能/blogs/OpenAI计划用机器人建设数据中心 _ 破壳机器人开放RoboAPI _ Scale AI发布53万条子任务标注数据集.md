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

- 观点：近期六项具身智能开源与商业进展共同指向一条清晰的工程演进脉络——行业正从“单纯堆叠遥操作轨迹时长”转向“细粒度子任务标注、异构数据混合世界模型、仿真辅助跨本体灵巧手迁移及专用进度验证器”的全链路提效。
- 定义：本篇汇总 Scale AI 与 Hugging Face 联合推出的 FineART/FineART-VLA、Lumos 与多校合作的 PRIME W0、AcrossDEX 1.0、破壳机器人 RoboAPI/Poke-Aurora、Nua Artificer 及法国初创 Bleu Robotics 六项近期具身基础设施进展。
- 背景与归属：资料覆盖 arXiv 预印本（2609.36416v1、2610.39528、2610.40210）及开源社区/初创公司公开披露，聚焦长程任务拆解、世界模型表征与灵巧手迁移效率。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Representative demonstrations from FineART dataset. FineART is the largest…](assets/auto_pdf_2b182ce9_fig1.webp)
![原论文 p.4 · Figure 2. FineART dataset overview. (a) Distinct object classes represented in FineAR…](assets/auto_pdf_2b182ce9_fig2.webp)
![原论文 p.5 · Figure 3. FineART annotation schema. A multi-stage task with demonstration-level and…](assets/auto_pdf_2b182ce9_fig3.webp)
![原论文 p.8 · Figure 4. Success rate of FineART-VLA by task regime (ID, partial ID, OOD) with subta…](assets/auto_pdf_2b182ce9_fig4.webp)
![原论文 p.10 · Figure 5. Evaluation of subtask training on instruction following tasks (Run 1.3 aga…](assets/auto_pdf_2b182ce9_fig5.webp)
![原论文 p.11 · Figure 6. FineART-VLA cross-embodiment YAM evaluation. Policies are mid-trained for…](assets/auto_pdf_2b182ce9_fig6.webp)
<!-- primary-visual-gallery:end -->

## 细粒度子任务数据与世界模型策略（FineART 与 PRIME W0）

- FineART 数据集体量：由 Scale AI 与 Hugging Face 联合发布（arXiv:2609.36416v1），基于 Trossen ALOHA2 平台采集 40,543 条轨迹、1,718 小时、1.855 亿帧图像与 151 项任务，标注 533,913 条细粒度子任务标签（达 ABC-130K 的 2.5 倍），且 22.8% 为接触密集型长尾操作。
- FineART-VLA 架构与实测：在 π0.5 基础上结合 2B Gemma 骨干与 300M 动作专家，并采用 Knowledge Insulation 机制实现 7.5 倍训练加速；在 3,400 次真机测试（rollouts）中，空间消歧任务成功率由 32% 跃升至 100%，在 Mobile YAM 平台展现 10 倍数据效率（125 条数据达 26.4%，优于基线 1,250 条的 18.4%）。
- 长程自主规划断点：FineART 论文同样坦承，在完全脱离人工子任务提示（human subtask hints）的纯自主长程任务中，策略端到端成功率仍为 0.0%，凸显高层规划与底层执行解耦仍是未解难题。
- PRIME W0 异构混合训练：由 Lumos 联合清华大学、CUHK 与 NUS 提出（arXiv:2610.39528），整合 10,000 小时异构数据（60% 遥操作、30% UMI 便携采集、10% 仿真）。
- PRIME W0补充：采用逐层 KV 融合、异步子目标世界模型（async subgoal WM）、Cholesky ADM 与 Top-2 MoE 架构，在 LIBERO 达 99.1%（Long 98.6%），真机实测 78.1% 领先 π0.5 的 69.1%。

## 跨本体灵巧操作与生态工具（AcrossDEX、破壳、Nua 与 Bleu）

- AcrossDEX 1.0 跨手型迁移：论文（arXiv:2610.40210）将 HOT3D 数据集中的 99 段人手视频片段重定向至 Genesis 仿真环境中的 Inspire 与 Allegro 灵巧手。
- AcrossDE延伸：结果显示基础行为克隆（BC）在开盒任务达 40.6%，显著高于 Flow Matching（18.8%）与 Diffusion（9.4%），在物体旋转任务达 100% 与 93.3%，但目前仍局限为纯仿真验证（sim-only）。
- 破壳机器人 RoboAPI / Poke-Aurora：由许华哲团队推进，结合主从控制（MRC）与 UMI 鱼眼视觉采集方案，在团队自建基准上录得 86.0%、54.1% 与 87.7% 的任务成功率，优于其内部对比的 Astra 与 π0.5 基线。
- Nua Artificer 进度验证器：定位为 4B 参数量的专用操作进度验证模型（progress verifier），用于替代通用大模型进行过程打分与失败截断，目前公开信息仅以图表形式披露，尚未发布完整技术报告与权重。
- Bleu Robotics 溯因学习路线：总部位于巴黎，近期完成 500 万欧元（€5M）Pre-Seed 融资，主打溯因学习（abductive learning）小样本范式；创始人宣称仅需 10 次演示、1 小时即可在产线任务实现 99%+ 成功率，但缺乏第三方独立评测。

## 基础设施演进共性与工程落地启示

- 数据维度从“时长”转向“结构密度”：FineART 用 53 万余条细粒度子任务标签撬动 Mobile YAM 10 倍数据效率，PRIME W0 则以 60% 遥操作、30% UMI 与 10% 仿真的异构混合架构突破单一采集上限，说明高质量标注密度与多源配比正取代单纯堆小时数。
- 灵巧手与专用验证器补齐短板：AcrossDEX 1.0 探索人手视频经仿真重定向至 Inspire/Allegro 灵巧手，Nua Artificer 用 4B 专用模型接管过程进度判定，两者分别瞄准“末端执行器跨本体迁移”与“降低闭环自检幻觉”两大产业刚需。
- 商业化披露分层：对比 Scale AI/Hugging Face 与高校联合体完整开源数据与论文指标，部分商业初创团队（如 Bleu Robotics、破壳机器人）仍以自建榜单或单方宣称为主，投资与工程选型须严格区分可复现基准与早期路演叙事。

## PRIME W0 架构设计与四阶段训练管线拆解（一手论文补充）

- 问题定义与作者团队：PRIME W0（Physical pRIors from World Models for Embodied Manipulation，arXiv:2610.39528v1，2026-10-29 发布）由 Lumos SZ Lab、Lumos Robotics 联合清华大学（THU）、香港中文大学（CUHK）与南洋理工大学（NTU）团队提出（作者包括 Huabin Peng、Fagang Jin、Yancong Wei、Tengfei Ma、Chuhang Liu、Chao Yu 与 Liqing Chen）。论文指出当前前馈式 VLA 普遍受限于“动力学—语义断层”（dynamics–semantics gap）：其一是时间近视（temporal myopia），单靠当前帧难以处理遮挡、接触歧义与多阶段长程操作，而对每帧历史重复运行完整 VLM 又计算代价过高；其二是语义压缩（semantic compression），单层压缩特征会丢失 VLM 中间层累积的层级语义与空间几何信息，削弱流匹配去噪早期的高层语义引导与后期的精细运动控制。
- 三项协同架构机制：针对上述瓶颈，PRIME W0 提出分层条件流匹配框架：（1）逐层 KV 注入（per-layer KV injection），将预训练 VLM 各中间层的键值对直接注入 Adaptive MoE 动作专家，保留从全局任务意图到局部空间锚点的多尺度表征；（2）动力学感知条件化，结合异步世界模型子目标图像预测（async world-model subgoal-image prediction）与 DINOv2 历史帧语义桥接（historical-frame semantic bridge），以低算力开销同时引入向前视觉锚点与长程历史运动趋势；（3）动作动力学流形流匹配（Action Dynamic Manifold，ADM），采用具备协方差结构的噪声建模机器人关节间的运动学耦合约束，使生成轨迹贴合低维物理可行流形。
- 四阶段联合训练流程：PRIME W0 将训练拆分为四步递进流水线——第一阶段开展通用多模态 VLM 预训练（涵盖图文描述与 VQA）；第二阶段引入几何感知动作分词（DAT action tokens），在遥操作、UMI 与仿真混合语料上进行视觉运动下词预测（NTP）预训练；第三阶段冻结 VLM，装配 DiT 流匹配解码器、世界模型注入与 Adaptive MoE 专家进行连续动作与状态去噪预训练；第四阶段联合解冻 VLM 与动作专家实施端到端 SFT，以复合目标统一优化流匹配、MoE 负载均衡及 VLM/WM 辅助监督，并可选引入动作前缀 token 缩短推理去噪步数。

## 交叉核查与口径边界

- 信源完备度缺口：本工作台核查确认，本期原始汇总清单中原计划收录的 Sam Altman Cheeky Pint 访谈因 403 访问受限、Logan Olson 的 X 帖文因平台拦截均未能抓取正文，未纳入本次结论。
- 基准可比性边界：FineART 与 PRIME W0 具备完整 arXiv 论文及可复现指标，而 AcrossDEX 1.0 尚未过真机迁移关，破壳机器人为自建基准、Nua Artificer 仅有图表、Bleu Robotics 属创始人单方宣称，跨项目成功率不可直接横向比较。
- 本工作台推断：2026 年底具身基座模型的竞争焦点已从“单一真机数据量”转向“细粒度子任务切分 + UMI/仿真异构混合 + 专用验证器闭环”，其中脱离人工提示的自主长程规划仍是全行业共同瓶颈。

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
