# Anew Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：AI drug discovery company spun off from ByteDance, author of AnewDDE preprint
- 关联账号与官方入口：
  - Official Website（Anew Labs）：[机构／作者主页](https://anewbt.com/) · 登记对象 `digest-publisher-1702bf0a01cc7b74459539c2` — AI drug discovery company spun off from ByteDance, author of AnewDDE preprint

<!-- curated-profile:begin -->
## 背景与定位
- 起源与资本结构：前身为 2021 年由前 IDG 资本投资人刘凯（Kai Liu）在字节跳动内部牵头组建的 AI for Science（AI4S）药物发现团队（新加坡主体 Anew Therapeutics 设立于 2023 年）。2026 年 9 月正式自字节跳动分拆独立并完成 2.9 亿美元（约合 20 亿元人民币）首轮外部融资，投后估值约 15 亿美元；字节跳动保留约 56% 股权并通过火山引擎持续提供算力支持，红杉中国（HSG）、IDG 资本、高瓴创投（GL Ventures）与五源资本联合领投，高榕创投、春华资本、博裕资本、中国生物制药及上海未来产业基金参投。
- 技术栈与在研管线：总部位于上海杨浦，在旧金山/圣何塞与新加坡设有研发团队；自研智能体药物发现引擎 AnewDDE（集成结构预测 AnewFold、全原子生成 AnewOmni、自由能与动力学采样 AnewSampling/AnewFEP、抗体设计 AnewDesign 与近 1T 参数科学推理大模型 AnewMind）及内部高通量 mRNA Display 与低通量 HTRF 湿实验闭环，公开临床前管线涵盖首创口服全谱小分子泛 IL-17（AA/AF/FF）抑制剂、IL4R 及两项未披露靶点项目。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证](../../blogs/Anew%20Labs%20%E6%B9%BF%E5%AE%9E%E9%AA%8C%20RL%20%E9%97%AD%E7%8E%AF%EF%BC%9A%E8%BF%91%201T%20%E5%8F%82%E6%95%B0%20AnewMind%20%E4%BB%8E%E5%A4%B4%E8%AE%BE%E8%AE%A1%E7%8E%AF%E8%82%BD%E4%B8%8E%20HTRF%20%E5%AE%9E%E6%B5%8B%E9%AA%8C%E8%AF%81.md)

2026-12-17 · 来源：Anew Labs 官方技术博客 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Anew%20Labs%20%E6%B9%BF%E5%AE%9E%E9%AA%8C%20RL%20%E9%97%AD%E7%8E%AF%EF%BC%9A%E8%BF%91%201T%20%E5%8F%82%E6%95%B0%20AnewMind%20%E4%BB%8E%E5%A4%B4%E8%AE%BE%E8%AE%A1%E7%8E%AF%E8%82%BD%E4%B8%8E%20HTRF%20%E5%AE%9E%E6%B5%8B%E9%AA%8C%E8%AF%81.md) · [微信原件](../../../../raw/c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d) · 固定版本 `digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d@1`

> 在不依赖任何实验结果、直接从头设计（De Novo Design）的条件下，强化学习后的 AnewMind 候选环肽实测命中率达到 13%，高于仅按 mRNA Display 原始信号排序的基线（4%），并逼近“药化专家基于实验结果 + 生信去噪筛选”的效果（14%）。

> 固定 rollout 窗口会截断大量长尾轨迹，既浪费采样算力，也会造成训练长度分布偏置。为此，团队引入 Partial Rollout 机制：超窗轨迹连同会话与沙盒状态一并挂起，后续从断点原位续跑；再通过控制策略陈旧度（staleness）并配合重要性采样校正，显著提升长轨迹利用率。

关联一手材料：

- Training AnewMind on Real Wet-Lab Data: A Closed RL Loop for De Novo Cyclic Peptide Design（Anew Labs）· [原站](https://anewbt.com/blog/anewmind-wetlab-rl) · [本地原件](../../../../raw/4541ab352fc4c4b1fd6b8b0e53a7362d11d58ae9e861a39c348be0879f49eb9a) · 版本 `digest-material-4541ab352fc4c4b1fd6b8b0e53a7362d11d58ae9e861a39c348be0879f49eb9a@1`
  > Figure 1 | Wet-lab-driven reinforcement learning loop. — 原文提取
- AnewDDE: An Agentic Drug Discovery Engine for Biomolecular Interaction Modelling and Closed-Loop Design (bioRxiv 2026.09.20.752967)（Anew Labs Team, Kai Liu (bioRxiv)）· [原站](https://www.biorxiv.org/content/10.64898/2026.09.20.752967v1) · [本地原件](../../../../raw/cf7fb3db089043493fdc1ce3b4a94500ae6218628ae7a9996f61e2990b73576b) · 版本 `digest-material-cf7fb3db089043493fdc1ce3b4a94500ae6218628ae7a9996f61e2990b73576b@1`
  > Abstract Accurate modelling of biomolecular interactions is fundamental to drug discovery, yet current artificial intelligence (AI) workflows remain fragmented across structure prediction, affinity estimation, molecular design, and experimental decision-making. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Anew Labs 官方技术博客未披露本次环肽筛选与从头设计的具体生物靶点名称、前瞻性 HTRF 湿实验判定阳性的定量亲和力阈值（如 Kd 或 IC50 纳摩尔截断标准）、环肽细胞跨膜渗透率与代谢稳定性数据，以及近 1T 稀疏 MoE 模型 AnewMind 的激活参数量与单轮 RL 算力消耗。 [线索](https://anewbt.com/blog/anewmind-wetlab-rl)（关联：[《Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证》](../../blogs/Anew%20Labs%20%E6%B9%BF%E5%AE%9E%E9%AA%8C%20RL%20%E9%97%AD%E7%8E%AF%EF%BC%9A%E8%BF%91%201T%20%E5%8F%82%E6%95%B0%20AnewMind%20%E4%BB%8E%E5%A4%B4%E8%AE%BE%E8%AE%A1%E7%8E%AF%E8%82%BD%E4%B8%8E%20HTRF%20%E5%AE%9E%E6%B5%8B%E9%AA%8C%E8%AF%81.md)）

- [《Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证》](../../blogs/Anew%20Labs%20%E6%B9%BF%E5%AE%9E%E9%AA%8C%20RL%20%E9%97%AD%E7%8E%AF%EF%BC%9A%E8%BF%91%201T%20%E5%8F%82%E6%95%B0%20AnewMind%20%E4%BB%8E%E5%A4%B4%E8%AE%BE%E8%AE%A1%E7%8E%AF%E8%82%BD%E4%B8%8E%20HTRF%20%E5%AE%9E%E6%B5%8B%E9%AA%8C%E8%AF%81.md)：已直接抓取并完整读取 Anew Labs 官方英文技术博客全文（15,063 字符，含 ~10^6 mRNA Display 规模与约 100 条/组前瞻性 HTRF 合成实测口径，并归档 Fig. 5 / Fig. 7 / Fig. 12 三张一手原图至本地 assets），同时交叉核验 AnewDDE bioRxiv 预印本（2026.09.20.752967）与 2026-09 分拆融资治理结构，补齐 Anew Labs 与字节跳动实体档案及分拆/算力供给关系边。
