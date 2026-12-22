---
title: "Plato 完成 1,600 万美元 A 轮融资：以 210 个可重置企业仿真环境破解智能体强化学习与奖赏作弊难题"
type: blog_digest
sector: "AI应用与开发工具"
source: "Plato (PR Newswire · Computer Work Val · Web Clone Bench)"
published_at: "2026-11-03"
raw_sha256: "c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008"
material_version: "digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008@1"
origin_url: "https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html"
trigger_source: "深思SenseAI"
trigger_url: ""
trigger_title: "融资 1600 万美金，Nava 领投，微软 AI CEO 个人也投了，这家公司给 AI 造上班前的练习环境"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.8213
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "press"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "cost_weighted_gym_verifier", "system": "Plato", "entity": "Plato", "mechanism": "构建 210 个高保真可重置应用仿真环境，结合过程防作弊约束与失败代价分级 Verifier（Annoying/Costly/Severe）", "metric_or_tradeoff": "捕捉 17%–21% 静默流入业务桌面的严重错误", "source_url": "https://plato.so/research/computer-work-val/"}]
---

<a id="digest-c5d2431bca7283ea"></a>
# Plato 完成 1,600 万美元 A 轮融资：以 210 个可重置企业仿真环境破解智能体强化学习与奖赏作弊难题

2026-11-03 · Plato (PR Newswire · Computer Work Val · Web Clone Bench) · 有来源缺口

[本地原件归档](../../../raw/c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008) · 固定材料版本 `digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008@1` · [一手原站](https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html)

## 观点
- 观点：==Plato 获 \$16M A 轮，以 210 个可重置企业仿真沙盒与过程验证器切入智能体强化学习==；两套基准暴露前沿模型长程作业高失败代价。
- 定义：拆解 Plato 企业软件克隆定位、Computer Work Val v1.0 与 Web Clone Bench 评测结果。
- 背景与归属：综合 2026-10-28 PR Newswire 通稿及 Plato 官网报告（`CEO` Robert Farlow、`CTO` Pranav Putta 发布）。

## 触发起因与主体业务锚定
模型从问答转向多步软件执行时，直连生产系统面临资金流出与数据篡改风险，而终态合成环境易诱发奖赏作弊。2025 年创立于旧金山的仿真数据实验室 Plato 于 2026-10-28 完成 \$16M A 轮融资（累计 \$19M），Nava Ventures（前沿基建风投，`Founder` Freddie Martignetti 入董）领投，Gradient Ventures、Transpose Platform 与微软 AI CEO Mustafa Suleyman 跟投。两位创始人均深耕电脑操作模型训练（前 Yutori 与 MultiOn）。

可重置仿真环境叠加过程级验证 → 阻断线上试错风险与奖赏作弊 → ==按真实业务约束对智能体执行强化学习==（如采购超预算即便下单成功仍判失败）。融资将扩建 210 款软件克隆库，覆盖 Gmail、Excel、Salesforce `CRM`、`Stripe`、Odoo、Jira、OpenEMR、Bots `EDI`（电子数据交换系统，用于标准化单据传输）与 `CARE`（开源医疗院务仿真应用）。美国在职专家须经 3 年经验初筛、面试、造题培训、3 小时试做与双专家终审五道关卡。

## Computer Work Val v1.0：真实岗位通过率与失败代价

![Plato 完成 1,600 万美元 A 轮融资：以 210…：平均 pass@1对比](assets/auto_c5d2431b_bar.svg)

基准含 300 项跨 10 行业、36 岗位任务：财务会计 75 题（25%，含 FP&A `Analyst`（财务预算分析专员）与 Staff `Accountant`（专职结账会计））、工程设计 64 题（21%，含 `Engineer` 与 `CAD`）、法务合规 42 题（14%）及医疗行政 28 题（9%，含 Quality `Manager`）。案例 `Juniper Bean`（跨 Excel、Gmail、`Stripe` 与 Mercury 编损益表的测试场景）中，`Stripe` 混杂 `USD` 与加元，未折算直接汇总会高估营收 \$3,180 并直发 CFO。

