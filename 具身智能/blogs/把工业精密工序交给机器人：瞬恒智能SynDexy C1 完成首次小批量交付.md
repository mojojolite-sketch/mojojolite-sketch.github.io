---
title: "瞬恒智能 SynDexy C1 小批量交付：轮式双臂、视触觉自研与端侧算力背后的量产指标缺口"
type: blog_digest
sector: "具身智能"
source: "瞬恒智能 (SynDexy 官网规格与交付公告 / TechWeb)"
published_at: "2026-11-04"
raw_sha256: "7f342000b78c8fc68f06d113f594351f758b8fe03cfbe1dcb2839122662e7c2e"
material_version: "digest-material-7f342000b78c8fc68f06d113f594351f758b8fe03cfbe1dcb2839122662e7c2e@1"
origin_url: "https://syndexy.tech/news/sycdexcyc1"
trigger_source: "人形大讲堂"
trigger_url: ""
trigger_title: "把工业精密工序交给机器人：瞬恒智能SynDexy C1 完成首次小批量交付"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "本体、灵巧手与触觉硬件"
secondary_topics: ["工业落地与商业模式"]
topic_confidence: 0.4936
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "SynDexy TS 视触觉传感 + 轮式双臂本体", "entity": "瞬恒智能", "mechanism": "双臂轮式 22 DOF 本体指尖集成自研 SynDexy TS-F30/C30 视触觉传感器，通过弹性体形变内部成像反推接触面力分布，克服插接视觉遮挡盲区。", "metric_or_tradeoff": "空间分辨率 <=0.1 mm、最小识别力 <=0.02 N、按压寿命 >=300 万次，但摩擦寿命 >=10 万次约 21 天需换耗材", "source_url": "https://syndexy.tech/news/sycdexcyc1"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "SynDexy M1 端侧视触力三态融合网络", "entity": "瞬恒智能", "mechanism": "摒弃三路独立推理再投票的延迟累积，采用单网络 SynDexy M1 联合编码视觉、触觉与力觉实时输入直接输出动作指令，运行 1 ms 实时控制。", "metric_or_tradeoff": "对比纯视觉提升 225%，特定关键任务自测 >98%，但 0.1 mm 紧公差稳态成功率 80%（距产线 >=99.5% 仍有差距）", "source_url": "https://syndexy.tech/news/sycdexcyc1"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "SynDexy C1 消费电子产线端侧交付", "entity": "瞬恒智能", "mechanism": "全栈锁定 3C 软排线插接与精密装配工位，机身集成 128 GB 显存 Blackwell 端侧算力与 8 小时快换电池完成首次消费电子客户小批量交付。", "metric_or_tradeoff": "6 个月从立项到交付，但客户企业名、台数、单价与跨机种免重标定能力未公开", "source_url": "https://syndexy.tech/news/sycdexcyc1"}]
---

<a id="digest-7f342000b78c8fc6"></a>
# 瞬恒智能 SynDexy C1 小批量交付：轮式双臂、视触觉自研与端侧算力背后的量产指标缺口

2026-11-04 · 瞬恒智能 (SynDexy 官网规格与交付公告 / TechWeb) · 有来源缺口

