# Mercor Intelligence

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：GitHub 官方组织入口
- 关联账号与官方入口：
  - GitHub（Mercor Intelligence (GitHub)）：[账号主页](https://github.com/Mercor-Intelligence) · 登记对象 `digest-publisher-e9b3f568fb76251215764106` — GitHub 官方组织入口

<!-- curated-profile:begin -->
## 背景与核心定位
- 主体归属与背景：AI 专家数据与模型评测基础设施平台 Mercor（2023 年由 Brendan Foody、Adarsh Hiremath 与 Surya Midha 创立，总部位于旧金山）旗下的智能体与工程基准开源研发组织，官方代码托管于 [github.com/Mercor-Intelligence](https://github.com/Mercor-Intelligence)（母公司主站见 [mercor.com](https://www.mercor.com/)）。
- 核心产出与业务边界：承接 Mercor Code Data 与研究团队在软件工程、物理工程、机器学习与科学计算领域的长程任务沙盒及评测交付，代表项目为 2026-11-12 开源发布的 OpenWorldEngineer（OWE-Bench，见 [官方发布页](https://www.mercor.com/blog/introducing-owe-bench/)），涵盖 26 项 4 至 18 小时连续评分任务与无网隔离隐藏验证器。母公司 Mercor 于 2026-11-10 完成 \$7.5 亿 D 轮融资（投后估值 \$200 亿）；关于 Mercor Intelligence 是否设独立法人或单独核算营收，公开资料未披露。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Mercor](../companies/Mercor.md) · 任职 / 隶属 · engineering\_and\_benchmark\_division（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Introducing OWE-Bench for Long-Horizon Engineering Projects](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)

2026-11-12 · 来源：Mercor (OpenWorldEngineer / OWE-Bench) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md) · [微信原件](../../../../raw/f7eb76ac04a0872aedcb053f5d6920b9dddf5d77a79bfdbe50da8c4566ec8b56) · 固定版本 `digest-material-f7eb76ac04a0872aedcb053f5d6920b9dddf5d77a79bfdbe50da8c4566ec8b56@1`

> 【信源巡检核心摘要】 Mercor 发布面向长程真实工程任务的开源评测基准 OpenWorldEngineer（OWE-Bench），涵盖软件工程、物理工程、机器学习与科学计算共 26 项连续评分任务，显示 Claude Fable 5.2 以 54.6% 领跑（平均每任务尝试消耗 2.11 亿 tokens），GPT-6 Astra 为 44.2%（8900 万 tokens），体现 Mercor 将专家任务定义与连续评测环境向工程研发领域产品化的最新进展。

关联一手材料：

- Introducing OWE-Bench for Long-Horizon Engineering Projects（Mercor）· [原站](https://www.mercor.com/blog/introducing-owe-bench/) · [本地原件](../../../../raw/e9befc1fc53a7b0edbcb24ee9ca44e22af0fc3aa9565d266ec20eaf448ff0ccc) · 版本 `digest-material-e9befc1fc53a7b0edbcb24ee9ca44e22af0fc3aa9565d266ec20eaf448ff0ccc@1`
  > , a frontier coding benchmark of 26 long-horizon engineering and research tasks across software engineering, physical engineering, machine learning, and scientific computing. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：2026-11-12 博客原文未逐题公开全部 26 项任务的单题得分方差与 624 条失败轨迹的逐类错误统计表，且 26 项任务系从候选集中过滤高分简单题后的困难子集，绝对百分比不能直接外推为通用工业工程及格率。 [线索](https://www.mercor.com/blog/introducing-owe-bench/)（关联：[《Introducing OWE-Bench for Long-Horizon Engineering Projects》](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)）

- [《Introducing OWE-Bench for Long-Horizon Engineering Projects》](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)：Mercor 于 2026-11-12 发布面向长程真实工程与科研任务的开源基准 OpenWorldEngineer（OWE-Bench），包含软件工程（8 项）、物理工程（5 项）、机器学习（7 项）与科学计算（6 项）共 26 项连续评分任务，单任务限时 4 至 18 小时（中位 8 小时，全套单轮 257 个智能体工时）。Claude Fable 5.2 以 54.6% 均分领跑全部四大领域（单次平均 2.11 亿 tokens、\$105.08），GPT-6 Astra 为 44.2%（8,900 万 tokens、\$234.63），Claude Opus 5.5 为 41.6%（2.53 亿 tokens）。基准揭示出可见测试与隐藏真实负载之间平均 18 个百分点的部署落差（Deployment Gap），以及推理时算力与成本之间的非线性分化。
