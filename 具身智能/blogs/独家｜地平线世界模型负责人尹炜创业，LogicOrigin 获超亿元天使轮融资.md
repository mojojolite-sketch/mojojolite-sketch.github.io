---
title: "独家｜地平线世界模型负责人尹炜创业，LogicOrigin 获超亿元天使轮融资"
type: blog_digest
sector: "具身智能"
source: "AI科技评论"
published_at: "2026-12-10"
raw_sha256: "c48add9b73233cf6b2affd24f7e79ef199d35f7f132375751f864f97dc51be28"
material_version: "digest-material-c48add9b73233cf6b2affd24f7e79ef199d35f7f132375751f864f97dc51be28@1"
origin_url: "https://finance.sina.com.cn/wm/2026-12-10/doc-inkcqzns9737679.shtml"
trigger_source: "证券之星 (Stockstar)"
trigger_url: "https://wap.stockstar.com/detail/IG2026121000016301"
trigger_title: "地平线“创业黄埔”再出案例：世界模型负责人尹炜创业投身具身智能赛道"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.5774
doc_kind: "news"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "LogicOrigin System 1.5 + System 0.5", "entity": "逻辑起源", "mechanism": "裁剪传统 System 1 中间层，由 System 1.5 在机载或边缘节点生成含技能调用与条件分支的策略代码，System 0.5 在本地融合视觉、触觉与本体状态执行高频闭环控制", "metric_or_tradeoff": "压缩三层指令转译延迟与信息折损，支持接触与滑移毫秒级微调；端侧延迟与任务成功率实测基准尚未公开", "source_url": "https://logicorigin.com/"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "LogicOrigin Physical Sandbox", "entity": "逻辑起源", "mechanism": "基于真实操作视频构建物理沙盒作为策略代码的单元测试环境，采集交互轨迹与任务结果进行强化学习后训练以迭代更新 System 1.5 参数", "metric_or_tradeoff": "规避高成本真机遥操作与传统仿真 Sim2Real 鸿沟，支持 Sharpa 与非夕双臂跨本体迁移；沙盒任务覆盖度仍在扩建", "source_url": "https://news.qq.com/rain/a/20261210A078J200"}]
---

<a id="digest-c48add9b73233cf6"></a>
# 独家｜地平线世界模型负责人尹炜创业，LogicOrigin 获超亿元天使轮融资

2026-12-10 · AI科技评论 · 有来源缺口

