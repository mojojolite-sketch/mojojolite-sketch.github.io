---
title: "格秩科技 Envision AI 拆解：权龙团队的物理 AI 路线、Direct3D 开源实证与长程操作边界"
type: blog_digest
sector: "具身智能"
source: "格秩科技 Envision AI（权龙团队 2026-11-25 首发专访）· DreamTech Direct3D-V3 / HKUST MVSNet 一手论文"
published_at: "2026-11-26"
raw_sha256: "77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3"
material_version: "digest-material-77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3@1"
origin_url: "https://news.pedaily.cn/202611/572356.shtml"
trigger_source: "新质动能"
trigger_url: "https://mp.weixin.qq.com/s/RuXb7paKjrnqoh96hCiRWA"
trigger_title: "苹果背后的华人科学家，要做一家物理AI独角兽"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.5978
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Direct3D-S2 / Direct3D-V3 / Envision AI", "entity": "格秩科技（Envision AI）", "mechanism": "继承 Spatial Sparse Attention 与原生体素 SDF 扩散管线（Direct3D-V3 取消 VAE 隐空间瓶颈生成 1536 立方体素），升级为嵌入物理约束与逻辑代码的可微空间底座", "metric_or_tradeoff": "Direct3D-S2 v1.1 相对 FlashAttention-2 前向提速 12.2 倍，但柔性体接触与 1000 Hz 端侧真机控制尚无公开实测", "source_url": "https://mp.weixin.qq.com/s/RuXb7paKjrnqoh96hCiRWA"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Envision AI 可编程空间物理合成管线", "entity": "格秩科技（Envision AI）", "mechanism": "结合稀疏体素原生几何表征与可编程代码逻辑编码构建 Unreal Engine 场景、刚体机械传动与厂房物理模拟，生成面向下游模型蒸馏的高精度合成数据", "metric_or_tradeoff": "单方宣称将单场景成本由 100-600 美元压降至 10 美元以内，但碰撞穿模率与第三方对照评测未公开", "source_url": "https://mp.weixin.qq.com/s/RuXb7paKjrnqoh96hCiRWA"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Astranomy (RoboLab-120)", "entity": "NVIDIA Seattle Robotics Lab", "mechanism": "在 RoboLab-120 仿真基准评测 GPT-6 Astra 包装为持久化 Codex Agentic Policy 挂载工具链的成功率与推理开销，对比 Cosmos3-Nano 与 pi0.5", "metric_or_tradeoff": "Agentic Policy 达 74.8%（优于 Cosmos3-Nano 36.8% 与 pi0.5 28.0%），但依赖仿真推理期间暂停物理时钟且单回合耗 36.40 美元", "source_url": "https://mp.weixin.qq.com/s/RuXb7paKjrnqoh96hCiRWA"}]
---

<a id="digest-77d4ca33f8897fbf"></a>
# 格秩科技 Envision AI 拆解：权龙团队的物理 AI 路线、Direct3D 开源实证与长程操作边界

2026-11-26 · 格秩科技 Envision AI（权龙团队 2026-11-25 首发专访）· DreamTech Direct3D-V3 / HKUST MVSNet 一手论文 · 有来源缺口

[本地原件归档](../../../raw/77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3) · 固定材料版本 `digest-material-77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3@1` · [一手原站](https://news.pedaily.cn/202611/572356.shtml) · [触发线索（新质动能）](https://mp.weixin.qq.com/s/RuXb7paKjrnqoh96hCiRWA)

## 观点

- 观点：权龙、张飞虎、姚遥与 Philip Torr 组成的几何三维原班团队将 3D 生成、空间重建与物理仿真装入「形式化物理表征」叙事，Direct3D-S2/V3 与 LingBot-Map 已提供可复现底层实证，但格秩科技自身尚无白皮书、官网权重及与 DreamTech 的 IP 切分披露。
- 定义：格秩科技（深圳）有限公司（Envision AI，2026-06 注册），主打「空间—物理—泛化」三层架构的物理 AI 与世界模型初创团队。
- 背景与归属：综合量子位与投资界 2026-11-25 公开报道、相关成员开源论文（NeurIPS 2025 / ECCV 2026 / SIGGRAPH Asia 2026）及 CoRL 2026 基准实测整理；报道提及数亿元天使轮（元禾原点、君联资本、南山战新投、初心等），估值与股权细节未公开。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Mesh generation results from our method on different input images. Our meth…](assets/auto_pdf_77d4ca33_fig1.webp)
![原论文 p.4 · Figure 2. The framework of our Direct3D-S2. We propose a fully end-to-end sparse SDF…](assets/auto_pdf_77d4ca33_fig2.webp)
![原论文 p.5 · Figure 3. The framework of our Spatial Sparse Attention (SSA). We partition the input…](assets/auto_pdf_77d4ca33_fig3.webp)
![原论文 p.8 · Figure 4. Qualitative comparisons between other image-to-3D methods and our approach.](assets/auto_pdf_77d4ca33_fig4.webp)
![原论文 p.9 · Figure 5. User Study for Image-to-3D Generation.](assets/auto_pdf_77d4ca33_fig5.webp)
![原论文 p.10 · Figure 6. Qualitative comparisons of VAE reconstruction results. Note that we used a…](assets/auto_pdf_77d4ca33_fig6.webp)
![原论文 p.11 · Figure 7. Comparison of the forward and backward time of our SSA and FlashAttention…](assets/auto_pdf_77d4ca33_fig7.webp)
![原论文 p.11 · Figure 8. The visualization results of our Direct3D-S2 for image-to-3D generation ac…](assets/auto_pdf_77d4ca33_fig8.webp)
![原论文 p.12 · Figure 9. Ablation studies for the three modules of SSA at resolution 5123, where wi…](assets/auto_pdf_77d4ca33_fig9.webp)
<!-- primary-visual-gallery:end -->

