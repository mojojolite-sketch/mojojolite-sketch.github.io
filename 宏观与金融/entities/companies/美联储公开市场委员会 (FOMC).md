# 美联储公开市场委员会 (FOMC)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
联邦公开市场委员会（Federal Open Market Committee，简称 FOMC）是美国联邦储备系统制定货币政策的核心决策机构，全部成员共 19 位（含 7 位美联储理事与 12 位地区联储主席），由其中 12 位轮值行使利率决议投票权。FOMC 每年召开 8 次例行议息会议，发布利率决议、政策声明（Statement）、经济预测摘要（SEP）及点阵图（Dot Plot），并通过官员演讲、国会证词与会后记者会传递政策前瞻指引。工作台已有 Federal Reserve Bank of New York 与 St. Louis FRED 等数据实体，本条目补齐联储决策本体语境。
<!-- curated-profile:end -->

## 1. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《宏观边际美联储鹰鸽指数拆解：文本量化框架、开放接口与复现边界》（1 条）

关联文章：[《宏观边际美联储鹰鸽指数拆解：文本量化框架、开放接口与复现边界》](../../blogs/%E5%A6%82%E4%BD%95%E9%87%8F%E5%8C%96%E7%BE%8E%E8%81%94%E5%82%A8%EF%BC%9F%E5%BC%80%E6%BA%90%E4%B8%80%E4%B8%AA%E9%B9%B0%E9%B8%BD%E6%8C%87%E6%95%B0.md)

- 这是原创的

> 导读要点：观点：宏观边际（MacroMargin）原创的美联储鹰鸽指数通过免登录跨域 JSON/CSV 接口开放了自 2007-10-15 起的 1,451 条 FOMC 沟通立场量化序列，适合作为 Agent 工作流的前瞻监测信号；但其工程属性为「开放衍生数据接口」而非开源模型代码，且「领先风险资产 3 个月」尚缺公开回测账本。


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [宏观边际美联储鹰鸽指数拆解：文本量化框架、开放接口与复现边界](../../blogs/%E5%A6%82%E4%BD%95%E9%87%8F%E5%8C%96%E7%BE%8E%E8%81%94%E5%82%A8%EF%BC%9F%E5%BC%80%E6%BA%90%E4%B8%80%E4%B8%AA%E9%B9%B0%E9%B8%BD%E6%8C%87%E6%95%B0.md)

2026-12-04 · 来源：宏观边际 MacroMargin · 美联储公开追踪数据库 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%A6%82%E4%BD%95%E9%87%8F%E5%8C%96%E7%BE%8E%E8%81%94%E5%82%A8%EF%BC%9F%E5%BC%80%E6%BA%90%E4%B8%80%E4%B8%AA%E9%B9%B0%E9%B8%BD%E6%8C%87%E6%95%B0.md) · [微信原件](../../../../raw/81d4d2eced65fbeb88c9b6daa10f8d9faff66b2b7ed635fa592c19efcea04edb) · 固定版本 `digest-material-81d4d2eced65fbeb88c9b6daa10f8d9faff66b2b7ed635fa592c19efcea04edb@1`

> 最近，Macromargin美联储数据库上线了联储鹰鸽指数，受到不少朋友的喜欢。该指数完全免费访问，并可获取源数据和数据接口，可接入自己的Agent（不看废话快进到文末）。

> 过去多年来，笔者跟踪美联储有一个习惯，就是几乎每篇联储官员的讲话和采访，都尽量去找完整原文，就算只有视频也尽量转录成完整的Transcript阅读，以辅助研究（以前纯人工可累了...）


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：GitHub 开源代码仓库、LLM 逐句打分提示词与官员票权/职务加权精确公式：检索 GitHub 与公开网络未见 ocmacro 或 MacroMargin 源码仓库；ocmacro.com 实际开放的是聚合结果层 JSON/CSV 数据接口（Open Data/API），未开源语料抓取脚本、AI 标注与复核管线及具体加权系数。 [线索](https://ocmacro.com/dashboard/fed)（关联：[《宏观边际美联储鹰鸽指数拆解：文本量化框架、开放接口与复现边界》](../../blogs/%E5%A6%82%E4%BD%95%E9%87%8F%E5%8C%96%E7%BE%8E%E8%81%94%E5%82%A8%EF%BC%9F%E5%BC%80%E6%BA%90%E4%B8%80%E4%B8%AA%E9%B9%B0%E9%B8%BD%E6%8C%87%E6%95%B0.md)）
- `not_disclosed`：「领先加降息 1 个季度以上」与「领先风险资产约 3 个月」的回测统计账本：公众号文章通过配图展示历史红蓝加降息标记与风险资产回落对照，但 fed-hawk-dove.json 不含风险资产对照序列、样本期胜率、滞后阶数相关性或统计显著性检验数据。 [线索](https://ocmacro.com/dashboard/fed)（关联：[《宏观边际美联储鹰鸽指数拆解：文本量化框架、开放接口与复现边界》](../../blogs/%E5%A6%82%E4%BD%95%E9%87%8F%E5%8C%96%E7%BE%8E%E8%81%94%E5%82%A8%EF%BC%9F%E5%BC%80%E6%BA%90%E4%B8%80%E4%B8%AA%E9%B9%B0%E9%B8%BD%E6%8C%87%E6%95%B0.md)）
- `unavailable`：部分美联储数据库进阶功能与站内会员简报内容：ocmacro.com 包含会员鉴权接口（/api/auth/session、/api/membership-offer）及部分功能锁定组件（FedAccess\_lockIcon），未登录状态仅公开基础数据库面板与鹰鸽指数数据接口。 [线索](https://ocmacro.com/dashboard/fed)（关联：[《宏观边际美联储鹰鸽指数拆解：文本量化框架、开放接口与复现边界》](../../blogs/%E5%A6%82%E4%BD%95%E9%87%8F%E5%8C%96%E7%BE%8E%E8%81%94%E5%82%A8%EF%BC%9F%E5%BC%80%E6%BA%90%E4%B8%80%E4%B8%AA%E9%B9%B0%E9%B8%BD%E6%8C%87%E6%95%B0.md)）

- [《宏观边际美联储鹰鸽指数拆解：文本量化框架、开放接口与复现边界》](../../blogs/%E5%A6%82%E4%BD%95%E9%87%8F%E5%8C%96%E7%BE%8E%E8%81%94%E5%82%A8%EF%BC%9F%E5%BC%80%E6%BA%90%E4%B8%80%E4%B8%AA%E9%B9%B0%E9%B8%BD%E6%8C%87%E6%95%B0.md)：已穿透核验宏观边际（MacroMargin）自建平台 ocmacro.com/dashboard/fed 及公开数据接口 fed-hawk-dove.json（schema: macromargin.fed-hawk-dove/v1，1451 条记录覆盖 2007-10-15 至 2026-11-23）与 fed-hawk-dove.csv（1458 行，CORS 开放）及 /api/fed-list。确认该指数确为宏观边际团队原创编制并免费开放读数与跨域 API，但未在 GitHub 公开源码，LLM 逐句打分提示词、票权/职务加权精确公式及风险资产领先性回测账本均未披露。
