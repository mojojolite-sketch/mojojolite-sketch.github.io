# OpenWorldEngineer Leaderboard

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：OWE-Bench 官方榜单站点
- 关联账号与官方入口：
  - Official Site（OpenWorldEngineer Leaderboard）：[机构／作者主页](https://openworldengineer.mercor.com/) · 登记对象 `digest-publisher-e0402595865c1cc891e65fe9` — OWE-Bench 官方榜单站点

<!-- curated-profile:begin -->
## 背景与核心定位
- 主体归属与上线背景：由 AI 数据与评测平台 Mercor 旗下 Code Data 与 Research 团队打造的长程工程智能体官方评测榜单与社区协作门户，域名位于 [openworldengineer.mercor.com](https://openworldengineer.mercor.com/)，伴随 [2026-11-12 OWE-Bench 发布公告](https://www.mercor.com/blog/introducing-owe-bench/) 同步上线。
- 核心定位与功能边界：门户公开发布软件工程（8 项）、物理工程（5 项）、机器学习（7 项）与科学计算（6 项）共 26 项长程任务（单任务限时 4 至 18 小时、采用连续归一化与隔离隐藏验证器评分）的各模型榜单、Token 消耗及单次推理成本对照，并开放社区共建入口 OWE-2.0（openworldengineer.mercor.com/contribute）征集外部长程工程任务。该入口属 Mercor 评测基准展示与任务征集平台，并非独立融资公司；站点单独运营团队规模与商业化分成公开资料未披露。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Introducing OWE-Bench for Long-Horizon Engineering Projects](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)

2026-11-12 · 来源：Mercor (OpenWorldEngineer / OWE-Bench) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md) · [微信原件](../../../../raw/f7eb76ac04a0872aedcb053f5d6920b9dddf5d77a79bfdbe50da8c4566ec8b56) · 固定版本 `digest-material-f7eb76ac04a0872aedcb053f5d6920b9dddf5d77a79bfdbe50da8c4566ec8b56@1`

> 【信源巡检核心摘要】 Mercor 发布面向长程真实工程任务的开源评测基准 OpenWorldEngineer（OWE-Bench），涵盖软件工程、物理工程、机器学习与科学计算共 26 项连续评分任务，显示 Claude Fable 5.2 以 54.6% 领跑（平均每任务尝试消耗 2.11 亿 tokens），GPT-6 Astra 为 44.2%（8900 万 tokens），体现 Mercor 将专家任务定义与连续评测环境向工程研发领域产品化的最新进展。

关联一手材料：

- Introducing OWE-Bench for Long-Horizon Engineering Projects（Mercor）· [原站](https://www.mercor.com/blog/introducing-owe-bench/) · [本地原件](../../../../raw/e9befc1fc53a7b0edbcb24ee9ca44e22af0fc3aa9565d266ec20eaf448ff0ccc) · 版本 `digest-material-e9befc1fc53a7b0edbcb24ee9ca44e22af0fc3aa9565d266ec20eaf448ff0ccc@1`
  > , a frontier coding benchmark of 26 long-horizon engineering and research tasks across software engineering, physical engineering, machine learning, and scientific computing. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：2026-11-12 博客原文未逐题公开全部 26 项任务的单题得分方差与 624 条失败轨迹的逐类错误统计表，且 26 项任务系从候选集中过滤高分简单题后的困难子集，绝对百分比不能直接外推为通用工业工程及格率。 [线索](https://www.mercor.com/blog/introducing-owe-bench/)（关联：[《Introducing OWE-Bench for Long-Horizon Engineering Projects》](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)）

- [《Introducing OWE-Bench for Long-Horizon Engineering Projects》](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)：Mercor 于 2026-11-12 发布面向长程真实工程与科研任务的开源基准 OpenWorldEngineer（OWE-Bench），包含软件工程（8 项）、物理工程（5 项）、机器学习（7 项）与科学计算（6 项）共 26 项连续评分任务，单任务限时 4 至 18 小时（中位 8 小时，全套单轮 257 个智能体工时）。Claude Fable 5.2 以 54.6% 均分领跑全部四大领域（单次平均 2.11 亿 tokens、\$105.08），GPT-6 Astra 为 44.2%（8,900 万 tokens、\$234.63），Claude Opus 5.5 为 41.6%（2.53 亿 tokens）。基准揭示出可见测试与隐藏真实负载之间平均 18 个百分点的部署落差（Deployment Gap），以及推理时算力与成本之间的非线性分化。
