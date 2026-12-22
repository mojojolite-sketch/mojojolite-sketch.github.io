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

- 观点：==具身数据基建竞争正转向「低成本从混杂真机日志中筛出高纯度失败样本并锁定模型—数据版本血缘」==；Foxglove 借原位 MCAP 指针切片（Datasets）与确定性脚本+视觉 Agent 复核（Automations）打通采集到训练闭环，在 100 条 DROID 实测中 17 分钟对齐 204 事件并纠出 17/38 薄物误报，但仅限云端部署且超额单价未明。
- 定义：Foxglove 面向具身智能训练准备推出的两大平台组件——原位零拷贝版本化数据集 Datasets 与脚本/视觉混合质检管线 Automations。
- 背景与归属：综合 Foxglove 2026-11-19 官方直播（Lev Lazinskiy、Raphael Levy、Mike）与三篇 11-17 工程博文核验；属平台方商业发布。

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

## 原位 MCAP 指针化数据集与脚本+视觉混合质检

Foxglove 正从「事后回放调试工具」向「具身 ML 训练数据基础设施」扩张，目标将原本流向 DVC、自研切片脚本与 Parquet/TFRecord 导出流水线的预算留在平台内部，核心架构拆为两端：

1. Datasets 零拷贝原位切片与不可变血缘：团队无需将原始 MCAP 导出为 Parquet 或 TFRecord 副本，每个 Episode 是绑定至原位录制文件的「时间区间 + 属性标签指针」，同一段 2 小时录音可重叠切出多条 Episode 而底层传感器文件仅存一份；策展前可借直方图与 Embedding map 排查死相机、任务失衡与重复样本。编辑在共享 Draft 中裁剪（Trim），训练前 Commit 冻结为不可变 Dataset 版本，`policy.pt` 记录 `dataset_id` 与 `dataset_version` 后即可无歧义回溯当刻精确分布并支持 diff 与回滚。
2. Python SDK 直连 PyTorch / Ray 与同步采样：`read_dataset` 返回 `PyTorch IterableDataset` 或 `Ray Dataset`，直接从对象存储按录音维度防泄漏切分（`train=0.8` / `validation=0.2`）。在 Trossen Mobile AI 双主从臂 + 3 相机水果抓取实验中，代码以底座相机为参考时钟，任一关节/图像 topic 滞后超 100 ms（`MAX_STALENESS_NS=100_000_000`）即丢弃该帧避免错配，单样本 3 路 JPEG 解码为 128×96 张量约 110 KB，配 `ShuffleBuffer(1000)` 打破时序强相关；首版策略测试失败后，团队经时间轴定位训练与测试桌高不一致，剔除坏样本并补采至 v4 完成重训。
3. Automations 确定性脚本下沉与多视角视觉消歧：工程实践中直接让 LLM Agent 计算滑动中位数易漏检刚过阈值的碰撞尖峰（contact spike），因此 Foxglove 将 `gripper_check`、`motion_check` 与 `torque_check` 固化为 User Scripts 派生 topic，Automation 1 读取绝对时间戳并转为 6 类强类型 Event（`grasp_attempt`、`grasp_miss`、`object_drop`、`contact_spike`、`hesitation`、`task_phase`）。随后 `grasp_miss` 触发 Automation 2，调取抓取前 1.5 s、瞬间、后 1.3 s 及重试中段的 3 路相机与夹爪曲线截图，判断位置偏移、滑脱或假阳性，再经 Linear MCP 自动建单并附截图与时间轴直链。

## 100 条 DROID 实测核查与部署成本边界

| 评估维度 | 官方实测与规则口径 | 工程边界与成本约束 |
| --- | --- | --- |
| 100 条 DROID 录音并行处理 | 两段链式 Automation 总耗时 17 分钟，对齐全部 204 参考事件（202 个误差 <=0.1 s；2 个 `object_drop` 因 0.5 s 握持起点定义略有提前） | `grasp_attempt` 123/123、`grasp_miss` 38/38、`contact_spike`（8 Nm）27/27、`hesitation` 15 对 14 |
| 多视角视觉消歧增量 | 仅靠夹爪闭合信号（>=0.95）标出的 38 次 `grasp_miss` 中，视觉复核纠出 17 次实为抓住了纸巾（tissue）或布料等薄物体 | 证实确定性规则过滤须配独立多视角视觉 Verifier 抑制假阳性 |
| 部署形态与计费边界 | Automations 仅限 Foxglove Cloud 与 Cloud BYOS，需开组织 Agent Sidebar 并占开发者席位；Datasets 建集与版本免费，新建 Episode 按月计额 | 不支持纯本地离线 On-premises Primary Site；未公开超额阶梯单价与 Trossen v4 定量成功率提升 |

横向对照 LeRobot 3 / RLDS 方案，Foxglove Datasets 试图用原位 MCAP + 版本指针消除采集与训练间的全量 ETL 割裂，但零拷贝也将视频逐帧解码（JPEG→RGB）与 100 ms 跨话题对齐开销转移至训练集群 CPU/I/O，对象存储随机小读带宽受限时仍可能拖慢 DDP 多卡喂数。

## 交叉核查与口径边界

本工作台核查确认 100 条 DROID 17 分钟对齐 204 事件及 17/38 薄物误报均在官方博文与直播中互证，同时核实 Automations 不支持纯本地离线部署且官网未披露 Episode 超额单价及 Trossen v4 策略重训后的定量成功率。本工作台推断，该管线契合具身「规则过滤 × 独立多视角 Verifier」质检方向，但大集群高并发训练前的对象存储 I/O 吞吐仍须实测压测。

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
