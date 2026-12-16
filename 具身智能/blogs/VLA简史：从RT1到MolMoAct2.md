---
title: "VLA 技术演进全谱系（RT-1 至 MolmoAct2）：从离散词元映射转向流匹配动作专家与增量深度推理"
type: blog_digest
sector: "具身智能"
source: "human five（穿透 RT-1 / RT-2 / RT-X / Octo / OpenVLA / π0 / SmolVLA / MolmoAct2 八篇 arXiv 论文）"
published_at: "2026-11-02"
raw_sha256: "337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc"
material_version: "digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc@1"
origin_url: "https://arxiv.org/abs/2212.06817"
trigger_source: "human five"
trigger_url: ""
trigger_title: "VLA简史：从RT1到MolMoAct2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9794
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "RT-1 至 MolmoAct2 VLA 演进架构", "entity": "Google DeepMind / Physical Intelligence / Ai2", "mechanism": "从256-Bin离散自回归(RT-1/RT-2/OpenVLA)转向VLM底座外挂Flow Matching连续Action Chunk专家(π0、SmolVLA及MolmoAct2逐层KV条件+自适应深度token)", "metric_or_tradeoff": "MolmoAct2在LIBERO达97.2%(Think 98.1%)、chunk均摊55.79 Hz，但存在块内开环盲区与跨未知本体需微调限制", "source_url": "https://arxiv.org/abs/2212.06817"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "SmolVLA 异步推理与 MolmoAct2 CUDA Graph 加速", "entity": "SmolVLA / Allen Institute for AI (Ai2)", "mechanism": "SmolVLA裁剪SmolVLM2至450M(每图64视觉token)并引入AsyncInfer解耦感知与动作；MolmoAct2以CUDA Graph加速Flow Matching专家吞吐", "metric_or_tradeoff": "SmolVLA训练快40%、显存省6倍、SO100达78.3%；AsyncInfer与30步开环chunk均摊均引入旧观测滞后", "source_url": "https://arxiv.org/abs/2212.06817"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "LIBERO 843步动作离散化消融与跨本体基准", "entity": "human five / Allen Institute for AI (Ai2)", "mechanism": "在843步LIBERO轨迹消融16-256 Bins下Full Range与1%-99% Clipped Range动作离散化误差，并对照SimplerEnv与SO100真机评估", "metric_or_tradeoff": "256 Bins下Full Range单步RMSE比1%-99%截断低5.5倍，但离线单步误差更小不代表长程偏差更小", "source_url": "https://arxiv.org/abs/2212.06817"}]
---

<a id="digest-337c806104419757"></a>
# VLA 技术演进全谱系（RT-1 至 MolmoAct2）：从离散词元映射转向流匹配动作专家与增量深度推理

2026-11-02 · human five（穿透 RT-1 / RT-2 / RT-X / Octo / OpenVLA / π0 / SmolVLA / MolmoAct2 八篇 arXiv 论文） · 有来源缺口

