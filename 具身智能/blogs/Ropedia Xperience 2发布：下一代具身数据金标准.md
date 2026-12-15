---
title: "Ropedia Xperience 2发布：下一代具身数据金标准"
type: blog_digest
sector: "具身智能"
source: "Ropedia Official Release · GitHub & HuggingFace (arXiv:2611.17060)"
published_at: "2026-11-13"
raw_sha256: "4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4"
material_version: "digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4@1"
origin_url: "https://ropedia.com/xperience/2-research/"
trigger_source: "Ropedia"
trigger_url: "https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
secondary_topics: ["数据采集与数据基建"]
topic_confidence: 0.4897
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "xperience-register / Ropedia Batch 1", "entity": "Ropedia", "mechanism": "开源 Apache-2.0 配准工具 xperience-register CLI 将 HOMIE 录制位姿配准至 KOSMO 重力对齐坐标系；首期上线 126 场景（约 1.07 TB）。", "metric_or_tradeoff": "CC BY-NC 4.0 禁止商用，首期文件未预合并扫描与 SLAM 坐标系，LMM 动作标注存在物体名称/数量误标。", "source_url": "https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Ropedia Real-to-Sim & 7-Step Office Eval", "entity": "Ropedia", "mechanism": "交互研究页构建 107 物体（73 可交互）Real-to-Sim 住宅并新增办公室饮水机 7 步长程生成（43 项检查），水流按阀门角度规则模拟。", "metric_or_tradeoff": "107 物体重建中位误差 2.5 cm（79% <= 5 cm），7 步任务 7/7 通过，但非真实流体仿真且无真机策略微调增益对比。", "source_url": "https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ"}]
---

<a id="digest-4868b8ab971fb4a3"></a>
# Ropedia Xperience 2发布：下一代具身数据金标准

2026-11-13 · Ropedia Official Release · GitHub & HuggingFace (arXiv:2611.17060) · 有来源缺口

