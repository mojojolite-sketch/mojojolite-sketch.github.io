# 字节跳动（ByteDance）

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 背景与定位
- AI 制药与生命科学布局：字节跳动自 2020 年底起通过 AI Lab 与 AI for Science 团队切入生物分子建模与药物发现，陆续推出开源生物分子结构预测模型系列（如 Protenix / Protenix v2）并建设内部湿实验平台。
- 分拆协同与算力供给：考虑到新药研发实验室与临床长周期逻辑不同于消费互联网业务，字节跳动于 2026 年 9 月将旗下 AI 制药业务分拆为独立融资主体 Anew Labs，分拆后仍持有约 56% 控股权，并由旗下云计算业务火山引擎（Volcano Engine）持续向 Anew Labs 供应大规模后训练与沙盒推理算力基础设施。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← ByteDance Seed · 任职 / 隶属（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证](../../blogs/Anew%20Labs%20%E6%B9%BF%E5%AE%9E%E9%AA%8C%20RL%20%E9%97%AD%E7%8E%AF%EF%BC%9A%E8%BF%91%201T%20%E5%8F%82%E6%95%B0%20AnewMind%20%E4%BB%8E%E5%A4%B4%E8%AE%BE%E8%AE%A1%E7%8E%AF%E8%82%BD%E4%B8%8E%20HTRF%20%E5%AE%9E%E6%B5%8B%E9%AA%8C%E8%AF%81.md)

2026-12-17 · 来源：Anew Labs 官方技术博客 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Anew%20Labs%20%E6%B9%BF%E5%AE%9E%E9%AA%8C%20RL%20%E9%97%AD%E7%8E%AF%EF%BC%9A%E8%BF%91%201T%20%E5%8F%82%E6%95%B0%20AnewMind%20%E4%BB%8E%E5%A4%B4%E8%AE%BE%E8%AE%A1%E7%8E%AF%E8%82%BD%E4%B8%8E%20HTRF%20%E5%AE%9E%E6%B5%8B%E9%AA%8C%E8%AF%81.md) · [微信原件](../../../../raw/c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d) · 固定版本 `digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d@1`

> 在不依赖任何实验结果、直接从头设计（De Novo Design）的条件下，强化学习后的 AnewMind 候选环肽实测命中率达到 13%，高于仅按 mRNA Display 原始信号排序的基线（4%），并逼近“药化专家基于实验结果 + 生信去噪筛选”的效果（14%）。

> 固定 rollout 窗口会截断大量长尾轨迹，既浪费采样算力，也会造成训练长度分布偏置。为此，团队引入 Partial Rollout 机制：超窗轨迹连同会话与沙盒状态一并挂起，后续从断点原位续跑；再通过控制策略陈旧度（staleness）并配合重要性采样校正，显著提升长轨迹利用率。


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Anew Labs 官方技术博客未披露本次环肽筛选与从头设计的具体生物靶点名称、前瞻性 HTRF 湿实验判定阳性的定量亲和力阈值（如 Kd 或 IC50 纳摩尔截断标准）、环肽细胞跨膜渗透率与代谢稳定性数据，以及近 1T 稀疏 MoE 模型 AnewMind 的激活参数量与单轮 RL 算力消耗。 [线索](https://anewbt.com/blog/anewmind-wetlab-rl)（关联：[《Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证》](../../blogs/Anew%20Labs%20%E6%B9%BF%E5%AE%9E%E9%AA%8C%20RL%20%E9%97%AD%E7%8E%AF%EF%BC%9A%E8%BF%91%201T%20%E5%8F%82%E6%95%B0%20AnewMind%20%E4%BB%8E%E5%A4%B4%E8%AE%BE%E8%AE%A1%E7%8E%AF%E8%82%BD%E4%B8%8E%20HTRF%20%E5%AE%9E%E6%B5%8B%E9%AA%8C%E8%AF%81.md)）

- [《Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证》](../../blogs/Anew%20Labs%20%E6%B9%BF%E5%AE%9E%E9%AA%8C%20RL%20%E9%97%AD%E7%8E%AF%EF%BC%9A%E8%BF%91%201T%20%E5%8F%82%E6%95%B0%20AnewMind%20%E4%BB%8E%E5%A4%B4%E8%AE%BE%E8%AE%A1%E7%8E%AF%E8%82%BD%E4%B8%8E%20HTRF%20%E5%AE%9E%E6%B5%8B%E9%AA%8C%E8%AF%81.md)：已直接抓取并完整读取 Anew Labs 官方英文技术博客全文（15,063 字符，含 ~10^6 mRNA Display 规模与约 100 条/组前瞻性 HTRF 合成实测口径，并归档 Fig. 5 / Fig. 7 / Fig. 12 三张一手原图至本地 assets），同时交叉核验 AnewDDE bioRxiv 预印本（2026.09.20.752967）与 2026-09 分拆融资治理结构，补齐 Anew Labs 与字节跳动实体档案及分拆/算力供给关系边。
