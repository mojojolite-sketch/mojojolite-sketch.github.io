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

- 观点：==权龙团队试图以形式化空间物理表征弥合通用大模型推理慢与专用 VLA 泛化弱的鸿沟==；Direct3D 与 LingBot-Map 已提供几何开源实证，但格秩科技自身尚无白皮书、权重与真机闭环数据。
- 定义：格秩科技（Envision AI，2026-06 注册）的创始谱系、三层物理 AI 架构、关联开源论文及 CoRL 2026 长程操作基准综合拆解。
- 背景与归属：综合投资界与量子位 2026-11-25 报道、NeurIPS/ECCV/SIGGRAPH 论文及 NVIDIA 基准整理；天使轮数亿元，估值未公开。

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

## 命题界定、主旨定义与操作框架

2026 年 9 月 OpenAI 发布 GPT-6 Astra 并在英伟达 RoboLab-120 仿真基准录得 74.8% 长程操作成功率后，计算机视觉先驱权龙（Long Quan）离开苹果二次创业，成立格秩科技（Envision AI，取意量子力学狄拉克符号）。团队试图回应一个直接威胁行业格局的真问题：当通用多模态大模型凭借工具调用开始吞噬传统单点 3D 生成工具与场景微调小模型，纯语言骨干在表达连续三维尺度与物理动力学时仍面临数小时延迟与高昂算力账单，下一代物理 AI 应当采用何种原生底层架构。

格秩科技给出的操作框架被概括为「空间—物理—泛化」三层递进路径，主打将空间几何与物理规律统一进形式化表征体系（Formalization），要求底层表征同时满足可编程（代码化编辑结构）、可计算（几何与避碰约束求解）、可采样（同条件下生成多轨迹布局）与可微分（依据预测与观测偏差反向优化参数）四项属性。支撑这一叙事的班底横跨两代师承与产学研一线：

- 董事长权龙：1988 年发表华人首篇 ICCV 论文，1995 年提出三视图「六点算法」，2001 年创立港科大 VisGraph 实验室，2015 年创立实景三维平台 Altizure 并于 2020 年被苹果收购，随后任苹果空间智能首席科学家，主导 ARKit、Vision Pro 与 Object Capture 落地。
- CEO 张飞虎：牛津大学博士，连续创业者，曾参与创立 6D.ai，后创办 DreamTech 推出原生 3D 大模型 Direct3D 系列。
- 前沿探索负责人姚遥：港科大博士、南京大学副教授，Altizure 创始成员与前苹果高级研究员，经典学习型三维重建框架 MVSNet（arXiv:1804.02505）作者及蚂蚁灵波开源项目共同通讯作者。
- 工程负责人许景禧与首席科学家 Philip Torr：前者系港中大博士、腾讯会议初创成员及视频传输算法负责人，掌舵 AI Infra；后者系牛津大学教授、英国两院院士与 1998 年马尔奖得主。

## 开源几何底座实证与千万级数据宣称

尽管格秩科技自身尚未发布独立技术报告，其创始成员在 DreamTech、南京大学与蚂蚁灵波体系下已交付三套可复现的公开几何底座，构成外界评估团队工程上限的真实锚点：

- Direct3D-S2（NeurIPS 2025，arXiv:2505.17412，2025 年 5 月按 UTC 即协调世界时标准时间基准提交修订）：针对高分辨率符号距离场（SDF）显存爆炸难题，提出 SSA（空间稀疏注意力机制，仅在非空三维体素间计算注意力以削减冗余算力开销）并统一稀疏体素 VAE 格式。
- Direct3D-V3（SIGGRAPH Asia 2026，2026-11-19 MIT 开源）：DreamTech、南京大学与牛津大学团队推出的 Direct3D-V3（弃用 VAE 潜空间压缩、直接在原生体素域做扩散的三维大模型），结合四层 DINOv3 视觉特征与 Muon 优化器，在 512/1024/1536 分辨率支持 150,000 token 与 2,000,000 面片生成。
- 三维资产管线兼容：Direct3D-V3 生成的高面数网格可直接导出并衔接工业界通用的 OBJ（记录顶点、面片与法线的三维网格文件格式）与 PLY（常用于存储三维点云与带属性网格的多边形文件格式）流程。
- LingBot-Map（ECCV 2026 最佳论文提名，GitHub 19.1k 星）：属于蚂蚁灵波开源序列 LingBot-（蚂蚁灵波具身智能与世界模型家族统一前缀命名体系）中的流式三维重建基础模型，独立于小时级视频世界模型 LingBot-World 2.0。LingBot-Map（支持高帧率长序列稠密空间重建的开源几何底座）以 518×378 分辨率、约 20 FPS 稳定跑通超 10,000 帧长程重建。