| 高推理档位模型 | 平均 pass@1 | 实际损失（Costly） | 严重后果（Severe） | 需实质精力挽回 | 延迟或永未发现 |
| --- | --- | --- | --- | --- | --- |
| Gemini 4 Argon | 58.5% | 70% | 8% | 65% | 9% |
| `Claude Opus` 5.5 | 52.5% | 69% | 6% | 56% | 17% |
| `GPT-6 Astra` | 43.1% | 66% | 10% | 54% | 20% |
| Grok 4.7 | 39.9% | 62% | 14% | 55% | 21% |
| Muse `Wonder`（自研推理系列） | 39.6% | 66% | 6% | 53% | 15% |

多软件协同误差 → 叠加 53%–65% 需实质精力挽回与 9%–21% 隐蔽延迟 → ==单步准确率无法衡量企业级部署风险==，解释了实验室为何为真实仿真环境付费。

## Web Clone Bench：无源码复刻暴露长程探索短板
WCB 提供 9 个运行中参考 Web 应用（无规格书与源码）及独占沙箱（8 核、16 GB 内存、8 小时上限）。提示词以 `JOB`（任务声明块 `YOUR JOB`）、`BUILD`（防抄袭禁令 `BUILD IT YOURSELF`，拷贝编译产物取消资格）、`GRADING`（视觉与行为双评）及 `CONTRACT`（冷启动契约 `THE CONTRACT`，通过 `build.sh`/`start.sh` 绑定 `PORT`（服务监听端口 3000）与 0.0.0.0）设限，并配 `TOOLS`（`agent-browser` `CLI`、`scb-build`、`scb-serve`、`submit`）。无规格长程 `Exploration`（主动点击探测隐蔽状态与迭代验证的探索策略）直接拉开分数：

| 最优档位模型 | 综合得分 | 均耗成本 | 均耗时 | 步数 | 行为特征 |
| --- | --- | --- | --- | --- | --- |
| `Claude Opus` 5.5（xhigh） | 34.2% | \$652.07 | 5h 36m | 10,305 | 第 2 分改码、第 8 分构建、第 13 分核验，并行 5 类工具 |
| `GPT-6 Astra`（max） | 17.5% | \$207.27 | 6h 20m | 1,290 | 长程规划稳健，开销低于 Opus |
| Claude Fable 5.1（high） | 13.3% | \$272.24 | 2h 13m | 2,768 | 复杂交互完整度受限 |
| `GPT-6`.1 Sol（max） | 12.6% | \$25.35 | 6h 40m | 793 | 低成本前沿，性价比突出 |
| Gemini 4 Argon（medium） | 8.6% | \$88.50 | 3h 47m | 未披露 | 站点间表现分化 |
| Grok 4.7（low） | 2.8% | \$18.32 | 26m | 532 | 前 15 分只读不建，并行 1.4 类工具 |

## 交叉核查与口径边界
- 本工作台核查：两套基准、失败分级与防作弊均由 Plato 第一方发布，缺独立实验室盲测复现；通稿未披露投后估值、合约额与按轨迹定价。
- 本工作台推断：高保真企业克隆沙盒切中生产作业痛点，但相对低成本合成环境的实际强化学习提分幅度，仍待客户侧公开消融数据佐证。

---

## 原文摘录与一手信源存证

> 想象一下，让 AI 替一家公司做第三季度的利润表，做完直接发给财务总监。收入里有一部分是加元，它按美元原样加了进去，收入就多出 3180 美元。这份表格格式整齐，条目齐全，大概不会有人马上发现哪里不对，它就这样送到了管理层手里。
> — 原文摘录，PDF p.2；证据 `digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008-excerpt-1@1`

> 这是 Plato 自己出的一道例题。在真公司里，这是一次让人头疼的事故；在 Plato 的模拟软件里，它只是 7 项检查里没通过的 1 项，改一改，重置，再来一遍。Plato 2025 年成立，总部在旧金山，专门给 AI 实验室造这样的练习环境。
> — 原文摘录，PDF p.2；证据 `digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008-excerpt-2@1`

> Nava 的创始人 Freddie Martignetti 进入董事会。加上之前由 Gradient 领投的种子轮，Plato 累计融资 1900 万美元。
> — 原文摘录，PDF p.2；证据 `digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008-excerpt-3@1`

一手材料：

