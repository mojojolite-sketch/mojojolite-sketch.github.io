---
title: "Momenta 港股招股书与 NVIDIA SRL Astranomy：车端数据飞轮的盈利拐点，与纯推理智能体在物理闭环中的时延瓶颈"
type: blog_digest
sector: "具身智能"
source: "Momenta · 港交所招股章程 / NVIDIA SRL Astranomy"
published_at: "2026-11-04"
raw_sha256: "6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0"
material_version: "digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0@1"
origin_url: "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"
trigger_source: "天南具身公园"
trigger_url: ""
trigger_title: "大模型能不能吃掉具身，要先看能不能吃掉Momenta。"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.801
doc_kind: "filing"
research_lens: "tech_arch"
origin_domain: "exchange"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Momenta Adaptor", "entity": "Momenta", "mechanism": "通过Three Pillars（Adaptor/Framework/Box）将车端传感器标定、SoC与基础软件适配预标准化，支撑先技术开发导流、后量产按台许可收毛利的双线结构。", "metric_or_tradeoff": "预标准化阶段复用80%-90%主线性能，带动整体毛利率由17.5%升至71.6%；但单车许可由2,480元降至1,900元，且具身缺少统一域控架构。", "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "System 2通用模型 + System 1/0端侧分层", "entity": "Momenta", "mechanism": "在System 2归通用大模型、System 0毫秒级控制归本体的分层下，结合Astranomy实证推演大模型仅能作离线教师蒸馏或低频规划，无法直管实时控制。", "metric_or_tradeoff": "GPT-6 Astra Direct平均18.56秒/次（66.3%）、Agentic 13.37秒/次（74.8%，单集36.40美元）且依赖暂停仿真时钟。", "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"}]
---

<a id="digest-6b9138cf3ae13366"></a>
# Momenta 港股招股书与 NVIDIA SRL Astranomy：车端数据飞轮的盈利拐点，与纯推理智能体在物理闭环中的时延瓶颈

2026-11-04 · Momenta · 港交所招股章程 / NVIDIA SRL Astranomy · 有来源缺口

