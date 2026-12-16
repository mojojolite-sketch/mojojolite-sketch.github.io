---
title: "Ropedia Xperience 2 拆解（arXiv:2611.17060）：KOSMO + HOMIE 两阶段米制配准与 3D 紧致检测短板"
type: blog_digest
sector: "具身智能"
source: "Ropedia Official Release · GitHub & HuggingFace (arXiv:2611.17060)"
published_at: "2026-11-13"
raw_sha256: "4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4"
material_version: "digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4@1"
origin_url: "https://ropedia.com/xperience/2-research/"
trigger_source: "Ropedia"
trigger_url: "https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ"
trigger_title: "Ropedia Xperience 2发布：下一代具身数据金标准"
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
# Ropedia Xperience 2 拆解（arXiv:2611.17060）：KOSMO + HOMIE 两阶段米制配准与 3D 紧致检测短板

2026-11-13 · Ropedia Official Release · GitHub & HuggingFace (arXiv:2611.17060) · 有来源缺口

[本地原件归档](../../../raw/4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4) · 固定材料版本 `digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4@1` · [一手原站](https://ropedia.com/xperience/2-research/) · [触发线索（Ropedia）](https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ)

## 观点

- 观点：Ropedia Xperience 2 以单人便携「LiDAR 扫静态场景 + 头戴四目采第一视角」两阶段管线输出 1,589 个米制 3D 场景并打通仿真复用，但首期仅放 126 个未预合并场景，且缺真机策略训练消融。
- 定义：Ropedia 研究团队发布的两阶段具身多模态数据集与统一米制空间配准管线（arXiv:2611.17060），补齐真实环境几何与长程人类操作直接复用间的结构缺口。
- 背景与归属：署名 Ropedia Research Team（负责人 Hao Li、Zhaoxi Chen、Fangzhou Hong，顾问 Ziwei Liu），致谢 HESAI KOSMO 与 Ropedia HOMIE Gen 2；作者系硬件与商用授权方，图 2 成本对比为定性评分。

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

## 两阶段采集协议、配准门控与质检漏斗

针对 GPT-6 Astra（RoboDojo 42 任务均成功率 22.48%，RxR 92%、HM3D 82%，但 11 次插头插入 0 成功、23 次导航搜寻仅 9 成功）与 Claude Fable 5.1 在长程接触任务上的脆弱性，管线拆分单操作员两阶段采集，现场免真机与外部光学动捕：

1. 硬件传感与跨帧配准：Level 1 静态扫描用 HESAI KOSMO 手持 LiDAR（2 鱼眼 + 2 广角，卷帘快门）单次遍历，输出重力对齐 COLMAP 位姿、带顶点色 mesh.obj 与零阶球谐 3DGS（gaussian_splat.ply）。Level 2 行为采集佩戴 HOMIE Gen 2（4 颗 1920x1088 全局快门鱼眼相机，前二后二，30 fps，硬件同步误差 50 µs 以内，200 Hz IMU 与 4 声道音频，标定重投影误差 <0.5 px），前置双目裁为 1452x824 针孔像对并出 480x272 深度，自动生成 30 Hz MANO 21 关节手部轨迹、基于 EgoAllo 的 30 Hz SMPL-H 52 关节全身轨迹（腿部未直测，由先验推断）与 LMM 分层标注。开源 CLI（xperience-register，Apache-2.0）经 SIFT + RANSAC + PnP 抬升与稳健 Umeyama 求解变换矩阵 S（仅跨度 >=2.5 m 且留出误差显著下降时启用相似变换）。PASS 须同时满足中位留出误差 <=5 cm、P90 <=12 cm、重力偏差 <=2 度、ICP 位移 <=10 cm 且 <=2 度；初始化失败、定位 <8 帧或 P90/ICP 超 30 cm 判 FAIL。单个全局变换无法消除长录制局部 SLAM 漂移。
2. 规模构成与质检分布：库存 1,780 份工作件剔除 168 份未定级与 2 份未完成上传后，1,610 份进入决策分母，保留 1,589 份（98.7%）、Delete 21 份（1.3%，含 12 例门体运动、8 例重建失败、1 例人车移动）。保留集含 Perfect 148 个（9.3%）、Usable 934 个（58.8%）、Reuse 507 个（31.9%），其中家庭室内 1,389 个（87.4%），卧室 637 个与客厅 339 个合计 61.4%，厨房（81.6%）与浴室（58.0%）Reuse 偏高。采集总库存另含 596 地点、74 任务、4,230 段共计 131 小时视频；数据集按 Parquet 与 WebDataset 组织，通过 19 位 scene_id 与 UUID capture_id 关联。

## 三项基准实测与四条下游复用路径

基于 20 个共享评测场景（15 室内 + 5 室外，13 Perfect + 7 Usable），三项基准暴露出当前模型在度量几何与紧致检测上的短板：

| 评测维度 / 模型 | 定位与输入规格 | 核心实测指标 | 主要瓶颈与边界 |
| :--- | :--- | :--- | :--- |
| 深度与几何（π^3 / DA3-Giant） | 11 模型；Sparse 5 / Medium 11–100 / Dense 335–500 帧 | π^3 最低 ATE（0.3916–0.4569 m）与最高 5 cm F-score（0.3901）；DA3-Giant Dense AUC@30 度 0.8074 | CUT3R AUC 由 0.4103 跌至 0.0625；DUSt3R、MASt3R 与 MASt3R-SLAM 在 Dense 阶段 OOM |
| 3D 物体检测（Boxer） | 7 类方法；输入场景实有词表 | AP25 24.69%，AP50 6.09%，mIoU@0.25 49.48% | 其余 6 法 AP25 均 <7%（LLaVA-3D 与 SceneScript 为 0%），全员 AP50 不足 7% |
| 空间智能问答（500 题 6 类） | 12 模型；误差容忍 max(0.1 m, 10% GT) | Gemini-2.5-Pro 74.20% 居首，GPT-6 Astra High 71.80%，HoliWorld-VL-4B 67.80%，Qwen2.5-VL-72B 60.40% | 高度与方位均 >74%，但绝对距离最高仅 33.33%、平移最高 54.76% |

下游四条复用路径均完成闭环演示：Real-to-Sim 将单扫转化为含 217 个独立物体的可交互数字孪生（主页另示 107 物体/73 可交互），纯图像无 3DGS 重建则出现颜色与尺寸漂移；人机运动重定向将 4 段 10.3 分钟录制（降速 2 倍）映射至轮式人形，底盘行 96 m、指尖中位误差 0.40–0.55 cm（P95 <2 cm）、关节速度与力矩控在 90%/89% 以内、ZMP 裕度 >=0.46 cm、0 帧越界；虚拟遥操在厨房数字孪生中实时抓放水壶并自动复位；长程轨迹生成以 Code as Policy 仅凭感知在家庭 8 子任务实现 30/30 留出起点全通关（均值 2.2 分钟、单轨生成 10–16 分钟，主页另示办公室 7 子任务 2.9 分钟接水 135 ml 通过 43 项检查）。

## 交叉核查与口径边界

- 本工作台核查：Hugging Face 首期 Batch 1 仅释放 126 / 1,589 场景（约 1.07 TB）且扫描与录制坐标系未预合并，数据集采 CC BY-NC 4.0 非商用协议，余下 1,463 场景排期与商用报价未公开；91 个缺省质检扫描经策略覆写按 Usable 保留，33 个冲突评级取最优项，Reuse 仅保局部可用。
- 本工作台推断：两阶段分工把真机遥操前置成本转为静态扫描加仿真算力成本，但能否成为预训练金标准，仍取决于全量释放进度、长程局部漂移消除及真机微调成功率实证。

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