## 团队谱系、自述架构与可复现开源底座

创始人兼董事长权龙（Long Quan）自 2001 年起主持 HKUST VisGraph 实验室，2015 年创立实景三维公司 Altizure 并于 2020 年被苹果收购，随后出任 Apple 空间智能首席科学家，主导 ARKit、Vision Pro 空间计算与 Object Capture 工业化落地。CEO 张飞虎系牛津大学博士，创立 DreamTech 并主导 Direct3D 开源系列，早年曾参与 6D.ai；前沿探索负责人姚遥系 HKUST 博士、南京大学副教授，为经典多视图立体重建框架 MVSNet（arXiv:1804.02505）作者及蚂蚁灵波 LingBot-Map（arXiv:2604.14141）共同通讯；工程负责人许景禧系 CUHK 博士、原腾讯会议初创成员；首席科学家由牛津大学院士、1998 年马尔奖得主 Philip Torr 出任。

格秩自述架构将物理世界拆为空间理解、物理动力学与策略泛化三层，强调几何与物理表征须同时满足可编程、可计算、可采样、可微分四项形式化属性，并借逻辑编码、稀疏表征与稀疏空间注意力（SSA）称训练效率提升 10×。据披露，团队已沉淀 3,000 万+ 空间物理数据、4,000 万+ 视频及 500 万+ 复杂 3D 场景，厂房漫游与刚体传动演示把单场景合成成本由 \$100–\$600 降至 <\$10、耗时由数小时压至分钟级，试图以显式几何先验避开纯视频世界模型的物理幻觉与算力黑洞。

- Direct3D-S2（NeurIPS 2025，arXiv:2505.17412）：提出空间稀疏注意力 SSA，前向加速 3.9×、反向加速 9.6×，仅需 8 张 GPU 即可训练 1024 分辨率 3D 扩散模型，对比传统 256 分辨率需 32 卡显著降本。
- Direct3D-V3（SIGGRAPH Asia 2026，2026-11-19 MIT 开源）：弃用 VAE 直接在原生 SDF 体素空间做 512/1024/1536 扩散，结合 DINOv3 ViT-H+ 视觉编码与 Muon 优化器，支持 `max_tokens=150,000` 与 `target_faces=2,000,000` 高面数生成。
- LingBot-Map（ECCV 2026 Oral，GitHub 19.1k 星）：以 518×378 分辨率、约 20 FPS 稳定跑通 >10,000 帧长程空间重建，属独立于 LingBot-World 2.0 的开源几何底座。
- 在线物理校准参照：NYU AdaJEPA（arXiv:2606.32026）展示 MPC 框架下 1 次梯度步在线自监督校准，说明静态几何表征向实时动力学闭环演进仍需轻量化在线更新。

## 物理规划路线对照与事实纠偏

除格秩主打的显式 3D 与形式化物理路线外，NVIDIA SRL Astranomy（CoRL 2026 LBR，RoboLab-120 长程操作基准）揭示了当前通用大模型驱动物理操作的真实代价与专用 VLA 差距：