- Plato Raises \$16 Million to Build the Training Grounds for AI's Next Leap Into Real Work · Plato Technologies, Inc. / PR Newswire · [原站](https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html) · [主体档案：Plato](../entities/companies/Plato.md) · [NotebookLM](https://notebook.google.com/notebook/a5a6cb11-e073-464c-ae6c-a945ef70f174) · [Drive](https://drive.google.com/file/d/1CNvpRmQHsECI94-VnZRjXTPoDsi79lSl/view?usp=drivesdk)
  材料版本 `digest-material-4a52f59a52e3164099e8a8c3fc029818f0cd420d4803e351675af7e22e058987@1`；获取方式 `http_full_text_snapshot`。
  > As AI moves from answering questions to taking action, it needs practice using software, responding to changing circumstances, and completing multistep tasks. — 原文提取
  > "Mastering real complex work comes from experience doing those tasks," said Robert Farlow, co-founder and CEO of Plato. — 原文提取
- Computer Work Val v1.0 · Plato · [原站](https://plato.so/research/computer-work-val/) · [主体档案：Plato](../entities/companies/Plato.md) · [NotebookLM](https://notebook.google.com/notebook/a5a6cb11-e073-464c-ae6c-a945ef70f174) · [Drive](https://drive.google.com/file/d/1mBmf9Wmp7W_oimTYVCSh6CD2ssHXKKpo/view?usp=drivesdk)
  材料版本 `digest-material-58af71c8614be630d09f9bd228fa4f85d768042056ed1198f8e42f41c82224d0@2`；获取方式 `http_full_text_snapshot`。
  > The contributors come from the US occupations with the largest share of labor costs in digital work. Each one turns a piece of their own job into an environment. — 原文提取
  > Task authors rate what each failed verifier would cost if it happened at work. Each bar splits a model’s rated failures on one scale. — 原文提取
- Introducing Web Clone Bench · Plato · [原站](https://plato.so/research/web-clone-bench/) · [主体档案：Plato](../entities/companies/Plato.md) · [NotebookLM](https://notebook.google.com/notebook/a5a6cb11-e073-464c-ae6c-a945ef70f174) · [Drive](https://drive.google.com/file/d/1PgulJemmgRlaGXG6C3kTyWBCdRNb-A_l/view?usp=drivesdk)
  材料版本 `digest-material-5bcbe470639702ddb03e795616f4c91dc1a37a9340c3d0044a715127deb141f0@2`；获取方式 `http_full_text_snapshot`。
  > Today we’re excited to launch Web Clone Bench. Web Clone Bench (WCB) uses 9 reference web apps with the task of creating a perfect functional replica of each of them. — 原文提取
  > Much of modern reinforcement learning relies on training agents in simulated environments. — 原文提取

归属与范围：已穿透核对 Plato 2026-10-28 PR Newswire 1600 万美元 A 轮公告及两篇官方研究报告（2026-10-27 Computer Work Val v1.0 与 2026-10-05 Web Clone Bench）；微信公号「深思SenseAI」（2026-11-03）仅作触发线索（trigger\_source）。拆解还原 210 个可重置仿真应用、300 项跨 10 领域 36 岗位任务、5 关专家筛选、Juniper Bean 多币种损益表 7 项状态校验与失败代价分级（Costly / Severe / Late or never noticed），以及 9 款 Web 应用复刻沙盒（8 CPUs / 16 GB RAM / 40 GB 盘，最高 8 小时）实测差异，并与库内 Mercor APEX-Agents 二元 Pass@1 路线交叉对标。

来源缺口：

- `pending_verification`：Computer Work Val v1.0（300 题）与 Web Clone Bench（9 个参考应用）的榜单成绩、失败后果评级（Annoying / Costly / Severe）及过程防 reward hacking 效果均由 Plato 自研自测发布，尚未见独立第三方实验室盲测复现；使用 Plato 仿真环境开展 RL 后训练相比合成环境的实际性能增益幅度亦未披露。 [线索](https://plato.so/research/computer-work-val/)
- `not_disclosed`：Plato 未在官方新闻稿与研究页披露本次 \$16M A 轮估值、客户合约金额、环境订阅或按 trajectory 计费定价体系，以及 Computer Work Val 题库中自付雇佣领域专家的单位造题成本。 [线索](https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html)

[返回赛道总览](../赛道总览.md#digest-c5d2431bca7283ea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