[本地原件归档](../../../raw/6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0) · 固定材料版本 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0@1` · [一手原站](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf)

## 观点

- 观点：Momenta 港股招股书披露的量产软件授权转型已接近非国际财务报告准则盈亏平衡，而 NVIDIA SRL 的 Astranomy 基准揭示纯大模型推理在高频物理控制中仍受制于毫秒级时延与高昂算力成本。
- 定义：本篇交叉拆解 Momenta Global Limited（6880.HK）招股书财务运营数据与 NVIDIA SRL CoRL 2026 LBR 论文 Astranomy，对比车载辅助驾驶与通用具身操作两条路线的工程边界。
- 背景与归属：素材综合 2026 年 6 月 29 日 Momenta 港股招股书（预计 7 月 8 日上市）及 2026 年 10 月 14 日 Jenai Xuning Yang 等人发布的 Astranomy 论文，经本工作台交叉核查。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · 大模型能不能吃掉具身，要先看能不能吃掉Momenta。](assets/auto_pdf_6b9138cf_p1.webp)
![原论文 p.11 · 自驾的闭环是百毫秒级，具身的 S0 是毫秒级。杯子从手里滑出去的时候，等不到大模型想](assets/auto_pdf_6b9138cf_p11.webp)
![原论文 p.12 · 天南具身公园](assets/auto_pdf_6b9138cf_p12.webp)
<!-- primary-visual-gallery:end -->

## Momenta 招股书：授权模式放量与毛利率跃升

- 发行定价与治理结构：Momenta Global Limited 拟以每股 295.60 港元发行 19,938,300 股，隐含市值 69,625.0 百万港元；公司采用同股不同权架构（A 类 1 票、B 类 10 票），由首席执行官曹旭东与联合创始人孙环共同领衔。
- 营收高速增长与结构切换：公司总营收从 2023 年的 742.7 百万元增至 2024 年的 1,324.7 百万元（同比增 78.4%），并于 2025 年跃升至 2,412.5 百万元（同比增 82.1%），规模化交付势头明确。
- 软件授权拉动毛利扩张：高毛利的软件授权收入占比三年内从 3.1% 攀升至 22.1% 再到 40.1%（2025 年达 967.9 百万元），直接驱动公司综合毛利率由 17.5% 跃升至 49.0%，2025 年进一步达到 71.6%。
- 亏损大幅收窄与现金储备：尽管国际财务报告准则净亏损受金融负债公允价值变动影响仍为 2,570.3、3,205.7 及 3,457.9 百万元，经调整净亏损已从 1,093.0 百万元收窄至 959.2 百万元，2025 年降至 302.8 百万元，期末现金储备 1,306.8 百万元。
- 量产定点与市场份额：截至披露日累计斩获 170 款车型定点，其中 68 款实现量产交付（三年量产车型依次为 8、26、68 款），搭载车辆从 5.2 万辆、17.0 万辆增至超 68 万辆。
- 客户拓展与集中度下降：公司覆盖 24 家主机厂（含全球前十中的 8 家、2026 年 2 月签下福特后达 9 家，以及中国前十全覆盖），前五大客户收入占比由 86.7% 降至 62.6%；灼识咨询统计其全球独立城区领航辅助市场份额达 64.5%。

## 飞轮架构、研发算力投入与 R6 强化学习模型

- 一飞轮两条腿战略：公司通过量产辅助驾驶系统积累海量长尾驾驶数据，反哺模型迭代并平滑演进至高阶自动驾驶，同时保持量产交付现金流对长期研发的造血能力。
- 研发人员与云算力占比：公司现有 1,157 名研发人员，三年研发开支分别为 1,281.1、1,508.3 及 1,868.9 百万元；其中算力基础设施与云服务占比从 18.6% 升至 22.6%，2025 年达 35.6%（664.8 百万元），反映大模型训练的刚性算力消耗。
- R6 强化学习大模型落地：R6 已在别克至境 L7 与奇瑞风云 T11 等车型量产，依托超 68.5 亿公里驾驶数据、日均约 63 万条有效视频片段与 1 至 2 天迭代周期，内部测试显示弱势交通参与者安全性提升 8 倍、车道线保持 4 倍、变道 2.5 倍、制动平顺性 2 倍。
- 工程化主线与安全认证：技术底座采用 Momenta 主线与三大支柱架构（Adaptor 适配层实现 80% 至 90% 预标准化，配合 Framework 与 Box 硬件方案），并通过 ASPICE 及 ISO 26262 ASIL D 车规功能安全认证。
- 未披露边界与业务现状：招股书明确指出无人出租车业务目前收入微不足道，且未披露任何自研芯片（如 XHEART）所有权或车端模型向具身机器人直接复用的商业安排。

## NVIDIA SRL Astranomy：纯推理智能体的操作上限与时延代价

- 基准设定与策略对比：NVIDIA 空间机器人实验室在 RoboLab-120 仿真套件上评测 Astranomy 框架，对比前沿代码推理智能体、编排式视觉语言策略及端到端世界动作模型在桌面抓取放置任务中的表现。
- 零样本成功率大幅领先：基于 Codex 的 GPT-6 Astra 智能体策略取得 74.8% 成功率（综合得分 83.6），明显高于编排策略 66.5%、直接末端执行器控制 66.3%、Lakeside 51.0%、Cosmos3-Nano-Policy 36.8% 及 π0.5 的 28.0%。
- 仿真暂停掩盖真实时延：该评测在 15 赫兹仿真中采用推理期间暂停物理时钟的设定，直接控制单步耗时 18.56 秒、智能体策略耗时 13.37 秒，等待推理时间占整个回合的 97.0% 至 97.8%，在真实动态物理世界中尚难直接闭环。
- 算力与词元成本悬殊：智能体策略单回合平均消耗 3,092 万词元，折合成本达 \$36.40，远高于直接控制模式的 16 万词元与 \$1.96，且实验仅覆盖 5 个随机种子的抓取放置任务，尚未验证接触密集型灵巧操作。

- 商业化节奏与估值锚点：按每股 295.60 港元发行价与 2025 年 2,412.5 百万元营收测算，Momenta 隐含市销率处于高成长自动驾驶软件标的区间，二级市场定价高度依赖软件授权占比能否延续 40.1% 以上的扩张趋势。
- 端到端与智能体协同路径：Astranomy 在 RoboLab-120 上的消融表明，大模型代码规划擅长长程任务分解与语义泛化，但实时高频反馈仍须交由轻量化策略网络承担，两者分层解耦或是近期工程落地的务实方向。

## 交叉核查与口径边界

- 招股书数据边界：本工作台核查确认 Momenta 64.5% 份额系独立第三方城区领航口径，不含主机厂自研体系；R6 各项倍数提升均为公司内部测试口径，缺乏公开第三方评测基准。
- 跨领域比较边界：本工作台推断，Momenta 盈利拐点验证了封闭车载域内数据飞轮的商业可行性，而 Astranomy 说明高阶通用推理仍需向轻量化端到端策略蒸馏，方可跨越物理实时性与单次执行成本门槛。

---

## 原文摘录与一手信源存证

> 真的很难从短中长期说服彼此 buy in自己的推演逻辑，但这些 battle 讨论肯定是非常有意义的。
> — 原文摘录，PDF p.1；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-1@1`

