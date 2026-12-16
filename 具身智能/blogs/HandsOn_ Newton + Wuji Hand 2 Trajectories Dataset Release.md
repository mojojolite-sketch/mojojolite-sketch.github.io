---
title: "HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release"
type: blog_digest
sector: "具身智能"
source: "Tsinghua C3I Lab · Nature Will (GitHub)"
published_at: "2026-11-08"
raw_sha256: "7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e"
material_version: "digest-material-7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e@1"
origin_url: "https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md"
trigger_source: "GitHub (TsinghuaC3I/HandsOn)"
trigger_url: "https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
secondary_topics: ["仿真与评测基准"]
topic_confidence: 0.564
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "HandsOn Newton + Wuji Hand 2 Raw Trajectory Corpus", "entity": "Tsinghua University", "mechanism": "在 NVIDIA Newton 引擎下对 50 项 Core 任务采集 11,678 条 20-DoF Wuji Hand 2 原始轨迹，按最短时长各筛 200 条输出 10,000 条 Zarr 压缩包（30 Hz、65.53 小时），配 V16 离线路径追踪重渲染管线。", "metric_or_tradeoff": "共 7,077,577 步 / 191.07 GB，含 9,800 条 Newton v1 与 200 条跨 GPU v2；属未渲染原始回放档，非开箱 LeRobot 训练集且缺基准评测分数。", "source_url": "https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md"}]
---

<a id="digest-7efd15b6d3d0c658"></a>
# HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release

2026-11-08 · Tsinghua C3I Lab · Nature Will (GitHub) · 有来源缺口

[本地原件归档](../../../raw/7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e) · 固定材料版本 `digest-material-7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e@1` · [一手原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md)

