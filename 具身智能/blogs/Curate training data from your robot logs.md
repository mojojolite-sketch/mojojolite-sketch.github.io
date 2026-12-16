---
title: "Curate training data from your robot logs"
type: blog_digest
sector: "具身智能"
source: "Foxglove"
published_at: "2026-11-19"
raw_sha256: "9ccc988d828857737b86a2de39c49d16d43b276c4c35eadd368f1c4a369c8503"
material_version: "digest-material-9ccc988d828857737b86a2de39c49d16d43b276c4c35eadd368f1c4a369c8503@1"
origin_url: "https://www.youtube.com/watch?v=BGw0Kud1kNs"
trigger_source: "Foxglove"
trigger_url: "https://www.youtube.com/watch?v=BGw0Kud1kNs"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.886
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Foxglove Datasets 零拷贝版本化训练流水线", "entity": "Foxglove", "mechanism": "Episode 仅记录原位 MCAP 的时间区间指针而不复制传感器文件；提交不可变 Dataset 版本后，Python SDK 的 read_dataset 按 100 ms staleness 门限对齐多相机与关节状态并直连 PyTorch/Ray。", "metric_or_tradeoff": "避免 DVC 或脚本导出的多份副本存储爆炸并锁定模型到数据的精确血缘；权衡在于视频解码与帧对齐算力转移到训练端 DataLoader。", "source_url": "https://foxglove.dev/blog/training-a-bimanual-policy-on-foxglove-datasets"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Foxglove Automations 确定性脚本 + 视觉复核链", "entity": "Foxglove", "mechanism": "由 User Scripts（gripper_check/motion_check/torque_check）承担精确阈值计算并生成类型化事件，再触发第二段 Automation 截取 3 路相机画面核验并经 MCP 提交 Linear 工单。", "metric_or_tradeoff": "100 条 DROID 录制 17 分钟完成 204 处参考事件对齐，从 38 次夹爪闭合预警中核出 17 次纸巾薄物误报；限 Foxglove Cloud/BYOS 启用且需开发者席位。", "source_url": "https://foxglove.dev/blog/automating-analysis-escalation-and-deep-dives-on-robotic-data-with-foxglove-automations"}]
---

<a id="digest-9ccc988d82885773"></a>
# Curate training data from your robot logs

2026-11-19 · Foxglove · 有来源缺口

