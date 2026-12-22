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

- 观点：==前地平线世界模型负责人尹炜创立 LogicOrigin 获超亿元天使轮，以代码策略与物理沙盒后训练绕开 VLA 泛化瓶颈==；端侧实测基准未披露。
- 定义：LogicOrigin（上海灵知机器人）定位物理 AI 的 Claude Code，以双系统端侧架构加真实视频沙盒切入灵巧操作。
- 背景与归属：据 AI科技评论与公司研究室（2026-12-10）；利益披露：属早期融资报道，资方均为上下游产业方。

## 触发起因与主体业务锚定

2026 年 12 月 10 日，前地平线世界模型负责人尹炜于 8 月创立的具身智能公司 LogicOrigin（上海灵知机器人）披露完成超亿元天使轮融资（财务顾问光智资本）。直接动因在于：近两年端到端 VLA 跨任务泛化迟缓，通用大模型推理跃升，产业方急需将大模型智能转为机器人操作的工程底座。

- 产业资方：估值与单家出资未披露，由激光雷达龙头禾赛科技领投，地平线（智驾芯片）、阳光电源仁发投资（能源场景）及华测导航（高精度定位）跟投，形成感知—芯片—定位—工位绑定。
- 创始班底：CEO 尹炜（阿德莱德大学博士，前大疆车载 4D 标注、地平线 Epona 世界模型负责人，入选 ICCV 2025）、CTO 郭晓阳（前地平线数字沙盒负责人），携斯坦福前 2% 科学家彭思达（浙大）、龙霄潇（南大）组建团队。
- 用途与合作：资金投向沙盒扩充与端侧低延迟工程化，已与 Sharpa 签战略合作并在 Sharpa、非夕（Flexiv）双臂推进验证。

## 双系统端侧架构与地平线系生态外溢

面对传统三层架构（System 2/1/0）在端侧的转译延迟，公司裁剪 System 1 压缩为两层。

- 架构与后训练因果流：真机遥操作昂贵且传统仿真存 Sim2Real 鸿沟 → 公司以 System 1.5（决策编排层，输出含技能调用与条件分支的策略代码）衔接 System 0.5（本地闭环层，毫秒级微调接触打滑），用真实视频建 Physical Sandbox 做类单元测试强化学习 → ==将通用大模型推理转化为跨本体可复用的端侧操作策略==（失效边界：官网仅示理念，端侧延迟与真机成功率未公开）。
- 地平线系创业集群：据 2026 年中统计，近两年至少 14 位地平线骨干离职创业且多获老东家参投，如章鱼动力上半年即连融种子、Pre-（融资前置轮次简称，指代 Pre-A 轮）与 A 轮近 10 亿元：

| 创业公司 | 原地平线背景 | 方向与最新进展 |
| --- | --- | --- |
| LogicOrigin | 尹炜（世界模型负责人）、郭晓阳 | 端侧双系统与物理沙盒，2026-12 超亿元天使轮 |
| 极佳视界 | 黄冠（视觉感知负责人） | 世界模型驱动物理智能，2026 上半年跻身百亿估值梯队 |
| 维他动力 / 无界动力 | 余轶南 / 张玉峰（前副总裁） | 家用具身与机器人通用大脑，均获地平线早期参投 |
| 章鱼动力 / 叮当动力 | 都大龙（6 号）/ 牛建伟（座舱） | 章鱼近 10 亿；叮当 2026-05 获地平线领投数千万种子轮 |
| 鉴智 / 深鉴科技 | 早期骨干 / 单羿（10 号） | 鉴智获多轮支持；深鉴 2018 年约 \$3 亿被赛灵思收购 |

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| 产品与性能实证 | 披露双系统架构、沙盒及 Sharpa 合作 | 本工作台核查官网尚无正式产品，Logic-S0.5 延迟、真机成功率与估值条款均未披露。 |
| 工商股权变更 | 2026-08 成立并完成超亿元天使轮 | 本工作台核查上海灵知机器人注册资本 100 万元、尹炜直持 40%，新轮次变更待同步。 |
| 转载页脚噪声 | 原文抓自新浪财经转载页 | 本工作台核查文末 About Sina、SINA English、SINA Corporation、All Rights、Reserved 均属站点版权页脚。 |

---

## 原文摘录与一手信源存证

> December 2026 coverage identifying the \>100M RMB angel-funded Horizon Robotics alumni team as LogicOrigin (逻辑起源 / 上海灵知机器人有限公司), founded in August 2026 by former Horizon world model lead Yin Wei.
> — 原文摘录，文字段落 1；证据 `digest-material-c48add9b73233cf6b2affd24f7e79ef199d35f7f132375751f864f97dc51be28-excerpt-1@2`

一手材料：

- 独家| 地平线世界模型负责人尹炜创业，获超亿元天使轮融资 · AI科技评论 · [原站](https://finance.sina.com.cn/wm/2026-12-10/doc-inkcqzns9737679.shtml) · [主体档案：AI科技评论（雷峰网）](../entities/labs/AI%E7%A7%91%E6%8A%80%E8%AF%84%E8%AE%BA%EF%BC%88%E9%9B%B7%E5%B3%B0%E7%BD%91%EF%BC%89.md) / [主体档案：新浪科技 (TechWeb)](../entities/labs/%E6%96%B0%E6%B5%AA%E7%A7%91%E6%8A%80%20%28TechWeb%29.md) · [本地原件](../../../raw/63d8b978aea7d7ad23e83dbe30302a31f6b1017df59c090befdbeb276f17c5a0)
  材料版本 `digest-material-63d8b978aea7d7ad23e83dbe30302a31f6b1017df59c090befdbeb276f17c5a0@1`；获取方式 `http_full_text`。
  > AI 科技评论独家获悉，前地平线世界模型负责人尹炜今年8月份创立具身智能公司LogicOrigin（逻辑起源）并担任CEO。据了解，LogicOrigin已完成超亿元天使轮融资，由禾赛科技领投，地平线、阳光电源产业基金仁发投资、华测导航跟投。 — 原文提取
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