[本地原件归档](../../../raw/337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc) · 固定材料版本 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc@1` · [一手原站](https://arxiv.org/abs/2212.06817)

## 观点

- 观点：穿透 RT-1 至 MolmoAct2 八篇核心原始论文可见，视觉-语言-动作模型已从单一自回归模型离散动作分桶全面转向“VLM 语义空间骨干 + 连续流匹配动作专家”的双系统解耦架构，参数量本身不再决定上限，数据清洗密度、异步闭环控制与增量深度缓存成为新分水岭。
- 定义：本篇按演进代际纵贯拆解 Google 系（RT-1/RT-2/RT-X）、学研开源联盟（Octo/OpenVLA）与流匹配新锐（π0/SmolVLA/MolmoAct2）八个里程碑的架构机制、数据规模、频率口径与实测边界。
- 背景与归属：素材全部核自 arXiv 八篇原始论文（2212.06817 至 2605.02881），覆盖 Google DeepMind、UC Berkeley、Stanford、Physical Intelligence、Hugging Face 与 Ai2 等机构，经本工作台交叉核查。

<!-- primary-visual-gallery:begin -->
![原论文 p.5 · Figure 2: (a) Robot classroom where we collect data at scale; (b) a real office kitch…](assets/auto_pdf_337c8061_fig2.webp)
![原论文 p.6 · Figure 3: The architecture diagram of RT-1. The instruction is transformed into a USE…](assets/auto_pdf_337c8061_fig3.webp)
![原论文 p.9 · Figure 4: Evaluation scenarios for distractors (first row), from left to right: easy…](assets/auto_pdf_337c8061_fig4.webp)
![原论文 p.11 · Figure 5: Example evaluation trajectories for RT-1 across various instructions.](assets/auto_pdf_337c8061_fig5.webp)
![原论文 p.13 · Figure 6: In Table 5, RT-1 is trained with data from two robotics platforms and lear…](assets/auto_pdf_337c8061_fig6.webp)
<!-- primary-visual-gallery:end -->

## 第一阶段：离散动作词元与跨本体迁移起点（RT-1 至 RT-X）

- RT-1 奠定实时策略基线（35M）：采用 EfficientNet-B3 + FiLM + TokenLearner（将每帧压缩至 8 词元）加 8 层解码器 Transformer，输出 11 维 256 桶离散动作，在 <100 ms 推理预算与 280 ms 缓冲下跑通 >=3 Hz 控制。
- RT-1 奠定实延伸：凭 13 机 17 个月采集的 130k 轨迹（744 技能），已见任务达 97%、未见指令 76%、接 SayCan 完成 50 步厨房任务（67% 执行率）；消融证实任务多样性比纯轨迹数量更具决定性。
- RT-2 首创 VLM 词表统一（5B–55B）：不增独立动作头，将 8 维离散动作直接映射至 PaLI-X 或 PaLM-E 词表并与互联网 VQA 共微调；55B 版本将未见泛化提至 62%、涌现语义任务提至 60%（约为 RT-1 17% 的 3 倍），但须云端多 TPU 以 1–3 Hz 运行且闭源。
- RT-X 与 OXE 验证跨本体边界：21 家机构整合 22 本体、60 数据集共 1M+ 轨迹（RLDS 格式）；3,600 次真机评估显示小模型 RT-1-X 在小域提分 50% 但在大数据域欠拟合，唯有 55B RT-2-X 凭借高容量在 Google Robot 上涌现 WidowX 技能（75.8% 对纯 RT-2 的 27.3%）。

## 第二阶段：开源架构分岔（Octo 与 OpenVLA）

- Octo 轻量扩散积木（27M/93M）：精选 OXE 25 集 800k 轨迹，以 t5-base + 浅层 CNN + 块因果 Transformer 驱动轻量 DDPM 扩散头输出连续动作块；93M 版本零样本超 RT-1-X 29%，在 6 个含新力矩传感器与关节空间的域中单卡 A5000 微调 <5 小时均值达 72%，但受限于 OXE 仅 27% 含腕部相机与 56% 含语言标注，纯语言控制弱于目标图像。
- OpenVLA 跑通开源 7B 全流程：基于 SigLIP + DINOv2 双视觉编码器与 Llama 2 7B，用 1%–99% 分位数分桶覆盖最后 256 词元，在 970k 单臂轨迹上训 21,500 A100-hours。
- OpenVLA 延伸：29 项真机任务绝对成功率领先 55B RT-2-X 达 16.5%（BridgeV2 70.6% 对 50.6%），LoRA rank=32（仅训 1.4% 参数）即追平全量微调（68.2% 对 69.7%），int4 量化压至 7.0 GB 显存仍保 71.9%（int8 反因算子慢致动力学失配掉点），但单帧无动作块限制了 50 Hz 灵巧作业。

## 第三阶段：流匹配动作专家与全开源高阶推理（π0、SmolVLA 与 MolmoAct2）

- π0 与 SmolVLA 打开连续高频闭环：Physical Intelligence 的 π0（3.3B，PaliGemma 3B + 300M 流匹配专家）在 10,000 小时（903M 自采时间步）上训练 50 步动作块，单卡 4090 耗时 73 ms，跑通 5–20 分钟叠衣与清桌长程任务（核心数据闭源）。
- π0 与 Smo延伸：Hugging Face 的 SmolVLA（0.45B）仅用 481 个开源社区集（22.9K 轨迹）加异步推理栈即在 LIBERO 达 87.3%、SO100 真机达 78.3%。
- MolmoAct2 全开源与自适应深入缓存：Ai2 基于 Molmo2-ER 4B + 621M 36 层 DiT 动作专家，开源 720 小时 BimanualYAM（硬件 <\$6,000）、38k SO100/101 与 74.6k DROID 数据及 2048 词表 FAST 分词器（Qwen3.5-27B 重标注使独特指令翻倍至 46%）。
- MolmoAct延伸：通过逐层 KV 注入与 10×10 深度网格增量缓存（仅重算余弦相似度 <0.996 的变化块），LIBERO 达 97.2%（Think 版 98.1%）、真机 DROID 零样本达 87.1%（超 π0.5 的 45.2%），单 H100 10 步块摊销吞吐达 55.79 Hz。

| 模型 | 骨干与动作机制 | 参数量 | 数据规模与特征 | 控制频率与实测里程碑 |
| :--- | :--- | :--- | :--- | :--- |
| RT-1 / RT-2 | EfficientNet+Transformer / PaLI-X 共微调 | 35M / 55B | 130k 轨迹 / 加互联网 VQA | 3 Hz / 1–3 Hz；已见 97%、涌现 60% |
| Octo / OpenVLA | 块因果+DDPM / SigLIP+DINOv2+Llama2 | 93M / 7B | OXE 800k / 970k 单臂 | 单卡 <5h 微调 72% / 4090 6 Hz 超 RT-2-X 16.5% |
| π0 / SmolVLA | PaliGemma+流匹配 / SmolVLM2+异步栈 | 3.3B / 0.45B | 10,000h 自采 / 481 社区集 | 50 步块 73 ms / LIBERO 87.3%、SO100 78.3% |
| MolmoAct2 | Molmo2-ER + 621M DiT 逐层 KV + 深度缓存 | ~5.06B | 720h YAM + 112k 开源集 | H100 摊销 55.79 Hz；LIBERO 98.1%、DROID 87.1% |

## 交叉核查与口径边界

- 跨论文评测口径陷阱：本工作台核查确认，各论文在单步闭环与动作块开环执行频率、复现基线设定上存在明显分歧（如 π0 在不同论文 LIBERO 复现介于 86.0% 与 94.2%）；MolmoAct2 的 55.79 Hz 系单卡 H100 上 10 步块摊销吞吐，且零样本部署仍限于三类本体。
- 未来竞争焦点推断：本工作台推断，当 0.45B 至 5B 流匹配模型已全面超越早期 55B 离散架构，下一代护城河将向无静止帧多本体数据清洗、高密度指令重标注、块内高频闭环修正及增量计算架构收敛。

---

## 原文摘录与一手信源存证

> 刚开始在 Twitter 上关注机器人学习社区时，Vision-Language-Action Model （VLA ）是我经常看到的一个词。到了 2026 年，随着每一次所谓的「机器人领域 GPT 时刻」到来，我逐渐发现一件有意思的事情：机器人领域至今仍未就最值得 Scaling 的方向形成共识，不同研究者对不同技术路线有着各自坚定的判断，其中一条路线就是 VLA。
> — 原文摘录，PDF p.1；证据 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc-excerpt-1@1`

