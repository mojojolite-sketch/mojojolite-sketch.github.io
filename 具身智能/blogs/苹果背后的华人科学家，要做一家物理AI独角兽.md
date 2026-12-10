---
title: "苹果背后的华人科学家，要做一家物理AI独角兽"
type: blog_digest
sector: "具身智能"
source: "格秩科技 Envision AI（权龙团队 2026-11-25 首发专访）· DreamTech Direct3D-V3 / HKUST MVSNet 一手论文"
published_at: "2026-11-26"
raw_sha256: "77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3"
material_version: "digest-material-77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3@1"
origin_url: "https://news.pedaily.cn/202611/572356.shtml"
trigger_source: "新质动能"
trigger_url: "https://mp.weixin.qq.com/s/RuXb7paKjrnqoh96hCiRWA"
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
# 苹果背后的华人科学家，要做一家物理AI独角兽

2026-11-26 · 格秩科技 Envision AI（权龙团队 2026-11-25 首发专访）· DreamTech Direct3D-V3 / HKUST MVSNet 一手论文 · 有来源缺口

[本地原件归档](../../../raw/77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3) · 固定材料版本 `digest-material-77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3@1` · [一手原站](https://news.pedaily.cn/202611/572356.shtml) · [触发线索（新质动能）](https://mp.weixin.qq.com/s/RuXb7paKjrnqoh96hCiRWA)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==格秩科技（Envision AI）是什么（核心定义）==：由原香港科技大学计算机视觉学者、前苹果（Apple）空间智能首席科学家权龙（Long Quan）二次创业成立的空间与物理基础模型（Spatial & Physical AI）公司（工商主体格秩科技（深圳）有限公司，2026 年 6 月注册，品牌取意量子力学狄拉克符号 `<n|vision>`），通过「空间—物理—泛化」三层递进路线与形式化（Formalization）原生物理表征，叠加逻辑编码、稀疏表征（Sparse Representation）及空间稀疏注意力机制（Spatial Sparse Attention, SSA），面向通用人工智能（AGI）补齐物理世界底座，解决离散 Token 通用大模型依赖外部工具试错导致三维重建与物理推理算力高企、以及传统 3D DiT 模型仅生成静态外观而缺乏力学交互逻辑的行业缺口。
- 背景与归属：依据 [量子位（QbitAI）2026-11-25 首发报道](https://www.qbitai.com/2026/11/512498.html) 与 [投资界 2026-11-25 报道](https://news.pedaily.cn/202611/572356.shtml)，创始人兼董事长权龙早年于法国 INRIA 师从 Roger Mohr，1988 年发表华人学者首篇 ICCV 论文，1995 年提出三视图重建「六点算法」，2001 年创办 Hong Kong University of Science and Technology（HKUST）VisGraph 实验室（Google Scholar 被引超 2.3 万次、IEEE Fellow、曾任 ICCV 与 CVPR 主席，门下走出 AutoX 等多家视觉与 XR 企业及大厂负责人），2015 年联合学生方天（Tian Fang）、姚遥创立三维重建云平台 Altizure，2020 年被苹果收购后出任空间智能首席科学家，主导或参与 ARKit、Apple Vision Pro、Object Capture API 及 Apple Intelligence 研发（成果于 2021 年与 2023 年两度登上 WWDC）。核心联合创始人包括：CEO 张飞虎（Feihu Zhang，Oxford 计算机博士、谷歌学术被引超 4000 次、曾参与创立 [6D.ai](https://arinsider.co/2020/03/31/niantic-acquires-6d-ai/)，2023 年创办 DreamTech 并推出原生 3D 大模型 Direct3D）；前沿探索负责人姚遥（Yao Yao，HKUST 博士、Altizure 创始成员、前苹果高级研究员、现任南京大学副教授，谷歌学术被引破万，主导 [MVSNet](https://arxiv.org/abs/1804.02505) 并任蚂蚁灵波 [LingBot-Map](https://arxiv.org/abs/2604.14141) 共同通讯作者）；工程负责人许景禧（Jingxi Xu，香港中文大学博士，师从华云生教授，原腾讯会议初创成员及视频传输算法负责人，负责 AI Infra 与工程部署）；首席科学家 Philip Torr（牛津大学工程科学终身教授、英国皇家学会及皇家工程院两院院士、1998 年马尔奖得主、张飞虎博士导师）。研发团队以 90 后骨干及数十位海内外高校 00 后博士生为主，目标定位成为物理 AI 领域的 Anthropic 并谋求独立 IPO。
- 核心实证与边界：
  - 企业受访自述进展（[量子位](https://www.qbitai.com/2026/11/512498.html)、[投资界](https://news.pedaily.cn/202611/572356.shtml)）：逻辑编码配合稀疏表征与空间稀疏注意力将基座训练效率提升 1 个数量级（10 倍）；沉淀 3000 万+ 空间物理数据资产、4000 万+ 空间物理视频数据与 500 万+ 复杂三维场景；在重工制造厂房漫游及 CAD 级机械传动内部 Demo 中，复杂场景建模成本由对照所述的 \$100 至 \$600 压低至 \$10 以内，推理耗时从数小时缩至分钟级，并已与海内外多家头部科技企业达成商业合作并创收。
  - 关联学术底座实证（[Direct3D-S2](https://arxiv.org/abs/2505.17412)、[Direct3D-V3](https://dreamtechai.github.io/Direct3D-V3/)、[LingBot-Map](https://arxiv.org/abs/2604.14141)）：Spatial Sparse Attention（SSA）在稀疏体素 Diffusion Transformers（DiT）上实现前向 3.9 倍（3.9x）与反向 9.6 倍（9.6x）加速，仅用 8 张 GPU 完成 1024 分辨率训练（传统 256 分辨率体素表示通常需至少 32 张 GPU）；2026-11-19 开源的 Direct3D-V3（ACM Transactions on Graphics / SIGGRAPH Asia 2026, DOI 10.1145/3842524）去除 VAE 瓶颈，直接在原生 SDF 体素域训练最高 1536 分辨率模型；流式三维重建基础模型 LingBot-Map 在 518 x 378 分辨率下以约 20 FPS 稳定推理超过 10,000 帧。
  - 未披露与待核查边界：格秩科技截至 2026-11-26 尚未上线独立官网、技术白皮书或以公司实体名义开源的代码仓库与模型权重；前述「\$10 以内」「分钟级」「10 倍训练效率」「3000 万+ 数据资产 / 500 万+ 场景」及大厂创收规模均属创始团队受访自述口径，缺乏独立第三方评测、审计或合同明细；厂房与刚体传动演示未公开单卡 FPS、碰撞穿模率定量指标及柔性体/流体仿真能力边界；2026 年 11 月报道的数亿元天使轮融资（据称投资方包括元禾原点、君联资本、南山战新投、初心资本、云天使基金、和利资本与 DreamTech 等）具体股权比例与分期交割条款，以及格秩科技与张飞虎此前创办的 DreamTech 之间的知识产权切分或并表关系尚未披露。

> 口径与利益披露：量子位与投资界两篇报道均为格秩科技（Envision AI）2026-11-25 对外官宣创业阶段的创始团队受访口径（投资界注明经授权发布），其中成本、数据体量与商业创收属于企业首发 PR 披露；Direct3D-S2、Direct3D-V3、MVSNet、LingBot-Map、NVIDIA Seattle Robotics Lab（SRL）Astranomy 及 NYU AdaJEPA 为公开发表的学术论文或技术报告；AR Insider（2020-03-31）为独立行业报道并声明未持有相关公司股份。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Mesh generation results from our method on different input images. Our meth…](assets/auto_pdf_77d4ca33_fig1.webp)
![原站图表 · RoboLab scene for ReorientJug](assets/auto_web_77d4ca33_fig1.webp)
![原论文 p.4 · Figure 2. The framework of our Direct3D-S2. We propose a fully end-to-end sparse SDF…](assets/auto_pdf_77d4ca33_fig2.webp)
![原站图表 · RoboLab scene for Stack3RubiksCube](assets/auto_web_77d4ca33_fig2.webp)
![原论文 p.5 · Figure 3. The framework of our Spatial Sparse Attention (SSA). We partition the input…](assets/auto_pdf_77d4ca33_fig3.webp)
![原站图表 · RoboLab scene for TakeSpatulaOffShelf](assets/auto_web_77d4ca33_fig3.webp)
![原论文 p.8 · Figure 4. Qualitative comparisons between other image-to-3D methods and our approach.](assets/auto_pdf_77d4ca33_fig4.webp)
![原站图表 · RoboLab scene for FoodPackingByColor](assets/auto_web_77d4ca33_fig4.webp)
![原论文 p.9 · Figure 5. User Study for Image-to-3D Generation.](assets/auto_pdf_77d4ca33_fig5.webp)
![原论文 p.10 · Figure 6. Qualitative comparisons of VAE reconstruction results. Note that we used a…](assets/auto_pdf_77d4ca33_fig6.webp)
![原论文 p.11 · Figure 7. Comparison of the forward and backward time of our SSA and FlashAttention…](assets/auto_pdf_77d4ca33_fig7.webp)
![原论文 p.11 · Figure 8. The visualization results of our Direct3D-S2 for image-to-3D generation ac…](assets/auto_pdf_77d4ca33_fig8.webp)
![原论文 p.12 · Figure 9. Ablation studies for the three modules of SSA at resolution 5123, where wi…](assets/auto_pdf_77d4ca33_fig9.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

1. 形式化空间物理表征与「空间—物理—泛化」三层架构

依据 [量子位专访](https://www.qbitai.com/2026/11/512498.html) 与 [投资界报道](https://news.pedaily.cn/202611/572356.shtml)，Envision AI 将空间物理基础模型的能力拆解为三层：第一层「理解空间」，显式处理三维位置、形状、尺度与几何拓扑关系，弥补传统大语言模型一维序列位置编码（Positional Encoding）的表达短板；第二层「理解物理」，编码物体材质属性、运动学、受力、光照反射及随时间演化的物理因果关系，实现「施加动作后接下来会发生什么」的动态推演；第三层「实现泛化」，经由大规模混合训练把空间物理知识迁移到未见任务与场景中。

为弥合离散语言与连续高维物理空间之间的模态差异，团队采用空间与物理的形式化（Formalization）架构，将自然语言（Natural Language）、数学语言与编程语言（Programming Language）整合为统一表征，核心原生物理表征需满足四项属性：
- 可编程：智能体能够通过代码构造物体与场景，精确修改局部结构与行为。
- 可计算：直接求解几何与空间关系，并将避碰、支撑等物理要求转化为机器可检验约束。
- 可采样：相同条件下可生成多种可能的结构、布局与运动轨迹。
- 可微分：根据预测结果与实际观测的偏差，反向优化几何、材质与物理参数。

这四项属性共同构成面向真实世界的形式化验证闭环。在算力效率层面，团队用带物理含义的逻辑编码取代常规位置编码，结合自研稀疏表征（Sparse Representation）与空间稀疏注意力机制剔除冗余空间计算，据称将训练效率提升 1 个数量级（10 倍）。

2. 团队三代三维重建与原生体素生成开源技术栈

格秩科技核心技术源流覆盖多视图几何重建、流式 SLAM 与高分辨率稀疏体素生成四代代表作：

- 多视图深度推理起点（[MVSNet: Depth Inference for Unstructured Multi-view Stereo, arXiv:1804.02505, ECCV 2018](https://arxiv.org/abs/1804.02505)）：Yao Yao、Zixin Luo、Shiwei Li、Tian Fang 与 Long Quan 在 HKUST VisGraph 及 Altizure 时期提出端到端深度学习网络 MVSNet，提取视觉图像特征后通过可微单应性变换（differentiable homography warping）在参考相机视锥构建基于方差的 3D 代价体（cost volume），灵活适配任意 N-view 输入并用 3D 卷积回归与精化深度图。该模型在室内 DTU 数据集显著优于此前方法且运行速度快数倍，并在复杂室外 Tanks and Temples 基准上未经微调即排名第一（截至 2018-04-18）。
- 流式三维重建与上下文记忆（[LingBot-Map: Geometric Context Transformer for Streaming 3D Reconstruction, arXiv:2604.14141, ECCV 2026 Oral / Best Paper Candidate](https://arxiv.org/abs/2604.14141)）：Lin-Zhuo Chen、Jian Gao、Shangzhan Zhang、Yihang Chen、Ka Leong Cheng、Yipengjing Sun、Liangxiao Hu、Nan Xue、Xing Zhu、Yujun Shen、Yao Yao 与 Yinghao Xu 来自蚂蚁灵波（Robbyant）与南京大学，围绕 Simultaneous Localization and Mapping（SLAM）机理设计前馈 3D 基础模型 Geometric Context Transformer（GCT）。其注意力机制联合 anchor context（坐标锚定）、pose-reference window（稠密几何线索）与 trajectory memory（长程漂移修正），保持紧凑流式状态并在 518 x 378 分辨率下以约 20 FPS 稳定处理逾 10,000 帧视频流，GitHub 获星 19.1k。
- 空间稀疏注意力与统一稀疏体素（[Direct3D-S2: Gigascale 3D Generation Made Easy with Spatial Sparse Attention, arXiv:2505.17412, NeurIPS 2025](https://arxiv.org/abs/2505.17412)）：Shuang Wu、Youtian Lin、Feihu Zhang、Yifei Zeng、Yikang Yang、Yajie Bao、Jiachen Qian、Siyu Zhu、Xun Cao、Philip Torr 与 Yao Yao 来自 DreamTech、南京大学与 Oxford。针对 Signed Distance Functions（SDFs）体素表征的显存与算力开销，提出 Spatial Sparse Attention（SSA），在稀疏体素 Diffusion Transformer（DiT）上取得前向 3.9 倍（3.9x）与反向 9.6 倍（9.6x）加速；配合输入、潜空间与输出保持一致稀疏体素格式的 VAE，消除异构 3D VAE 的训练不稳定，使 1024 分辨率训练仅需 8 张 GPUs 即可完成（对比 256 分辨率常规体素至少需 32 张 GPUs）。
- 原生体素无潜空间扩散架构（[Direct3D-V3: Latent-Free Diffusion Transformers in the Native Voxel Domain, ACM TOG / SIGGRAPH Asia 2026](https://dreamtechai.github.io/Direct3D-V3/)）：Shuang Wu、Jiachen Qian、Youtian Lin、Feihu Zhang、Philip Torr、Yao Yao 与 Xun Cao（Nanjing University、DreamTech、The University of Hong Kong、University of Oxford）于 2026-11-19 开源代码与推理权重（MIT License，运行环境为 Linux、Python 3.12、PyTorch 2.14.1、CUDA 13.0 与 FlashAttention 2）。模型去除 VAE 瓶颈直接在原生 SDF 体素域运行 512 / 1024 / 1536 三级扩散去噪器，支持通过 `Direct3DV3Pipeline` 与 Gradio 交互界面（或 CLI）导出 GLB 网格；开源权重将图像条件改为融合 4 层 DINOv3 ViT-H+ 特征、前景分割采用 BiRefNet、优化器切换为 Muon；推理默认设置 `max_tokens` 为 150,000（超限时按 0.99 比例缩放对齐粗网格 OBJ/GLB/PLY）、`target_faces` 为 2,000,000（支持 100,000 至 5,000,000 面简化），输入参考图（RGB 或 RGBA）推荐经 ChatGPT（GPT Image 2.5）、EnVision-Research 的 Lotus-2 或 Qwen 的 Qwen-Image-2.1 预处理为法线图或白模，粗网格阶段目前需外接 Tencent Hunyuan 的 Hunyuan3D-2.1 或 PKU-YuanGroup/UltraShape-1.0（需注意 Qwen 与 Hunyuan/UltraShape 各自的非商或社区许可协议限制，而 Direct3D-V3 自身粗糙网格与无潜空间纹理生成模型及训练代码尚未发布）。
- 潜空间测试时自适应参照（[AdaJEPA: An Adaptive Latent World Model, arXiv:2606.32026](https://arxiv.org/abs/2606.32026)）：NYU Agentic Learning AI Lab（Ying Wang、Oumayma Bounou、Yann LeCun、Mengye Ren）针对冻结的潜空间世界模型在测试时分布偏移下易失败的问题，在模型预测控制（MPC）闭环中执行首个动作块后以真实观测转移作自监督更新，每次 MPC 重规划仅需 1 个梯度步即可在线重校准世界模型，无需额外专家示范。

3. 工程演示场景与商业路径

基于 3000 万+ 空间物理数据资产、4000 万+ 空间物理视频数据与 500 万+ 复杂场景（融合历史积累、物理交互采集与高保真仿真合成），Envision AI 展示两类工业级 Demo：其一为重工制造厂房长镜头漫游（涵盖大型激光切割机床、空中橙色桁架天车、模块化钢结构车间与地面黄色安全标线），直接输出 3D 渲染且远近尺度透视稳定；其二为 CAD 级机械传动机构动态仿真（槽轮间歇机构、滑块旋转盘、凸轮顶杆、万向节联轴器及重型液压冲压设备），零件高速运转与液压推杆/连杆联动遵守刚体碰撞、轴心约束与齿轮啮合规则。商业化方向规划覆盖合成数据与模型蒸馏、高精度可编辑 3D 内容生成平台、可控视频生成、物理模拟、UE 游戏构造以及实时交互与端侧模型。

### 二、事实纠偏与跨文冲突

1. 6D.ai 收购方归属冲突（核查结论：系 Niantic 收购，非 Google）
   - 冲突事实：[量子位](https://www.qbitai.com/2026/11/512498.html) 与 [投资界](https://news.pedaily.cn/202611/572356.shtml) 均称联合创始人张飞虎曾参与创立「被谷歌收购的 6d.ai」。
   - 本工作台核查：依据 [AR Insider 2020-03-31 报道](https://arinsider.co/2020/03/31/niantic-acquires-6d-ai/) 及工作区已验证本体锚点（`Niantic --[acquired 2020-03-31]--> 6D.ai`），牛津衍生企业 6D.ai 实际于 2020 年 3 月 31 日被已独立运营的 Niantic 收购并整合至支撑 Pokémon Go 的 Real World Platform，不能归为 Google 收购；张飞虎在 6D.ai 官网或并购新闻稿中的确切联合创始人头衔仍待进一步核查。

2. GPT-6 Astra 在 RoboLab-120 的 74.8% 成功率实验条件、消融归因与成本边界纠偏
   - 原文口径差异：[量子位](https://www.qbitai.com/2026/11/512498.html) 将 OpenAI 模型 GPT-6 Astra 在英伟达 RoboLab-120 的 74.8% 成功率概括为 Agent 工作流成效，并与单场景数小时、\$100 至 \$600 建模成本并置对比。
   - 本工作台核查：依据 NVIDIA SRL（Jenai Xuning Yang、Ashna Khetan、Shun Zhang）发布的 [Astranomy (CoRL 2026 LBR)](https://research.nvidia.com/labs/srl/projects/astranomy/)，RoboLab-120 全量 120 项任务（每任务 5 个 episode，含 95% Clopper-Pearson 置信区间参照）揭示如下实测边界：
     - 脚手架依赖与算力开销：74.8% 成功率（完成度得分 83.6%，超出榜单最佳参考政策 Lakeside 的 51.0% / 65.3% 达 23.8 个百分点）仅在 Agentic Policy（将 GPT-6 Astra 置于持久 Codex 会话脚手架内）取得，单次推理平均 13.37 s、推理占总估计墙钟时间的 97.8%，每成功集平均消耗 30.9M tokens（API 成本 \$36.40）；脱离持久会话的原生 Direct Policy（EEF）成功率为 66.3%（得分 76.7%，单次推理 18.56 s，占墙钟 97.0%，每集 160k tokens / \$1.96），其中 Joint positions 为 50.2%（得分 63.7%，20.19 s/call，占墙钟 97.4%），B-spline 为 38.8%（得分 53.7%，21.68 s/call，占墙钟 97.0%）；使用 Astra 监控并视情况接管 Cosmos3-Nano-Policy 的 Orchestrated Policy 成功率为 66.5%（得分 79.1%，Astra 决策 11.50 s + Cosmos Action 推理 2.74 s，合占墙钟 94.9%，每集 11.0M tokens / \$17.72），在 14.5% 仿真步介入纠偏（4,254 个连续介入块中抓取失败占 64.4%、目标或规划错误占 20.2%、放置与操作失败占 11.4%、搬运失败占 3.7%、不明确占 0.3%）。
     - 30 任务消融揭示的真实驱动因素：动作表征上，Direct Policy 在 EEF 达 72.7%，降至 Joint positions 为 48.7%、B-spline 为 37.3%，而 Agentic Policy 下 EEF（86.0%）与 Joint positions（84.0%）仅差 2.0 个百分点；动态动作跨度从 3–15 扩至 16–32 使推理调用减少 62% 但成功率下降 6pp 至 66.7%。几何提示上，Direct Policy 从 Base（19.3% / 34.5%）依次增补 gripper（35.3% / 50.9%）、camera（62.7% / 72.1%）至完整 Base+gripper+camera（72.7% / 82.2%），Agentic Policy 移除几何提示则由 86.0%（90.9%）小幅降至 83.3%（87.9%）但多消耗 14.7% 控制步。上下文历史是核心杠杆：Direct Policy 单帧观测仅 49.3%（60.7%），3 帧采样升至 72.7%（82.2%）；Agentic Policy 完整历史可达 100.0%（100.0%），全文本+近期视觉为 95.7%（95.7%），纯文本历史为 87.0%（94.9%），近期文本+近期视觉为 73.9%（78.3%），仅视觉历史骤降至 56.5%（61.6%）；150 组配对测试显示扩展接口较原版将成功率从 80.0% 提至 86.0%（得分 86.2% 升至 90.9%）。模型与推理强度方面，GPT-6 Astra 达 72.7%（82.2%，\$2.26/集），显著高于 GPT-6 Sol 的 33.3%（49.2%，\$0.77/集）、GPT-6 Luna 的 2.0%（8.6%，\$0.03/集）及 Claude Opus 5.5 的 25.3%（36.0%）；将 Astra 推理强度从 medium 调至 xhigh 仅使成功率从 72.7% 微升至 74.5%，但单次延迟由 17.06 s 飙升至 44.91 s、成本由 \$2.26 翻倍至 \$4.93。相反，Agentic 模式下移除显式规划指令反而达到 90.0%（对比默认 86.0% 与抑制规划 81.0%）；移除运动误差反馈仅从 85.9%（90.8%）微调至 85.2%（89.8%，文本审计显示仅 51% 回合提及且 1.14% 进入下一步动作解释）；加入 in-context 示范反而增加 8.8% 控制步数。
     - 实验边界：Astranomy 在模型推理期间暂停仿真，未验证动态变化环境中的实时反应；RoboLab-120 仅评测 pick-and-place 任务，未覆盖强接触插装、长程移动操作或高动态任务，且受制于成本每任务仅跑 5 次，未建立配置间差异的统计显著性。在具体多步任务耗时分布上，推理延时普遍占总估计时长的 95.7%–98.3%（例如 AnimalsInBin 占 96.2%、CannedFoodInBin 在 Direct 与 Agentic 下分别占 97.6% 与 96.6%、ClampInRightBin 占 97.5% 与 96.5%、CleanUpToys 占 96.5% 与 95.7%、ClutterPumpkin 占 97.5% 与 95.9%、FruitsMovingOrangeOrLime 占 97.3%、ClutterPlastic 占 98.1%，长程任务 FruitsOnPlate3 推理耗时达 87.03 min 占比 98.3%）。对比专用机器人模型在 H200 BF16 下的延迟：FLUX 3 Action 为 397.74 ms（推理占比 16.1%，SR 42.9%）、Cosmos3-Nano-Policy 为 713.76 ms（推理占比 25.6%，SR 36.8% / 得分 51.9%）、π0.5 为 46.96 ms（推理占比 4.6%，SR 28.0% / 得分 43.4%）。

3. 蚂蚁灵波项目分支边界澄清
   - 本工作台核查：[LingBot-Map (arXiv:2604.14141)](https://arxiv.org/abs/2604.14141) 系姚遥任共同通讯作者、入选 ECCV 2026 Oral 及最佳论文候选的流式三维重建基础模型，与交互世界模型分支 LingBot-World 2.0 各自独立，分属几何重建与世界模拟两条管线。

### 横向对比

| 路线 / 系统 | 主导机构 | 核心表征与架构机制 | 一手实测或披露指标 | 主要约束与工程代价 |
| :--- | :--- | :--- | :--- | :--- |
| Envision AI 原生基座 | 格秩科技（权龙团队） | 形式化原生物理表征（可编程/可计算/可采样/可微分）+ 逻辑编码 + 稀疏表征/SSA | 受访披露：训练效率 10 倍、单场景建模成本 <\$10（vs \$100–\$600）、耗时分钟级；3000 万+ 物理数据、4000 万+ 视频、500 万+ 场景 | 尚无官网、白皮书、开源权重或第三方基准复测；Demo 未披露 FPS 与穿模率 |
| Direct3D-S2 / Direct3D-V3 | DreamTech / 南大 / 港大 / 牛津 | S2 采用 SSA + 统一稀疏体素 VAE；V3 取消 VAE，原生 SDF 体素 512/1024/1536 扩散 DiT + DINOv3 + Muon | S2 前向 3.9x / 反向 9.6x 加速，8 卡训 1024 分辨率；V3 默认 max_tokens 150,000、target_faces 2,000,000 | V3 尚未开源粗网格与无潜空间纹理生成模型；输出为静态网格，缺乏动力学属性 |
| GPT-6 Astra (Agentic / Direct) | NVIDIA SRL 实测 OpenAI 模型 | 通用多模态基模直接输出动作（Direct）或挂载持久 Codex 会话（Agentic） | RoboLab-120 成功率：Agentic 74.8%（得分 83.6%）、Direct 66.3%（得分 76.7%）、Orchestrated 66.5%（得分 79.1%） | Direct 18.56 s/call（\$1.96/集），Agentic 13.37 s/call、30.9M tokens / \$36.40/集，推理占墙钟 94.9%–97.8% 且仿真暂停 |
| 专用 RFM / 潜空间自适应 | NVIDIA / PI / NYU | WAM（Cosmos3-Nano / FLUX 3 Action）、VLA（π0.5）、MPC 闭环自监督测试时适应（AdaJEPA） | Cosmos3-Nano 36.8% SR / 713.76 ms；π0.5 28.0% SR / 46.96 ms；FLUX 3 Action 397.74 ms；AdaJEPA 1 梯度步/重规划 | 专用模型泛化成功率显著低于通用推理模型，冻结潜空间模型遇分布偏移需在线梯度校准 |

### 核心观点

- ==观点==：本工作台推断，格秩科技能否真正兑现「物理 AI 领域的 Anthropic」路线，取决于能否在 2027 年内完成两项工程自证：其一，把团队已经经顶会检验的原生体素生成（Direct3D-S2/V3 的 SSA 与无 VAE 架构）和流式三维重建（MVSNet 与 LingBot-Map 的 GCT）进一步扩展为支持可微动力学、刚柔接触与形式化约束校验的统一基座，并发布可复现的公开基准对比数据，填补当前「训练提效 10 倍」与「单场景低于 \$10」仅停留在内部 Demo 自述的证据缺口；其二，在大模型外挂路线（如 GPT-6 Astra 在 RoboLab-120 以 30.9M tokens、\$36.40/集和 >13 s 推理延迟换取 74.8% 成功率，且移除文本历史即跌至 56.5%）受限于实时闭环成本、而专用 VLA/WAM 模型仍停留在 28.0%–42.9% 成功率的窗口期内，尽快厘清格秩科技与 DreamTech 之间的知识产权归属与商业交付边界，将物理推理帧率推进至端侧实时交互门槛。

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
- `unverified_claim`：实体关系入库跳过 (权龙（Long Quan） --affiliated\_with--\> Apple)：valid\_to 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-77d4ca33f8897fbf) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