在格秩科技官方披露的架构演进中，团队称结合带物理含义的逻辑编码、稀疏表征与 SSA，可将空间物理基座训练效率提升 10×；同时沉淀了 3,000 万+ 空间物理数据、4,000 万+ 空间物理视频及 500 万+ 复杂三维场景。

- 高维三维体素计算瓶颈 → 在 Direct3D-S2 中引入 SSA 与统一稀疏体素格式 → ==前向加速 3.9×、反向加速 9.6×，仅需 8 卡即可训练 1024 分辨率 3D 扩散模型==（失效边界：对比传统 256 分辨率需 32 卡，当前 Direct3D-V3 尚未开源粗网格生成与纹理训练代码）。
- 通用大模型外挂 CAD 工具的效率瓶颈 → 格秩将几何拓扑与刚体约束植入原生空间物理底座 → ==厂房漫游与机械传动演示称单场景成本由 \$100–\$600 压至 <\$10、耗时由数小时缩至分钟级==（失效边界：目前仅为重工车间与刚体机构离线 Demo，缺第三方公开基准复现）。

## 长程物理操作路线对照与实时闭环缺口

要判断格秩科技「原生物理基座」的商业窗口，须将其放回 2026 年具身操作的真实实证坐标中审视。英伟达 SRL 团队在 CoRL 2026 LBR 发布的 Astranomy 评测（RoboLab-120 长程操作基准，3 视角 384×216、15 Hz 控制）精准刻画了通用多模态大模型与专用动作策略之间的剪刀差：

| 策略路线与配置 | RoboLab-120 成功率与得分 | 单步延迟与单集算力代价 | 结构局限与消融实证 |
| :--- | :--- | :--- | :--- |
| GPT-6 Astra Agentic Policy（持久 Codex 会话） | 成功率 74.8%，完成得分 83.6%（对比 Lakeside 51.0%） | 单步推理 13.37 s（占总耗时 97.8%），每集 30.9M tokens / \$36.40 | 须在推理期暂停仿真器，难以满足真实物理环境高频实时控制 |
| Direct Policy（EEF）与 Orchestrated Policy | 66.3% / 66.5%（后者结合 Cosmos3-Nano 提案，Astra 干预占 14.5% 步数） | Direct EEF 单步 18.56 s / 每集 \$1.96；Orchestrated 每集 \$17.72 | 移除文本交互历史仅留视觉时成功率骤降至 56.5%；干预中 64.4% 为抓取失败 |
| 专用策略（FLUX 3 Action / Cosmos3-Nano / π0.5） | 42.9% / 36.8% / 28.0% | H200 BF16 中位延迟 397.74 ms / 713.76 ms / 46.96 ms | 推理仅占总时长 4.6%–25.6% 满足实时频率，但长程因果规划与跨任务泛化弱 |

上述实证表明，GPT-6 Astra 虽借完整文本与视觉历史实现了高成功率（扩展机器人状态与几何提示接口在 150 组匹配任务中可将成功率由 80.0% 推至 86.0%，p=0.108；移除显式运动误差反馈仅微降至 85.2%），但其 94.9%–97.8% 的墙钟时间耗在等待云端推理，例如一个实际动作仅 5.2 秒的酸奶放置任务端到端需耗时 3 分 57 秒。

- 通用大模型推理延迟壁垒与专用 VLA 泛化瓶颈 → 格秩试图用显式稀疏 3D 几何与可微物理规律压缩推理步数并保持跨场景迁移 → ==商业落地瞄准合成数据蒸馏、UE 场景构造、可控视频与端侧交互==（失效边界：从静态几何重建迈向多接触力控制与低延迟真机策略闭环，仍缺类似 NYU AdaJEPA 单步在线自监督校准式的真机实证）。

此外，报道称格秩科技已获元禾原点、君联资本、南山战新投、初心等机构数亿元天使轮融资，并与海内外头部科技企业达成商业合作创收，目标直指「物理 AI 赛道的 Anthropic」。但对产业合作方与投资机构而言，关键观察点在于其何时交出独立官网技术文档、可复现的动态接触物理基准以及真机闭环消融数据，证明这套架构能够跨越离线数字孪生演示进入实时物理交互。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| :--- | :--- | :--- |
| 6D.ai 收购归属 | 报道称张飞虎参与创立的 6D.ai 被谷歌收购 | 本工作台核查：据 AR Insider 公开记录，6D.ai 于 2020-03-31 被独立运营的 Niantic 收购 |
| 效率与数据宣称 | 训练效率提升 10×、单场景 <\$10、千万级数据 | 本工作台核查：格秩科技尚无官网白皮书或公开权重，上述数字均为创始团队单方口径，缺第三方审计 |
| 知识产权切分 | 报道串联 Direct3D 与 LingBot 履历背书 | 本工作台推断：DreamTech/Direct3D 与蚂蚁灵波成果均属前序机构，其与格秩科技的 IP 边界及商业授权尚未披露 |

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