[本地原件归档](../../../raw/7f342000b78c8fc68f06d113f594351f758b8fe03cfbe1dcb2839122662e7c2e) · 固定材料版本 `digest-material-7f342000b78c8fc68f06d113f594351f758b8fe03cfbe1dcb2839122662e7c2e@1` · [一手原站](https://syndexy.tech/news/sycdexcyc1)

## 观点

- 观点：瞬恒智能成立半年即完成轮式双臂机器人 SynDexy C1 首批小批量交付，以自研 TS 视触觉传感器与 128 GB Blackwell 端侧三模态闭环切入 3C 精密装配，==但通稿宣称的 >98% 成功率与官网 0.1 mm 公差 80% 稳态口径存在明显分层，且客户名单与实测节拍仍缺位==。
- 定义：面向消费电子与元器件精密装配的轮式双臂具身机器人（22 DOF），集成自研视触觉传感器 TS 系列与视触力三模态模型 SynDexy M1。
- 背景与归属：瞬恒智能科技（北京）于 2026 年 4 月立项、7 月出样机、10 月 30 日宣布首批小批量交付（联创史媛媛、首席科学家方斌），源自官网规格与 TechWeb 公告。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · 把工业精密工序交给机器人：瞬恒智能SynDexy C1 完成首次小批量](assets/auto_pdf_7f342000_p1.webp)
![原论文 p.2 · 精密装配，在消费电子行业对应的是一串很具体的动作：软排线插接](assets/auto_pdf_7f342000_p2.webp)
![原论文 p.6 · 内容含AI生成图片](assets/auto_pdf_7f342000_p6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

消费电子与电子元器件产线的精密装配长期卡在两道物理门槛上：一方面，纯视觉操作在反光金属件、微米级对准与手指遮挡下极易失误，传统车载辅助驾驶式纯视觉闭环（类似 ADS 5 视觉感知范式）缺少接触力反馈便无法完成柔性插接；另一方面，现有视触觉传感器（即用微相机拍摄弹性体表面形变来还原接触微几何与三维力的器件）往往面临高帧率图像传输拥堵与硅胶层磨损快的双杀，难以承受工业产线高频按压。

SynDexy C1 选择「轮式双臂 + 端侧本地视触觉解算 + 1 毫秒实时运控」三条工程收敛路径切入：
- 舍弃双足换取工位稳定性与续航：采用 650×504×250 mm 轮式底盘配双 7 DOF 机械臂（全身 22 DOF、整机高 1,730 mm、重 140 kg、臂展 696 mm、最大额定负载 Max 6 kg），覆盖 0–2,100 mm 垂直与 0–1,800 mm 水平包络，单次续航 8 小时、充电 2 小时且支持电池热插拔快换，直接适配工厂连续班次。
- 视触觉本地计算卸载：TS-F30（平面）与 TS-C30（曲面）内置本地计算单元并开放 Python/C++、ROS2 SDK 及标定工具（支持 Air 轻量化部署），在指尖端完成形变特征抽取，规避海量原始图像塞满总线。
- 三模态端侧高算力闭环：板载 NVIDIA Blackwell 架构 GPU（2,560 个 CUDA 核心、96 个第五代 Tensor Core）配 128 GB 显存、14 核 Arm Neoverse V3AE 64 位 CPU 与 1 TB SSD，本地运行 SynDexy M1 视触力三模态模型与 1 毫秒级底层运控，衔接 SynDexy D1 高精度数采平台形成数据迭代闭环。

## 整机感知配置与 TS 视触觉硬件规格

| 子系统 | 关键型号 / 参数规格 | 产线工程含义 |
| --- | --- | --- |
| 多源感知与导航 | 头部双目 ×1、胸部 RGB ×1、双腕 RGB ×2；LiDAR（10% 反射率 >=10 m / 90% >=30 m）；底盘 IMU（零偏不稳定性 2.5°/h） | 覆盖全局导航、近距引导与低漂移姿态基准（零偏不稳定性表征陀螺仪静止温漂幅度） |
| 力控与末端接口 | 标配关节扭矩力控、夹爪标配视触觉、末端六维力与灵巧手选配 | 以低成本夹爪+视触觉起步，保留高自由度灵巧手升级接口 |
| TS-F30 / TS-C30 视触觉 | 外形 20×17×43 mm、感测区 14×22 mm；空间分辨率 <=0.1 mm、最小检出力 <=0.02 N、力精度 <=3% FS | 兼顾微米级局部几何与轻接触力感知 |
| 耐用寿命指标 | 标称按压寿命 >=300 万次（力学/零点漂移在限值内）、摩擦寿命 >=10 万次 | 试图回应光学触觉弹性体易撕裂老化的量产痛点 |

- 研发节奏与硬件堆料取舍：从 2026 年 4 月启动到 10 月小批量交付仅 6 个月，板载直接上到 128 GB 显存 Blackwell 节点 → 在验证期大幅压缩算力优化周期，但量产放量后单机硬件 BOM 成本与散热功耗将成为绕不开的商业化考题。

## 工程边界与可复现条件

- 成功率口径显著分层：本工作台核查确认，对外交付通稿（TechWeb/官网新闻）宣称「关键任务成功率超 98%」，而官网产品页标注为「0.1 mm 公差稳态任务 80%、复杂工况最高超 90%（较纯视觉提升 225%）」，两者分母与测试工序并未对齐。
- 商业与寿命实证缺口：官方尚未披露首批交付台数、客户工厂名称、单机售价及第三方连续运行小时节拍（UPH）；TS 系列 300 万次按压与 10 万次摩擦寿命目前仅见厂商规格页自报，缺少独立产线磨损衰减曲线。

---

## 原文摘录与一手信源存证

> 10月30日，瞬恒智能宣布自研双臂轮式人形机器人 SynDexy C1 完成首次小批量交付。从4月立项算起仅用了6个月。这批机器人已交付给消费电子与电子元器件领域的客户，用于承接产线上的精密装配工序。据公司披露的数据，SynDexy C1在此前测试中的关键任务成功率超过98%。
> — 原文摘录，PDF p.1；证据 `digest-material-7f342000b78c8fc68f06d113f594351f758b8fe03cfbe1dcb2839122662e7c2e-excerpt-1@1`

> 精密装配，在消费电子行业对应的是一串很具体的动作：软排线插接、线缆插拔、微小件取放。这些工序至今仍高度依赖人工。原因在于，每一次操作都需要恰到好处的力道——插偏一点需要返工，力道稍大便会伤件。熟练工的手感，是经年累月的重复攒出来的，很难被完整写进作业指导书。
> — 原文摘录，PDF p.2；证据 `digest-material-7f342000b78c8fc68f06d113f594351f758b8fe03cfbe1dcb2839122662e7c2e-excerpt-2@1`

> 这道工序的难点，集中在三种失效模式上。插偏，指连接器未对准即下压，端子被压弯。严重的当场报废，轻微的虽能勉强压入，但接触电阻却已显著增大。插过头，指到位之后继续施力，造成壳体或锁扣损坏。插不到底，指锁扣未真正扣合。与前两种不同，它的问题不在本工序显现，而在客户手里——出厂的静态测试或许能通过，装进整机、经历振动与温度循环之后才会暴露。
> — 原文摘录，PDF p.2；证据 `digest-material-7f342000b78c8fc68f06d113f594351f758b8fe03cfbe1dcb2839122662e7c2e-excerpt-3@1`

一手材料：

- 瞬恒智能人形机器人SynDexy C1完成首次小批量交付，将进入精密装配产线 · TechWeb / 新浪科技 · [原站](https://finance.sina.com.cn/tech/roll/2026-10-30/doc-iniwyncz8280939.shtml) · [主体档案：瞬恒智能](../entities/companies/%E7%9E%AC%E6%81%92%E6%99%BA%E8%83%BD.md) / [主体档案：新浪科技 (TechWeb)](../entities/labs/%E6%96%B0%E6%B5%AA%E7%A7%91%E6%8A%80%20%28TechWeb%29.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/15YovAvBh7eBDxcodL6-kgs3VCZQt4M1j/view?usp=drivesdk)
  材料版本 `digest-material-8e83e9bb5e3d159db95f0810a60c902ec27f6c879a444858557efb0fa6491907@1`；获取方式 `http_html`。
  > 【TechWeb】10月30日消息，瞬恒智能宣布，其自研灵巧操作人形机器人 SynDexy C1 已完成首次小批量交付，此次交付的产品将用于消费电子及电子元器件客户工厂的精密装配工序。 — 原文提取
  > 数据显示，在此前测试中，SynDexy C1 的关键任务成功率超过98%。精密装配环节对机器人操作精度和运行稳定性要求较高，该产品也主要面向这类工业场景。 — 原文提取
- 首批交付｜瞬恒智能自研灵巧操作人形机器人SynDexy C1小批量交付 · 瞬恒智能科技（北京）有限公司 · [原站](https://syndexy.tech/news/sycdexcyc1) · [主体档案：瞬恒智能 (SynDexy)](../entities/companies/%E7%9E%AC%E6%81%92%E6%99%BA%E8%83%BD%20%28SynDexy%29.md) · [本地原件](../../../raw/5790e532d1bc98d48dbcfaff808b530af1304813a2be9ad37b4f10baf1938b87)
  材料版本 `digest-material-5790e532d1bc98d48dbcfaff808b530af1304813a2be9ad37b4f10baf1938b87@1`；获取方式 `http_full_text`。
  > ，产品正式从研发验证迈向工程化交付与场景应用新阶段，进一步推动具身智能在工业制造领域的商业化落地。 — 原文提取
  > 。此类工序对精度与稳定性要求极高，在此前测试中，SynDexy C1关键任务成功率超过 98%，展现出面向工业精细操作场景的应用潜力。 — 原文提取
- 灵巧操作人形机器人 SynDexy C1 产品规格页 · 瞬恒智能科技（北京）有限公司 · [原站](https://syndexy.tech/products/syndexy-c1) · [主体档案：瞬恒智能 (SynDexy)](../entities/companies/%E7%9E%AC%E6%81%92%E6%99%BA%E8%83%BD%20%28SynDexy%29.md) · [本地原件](../../../raw/6a3e2cf569926dca2eaff979531ffea5849465a162612a4ddd0ed0cc63523da1)
  材料版本 `digest-material-6a3e2cf569926dca2eaff979531ffea5849465a162612a4ddd0ed0cc63523da1@1`；获取方式 `http_full_text`。
  > SynDexy C1 | 瞬恒智能 SynDexy 跳至正文 首页 核心产品 灵巧操作人形机器人 SynDexy C1 视触觉传感器 SynDexy TS系列 高精度多模态数据采集平台 SynDexy D1 关于我们 新闻动态 招贤纳士 商务合作 CN | EN 灵巧操作人形机器人 SynDexy C1 全栈自研 为精密制造而生 从场景中来 到产线中去 操作可视 — 原文提取
  > SynDexy C1 规格参数 外形尺寸 操作能力 多模态感知 电池续航 算力平台 身高 1730mm 底盘尺寸 650 × 504 × 250 mm 单臂臂展（不含末端） 696 mm 整机重量 140 kg 整机自由度（不含末端） 22 DOF 单臂额定负载（不含末端） 6 kg 工作空间 垂直方向：0～2,100 mm 水平方向：0～1,800 mm 单臂自由度 7 DOF 末端执行器 选配（支持夹爪 / 灵巧手） 头部视觉 双目相机 × — 原文提取
- 视触觉传感器 SynDexy TS系列 产品规格页 · 瞬恒智能科技（北京）有限公司 · [原站](https://syndexy.tech/products/syndexy-ts) · [主体档案：瞬恒智能 (SynDexy)](../entities/companies/%E7%9E%AC%E6%81%92%E6%99%BA%E8%83%BD%20%28SynDexy%29.md) · [本地原件](../../../raw/8a910983132a1dea3dc3792da47af5003ea34a0993c22165892f27ac57352cd5)
  材料版本 `digest-material-8a910983132a1dea3dc3792da47af5003ea34a0993c22165892f27ac57352cd5@1`；获取方式 `http_full_text`。
  > SynDexy TS系列 | 瞬恒智能 SynDexy 跳至正文 首页 核心产品 灵巧操作人形机器人 SynDexy C1 视触觉传感器 SynDexy TS系列 高精度多模态数据采集平台 SynDexy D1 关于我们 新闻动态 招贤纳士 商务合作 CN | EN 视触觉传感器 SynDexy TS系列 连接感知与操作，探索精细制造 率先让视触觉难题 — 原文提取
  > TS-F30 平面指尖视触觉传感器 SynDexy TS-C30 曲面指尖视触觉传感器 有效触觉区域 14\*22mm 外形尺寸 20\*17\*43mm 空间分辨率 ≤0.1mm 最小识别力 ≤0.02N 力精度 ≤3%FS 按压寿命 ≥300万次，且力学/零点漂移在限值内 摩擦寿命 ≥10万次 开发支持 Python/C++ SDK + ROS2 — 原文提取

归属与范围：完成来源分诊并保留TechWeb/新浪科技交付通稿；新增抓取瞬恒智能官网（syndexy.tech）交付新闻稿、SynDexy C1产品规格页及SynDexy TS系列视触觉传感器规格页快照；交叉发现“关键任务成功率\>98%”与官网“0.1mm公差稳定成功率80%/复杂工况最高\>90%”的口径分层，同时确认128GB Blackwell端侧算力与0.02N力分辨率；客户名单与实际部署台数仍未披露。

来源缺口：

- `pending_verification`：通稿披露的“关键任务成功率超过98%”与官网产品页披露的“0.1mm公差下稳定成功率80%、复杂工况装配最高成功率\>90%”之间存在工况与峰值/稳态口径差异，且均属于公司自测对外口径，尚未见独立第三方消费电子产线良率（FPY）与连续节拍验收报告。
- `unavailable`：消费电子与电子元器件领域首批小批量交付客户的具体企业名称、产线部署总台数、订单金额及单台交付售价在官网公告与媒体报道中均未予披露。

[返回赛道总览](../赛道总览.md#digest-7f342000b78c8fc6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