> 这几天我们又刷到一篇外网博客，作者说跟 50 位机器人一线的朋友聊完，他们的结论是Astra 本身就是机器人的GPT- 3 时刻，说自动驾驶或许也会被大模型吃掉等等。
> — 原文摘录，PDF p.1；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-2@1`

> System 2 大概率是大模型公司的囊中之物；System 0 或许会是本体公司的附属品；那做大脑的这些公司大概率就得卷 System 1，围绕着部署和落地方面的需求来训练模型。
> — 原文摘录，PDF p.2；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-3@1`

一手材料：

- MOMENTA GLOBAL LIMITED 全球发售招股章程 · 香港交易所披露易 · [原站](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf) · [主体档案：Momenta](../entities/companies/Momenta.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1sKan5WwWArn_fUdxyais9rFgrpPCXIcU/view?usp=drivesdk)
  材料版本 `digest-material-f66dff96b9e2be19e09f014b2b4784a1f30209eeb6b26a6f7a1d593cd7151a1f@2`；获取方式 `http_pdf`。
  > \* The vehicle displayed is merely an illustration, instead of a real-world vehicle or a product of our Company. Our Company is principally engaged in providing OEMs with driving automation software solutions. — PDF p.1
  > If you are in any doubt about any of the contents in this prospectus, you should obtain independent professional advice. — PDF p.2
- Astranomy: An empirical study of GPT-6 Astra as a native robot policy (NVIDIA SRL / CoRL 2026 LBR) · NVIDIA Seattle Robotics Lab · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：NVIDIA Seattle Robotics Lab](../entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · [本地原件](../../../raw/6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1)
  材料版本 `digest-material-6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1@1`；获取方式 `web_fetch_full_text`。
  > Overview 1. Introduction 2. Study Design 2.1. Policy Configurations 2.2. Inference-time ablations 3. Results 3.1. What information and action choices affect Astra's behavior? 3.1.1. — 原文提取
  > Key takeaways A general-purpose model has the capability of operating as a native robot policy for general-purpose pick-and-place. — 原文提取

归属与范围：保留归档Momenta港交所法定全球发售招股章程PDF原件（6880.HK），逐项核对2023-2025年技术开发服务与许可服务收入、营业成本平缓带来的毛利率跃升（17.5%-\>71.6%）、研发与云/训练开支（6.65亿）及Momenta Adaptor 80%-90%主线复现率；本轮新增抓取NVIDIA Seattle Robotics Lab的Astranomy项目全文，实证核对GPT-6 Astra 18.56秒延迟与36.40美元/episode成本及其“推理期间仿真暂停”实验前提；同时纠偏文章所谓“10月底Momenta发自研芯片”实为兄弟独立芯片企业新芯航途（XHEART）发布X7 Ultra协同Momenta R7 Ultra，招股书外芯片股权边界与具身Adaptor推演仍保留缺口。

来源缺口：

- `pending_verification`：文章将Momenta在汽车电子电气架构下实现的Adaptor 80%-90%主线适配自动化率外推至非标具身集成商的复用率假设，以及Momenta 2026年7月港股上市后700亿港元以上市值与10月29日XHEART X7 Ultra/R7 Ultra生态协同成效，属推演假设与上市后媒体口径，未在2026-06-29招股章程中覆盖。
- `not_disclosed`：Momenta与孵化关联芯片公司新芯航途（XHEART）之间的交叉持股比例、知识产权切分及车规级SoC量产采购条款，以及具体单一OEM车型的单车许可阶梯降价条款，未在港交所招股章程中披露。

[返回赛道总览](../赛道总览.md#digest-6b9138cf3ae13366) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