[本地原件归档](../../../raw/c48add9b73233cf6b2affd24f7e79ef199d35f7f132375751f864f97dc51be28) · 固定材料版本 `digest-material-c48add9b73233cf6b2affd24f7e79ef199d35f7f132375751f864f97dc51be28@1` · [一手原站](https://finance.sina.com.cn/wm/2026-12-10/doc-inkcqzns9737679.shtml) · [触发线索（证券之星 (Stockstar)）](https://wap.stockstar.com/detail/IG2026121000016301)

## 观点
- 观点：前地平线世界模型负责人尹炜创立 LogicOrigin，以 双系统端侧架构与物理沙盒后训练 切入具身智能，获产业资方超亿元天使轮。
- 定义：公司定位物理 AI 的 Claude Code，用策略代码编排配毫秒级本地闭环控制，实测基准与量产交付尚待验证。
- 背景与归属：据 AI科技评论、LogicOrigin 官网与公司研究室；利益披露：融资消息具公关语境，投资方含上下游产业方。

## 团队配置与产业资方结构
LogicOrigin（逻辑起源，运营主体为上海灵知机器人有限公司）成立于 2026 年 8 月，工商初始注册资本 100 万元，创始人兼 CEO 尹炜（Yin Wei）直接持股 40%。2026 年 12 月 10 日，公司披露完成超亿元人民币（大于 100M RMB）天使轮融资，财务顾问为光智资本。

本轮投资方全部具备硬科技产业背景，形成从感知、算力到作业现场的协同网络：
- 领投方为禾赛科技（空间感知与激光雷达基础设施）。
- 跟投方包括老东家地平线（Horizon Robotics，端侧计算芯片）、阳光电源产业基金仁发投资（能源作业场景）以及华测导航（高精度定位与工程作业场景）。

创始团队由四位产学背景互补的联合创始人构成：
- 尹炜（CEO）：澳大利亚阿德莱德大学博士，师从计算机视觉学者沈春华教授，曾获 CVPR 2021 最佳论文提名；曾任职大疆车载并搭建对标特斯拉 FSD 的 4D 全自动标注系统，2024 年加入地平线从零组建世界模型团队，主导车端世界模型 Epona 三代迭代及数千卡预训练与实车验证。
- 郭晓阳（CTO）：前地平线三维基础模型及交互式数字沙盒负责人，与尹炜长期共事。
- 彭思达（首席架构师）：浙江大学百人计划博导、斯坦福全球前 2% 科学家，代表作 Neural Body 获 CVPR 2021 最佳论文提名。
- 龙霄潇（首席科学家）：南京大学副教授、斯坦福全球前 2% 科学家，谷歌学术引用超 8000 次，三维生成代表作 Wonder3D 获学术界广泛关注。

## 技术路线：System 1.5 + System 0.5 与物理沙盒
面对通用大模型向物理世界延伸的趋势，LogicOrigin 避开与大模型巨头正面竞逐通用推理底座，将自身定位为 物理 AI 领域的 Claude Code，主攻软硬解耦的端侧具身系统与代码驱动的物理后训练引擎。

传统具身智能多沿用 System 2（长程规划）、System 1（粗粒度动作意图）与 System 0（高频伺服）三层架构，在端侧工况下容易产生指令转译延迟与信息折损，且 System 1 在条件判断与高频力控两头承压。LogicOrigin 直接裁剪 System 1，将系统压缩为两层：
- System 1.5（决策编排层）：整合任务规划与技能调度，直接输出包含技能调用、状态检查与条件分支的可执行策略代码，按需部署于机载算力或现场共享边缘节点。
- System 0.5（闭环执行层）：整合原子操作技能与高频反馈控制，完全运行于机器人本地，依据视觉、触觉与本体状态连续输出动作，在接触、偏移或打滑的毫秒级时间内完成微调，并将进展、受阻或完成状态实时回传上层代码。

为解决真机遥操作成本高昂与传统仿真 Sim2Real 鸿沟，团队利用真实操作视频构建 Physical Sandbox（物理沙盒），将软件工程中的单元测试机制引入物理世界。策略代码在沙盒中运行并获取观测与技能反馈，交互轨迹与任务结果用于强化学习更新 System 1.5 参数。结合 System 0.5 闭环接口，同一套框架已在 Sharpa 机器人与非夕（Flexiv）双臂等不同本体上推进沙盒验证。

商业化层面，公司专注软件系统与后训练引擎，优先切入基础操作已成熟但需动态应对公差与接触不确定性的工业及商业服务场景。公司已与 AI 机器人公司 Sharpa 签署战略合作协议，以灵巧操作为起点结合双方本体操作模型与物理交互后训练能力。本轮资金将投向扩大物理沙盒任务与物体覆盖度、推进双系统在端侧芯片的低延迟工程化，以及联合产业伙伴跑通首批真实工位的长程任务闭环。

## 地平线系创业脉络与生态协同
LogicOrigin 延续了地平线在自动驾驶与具身智能领域的人才外溢趋势。据公开统计，地平线已有 14 位原骨干成员先后离职创业，且老东家在多起项目中通过财务或战略投资保持生态绑定：

| 创业公司 | 创始背景（原职级/部门） | 赛道方向与最新进展 |
| --- | --- | --- |
| 逻辑起源（LogicOrigin） | 尹炜（世界模型负责人）、郭晓阳 | 端侧具身系统与物理沙盒，2026年12月获超亿元天使轮（禾赛领投、地平线跟投） |
| 极佳视界 | 黄冠（视觉感知技术负责人） | 世界模型驱动物理通用智能，2026年上半年完成多轮融资并进入百亿估值梯队 |
| 叮当动力 | 牛建伟（智能座舱产品线总经理） | 2026年1月创立，2026年5月完成数千万元种子轮（地平线领投） |
| 智往未来 | 孙浚凯（车载智能交互产品线总经理） | 2025年初出任 CEO，布局智能交互方向 |
| 鉴智机器人 | 地平线早期骨干成员 | 自动驾驶与机器人感知，获地平线多轮支持并与四维图新形成产业联动 |
| 深鉴科技 | 单羿（地平线十号员工，与姚颂等合创） | AI 芯片与模型压缩，2016年创立，2018年以约 3 亿美元被赛灵思收购 |

## 交叉核查与口径边界
| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| 路线对比 | 摘要提及与 TypeSafe AI 的 Jev 区分 | 本工作台核查：Jev 属软件侧 System One 判断模型，LogicOrigin 专注端侧物理后训练与代码策略，二者赛道独立。 |
| 产品进度 | 披露双系统架构、物理沙盒及 Sharpa 合作 | 本工作台核查：官网仅展示架构理念，尚无正式产品发布，Logic-S0.5 或端侧延迟与成功率基准均未披露。 |
| 工商股权 | 2026年8月成立，获超亿元天使轮 | 本工作台核查：上海灵知机器人有限公司当前工商注册资本 100 万元，尹炜直接持股 40%，新轮次持股变更待同步。 |

---

## 原文摘录与一手信源存证

> December 2026 coverage identifying the \>100M RMB angel-funded Horizon Robotics alumni team as LogicOrigin (逻辑起源 / 上海灵知机器人有限公司), founded in August 2026 by former Horizon world model lead Yin Wei.
> — 原文摘录，文字段落 1；证据 `digest-material-c48add9b73233cf6b2affd24f7e79ef199d35f7f132375751f864f97dc51be28-excerpt-1@2`

一手材料：

- 独家| 地平线世界模型负责人尹炜创业，获超亿元天使轮融资 · AI科技评论 · [原站](https://finance.sina.com.cn/wm/2026-12-10/doc-inkcqzns9737679.shtml) · [主体档案：AI科技评论（雷峰网）](../entities/labs/AI%E7%A7%91%E6%8A%80%E8%AF%84%E8%AE%BA%EF%BC%88%E9%9B%B7%E5%B3%B0%E7%BD%91%EF%BC%89.md) / [主体档案：新浪科技 (TechWeb)](../entities/labs/%E6%96%B0%E6%B5%AA%E7%A7%91%E6%8A%80%20%28TechWeb%29.md) · [本地原件](../../../raw/63d8b978aea7d7ad23e83dbe30302a31f6b1017df59c090befdbeb276f17c5a0)
  材料版本 `digest-material-63d8b978aea7d7ad23e83dbe30302a31f6b1017df59c090befdbeb276f17c5a0@1`；获取方式 `http_full_text`。
  > AI 科技评论独家获悉，前地平线世界模型负责人尹炜今年8月份创立具身智能公司LogicOrigin（逻辑起源）并担任CEO。据了解，LogicOrigin已完成超亿元天使轮融资，由禾赛科技领投，地平线、阳光电源产业基金仁发投资、华测导航跟投。 — 原文提取
  > 尹炜博士毕业于澳大利亚阿德莱德大学，师从计算机视觉领域知名学者沈春华教授，长期从事三维视觉、深度估计及世界模型相关研究。 — 原文提取
- 地平线“创业黄埔”再出案例：世界模型负责人尹炜创业投身具身智能赛道 · 证券之星 (Stockstar) · [原站](https://wap.stockstar.com/detail/IG2026121000016301) · [主体档案：证券之星](../entities/labs/%E8%AF%81%E5%88%B8%E4%B9%8B%E6%98%9F.md) / [主体档案：证券之星 (Stockstar)](../entities/labs/%E8%AF%81%E5%88%B8%E4%B9%8B%E6%98%9F%20%28Stockstar%29.md) · [本地原件](../../../raw/e83f17331abf115f1f11880462b390ade7227ee6953fb31157c66c1a477b5b19)
  材料版本 `digest-material-e83f17331abf115f1f11880462b390ade7227ee6953fb31157c66c1a477b5b19@1`；获取方式 `http_full_text`。
  > 12月10日，据AI科技评论报道，前地平线世界模型负责人尹炜已于今年8月创立具身智能公司LogicOrigin（逻辑起源）并出任CEO。该公司已完成超亿元天使轮融资，由禾赛科技领投，地平线、阳光电源产业基金仁发投资、华测导航跟投。 — 原文提取
  > 尹炜毕业于澳大利亚阿德莱德大学，师从计算机视觉学者沈春华，长期研究三维视觉、深度估计与世界模型。加入地平线前，他曾在大疆车载带队搭建一套对标特斯拉FSD纯视觉方案的4D全自动标注系统。 — 原文提取

归属与范围：已穿透至 2026-12-10 AI科技评论独家首报、LogicOrigin 官网及同日专题报道，核实四位联合创始人履历、System 1.5 + System 0.5 双层架构、Physical Sandbox 物理沙盒路线、产业资方结构、Sharpa 合作及地平线系创业脉络，并补齐未覆盖人物主体尹炜的背景档案。

来源缺口：

- `not_disclosed`：LogicOrigin 尚未发布正式产品或公开评测数据，System 1.5/0.5 在真实工位的端到端成功率、推理延迟及 Logic-S0.5 参数指标均未披露。 [线索](https://logicorigin.com/)
- `not_disclosed`：超亿元天使轮的具体融资金额、投后估值及禾赛科技、地平线、仁发投资、华测导航各自出资比例未公开披露。 [线索](https://finance.sina.com.cn/wm/2026-12-10/doc-inkcqzns9737679.shtml)
- `unavailable`：一手获取失败：LogicOrigin 逻辑起源· 让智能生产力触手可及 (ValueError) [线索](https://logicorigin.com/)
- `unverified_claim`：实体关系入库跳过 (尹炜 --founded--\> 逻辑起源)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `unverified_claim`：实体关系入库跳过 (尹炜 --affiliated\_with--\> Horizon Robotics)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-c48add9b73233cf6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