| 策略路线 | RoboLab-120 成功率 | 延迟与算力代价 | 结构局限 |
| --- | --- | --- | --- |
| GPT-6 Astra Agentic Policy | 74.8%（得分 83.6%，vs Lakeside 51.0%） | 单步推理 13.37 s（占墙钟 97.8%），每集 30.9M tokens / \$36.40 | 依赖持久 Codex 脚手架且须暂停仿真，难以实时部署 |
| Direct Policy（EEF）/ Orchestrated | 66.3% / 66.5% | 每集 \$1.96 / \$17.72 | 移除文本历史仅保留视觉时成功率骤降至 56.5% |
| 专用 VLA（FLUX 3 Action / Cosmos3-Nano / π0.5） | 42.9% / 36.8% / 28.0% | 397.74 ms / 713.76 ms / 46.96 ms | 实时频率达标，但长程因果推理与跨任务泛化弱 |

对照上述剪刀差可见，格秩试图借显式 3D 稀疏表征与可微物理弥合「高智商慢思考」与「高频弱泛化」之间的鸿沟，方向具技术逻辑自洽性，但尚未公开任何端到端真机操作、多接触力控制或闭环策略消融数据。对于投资者与产业合作方而言，后续最关键的验证节点在于格秩能否把 Direct3D 级静态几何重建效率真正平移到动态接触物理与低延迟真机策略闭环中，而非停留在离线数字孪生场景生成，同时尽快补齐官网技术文档、可复现评测基准与开源生态边界说明。

## 交叉核查与口径边界

本工作台核查确认两项关键纠偏与三项缺口：其一，媒体履历常将 6D.ai 误归为 Google 收购，实据 AR Insider 记载 6D.ai 于 2020-03-31 被独立运营的 Niantic 收购；其二，格秩科技目前无公开官网、技术白皮书或开源模型权重，自述「10× 效率」「<\$10 单场景」与千万级数据规模均缺第三方复现审计；其三，张飞虎主导的 DreamTech/Direct3D 开源成果与格秩科技之间的知识产权切分及商业化归属尚未披露。

---

## 原文摘录与一手信源存证

> 11月25日，香港科技大学教授、前苹果空间智能首席科学家权龙，正式宣布二次创业，成立空间与物理AI公司格秩科技（Envision AI）。 这家今年6月才注册的公司，已于11月完成股权融资，并已牵手海内外多家头部科技大厂、实现了商业创收。
> — 原文摘录，文字段落 1；证据 `digest-material-77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3-excerpt-1@2`

> 团队把自研稀疏表征与空间稀疏注意力机制结合，让模型把计算资源集中在相关的空间位置，减少不必要的运算。团队称，光这一招就让模型训练效率提升了一个数量级。
> — 原文摘录，文字段落 2；证据 `digest-material-77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3-excerpt-2@2`

一手材料：