## 观点
- 观点：本次增量释放包含 10,000 条完整原始轨迹（从 11,678 条候选中针对 50 项 Core 任务按时长升序各选 200 条），累计 7,077,577 个 30 Hz 时间步（约 65.53 小时）、104,758 个原始文件共 191,065,403,988 字节（约 191.07 GB）。
- 续前：拆分为 200 个未压缩 tar 分片（每任务 4 片、每片 50 条）并以 MIT 协议开源（第三方机器人资产保留各自上游协议）；
- 续前：实证边界在于该批数据为未经视频渲染的原始 Zarr 回放归档（未提供 30,000 段预渲染 RGB 视频与 train/val 划分），不能沿用 PhysX 语料的 52 维 `EEF52` 归一化统计，离线渲染脚本仅还原位姿作视觉生成而未重跑 Newton 动力学校验。
- 续前：且截至本次核查尚未在 `handson.evaluation` 评测器中跑通 Wuji Hand 2 + Newton 的 Core-50 闭环基准打分。
- 定义：HandsOn: Newton + Wuji Hand 2 Trajectories Release 是清华大学 C3I 实验室与自然意志在。
- 续前：[HandsOn 主论文](HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)（arXiv:2610.26765）发布三周后于 2026-11-08 追加释放的仿真灵巧操作原始轨迹增量库。
- 续前：将底层物理后端从 PhysX 切换至 NVIDIA Newton 并将末端手型从一代 Wuji Hand 1 升级至二代 20 主动自由度 Wuji Hand 2，托管于 Hugging Face 仓库 `Cyan666/HandsOn-Datasets` 的 `newton_wuji2/` 目录，旨在补齐主论文仅在单一 PhysX + Wuji1 配置上完成数采的跨引擎与跨手型数据供给缺口。
- 背景与归属：本次发布主体与 [HandsOn 主论文导读](HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)同源。
- 续前：归属于 [Tsinghua University](../entities/labs/Tsinghua%20University.md) 电子工程系 C3I 实验室与纯软件具身创业公司 [Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md)（由。
- 续前：[丁宁 (Ning Ding)](../entities/people/%E4%B8%81%E5%AE%81%20%28Ning%20Ding%29.md) 创立，[TsinghuaC3I/HandsOn](https://github.com/TsinghuaC3I/HandsOn) 同步维护）。
- 续前：底层仿真依赖 [NVIDIA](../entities/companies/NVIDIA.md) 主导的 Isaac Sim / Isaac Lab 与 Linux 基金会开源 GPU 物理引擎。
- 续前：Newton（[光轮智能（Lightwheel）](../entities/companies/%E5%85%89%E8%BD%AE%E6%99%BA%E8%83%BD%EF%BC%88Lightwheel%EF%BC%89.md)任其技术指导委员会中国成员）。
- 续前：灵巧手本体由 [无际科技 (Wuji Tech)](../entities/companies/%E6%97%A0%E9%99%85%E7%A7%91%E6%8A%80%20%28Wuji%20Tech%29.md) 供应。文档显式将本次释放定位为独立增量包，并声明原 PhysX/Wuji1 的 18,000 条 LeRobot 语料保留独立划分与统计口径。

<!-- primary-visual-gallery:begin -->
![原站图表 · HandsOn paper overview: robot platform, representative tasks, dataset statistics, and Co…](assets/auto_web_7efd15b6_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、增量数据集规格、筛选逻辑与 Wuji2/Newton 技术锚点

对照 [newton-wuji2-dataset.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md) 与 Hugging Face [newton_wuji2/README.md](https://huggingface.co/datasets/Cyan666/HandsOn-Datasets/raw/main/newton_wuji2/README.md)，本批数据的核心构建规格与主论文语料的差异如下：

- ✅ 规模、引擎版本与完整性校验：10,000 条轨迹覆盖 Core-50 全部 50 个任务（`tasks/01` 至 `tasks/50` 每任务 200 条），其中 49 个任务共 9,800 条采自 `nvidia_newton_v1`，Task 09（`t09_insert_peg` 插孔任务）单独贡献 200 条 `nvidia_newton_cross_gpu_v2` 轨迹。
- 续前：仓库随包提供 `selection.jsonl`（10,000 条）、`candidates.jsonl`（11,678 条）、`SELECTION.json`、`SHARDS.json` 与 `RELEASE_COMPLETE.json`，筛选器校验时长与 `step_count / data_fps` 误差在 2 微秒以内。
- 续前：并逐片回读 Hub LFS SHA256 与源文件 MD5（筛选清单 SHA256 为 `a9b2aa504d09fc8a26669a73cc18264d98b8f3e528cff42637c2cc113552d704`）。
- ⚠️ 最短时长确定性筛选的分布偏差：筛选规则为在每个任务内按 `collection_meta.json:duration_seconds` 升序排列、相同耗时按原始 episode ID 字典序取前 200 条（不截断、不填充、不插值、不重复）。
- 续前：虽然所有入选源记录均标注 `task_outcome=success`，但文档明确提醒该规则人为截短了任务耗时分布（属确定性截断筛选，非随机抽样），且未分配官方 `train/validation` 划分，使用者训练前必须按采集会话（collection session）自行切分并仅在训练集重算归一化统计。
- ✅ Wuji Hand 2 硬件与模型谱系（核自 [docs/robot-assets.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md) 与。
- 续前：[wuji-technology/wuji-description](https://github.com/wuji-technology/wuji-description)）：HandsOn 资产目录内嵌的 `wuji2` 为 Wuji Hand 2 beta1 MJCF 左右手描述（20 主动自由度，每指 4 独立微电驱直驱，MIT 协议，锁定提交 8271644）。
- 续前：对应硬件整手自重 580–600 g、公开参考价 14,600–16,000 美元（详见本库。
- 续前：[Unitree Dex5-S 横向对账](Unitree%20Dex5-S%201_1%20Human-Scale%20Five-Finger%20Dexterous%20Hand%20Release_%2022%20Active%20DoF%2C%20620g%20Weight%20%26%20RMB%2039%2C900%20%28%246.md)）。
- 续前：无际科技上游开源仓库目前已区分 Hand 2.1（无指尖触觉）与 Hand 2.2（五指尖增配触觉垫，分 Bare / Cover / Glove 三种包覆形态），而 HandsOn 本次释放的视觉外观模型（Wuji2 v14）采用覆盖 30 个关节的十段连续针织指套与照片反推掌面贴图——文档明确声明该指套层仅随原生连杆位姿作几何形变，属于视觉外观映射，不参与布料动力学或真实接触物理求解。

### 二、离线渲染管线与「采集—渲染—评测」三套环境割裂核查

- 本工作台核查：对比主仓库 [README.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/README.md) 与 [docs/newton-evaluation.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-evaluation.md)。
- 续前：HandsOn 当前在「Newton + Wuji2 数据采集」「V16 离线视频渲染」「Newton 闭环策略评测」三个环节之间存在明显的版本栈与硬件覆盖割裂：
  1. ⚠️ 离线渲染管线仍运行在 Isaac Sim 5.1（未迁移至 Newton 环境）：要将 10,000 条 Zarr 轨迹转化为 RGB 策略训练视频，须在 Linux + NVIDIA RTX GPU（官方验收样片使用 RTX 5090、驱动 570.153.02）上部署 Isaac Sim 5.1 + Isaac Lab v2.3.2 并接受 NVIDIA EULA，调用 `render_episode.py` 拉取独立封装的 `replay-runtime.tar`（SHA256 锁定），在 V16 场景下以 128 spp 路径追踪 + OptiX 降噪渲染三视角 30 fps 视频（主相机 640×640、左右腕相机 848×480；主论文 PhysX 语料主视角为 854×480、32 spp）。官方文档直言该步骤仅为「离线已录位姿视觉回放」，不重跑 Newton 动力学以复验任务成功，且完整保留了手腕遮挡导致的暗帧（如 Task 03 的 296 帧验收样片第 114/115 帧右腕全暗帧）。
  2. ❌ Newton 闭环评测环境仅支持 2 任务且仍绑 Wuji1 外观：HandsOn 另行维护的 `--physics-backend newton` 闭环评测栈运行在隔离的 Python 3.12 / Isaac Sim 6.0.1.0 / Isaac Lab 6.1.14 / `isaaclab-newton 0.13.6` / Newton 1.4.0 / Warp 1.15.0 / MuJoCo 3.10.0 环境中，当前仅开放 `t09_insert_peg` 与 `t26_place_fruit_in_bucket` 两项任务，并显式沿用第一代 Wuji1 外观与 `EEF52` 接口。2026-10-15 在 RTX 5090 上的两任务 90 步（3.0 秒）DP 实机策略推理集成检查均报告原生成功判定为 `false`（`counts_as_formal_trial: false`），至今无任何模型在 Newton + Wuji Hand 2 上产出可对比的 Core-50 成功率榜单分数。
  3. ⚠️ 数据契约不兼容防误用提示：`newton-wuji2-dataset.md` 强制要求按每个 episode 内的 `recording_schema.json` 解析动作与状态维度，禁止直接套用主论文 PhysX/Wuji1 语料的 52 维（左右各 3 掌心坐标 + 3 掌心旋转 + 20 指关节）格式与单位；加之 `robot-assets.md` 仍将 `benchmark_qualified` 认证严格限定在 `ROKAE AR5-5_08 + Wuji Hand 1 + PhysX`，Wuji Hand 2 在 HandsOn 生态中仍处于「数据已发布、评测待接入」的中间态。

### 三、版本纵向与跨手型资源对照

- 跨主体与同业对照：将本次 `newton_wuji2/` 增量发布与 HandsOn 主论文 PhysX 语料、Newton 评测分支及同台竞争手型 [Sharpa](../entities/companies/Sharpa.md) Wave 对照如下：

| 对照条目 | HandsOn PhysX/Wuji1 主语料 (2026-10) | HandsOn Newton/Wuji2 增量包 (本文 · 2026-11-08) | HandsOn Newton 评测分支 (docs/newton-evaluation.md) | Sharpa Wave 资产与 UVTA (对标手型) |
| :--- | :--- | :--- | :--- | :--- |
| 物理后端与运行时 | Isaac Sim 5.1 / Lab v2.3.2 (PhysX) | 采自 Newton v1/v2；渲染回退至 Isaac Sim 5.1 / Lab v2.3.2 | Isaac Sim 6.0.1.0 / Lab 6.1.14 / Newton 1.4.0 / Warp 1.15 | 真机实采或独立 MUJOCO/Isaac URDF 导入 |
| 灵巧手与自由度 | Wuji Hand 1 (20 主动 DoF，无触觉) | Wuji Hand 2 (20 主动 DoF，v14 视觉织物指套) | 仍沿用 Wuji Hand 1 外观 | Sharpa Wave (22 主动 DoF，带视触觉感知) |
| 样本规模与存储形态 | 18,000 条 / 56.1 小时，已渲染 LeRobot v2.1 (~111 GB) | 10,000 条 / 65.53 小时，原始 Zarr 压缩档 (191.07 GB) | 无独立示范库；仅做推理集成检查 | SharpaDex v1.0 (300h) + 5 项单任务真机策略 |
| 划分、视频与动作契约 | 15,178 训练 / 2,822 验证；54,000 段 MP4；EEF52 统一格式 | 无划分；未预渲染视频；动作格式以每条 `recording_schema.json` 为准 | 仅 `t09_insert_peg` 与 `t26_place_fruit_in_bucket` 两任务 | 独立外骨骼动捕直采映射 |
| 闭环评测与榜单分数 | ✅ 10 基线全量评测 (最佳 OpenWAM Core-50 29.1%) | ❌ 尚未接入 `handson.evaluation`，无策略打分 | ⚠️ 90 步 DP 集成检查均未成功，无正式榜单分数 | 5 项单任务真机回滚加权均分 70%（部分计分） |

### 观点与可反驳条件

- 观点：HandsOn 于 2026-11-08 释放的 10,000 条 Newton + Wuji Hand 2 原始轨迹实质上证明了项目组在「跨物理引擎 + 跨代灵巧手」遥操数采管线上的持续交付能力，但当前版本仍属于未经视频化且脱离闭环评测器的中间原始档案——将近 191.07 GB Zarr 数据的渲染算力（128 spp 路径追踪）与会话划分责任后置给了下游研究者。
- 续前：而 `handson.evaluation` 对 Wuji Hand 2 与 Newton 全 50 项 Core 任务的碰撞/控制器认证尚未完成；因此，该发布尚不足以把 HandsOn 主论文确立的「单一硬件单引擎评测基准」升级为真正可横向评分的多手多引擎统一基准。
- 推翻条件：若截至 2027-03-31，TsinghuaC3I/HandsOn 官方仓库发布支持 `--robot wuji2 --physics-backend newton` 的 `handson.evaluation` 正式版本并覆盖 Core-50 至少 25 项任务（非仅 2 项诊断任务）。
- 续前：同时公开至少 3 个主流多任务模型（如 OpenWAM、π0.5、DM0.5）在 Newton + Wuji Hand 2 下的完整闭环成功率对比表，且在 Hugging Face 同步释放带官方会话划分的预渲染 LeRobot 数据集，则本文关于「多手多引擎仍停留在原始数采层而未形成闭环基准」的判断应予以修正。

---

## 原文摘录与一手信源存证

> layout. This release does not claim 30,000 completed training videos.
> — 原文摘录，文字段落 1；证据 `digest-material-7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e-excerpt-1@1`

> then lexicographically by the original episode ID, and retain the first 200.
> — 原文摘录，文字段落 2；证据 `digest-material-7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e-excerpt-2@1`

> array header's first dimension against step\_count for all 11,678 candidates.
> — 原文摘录，文字段落 3；证据 `digest-material-7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e-excerpt-3@1`

一手材料：

- HandsOn: Newton + Wuji Hand 2 Trajectories Documentation · Tsinghua C3I Lab · Nature Will (自然意志) · [原站](https://raw.githubusercontent.com/TsinghuaC3I/HandsOn/main/docs/newton-wuji2-dataset.md) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) / [主体档案：Tsinghua University](../entities/labs/Tsinghua%20University.md) / [主体档案：TsinghuaC3I](../entities/labs/TsinghuaC3I.md) · [本地原件](../../../raw/3d27978475c4ffb34d24758e5730460bf42d610c7f121708f77c0bc6590ddfff)
  材料版本 `digest-material-3d27978475c4ffb34d24758e5730460bf42d610c7f121708f77c0bc6590ddfff@1`；获取方式 `http_full_text`。
  > This release contains \*\*10,000 complete raw trajectories: 200 from each of the 50 Core tasks\*\*, selected from 11,678 recordings. — 原文提取
  > The new recordings contain \*\*7,077,577 timesteps at 30 Hz\*\* (about 65.53 hours) and 191,065,403,988 bytes of original files. — 原文提取
- TsinghuaC3I/HandsOn Official Repository README · Tsinghua C3I Lab · Nature Will (自然意志) · [原站](https://github.com/TsinghuaC3I/HandsOn) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) / [主体档案：Tsinghua University](../entities/labs/Tsinghua%20University.md) / [主体档案：TsinghuaC3I](../entities/labs/TsinghuaC3I.md) · [本地原件](../../../raw/6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda)
  材料版本 `digest-material-6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda@1`；获取方式 `http_full_text`。
  > HandsOn is a simulation data platform and benchmark for dexterous manipulation, built on NVIDIA Isaac Sim 5.1 with a ROKAE–Wuji bimanual platform. — 原文提取
  > \> \*\*Dataset releases:\*\* The paper corpus contains \*\*18,000 PhysX/Wuji1 demonstrations\*\*. — 原文提取
- HandsOn-Datasets newton\_wuji2/ Dataset Card · Tsinghua C3I Lab · Nature Will (自然意志) · [原站](https://huggingface.co/datasets/Cyan666/HandsOn-Datasets/raw/main/newton_wuji2/README.md) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) / [主体档案：Tsinghua University](../entities/labs/Tsinghua%20University.md) / [主体档案：TsinghuaC3I](../entities/labs/TsinghuaC3I.md) · [本地原件](../../../raw/3c3e50a561935c25bb85423dd6305485fa1ac7e0267000dc95d987b56fecf53b)
  材料版本 `digest-material-3c3e50a561935c25bb85423dd6305485fa1ac7e0267000dc95d987b56fecf53b@1`；获取方式 `http_full_text`。
  > 10,000 complete raw trajectories across 50 Core tasks, \*\*200 per task\*\*. Within each task, recordings are sorted by duration ascending, with original episode ID as the deterministic tie-breaker; the shortest 200 are retained. — 原文提取
  > These are raw source episodes with metadata and task assets. They are not 10,000 pre-rendered LeRobot episodes. — 原文提取
- HandsOn Newton Physics Backend Evaluation Documentation · Tsinghua C3I Lab · Nature Will (自然意志) · [原站](https://raw.githubusercontent.com/TsinghuaC3I/HandsOn/main/docs/newton-evaluation.md) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) / [主体档案：Tsinghua University](../entities/labs/Tsinghua%20University.md) / [主体档案：TsinghuaC3I](../entities/labs/TsinghuaC3I.md) · [本地原件](../../../raw/292297209c7d44ee8a459ae21d235c56bb12cdfe49f79afa76612b3d76e35d8a)
  材料版本 `digest-material-292297209c7d44ee8a459ae21d235c56bb12cdfe49f79afa76612b3d76e35d8a@1`；获取方式 `http_full_text`。
  > The unified evaluator accepts \`--physics-backend newton\` for \`t09\_insert\_peg\` and \`t26\_place\_fruit\_in\_bucket\`. — 原文提取
  > Newton uses its native reset and solver. It does not load a recorded PhysX state or apply the PhysX stable-origin gate. — 原文提取
- Wuji Technology Official Robot Description (wuji-description) · 无际科技 (Wuji Tech) · [原站](https://raw.githubusercontent.com/wuji-technology/wuji-description/main/README.md) · [主体档案：无际科技 (Wuji Tech)](../entities/companies/%E6%97%A0%E9%99%85%E7%A7%91%E6%8A%80%20%28Wuji%20Tech%29.md) · [本地原件](../../../raw/988074d0e0ddf58408f4d8dcba28fb9da024d88424e3928b8affb20cb85e7652)
  材料版本 `digest-material-988074d0e0ddf58408f4d8dcba28fb9da024d88424e3928b8affb20cb85e7652@1`；获取方式 `http_full_text`。
  > URDF, MuJoCo XML (MJCF), and USD models for Wuji hands, plus STEP files and drawings for mechanical integration. — 原文提取
  > Hand 2.2 adds a tactile-sensor pad to each fingertip. Both hands come in Bare, Cover, and Glove variants. — 原文提取

归属与范围：2026-11-08 HandsOn 团队（清华大学 C3I × 自然意志）在 Hugging Face Cyan666/HandsOn-Datasets 的 newton\_wuji2/ 子目录释放 10,000 条基于 NVIDIA Newton 后端与 Wuji Hand 2（20-DoF）的原始轨迹（50 项 Core 任务各取最短时长 200 条，共 7,077,577 个 30 Hz 时间步、65.53 小时、191.07 GB / 200 个 tar 分片）。结合 HandsOn 主论文导读与 docs/newton-evaluation.md 交叉核查，本次释放将 Wuji Hand 2 与 Newton 推进到了真实遥操轨迹采集层，但存在四重硬边界：其一为未渲染原始 Zarr 回放归档（需用户在 Isaac Sim 5.1 / Lab v2.3.2 上离线重渲染三视角视频），其二为渲染仅恢复位姿而未重跑 Newton 动力学（collection\_meta 的 success 标签不代表新仿真或策略认证），其三为状态/动作维度与 PhysX 52 维 EEF52 不通用且按最短时长筛选会改变时长分布，其四为当前 Newton 闭环评测分支（Isaac Sim 6.0.1.0 / Newton 1.4.0）仅覆盖 2 项任务且仍绑定 Wuji1 外观。

来源缺口：

- `not_disclosed`：本次释放的 10,000 条 Newton + Wuji Hand 2 原始轨迹未附带 train/validation 划分、未预先渲染 30,000 段 RGB 训练视频，也未在 10 种基线策略上跑出 Newton/Wuji2 的闭环基准成功率对比分数。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md)
- `not_disclosed`：HandsOn 评测器当前的 Newton 集成分支（docs/newton-evaluation.md）仅支持 t09\_insert\_peg 与 t26\_place\_fruit\_in\_bucket 两项任务且仍使用 Wuji1 外观，2026-10-15 在 RTX 5090 上的 90 步 DP 集成测试两项均未达成原生成功，Wuji Hand 2 + Newton 在 Core-50 全量任务上的控制器适配与闭环成功率尚待补齐。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-evaluation.md)

[返回赛道总览](../赛道总览.md#digest-7efd15b6d3d0c658) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