[本地原件归档](../../../raw/9ccc988d828857737b86a2de39c49d16d43b276c4c35eadd368f1c4a369c8503) · 固定材料版本 `digest-material-9ccc988d828857737b86a2de39c49d16d43b276c4c35eadd368f1c4a369c8503@1` · [一手原站](https://www.youtube.com/watch?v=BGw0Kud1kNs)

## 观点
- 观点：在转为 MCAP 的 100 条公开 DROID 数据集录音实测中，两段链式 Automation 并行处理总耗时 17 分钟，对齐全部 204 个参考事件（其中 202 个时间误差在 0.1 s 以内，`grasp_attempt` 123/123、`grasp_miss` 38/38、`contact_spike` 27/27）；
- 续前：视觉复核进一步识别出仅靠夹爪闭合信号标记的 38 次 `grasp_miss` 中有 17 次实为抓住了纸巾或布料等薄物体（属薄物误判），且团队在 Trossen 双臂水果抓取实验中通过版本时间轴定位了训练与测试桌高不一致的问题。
- 续前：部署与成本边界在于：Automations 仅支持 Foxglove Cloud 与 Cloud BYOS 部署（不支持纯本地离线 On-premises Primary Site），需开启组织 Agent Sidebar 并占用开发者席位；Datasets 免费创建数据集与版本，但新建 Episode 按月计入用量额度，官网与直播均未公布超额阶梯单价。
- 定义：Foxglove 新推出的 Datasets 与 Automations 是面向具身智能训练准备的两大平台功能：Datasets 以时间区间与属性标签指针原位索引 MCAP 录制文件（无需导出 Parquet 或 TFRecord 副本），通过不可变版本快照锁定模型权重血缘，并借助 Python SDK 直连 PyTorch 与 Ray 完成防泄漏切分与同步采样；
- 续前：Automations 则把碰撞尖峰和夹爪阈值等确定性数学检测固化至 User Scripts 派生 topic，再触发多视角视觉模型对抓取失败（`grasp_miss`）截图消歧并经 Linear MCP 自动生成工单。
- 背景与归属：口径与利益方面，本导读基于 [Foxglove](https://foxglove.dev/) 2026-11-19 官方直播 [《Curate training data from your robot logs》](https://www.youtube.com/watch?v=BGw0Kud1kNs)（Lev Lazinskiy、Raphael Levy 演示洗衣机机器人策展流程。
- 续前：核心工程师 Mike 讲解架构），并穿透核验直播简介关联的三篇 2026-11-17 官方工程首发长文：[《Introducing Foxglove Datasets》](https://foxglove.dev/blog/introducing-foxglove-datasets)（Mike Guida & Alex Issa）。
- 续前：[《Training a Bimanual Policy on Foxglove Datasets》](https://foxglove.dev/blog/training-a-bimanual-policy-on-foxglove-datasets)（Mostafa Elshenawy）与。
- 续前：[《Automating analysis on robotic data with Foxglove Automations》](https://foxglove.dev/blog/automating-analysis-escalation-and-deep-dives-on-robotic-data-with-foxglove-automations)（Dante Hebert）。
- 续前：商业动机上，Foxglove 正从「事后调试回放工具」向「具身智能 ML 训练数据基础设施」扩张，旨在将此前流向 DVC、自研切片脚本与导出流水线的策展准备预算留在平台内部。

<!-- primary-visual-gallery:begin -->
![原站图表 · Diagram of two overlapping episodes, Episode A (seconds 10â20) and Episode B (seconds…](assets/auto_web_9ccc988d_fig1.webp)
![原站图表 · Diagram of how the data loaders work: a dataset version leads to selecting episodes and…](assets/auto_web_9ccc988d_fig2.webp)
![原站图表 · Workflow diagram titled 'From robot demos to a retrained policy': collect demos, define…](assets/auto_web_9ccc988d_fig3.webp)
![原站图表 · The Use for training dialog on the Sort Fruit dataset page, with the Python SDK and PyTo…](assets/auto_web_9ccc988d_fig4.webp)
![原站图表 · The Compare versions view comparing Version 1 to Version 4, with 1,084 added, 0 removed…](assets/auto_web_9ccc988d_fig5.webp)
![原站图表 · Foxglove Automations page showing 7 Automations, 456 automation runs, 454 succeeded and…](assets/auto_web_9ccc988d_fig6.webp)
![原站图表 · Hero image for Import and Export Robotics Data Using the Foxglove CLI](assets/auto_web_9ccc988d_fig7.webp)
![原站图表 · Diagram of two chained Automations: an uploaded recording starts Automation 1, which run…](assets/auto_web_9ccc988d_fig8.webp)
![原站图表 · The Allowed MCP services settings page in Foxglove, with Linear enabled and other servic…](assets/auto_web_9ccc988d_fig9.webp)
![原站图表 · The top of a Linear ticket titled 'Missed grasp on droid-05: false alarm, tissue was hel…](assets/auto_web_9ccc988d_fig10.webp)
![原站图表 · Two more evidence screenshots in the Linear ticket, at 10.2 s and 11.5 s, each showing t…](assets/auto_web_9ccc988d_fig11.webp)
![原站图表 · The end of the Linear ticket: a paragraph on the gripper signal, a details table with ro…](assets/auto_web_9ccc988d_fig12.webp)
![原站图表 · Comparison of human-led review and review with Automations across five steps from record…](assets/auto_web_9ccc988d_fig13.webp)
![原站图表 · The Sort Fruit dataset page in Foxglove at version 4, with 1,187 episodes, charts of epi…](assets/auto_web_9ccc988d_fig14.webp)
<!-- primary-visual-gallery:end -->

### 一、业务切口与关键机制

  1. 指针化切片而非文件拷贝：团队无需把原始 MCAP 导出转换成 Parquet/TFRecord 副本，每个 Episode 本质上是绑定至原位录制文件的「时间区间 + 属性标签指针」，同一段 2 小时录音可重叠切出多个 Episode 而底层传感器文件只存一份。策展前可借助直方图与视觉嵌入分布图（Embedding map）排查死相机、任务失衡与高度重复样本。
  2. 草稿与不可变版本锁定：编辑均在共享 Draft 中协作裁剪（Trim），训练前通过 Commit 冻结为不可变 Dataset 版本，且持续指向当时的 Episode 版本快照。即使后续有人修改了同一 Episode 的标签或起止时间，模型权重（如 `policy.pt` 中保存的 `dataset_id` 与 `dataset_version`）仍可无歧义回溯到训练当刻的精确数据分布并支持版本 diff 与回滚。
  3. Python SDK 直连 PyTorch / Ray：通过 `read_dataset` 返回 `PyTorch IterableDataset` 或 `Ray Dataset`，直接在对象存储拉取指定 topic 并按 `DatasetSplit`（示例 `train=0.8` / `validation=0.2`）按录音维度防泄漏切分。在 Trossen Mobile AI 双主从臂 + 3 相机水果抓取实验中，代码以底座相机为参考时钟，若任一关节/图像 topic 滞后超过 100 ms（`MAX_STALENESS_NS=100_000_000`）则丢弃该帧避免异步错配，单样本 3 路 JPEG 解码为 128×96 张量约占 110 KB，并配合 `ShuffleBuffer(1000)` 打破时序强相关性。首版策略测试失败后，团队通过时间轴排查发现训练桌高与测试桌高不一致，剔除坏样本并补采至 v4 完成重训。
- 确定性脚本与 Agent 视觉复核串联（Automations）：
  1. 数学计算下沉 User Scripts：Foxglove 在工程实践中发现让 LLM Agent 自行计算滑动中位数会漏检刚过阈值的碰撞尖峰（contact spike），因此将 `gripper_check`、`motion_check` 与 `torque_check` 逻辑固化为布局内的 User Script 派生 topic，Automation 1 只负责在录音导入后读取完整绝对时间戳范围并将脚本标志转为 6 类强类型 Event（`grasp_attempt`、`grasp_miss`、`object_drop`、`contact_spike`、`hesitation`、`task_phase`）。
  2. 多视角视觉消歧与 MCP 工单闭环：由 `grasp_miss` 事件触发 Automation 2，调取抓取前 1.5 s、抓取瞬间、抓取后 1.3 s 及重试中段的 3 路相机与夹爪曲线截图，判断究竟是位置偏移、滑脱还是假阳性，再通过 Linear MCP 自动生成含截图证据与时间轴直链的工单。

### 二、关键数据核查、口径纠偏与合规/工程边界

- ✅ 100 条 DROID 实测定量核查：本工作台核查官方 Automations 评测数据，在 100 条转为 MCAP 的公开 DROID 数据集录音上，两段链式 Automation 并行处理总耗时 17 分钟，对齐全部 204 个参考事件（其中 202 个时间戳误差在 0.1 s 以内，2 个 `object_drop` 因 0.5 秒持续握持起点定义差异略有提前；
- 续前：`grasp_attempt` 123/123、`grasp_miss` 38/38、`contact_spike` 按 8 Nm 阈值 27/27、`hesitation` 15 对 14）。
- 续前：关键发现在于：仅靠夹爪闭合信号（位置 >= 0.95 视为全闭空抓）标记的 38 次 `grasp_miss` 中，Automation 2 结合腕部与外部相机画面核查出有 17 次不止于漏抓，，更在于夹爪夹住了纸巾（tissue）或布料等薄物体。
- ⚠️ 部署边界与隐性成本约束：本工作台核查官方文档发现三项明确限制：① Automations 仅支持 Foxglove Cloud 与 Cloud BYOS（自带存储）部署，不支持纯本地离线（On-premises）Primary Site，且需开启组织 Agent Sidebar 并占用开发者席位；
- 续前：② Datasets 创建数据集与版本免费，但新建 Episode 按月计入用量额度，且官网与直播均未公开具体超出额度的阶梯单价，也未公布 Trossen Mobile AI v4 策略重训后的定量抓取成功率提升；
- 续前：③ 零拷贝虽省去离线格式转换副本，但将视频逐帧解码（如 JPEG → RGB）与 100 ms 跨话题对齐开销转移至训练集群 CPU/I/O，若云厂商对象存储随机小范围读取带宽受限，仍可能拖慢 DDP 多卡喂数速度。

### 三、赛道横向对比

- 对应具身智能主线 T2（真机数据密度与 2.18 TB Manifest 瓶颈）与 T3（流程代码护栏 × 独立物理验证器）：与。
- 续前：[LeRobot 3 / RLDS 对比](../../具身智能/blogs/%E7%90%86%E8%A7%A3%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%E9%9B%86%EF%BC%9A%E6%B7%B1%E5%85%A5%E8%A7%A3%E6%9E%90%20LeRobot%E3%80%81RLDS%20%E4%B8%8E%20MCAP.md)
- 续前：相比，Foxglove Datasets 试图用「原位 MCAP + 版本化时间切片指针 + PyTorch/Ray 直读适配器」消除真机采集（MCAP）与模型训练（Parquet/WebDataset）之间的全量 ETL 割裂；
- 续前：而在质检层，其「User Script 算物理阈值 + 多模态 Agent 看图复核（排除 17/38 薄物误报）」的架构，正对应 T3 主线中「确定性规则过滤 × 独立多视角 Verifier」的工程落地样本。

### 观点
- 观点：具身数据基建的核心竞争正从「谁能存更多视频」转向「谁能低成本从混杂真机日志中筛出高纯度失败样本并锁定模型-数据版本血缘」；Foxglove 用零拷贝 Datasets 接通训练端、用脚本加视觉复核的 Automations 接通清洗端，是当前少数打通采集到微调闭环的工具链。

---

## 原文摘录与一手信源存证

> Turn hours of robot logs into training data you can trust. Lev and Raphael demo Foxglove Datasets and Automations on a laundry robot, then engineer Mike explains how Datasets was built and takes questions from the chat.
> — 原文摘录，文字段落 1；证据 `digest-material-9ccc988d828857737b86a2de39c49d16d43b276c4c35eadd368f1c4a369c8503-excerpt-1@1`

一手材料：

- Curate training data from your robot logs · Foxglove · [原站](https://www.youtube.com/watch?v=BGw0Kud1kNs) · [主体档案：Foxglove](../entities/companies/Foxglove.md) · [本地原件](../../../raw/9ccc988d828857737b86a2de39c49d16d43b276c4c35eadd368f1c4a369c8503)
  材料版本 `digest-material-9ccc988d828857737b86a2de39c49d16d43b276c4c35eadd368f1c4a369c8503@1`；获取方式 `tg_approved_rss_full_text`。
  > Turn hours of robot logs into training data you can trust. Lev and Raphael demo Foxglove Datasets and Automations on a laundry robot, then engineer Mike explains how Datasets was built and takes questions from the chat. — 原文提取
- Introducing Foxglove Datasets · Foxglove · [原站](https://foxglove.dev/blog/introducing-foxglove-datasets) · [主体档案：Foxglove](../entities/companies/Foxglove.md) · [本地原件](../../../raw/f2903706a8cfb792ccea3a5b083b297ca59d4c321c1667443194e4ef922bebc3)
  材料版本 `digest-material-f2903706a8cfb792ccea3a5b083b297ca59d4c321c1667443194e4ef922bebc3@1`；获取方式 `http_full_text`。
  > Introducing Foxglove Datasets Turn time ranges in your recordings into versioned training data, without copying the sensor data. — 原文提取
- Training a Bimanual Policy on Foxglove Datasets · Foxglove · [原站](https://foxglove.dev/blog/training-a-bimanual-policy-on-foxglove-datasets) · [主体档案：Foxglove](../entities/companies/Foxglove.md) · [本地原件](../../../raw/bbc01e21d72c5ef98e6fd14a1e302cfd11a2a79dac88f68dbc6bc9e629785541)
  材料版本 `digest-material-bbc01e21d72c5ef98e6fd14a1e302cfd11a2a79dac88f68dbc6bc9e629785541@1`；获取方式 `http_full_text`。
  > Training a Bimanual Policy on Foxglove Datasets Streaming, training, and iterating on versioned robot data with PyTorch and Foxglove Author: Mostafa Elshenawy November 17, 2026 Share this post Learn Project Context We recently purchased a Trossen Mobile AI to simulate a true end-to-end roboticist workflow with Foxglove. — 原文提取
- Automating analysis on robotic data with Foxglove Automations · Foxglove · [原站](https://foxglove.dev/blog/automating-analysis-escalation-and-deep-dives-on-robotic-data-with-foxglove-automations) · [主体档案：Foxglove](../entities/companies/Foxglove.md) · [本地原件](../../../raw/dcf0ad7cfc04c5d382ed2f4fe5dc4f37079707ec3c2aa8574949f990c882ad8a)
  材料版本 `digest-material-dcf0ad7cfc04c5d382ed2f4fe5dc4f37079707ec3c2aa8574949f990c882ad8a@1`；获取方式 `http_full_text`。
  > Automating analysis on robotic data with Foxglove Automations Automatically review robot data: label every uploaded recording with searchable Events, and create a Linear ticket for every missed grasp. — 原文提取

归属与范围：已基于 Foxglove 官方直播分章提要 (12 章节 1,380 字符) 并完整抓取核验直播直接引用的三篇 Foxglove 2026-11-17 官方工程长文（Datasets 发布文、Trossen 双臂水果抓取实战文与 DROID Automations 评测文）；YouTube 口播逐字稿因反爬受阻保留 unavailable 缺口。

来源缺口：

- `unavailable`：YouTube 直播录像 (BGw0Kud1kNs) 字幕接口遭反爬拦截 (RequestBlocked) 未取回口播 Q&A 逐字稿，已通过直播简介直链的三篇 2026-11-17 官方工程博客全本补全全部架构与实验数字 [线索](https://www.youtube.com/watch?v=BGw0Kud1kNs)
- `not_disclosed`：官方未公布 Datasets 按月新增 Episode 的阶梯计量单价、BYOS 模式下百万级 Episode 检索延迟及 Trossen Mobile AI 政策重训至 v4 后的最终绝对成功率数字

[返回赛道总览](../赛道总览.md#digest-9ccc988d82885773) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