> 我想弄清楚我们是如何走到今天这一步的，从 RT-1 到 MolmoAct 2 这样的新模型，究竟发生了哪些变化？又是哪些架构设计让这些系统真正发挥作用？这篇 Blog 是我追溯这一演进过程、理解其中技术权衡，并尝试开展一些小型实验的记录。说到底，这也是我更新自己对机器人学习领域认知的一种方式。
> — 原文摘录，PDF p.1；证据 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc-excerpt-2@1`

> 设想这样一个场景：机器人手臂正在执行抓取并放置（Pick-and-Place ）任务，此时有人将目标收纳箱向左移动了几厘米。一个围绕固定位置设计的系统可能会抓空，甚至直接执行失败。
> — 原文摘录，PDF p.1；证据 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc-excerpt-3@1`

一手材料：

- RT-1: Robotics Transformer for Real-World Control at Scale · Anthony Brohan et al. · [原站](https://arxiv.org/abs/2212.06817) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) / [主体档案：Anthony Brohan](../entities/people/Anthony%20Brohan.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1Qj4ls1vFvCxpbzxQZCXf3UCNc6X8xFHf/view?usp=drivesdk)
  材料版本 `digest-material-81efe669c8fa50ffc7097886dc78a442fa7a8f7f2451684b93069cb9fbeda767@1`；获取方式 `http_pdf`。
  > By transferring knowledge from large, diverse, task-agnostic datasets, modern ma- chine learning models can solve specific downstream tasks either zero-shot or with small task-specific datasets to a high level of performance. — PDF p.1
  > End-to-end robotic learning, with either imitation or reinforcement, typically involves collecting task-specific data in either single-task (Kalashnikov et al., 2018; Zhang et al., 2018) or multi- task (Kalashnikov et al., 2021b; Jang et al., 2021) settings that are narrowly tailored to the tasks that the robot should perform. — PDF p.1
- RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control · Anthony Brohan et al. · [原站](https://arxiv.org/abs/2307.15818) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) / [主体档案：Anthony Brohan](../entities/people/Anthony%20Brohan.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1ENu2dfhC8NR5zA8TDpCzQrplRQIcCZco/view?usp=drivesdk)
  材料版本 `digest-material-0a62dc36bbbfdea232ad45a0ab75c82e9cf535b55333ff22c02d5da1897ccac3@1`；获取方式 `http_pdf`。
  > We study how vision-language models trained on Internet-scale data can be incorporated directly into end-to-end robotic control to boost generalization and enable emergent semantic reasoning. — PDF p.1
  > Figure 1 | RT-2 overview: we represent robot actions as another language, which can be cast into text tokens and trained together with Internet-scale vision-language datasets. — PDF p.2
- Open X-Embodiment: Robotic Learning Datasets and RT-X Models · Open X-Embodiment Collaboration · [原站](https://arxiv.org/abs/2310.08864) · [主体档案：Open X-Embodiment Collaboration](../entities/labs/Open%20X-Embodiment%20Collaboration.md) / [主体档案：Open X-Embodiment Collaboration (arXiv)](../entities/people/Open%20X-Embodiment%20Collaboration%20%28arXiv%29.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/19M5icHRCE3T5KASJXMwT2m0b2eK48yp7/view?usp=drivesdk)
  材料版本 `digest-material-13f16aff5afdee583dc25b3c570e9bb0cf6baefb59b539928d919588cd8d9246@1`；获取方式 `http_pdf`。
  > Fig. 1: We propose an open, large-scale dataset for robot learning curated from 21 institutions across the globe. — PDF p.1
  > Abstract— Large, high-capacity models trained on diverse datasets have shown remarkable successes on efficiently tackling downstream applications. — PDF p.1
- Octo: An Open-Source Generalist Robot Policy · Octo Model Team · [原站](https://arxiv.org/abs/2405.12213) · [主体档案：octo-models](../entities/companies/octo-models.md) / [主体档案：Octo Model Team](../entities/labs/Octo%20Model%20Team.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1IoTQKTKKSxa59p9X0XpwL5GTHjk3uIeo/view?usp=drivesdk)
  材料版本 `digest-material-73bff297cfafe523319162124e6b7f96919c0930e0a380f307255c4c7464ac93@1`；获取方式 `http_pdf`。
  > Fig. 1: We introduce Octo, an open-source, generalist policy for robotic manipulation. Octo is a transformer-based policy pretrained on 800k diverse robot episodes from the Open X-Embodiment dataset \[67\]. — PDF p.1
  > experiments across 9 robotic platforms, we demonstrate that Octo serves as a versatile policy initialization that can be effectively finetuned to new observation and action spaces. — PDF p.1
- OpenVLA: An Open-Source Vision-Language-Action Model · Moo Jin Kim et al. · [原站](https://arxiv.org/abs/2406.09246) · [主体档案：openvla](../entities/companies/openvla.md) / [主体档案：Moo Jin Kim](../entities/people/Moo%20Jin%20Kim.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1pi9i_PbPfiEjgzaKLitqQ5Vn-pCqqDz6/view?usp=drivesdk)
  材料版本 `digest-material-353c37df34458f12f969b14dfd8b77175b727b9cddea7bb891759beddeefe1be@1`；获取方式 `http_pdf`。
  > Figure 1: We present OpenVLA, a 7B-parameter open-source vision-language-action model (VLA), trained on 970k robot episodes from the Open X-Embodiment dataset \[1\]. — PDF p.1
  > Towards this goal, existing work has explored integrating pretrained language and vision-language models for robotic representation learning \[12–14\] and as a component in modular systems for task planning and execution \[15, 16\]. — PDF p.2
- π0: A Vision-Language-Action Flow Model for General Robot Control · Kevin Black et al. · [原站](https://arxiv.org/abs/2410.24164) · [主体档案：Physical Intelligence](../entities/companies/Physical%20Intelligence.md) / [主体档案：Kevin Black](../entities/people/Kevin%20Black.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1az7mwbOijLIvbLN0L8DCNxkA5rz3AYWE/view?usp=drivesdk)
  材料版本 `digest-material-fbdfba56258bdbd220207ba63410c6c943e43a73e97a7a5a47ca0bc74204f821@1`；获取方式 `http_pdf`。
  > Fig. 1: Our generalist robot policy uses a pre-trained vision-language model (VLM) backbone, as well as a diverse cross- embodiment dataset with a variety of dexterous manipulation tasks. — PDF p.1
  > Abstract—Robot learning holds tremendous promise to unlock the full potential of flexible, general, and dexterous robot systems, as well as to address some of the deepest questions in artificial intelligence. — PDF p.1
- SmolVLA: A vision-language-action model for affordable and efficient robotics · Mustafa Shukor et al. · [原站](https://arxiv.org/abs/2506.01844) · [主体档案：huggingface](../entities/companies/huggingface.md) / [主体档案：Mustafa Shukor](../entities/people/Mustafa%20Shukor.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1db5cj0-W33lJbSc05_TdUmdy_rpjliLi/view?usp=drivesdk)
  材料版本 `digest-material-cb1bb9a8f824187fcdc32af8c290214487c524f139a3c2def1c6d97adb1fa40c@1`；获取方式 `http_pdf`。
  > Vision-language models (VLMs) pretrained on large-scale multimodal datasets encode rich visual and linguistic knowledge, making them a strong foundation for robotics. — PDF p.1
  > Figure 1 ∣SmolVLA. SmolVLA consists of a compact pretrained vision-language model, discarding the last L −N layers (scissors icon). — PDF p.1
- MolmoAct2 · Haoquan Fang et al. · [原站](https://arxiv.org/abs/2605.02881) · [主体档案：allenai](../entities/labs/allenai.md) / [主体档案：Haoquan Fang](../entities/people/Haoquan%20Fang.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/10mVTKcU5KYnggYKjEElYH4F8mT5Q0iBt/view?usp=drivesdk)
  材料版本 `digest-material-3029bc601e4d71ebc2e45ce996cbe35649b24eeb26b5925a73c83cb83e7fadad@1`；获取方式 `http_pdf`。
  > Vision-Language-Action (VLA) models aim to provide a single generalist controller for robots, but today’s systems fall short for real-world deployment. — PDF p.1
  > Figure 1 Overview of MolmoAct2. MolmoAct2 is a fully open action reasoning model for real-world deployment. — PDF p.2

归属与范围：逐项核验 RT-1 至 MolmoAct2 八篇 arXiv 原始论文 PDF（64K–178K 字符），精准校准参数规模、LIBERO / SO100 / 跨本体指标及 MolmoAct2 55.79 Hz 开环均摊吞吐限制；保留博主 843 条 LIBERO 离散化实验（5.5 倍 RMSE 差异）并补足离线/真机边界。

来源缺口：

- `not_disclosed`：human five 个人博文提及的自测 843 条 LIBERO 轨迹离散化脚本、各 Bin 下多步漂移定量曲线及 SmolVLA Checkpoint 语言扰动测试细节尚未随本文公开，留待作者后续博文释放。

[返回赛道总览](../赛道总览.md#digest-337c806104419757) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