- 港科大教授权龙二次创业，成立Envision AI押注空间与物理AI（投资界 2026-11-25） · 投资界 (PEDaily) · [原站](https://news.pedaily.cn/202611/572356.shtml) · [主体档案：投资界 (PEDaily)](../entities/labs/%E6%8A%95%E8%B5%84%E7%95%8C%20%28PEDaily%29.md) · [本地原件](../../../raw/9578376e97fa3352cecfb5abf77440aee8d1f9c1996e12b53bc647f22ded6c3f)
  材料版本 `digest-material-9578376e97fa3352cecfb5abf77440aee8d1f9c1996e12b53bc647f22ded6c3f@1`；获取方式 `web_fetch_full_text`。
  > 权龙二次创业成立Envision AI，专注下一代空间物理基座模型，集结明星团队，已获多家头部科技企业合作创收。 — 原文提取
  > 空间与物理 AI 赛道迎来重磅新势力。 继此前创办的三维重建企业 Altizure 于 2020 年被苹果收购后，香港科技大学首 个计算机视觉实验室创始人、前苹果空间智能方向首席科学家权龙正式宣布二次创业，成立 Envision AI（格秩科技），面向下一代通用原生的空间物理基座模型。 — 原文提取
- 华人计算机视觉泰斗二次创业！离开苹果下场，专注下一代空间与物理AI（量子位 2026-11-25 首发报道） · 量子位 (QbitAI) · [原站](https://www.qbitai.com/2026/11/512498.html) · [主体档案：QbitAI Research](../entities/labs/QbitAI%20Research.md) · [本地原件](../../../raw/66434f57ba5315f149fce878ba3a2ce9face3e38068c0a37a785ae13ac4ea6c6)
  材料版本 `digest-material-66434f57ba5315f149fce878ba3a2ce9face3e38068c0a37a785ae13ac4ea6c6@1`；获取方式 `web_fetch_full_text`。
  > 衡宇 发自 凹非寺 量子位 | 公众号 QbitAI 苹果空间智能首席科学家告别苹果，杀入空间与物理AI赛道创业。 “单纯的3D建模生成，可能逐渐被大语言模型吞掉。”作为视觉几何的世界级奠基者，看到今年9月发布的GPT-6-Astra所展现出的空间理解和三维重建能力，研究三维视觉近40年的 权龙 很难无动于衷。 — 原文提取
- Direct3D-S2: Gigascale 3D Generation Made Easy with Spatial Sparse Attention (arXiv:2505.17412 / NeurIPS 2025) · DreamTech / 南京大学 / 牛津大学 · [原站](https://arxiv.org/abs/2505.17412) · [主体档案：DreamTech（追梦每刻）](../entities/companies/DreamTech%EF%BC%88%E8%BF%BD%E6%A2%A6%E6%AF%8F%E5%88%BB%EF%BC%89.md) · [本地原件](../../../raw/da09fadbf27ec681b42708d02fe911d81cf4013f164723114ddecebd2ce7200a)
  材料版本 `digest-material-da09fadbf27ec681b42708d02fe911d81cf4013f164723114ddecebd2ce7200a@1`；获取方式 `arxiv_abs_full_text`。
  > Abstract: Generating high-resolution 3D shapes using volumetric representations such as Signed Distance Functions (SDFs) presents substantial computational and memory challenges. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Direct3D-V3: Latent-Free Diffusion Transformers in the Native Voxel Domain (ACM TOG / SIGGRAPH Asia 2026) · DreamTech / 南京大学 / 香港大学 / 牛津大学 · [原站](https://dreamtechai.github.io/Direct3D-V3/) · [主体档案：DreamTech（追梦每刻）](../entities/companies/DreamTech%EF%BC%88%E8%BF%BD%E6%A2%A6%E6%AF%8F%E5%88%BB%EF%BC%89.md) · [本地原件](../../../raw/2f2b485a6e3094f0d95dc2e0594a3699ded1513d276c9a10ca0faf514e411093)
  材料版本 `digest-material-2f2b485a6e3094f0d95dc2e0594a3699ded1513d276c9a10ca0faf514e411093@1`；获取方式 `github_readme_full_text`。
  > Pass the prepared normal map or white clay image as \`--image\`, together with its aligned coarse mesh. For example, use \`assets/input\_imgs/0\_normal.png\` as the image path in the inference commands below. — 原文提取
- MVSNet: Depth Inference for Unstructured Multi-view Stereo (ECCV 2018) · HKUST VisGraph / Altizure · [原站](https://arxiv.org/abs/1804.02505) · [主体档案：HKUST VisGraph (Long Quan Group)](../entities/labs/HKUST%20VisGraph%20%28Long%20Quan%20Group%29.md) · [本地原件](../../../raw/bc9fdec5c94be69a738a26b343a31d0ac953f856280f6841053941d5ef9727a1)
  材料版本 `digest-material-bc9fdec5c94be69a738a26b343a31d0ac953f856280f6841053941d5ef9727a1@1`；获取方式 `arxiv_abs_full_text`。
  > Abstract: We present an end-to-end deep learning architecture for depth map inference from multi-view images. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- LingBot-Map: Geometric Context Transformer for Streaming 3D Reconstruction (ECCV 2026 Oral / Best Paper Candidate) · 蚂蚁灵波（Robbyant） / 南京大学 · [原站](https://arxiv.org/abs/2604.14141) · [主体档案：蚂蚁灵波（Robbyant）](../entities/companies/%E8%9A%82%E8%9A%81%E7%81%B5%E6%B3%A2%EF%BC%88Robbyant%EF%BC%89.md) · [本地原件](../../../raw/a9d8d3feb638b70e5c9e6ce04e6f09239eea25973e05d5826627b1cc77f27be0)
  材料版本 `digest-material-a9d8d3feb638b70e5c9e6ce04e6f09239eea25973e05d5826627b1cc77f27be0@1`；获取方式 `arxiv_abs_full_text`。
  > Abstract: Streaming 3D reconstruction aims to recover 3D information, such as camera poses and point clouds, from a video stream, which necessitates geometric accuracy, temporal consistency, and computational efficiency. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Astranomy: An empirical study of GPT-6 Astra as a native robot policy (NVIDIA SRL / CoRL 2026 LBR) · NVIDIA Seattle Robotics Lab · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：NVIDIA Seattle Robotics Lab](../entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · [本地原件](../../../raw/6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1)
  材料版本 `digest-material-6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1@1`；获取方式 `web_fetch_full_text`。
  > Overview 1. Introduction 2. Study Design 2.1. Policy Configurations 2.2. Inference-time ablations 3. Results 3.1. What information and action choices affect Astra's behavior? 3.1.1. — 原文提取
  > Key takeaways A general-purpose model has the capability of operating as a native robot policy for general-purpose pick-and-place. — 原文提取
- AdaJEPA: An Adaptive Latent World Model (arXiv:2606.32026) · NYU Agentic Learning AI Lab · [原站](https://arxiv.org/abs/2606.32026) · [主体档案：NYU Agentic Learning AI Lab](../entities/labs/NYU%20Agentic%20Learning%20AI%20Lab.md) · [本地原件](../../../raw/2a792faf895b0affb568596a002958346616c1e282d4345fc723fc353a7d2d2a)
  材料版本 `digest-material-2a792faf895b0affb568596a002958346616c1e282d4345fc723fc353a7d2d2a@1`；获取方式 `arxiv_abs_full_text`。
  > Abstract: Latent world models enable planning from high-dimensional observations by predicting future states in a compact latent space. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Niantic Acquires 6d.ai (AR Insider, 2020-03-31) · AR Insider · [原站](https://arinsider.co/2020/03/31/niantic-acquires-6d-ai/) · [主体档案：AR Insider](../entities/labs/AR%20Insider.md) · [本地原件](../../../raw/354f0f918a2a9a2921085f65661896cc988846aab005b91ea6e254c4400327f8)
  材料版本 `digest-material-354f0f918a2a9a2921085f65661896cc988846aab005b91ea6e254c4400327f8@1`；获取方式 `web_fetch_full_text`。
  > Niantic  announced  today that it’s acquiring  6D.ai . Drivers and synergies include 6D.ai’s spatial mapping and AR-cloud building technology, which align well with Niantic’s own “planet-scale” AR ambitions. — 原文提取
  > Can VR Elevate Leadership Training? Can VR Elevate Leadership Training? — 原文提取

归属与范围：微信原文（新质动能，2026-11-26）系对 2026-11-25 多家科技媒体同日首发通稿的二次改写。本工作台穿透抓取了首发专访报道（量子位、投资界）、团队前期已发表的算法谱系原件（HKUST/Altizure MVSNet arXiv:1804.02505；DreamTech Direct3D-S2 arXiv:2505.17412；SIGGRAPH Asia 2026 / ACM TOG Direct3D-V3；蚂蚁灵波 LingBot-Map arXiv:2604.14141 与 LingBot-World 2.0 arXiv:2607.07534）、NVIDIA Seattle Robotics Lab 的 RoboLab-120 实测报告（Astranomy）、NYU AdaJEPA（arXiv:2606.32026）及 2020 年 Niantic 收购 6D.ai 原始报道。逐项核实了团队谱系与 74.8% 基准的隐藏前提（仿真推理期间暂停物理时钟且单集开销 36.40 美元），同时纠正原文将 6D.ai 买方误写为谷歌的事实偏差，并将格秩科技未公开的模型权重、客户合同与单场景 10 美元建模基准显式隔离为 not\_disclosed / pending\_verification 缺口。

来源缺口：

- `not_disclosed`：格秩科技（Envision AI）截至 2026-11-26 尚未上线独立官方网站、技术白皮书或以公司实体名义开源的代码仓库与模型权重；文章与同期媒体所称“单场景建模成本从 100-600 美元压低至 10 美元以内”“推理耗时从小时级降至分钟级”“3000 万份空间物理数据资产及 500 万复杂场景”“数亿元天使轮具体金额及多家海内外大厂商业创收规模”均无独立第三方评测、审计或合同明细公开披露。
- `pending_verification`：工商信息披露该公司主体为格秩科技（深圳）有限公司（2026 年 6 月注册，注册资本约 126.697 万元人民币），媒体报道的 2026 年 11 月数亿元融资投资方包括元禾原点、君联资本、南山战新投、初心资本、云天使基金、和利资本与 DreamTech（追梦每刻）等，具体工商股权比例变更与分期交割条款尚待进一步核实；张飞虎在 6D.ai 官网/新闻稿中的确切联合创始人头衔亦待牛津/Niantic 原始档案复核。
- `not_disclosed`：格秩科技在重工制造厂房与刚体机械传动（凸轮、槽轮、液压杆）演示中未披露单卡推理帧率（FPS）、几何碰撞穿模率定量指标、可变形/流体/柔性布料接触仿真能力边界，以及其与张飞虎此前创办的 DreamTech（2023 年成立，2026-11-19 刚刚开源 Direct3D-V3）之间的知识产权切分或并表关系。
- `pending_verification`：实体关系入库跳过 (权龙（Long Quan） --affiliated\_with--\> Apple)：valid\_to 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-77d4ca33f8897fbf) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