[本地原件归档](../../../raw/4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4) · 固定材料版本 `digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4@1` · [一手原站](https://ropedia.com/xperience/2-research/) · [触发线索（Ropedia）](https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ)

### 定义、背景归属与实证边界

- ==Ropedia Xperience 2 是什么（定义）==：由 Ropedia 研究团队推出的两阶段具身多模态数据集与空间配准管线，通过手持 LiDAR 扫描仪（HESAI KOSMO）建立米制 3D 场景几何基准，再以头戴多目设备（HOMIE Gen 2）录制人类第一视角操作并配准至同一米制坐标系，用以解决具身学习中真实环境几何缺失与长程人类行为无法直接复用的数据缺口。
- 背景与归属：论文主体署名 [Ropedia Research Team](https://arxiv.org/abs/2611.17060)，项目负责人为 Hao Li、Zhaoxi Chen、Fangzhou Hong，顾问为 Ziwei Liu，硬件致谢 HESAI 提供 KOSMO 手持三维扫描仪、Ropedia 提供 HOMIE Gen 2 采集系统；项目延续团队先前的 Xperience-10M（约 1,000 万段、10,000 小时第一视角交互切片）。
- 实证与边界：论文发布 1,589 个米制 3D 扫描场景（采集总库存涵盖 596 个地点、74 类任务、4,230 段共计 131 小时第一视角视频），并在 20 个共享评测场景上给出三项基准实测与四条仿真复用演示——空间智能 500 题榜单中 Gemini-2.5-Pro 以 74.2% 居首（HoliWorld-VL-4B 为 67.8%、GPT-5 High 为 65.8%、开源模型最高为 Qwen2.5-VL-72B 的 60.4%），3D 物体检测榜首 Boxer 的 AP25 仅 24.69%、AP50 仅 6.09%，运动重定向在 10.3 分钟演示中实现 0.40–0.55 cm 指尖中位误差与 0 帧越界，长程仿真在家庭 8 子任务实现 30/30 留出起点全通关（均值 2.2 分钟、单轨生成耗时 10–16 分钟）。硬边界在于：[Hugging Face 数据集卡](https://huggingface.org/datasets/ropedia-ai/Ropedia-Xperience-2)首期 Batch 1 仅上线 126 / 1,589 个场景（约 1.07 TB），且首期文件中扫描与录制坐标系尚未预合并；数据集采用 CC BY-NC 4.0 非商用协议（代码仓库为 Apache-2.0），其余约 1,463 个场景上线排期、商业授权报价及基于 Xperience 2 训练真机策略的成功率消融均未公开。
> 口径与利益披露：本文全部事实与数据取自 [arXiv:2611.17060 论文全文](https://arxiv.org/abs/2611.17060)、[Ropedia 官方研究主页](https://ropedia.com/xperience/2-research/)、[GitHub 官方仓库](https://github.com/Ropedia/Ropedia-Xperience-2) 与 [Hugging Face 数据集卡](https://huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2)；Ropedia 作为采集系统 HOMIE Gen 2 与 Xperience 系列数据集研发方及商用授权提供方，论文图 2 中的产出与成本对比条形图为定性五级评分，未给出经过独立统计检验的实测成本表。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_4868b8ab_fig1.webp)
![触发稿配图](assets/auto_web_4868b8ab_fig2.webp)
![触发稿配图](assets/auto_web_4868b8ab_fig3.webp)
![触发稿配图](assets/auto_web_4868b8ab_fig4.webp)
![触发稿配图](assets/auto_web_4868b8ab_fig5.webp)
![触发稿配图](assets/auto_web_4868b8ab_fig6.webp)
![触发稿配图](assets/auto_web_4868b8ab_fig7.webp)
![触发稿配图](assets/auto_web_4868b8ab_fig8.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

针对 GPT-6 Astra（在 42 任务 RoboDojo 基准均成功率 22.48%，RxR 指令跟随 92%，HM3D 物体搜寻 82%，但跨平台 11 次插头插入 0 成功、23 次导航搜寻仅 9 成功）与 Claude Fable 5.1 等基础模型在长程接触任务上的脆弱性，Ropedia Xperience 2 将采集拆解为单操作员两阶段协议，现场无需真机或外部光学动捕设备：

1. 硬件传感与处理管线（单扫多录 + 统一米制配准）
- 静态场景扫描（Level 1）：使用 HESAI KOSMO 手持 LiDAR 扫描仪（2 颗鱼眼 + 2 颗广角镜头，卷帘快门）单次遍历空间，输出米制重力对齐的 COLMAP 稀疏位姿、带顶点颜色的三角网格（mesh.obj）以及零阶球谐（degree-0 SH）3D Gaussian Splatting 模型（gaussian_splat.ply）。
- 第一视角行为采集（Level 2）：操作员佩戴 HOMIE Gen 2（4 颗硬件同步误差 50 µs 以内的 1920x1088 全局快门鱼眼相机，前二后二布局，30 fps；200 Hz IMU 与 4 声道音频；标定重投影误差低于 0.5 px），前置双目裁剪为 1452x824 针孔立体视对并输出 480x272 立体深度。管线自动生成 30 Hz MANO 手部 21 关节估计（hand_mocap.hdf5 与双目优化版 hand_mocap_opt.hdf5）、基于 EgoAllo 的 30 Hz SMPL-H 全身 52 关节轨迹（full_body_mocap.hdf5），以及基于视觉语言模型生成的分层动作标注（caption.json）。
- 跨帧配准与质检门控：官方 Apache-2.0 仓库提供 xperience-register --kosmo --homie CLI（Python 3.10–3.12），通过 SIFT + RANSAC + PnP 将立体左目图像抬升至扫描网格，再经稳健 Umeyama 对齐求解变换矩阵 S（仅当轨迹跨度至少 2.5 m 且留出误差显著下降时启用相似变换，其余场景用刚体变换）。系统结合留出帧误差、IMU 重力一致性与 ICP 深度残差给出三级标签：PASS 要求中位留出误差 <= 5 cm、90 分位 <= 12 cm、重力偏差 <= 2 度、ICP 位移 <= 10 cm 且 <= 2 度；若初始化失败、定位少于 8 帧、90 分位误差超 30 cm 或 ICP 位移超 30 cm 则判为 FAIL。当前单个全局变换无法消除长录制中的局部 SLAM 漂移，且 SMPL-H 腿部未直接观测，属于由头部轨迹与手部状态驱动运动先验的推断结果。

2. 规模构成与质检口径边界
- 场景结构与质检漏斗：上传总库含 1,780 份工作件，剔除 168 份未获准定级与 2 份未完成上传后，1,610 份进入发布决策分母；其中 1,589 份保留（98.7%）、21 份标记 Delete（1.3%，含 12 份门体运动、8 份重建失败、1 份人车移动）。保留集内部 Perfect 占 148 个（9.3%）、Usable 占 934 个（58.8%）、Reuse 占 507 个（31.9%）。家庭室内场景占 1,389 个（87.4%），卧室（637 个）与客厅（339 个）合计占 61.4%；厨房（81.6%）与浴室（58.0%）的 Reuse 占比明显高于整体均值的 31.9%。
- 规则覆盖与数据组织：发布等级包含策略覆写（91 个缺省质检结果的特定类型扫描按 Usable 保留，33 个冲突评级取最优项）；Reuse 仅代表局部观测区可用，不保证全屋无缺口；同址重扫计为独立场景，而 596 个采集地点与 4,230 段（131 小时）录制描述整体采集团队库存，与已发布 1,589 个扫描集合分列统计。Hugging Face 数据集按 Parquet 元数据与 WebDataset（rgb.tar）组织，通过 19 位 scene_id 与 UUID 格式 capture_id 关联同一录制会话。

3. 三项基准评测（同用 20 个共享场景：15 室内 + 5 室外，13 Perfect + 7 Usable）
- 深度与几何重建（11 个模型，分 Sparse 5 帧、Medium 11–100 帧、Dense 335–500 帧，沿用 SpatialBench 口径）：无单一模型全面领先。π^3 在全部三种密度下取得最低轨迹 ATE（0.4326 m / 0.3916 m / 0.4569 m）与最高 5 cm 表面 F-score（0.2517 / 0.3901 / 0.3678），并在 Sparse 取得最低 AbsRel（0.0602）与 Dense 最低 RMSE（0.2238 m）；DA3-Giant 在 Medium 与 Dense 的姿态 AUC@30 度领先（0.8486 / 0.8074），并在 Dense 取得 0.0659 AbsRel。输入帧数增加会暴露在线模型退化与内存瓶颈：CUT3R 的 AUC@30 度从 Sparse 的 0.4103 降至 Dense 的 0.0625；DUSt3R、MASt3R 与 MASt3R-SLAM 在 Dense 阶段出现 OOM。
- 3D 物体检测（7 类方法，输入场景实际出现的类别词表）：将开放词表 2D 检测抬升至 3D 的 Boxer 领跑全部指标（AP25 为 24.69%，AP50 为 6.09%，mIoU@0.25 为 49.48%）；其余 6 种方法均低于 7% AP25（Map-Det3D 6.45%，M3 5.72%，SpatialLM 4.23%，LangSplat 3.43%，LLaVA-3D 与 SceneScript 为 0.00%），所有方法 AP50 均未突破 7%，显示复杂实景下的紧致 3D 框预测仍是短板。
- 空间智能问答（12 个模型、500 道 6 类问题，距离误差容忍度为 max(0.1 m, 10% × GT)）：Gemini-2.5-Pro 以 74.20% 总准确率居首，其次为 GPT-6 Astra High（71.80%）、团队自研的 HoliWorld-VL-4B（67.80%）、GPT-5 High（65.80%）与 o3 High（64.20%）；开源权重模型最高为 Qwen2.5-VL-72B（60.40%）与 InternVL3-78B（59.40%）。所有参测模型在高度与相对方位类题目均超过 74%，但在绝对距离（最高仅 Gemini-2.5-Pro 的 33.33%）与平移量（最高 54.76%）上普遍受限。

4. 四条下游机器人数据复用路径
- Real-to-Sim 转化：将单次 LiDAR 扫描转化为可交互数字孪生，论文图 8(a) 展示含 217 个独立物体的家庭环境（研究主页另交互展示含 107 个物体、73 个可交互物体的环境），保持米制尺度、重力对齐与 3DGS 视觉一致；相比之下，仅靠图像（无 3DGS 几何输入）由 GPT-6 Astra 重建的场景出现物体颜色、尺寸与边界框漂移。
- 人机运动重定向：将 4 段同一场景 HOMIE 录制（总时长 10.3 分钟，重定向前降速 2 倍）映射至轮式人形机器人，底盘累计移动 96 m（占 35–41% 帧），双手追踪操作员指尖中位误差 0.40–0.55 cm（95 分位低于 2 cm），关节峰值速度与力矩分别控制在限值的 90% 与 89% 以内，ZMP 保持在支撑多边形内至少 0.46 cm，全序列 0 帧失败。
- 虚拟遥操作：操作员佩戴头显与手柄在 Real-to-Sim 厨房场景中实时控制仿真人形完成水壶抓取、转移与放置，支持物理状态变更与场景自动重置，替代高成本物理复位。
- 长程轨迹生成：以代码策略（Code as Policy）在无真值状态透传、仅依赖感知输入的条件下面向多步任务滚动生成。论文测试家庭 8 子任务热饮流程（厨房取杯至微波炉加热并送至卧室床头柜），30 个留出初始位姿全部通过规则校验（3,869–4,255 步、30 Hz、均值 2.2 分钟，单仿真工作节点生成耗时 10–16 分钟）；研究主页另演示办公室饮水机 7 子任务连续轨迹（2.9 分钟，7/7 子任务通过全部 43 项检查，双水龙头各接约 10% 杯容共 135 ml 水）。

### 横向对比

对比论文评测与相关工作上下文中的空间智能模型及主流具身数据基线（仅列一手文献明确披露的口径）：

| 对象 / 模型 | 定位 / 类别 | 核心实证指标或规模口径 | 已披露主要边界 |
| --- | --- | --- | --- |
| Ropedia Xperience 2 | 两阶段实景扫描 + 第一视角同步配准 | 1,589 已发布场景（596 地点）；4,230 录制（131 h）；74 任务 | HF Batch 1 仅 126 场景（1.07 TB）未预合并帧；缺真机策略训练消融 |
| Xperience-10M / Ego4D / Nymeria | 大规模第一视角人类行为视频库 | Xperience-10M 含约 1,000 万段（10,000 h）交互切片 | 原生侧重行为视频流，Xperience 2 在此基础上补齐米制 LiDAR 场景与配准 |
| ScanNet++ / DL3DV-10K | 多视角静态三维场景重建数据集 | 侧重高保真静态室内外多视角几何与渲染 | 缺少同步录制的多任务长程第一视角人类操作与手身动捕流 |
| Gemini-2.5-Pro | 闭源 API 模型（空间智能 500 题榜首） | 总准确率 74.20%（深度 97.59%，高度 98.80%，距离 33.33%） | 绝对距离与平移预测仍受限于 33.33% 与 54.76% |
| HoliWorld-VL-4B | Ropedia 关联多模态空间模型 | 总准确率 67.80%，超过 GPT-5 High（65.80%）与开源模型 | 距离类问答准确率 19.05%，仍显著低于高层语义方位类表现 |
| Qwen2.5-VL-72B | 开源权重多模态模型（同组最高） | 总准确率 60.40%（高度 92.77%，相对方位 90.36%） | 平移类仅 21.43%，与闭源第一梯队差距主要在度量级空间推理 |
| Boxer | 2D 开放检测抬升 3D 边界框 | 20 场景 3D 检测榜首：AP25 24.69%，AP50 6.09%，mIoU@0.25 49.48% | 紧致 3D 框（AP50）不足 7%，其余 6 种端到端或 3DGS 语言场均低于 7% AP25 |

### 观点

- ==观点==：本工作台推断，Ropedia Xperience 2 的核心工程价值在于用单人便携的 KOSMO + HOMIE 采集分工，把昂贵的真机遥操前置成本转化为先采集静态米制空间几何、再按需扩展人类示范与仿真轨迹的算力成本，并借 20 场景三项基准暴露了当前多模态模型在紧致 3D 框（最高 6.09% AP50）与绝对距离推算（最高 33.33%）上的硬瓶颈；但其能否成立为下一代具身预训练数据金标准，仍取决于 Batch 1 之外约 1,463 个场景的按期全量释放、长程录制局部 SLAM 漂移的分段消除，以及用该数据集直接微调真机策略后的实测成功率增益实验能否补齐。

---

## 原文摘录与一手信源存证

> 当前发布的1,589个场景覆盖12类真实空间，其中住宅内部场景有1,389个，占87.4%；卧室和客厅合计976个，占61.4%。整体采集共覆盖596处地点，其中443处为整户住宅（地点数量采用整体采集统计，与本次发布的场景数量分别计算）。
> — 原文摘录，文字段落 1；证据 `digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4-excerpt-1@2`

> 表现最好的模型Boxer，AP@0.25为24.69%，AP@0.5为6.09%。真实环境中的精确定位仍然困难，也凸显了更多开放真实场景数据的需求：让训练与评测覆盖更广泛的布局、遮挡和物体差异，并为模型提供可靠的三维标注。
> — 原文摘录，文字段落 2；证据 `digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4-excerpt-2@2`

一手材料：

- Ropedia Xperience 2 — Official Interactive Research Page · Ropedia Research Team · [原站](https://ropedia.com/xperience/2-research/) · [主体档案：Ropedia](../entities/labs/Ropedia.md) · [本地原件](../../../raw/3106c503f6f51969a3ccab053ffa8996ff355bed3dcfabd519cfde5f8cb987a2)
  材料版本 `digest-material-3106c503f6f51969a3ccab053ffa8996ff355bed3dcfabd519cfde5f8cb987a2@1`；获取方式 `http_full_text`。
  > A handheld LiDAR scanner captures the whole space in one pass, in 3D and at metric scale. — 原文提取
  > Then the operator wears HOMIE Gen 2 and records every task assigned to the scene. — 原文提取
- Ropedia/Ropedia-Xperience-2: Scene Registration CLI & Official Repository · Ropedia (GitHub) · [原站](https://github.com/Ropedia/Ropedia-Xperience-2) · [主体档案：Ropedia](../entities/companies/Ropedia.md) · [本地原件](../../../raw/e7dc2e6e0eb0393fcb57b7e8876847e8678bea06cb17ca0d65de030a98050b4f)
  材料版本 `digest-material-e7dc2e6e0eb0393fcb57b7e8876847e8678bea06cb17ca0d65de030a98050b4f@1`；获取方式 `http_full_text`。
  > Align a processed \*\*HOMIE recording → KOSMO scene\*\* and export trajectories and estimated hand/body motion in the scene frame. — 原文提取
- ropedia-ai/Ropedia-Xperience-2 Hugging Face Dataset Card · ropedia-ai (Hugging Face) · [原站](https://huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2) · [主体档案：Ropedia](../entities/companies/Ropedia.md) · [本地原件](../../../raw/15248c96e4fc2a3773bed0213408fe4e5283a2c459e382055e6a62b97aa435f5)
  材料版本 `digest-material-15248c96e4fc2a3773bed0213408fe4e5283a2c459e382055e6a62b97aa435f5@1`；获取方式 `http_full_text`。
  > \*\*A Gold Standard for Scaling Physical AI Environments and Behaviors.\*\* 1,500+ scanned scenes and 4,000+ egocentric recordings, registered in one metric frame. — 原文提取
  > \> \*\*First batch online.\*\* Xperience 2 is being published in batches. The first batch (126 scenes, about 1.07 TB) is \> complete and listed in the tables below with thumbnails. — 原文提取
- Ropedia Xperience 2: A Gold Standard for Scaling Physical AI Environments and Behaviors · Ropedia Research Team · [原站](https://arxiv.org/abs/2611.17060) · [主体档案：Ropedia](../entities/companies/Ropedia.md) / [主体档案：Ropedia](../entities/labs/Ropedia.md) / [主体档案：Fangzhou Hong](../entities/people/Fangzhou%20Hong.md) · [本地原件](../../../raw/504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0)
  材料版本 `digest-material-504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0@2`；获取方式 `arxiv_http_fulltext`。
  > Large foundation models such as GPT-6 Astra and Claude Fable 5.1 have recently been shown to control robots directly from visual observations. They nevertheless remain brittle on long-horizon, contact-rich tasks in real-world environments. Further progress depends on two complementary resources: demonstrations of human behavior that supervise how tasks are performed, and interactive environments in which policies can be rolled out, evaluated, and improved in closed loop. — 原文提取
  > Ropedia Xperience 2 is collected with a two-stage protocol that requires a single operator and no robot or motion-capture infrastructure on site. Each scene is first scanned once with a handheld 3D scanner, and its assigned tasks are then recorded with the HOMIE head-mounted recorder, so that one scan provides the spatial context for multiple recordings. — 原文提取

归属与范围：已穿透并实际抓回此前 arXiv 单篇入库时缺失的三大官方一手入口：ropedia.com/xperience/2-research/ 交互研究页、github.com/Ropedia/Ropedia-Xperience-2（Apache-2.0 配准 CLI）与 huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2（Batch 1 仅上线 126 场景 / 1.07 TB、CC BY-NC 4.0 协议且扫描与录制坐标系尚未在文件层合并），同时交叉核验 arXiv:2611.17060 与库内 Maxinsights / 2027 具身数据调研，暴露中文官微把 Gemini-2.5-Pro 改写为 Gemini 3.8 Flash 等口径偏差。

来源缺口：

- `not_disclosed`：Hugging Face 首期（Batch 1）仅上线 126 / 1,589 场景（约 1.07 TB）且扫描与录制文件坐标系尚未预合并，余下约 1,463 个场景上线排期、商业授权报价及基于 Xperience 2 训练真机策略的成功率增益消融均未公开。 [线索](https://huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2)
- `conflict`：中文官微稿件将 500 题空间推理榜首 74.2% 写作 Gemini 3.8 Flash，与英文研究主页 ropedia.com/xperience/2-research/ 明确标注的 Gemini-2.5-Pro 存在型号不一致；且已有同题英文主稿（504378c6）在库，需避免重复建档。 [线索](https://ropedia.com/xperience/2-research/)

[返回赛道总览](../赛道总览.md#digest-4868b8ab971fb4a3) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
