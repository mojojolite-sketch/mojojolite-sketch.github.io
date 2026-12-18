---
title: "Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证"
type: blog_digest
sector: "AI医药"
source: "Anew Labs 官方技术博客"
published_at: "2026-12-17"
raw_sha256: "c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d"
material_version: "digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d@1"
origin_url: "https://anewbt.com/blog/anewmind-wetlab-rl"
trigger_source: "DeepTech深科技"
trigger_url: "https://mp.weixin.qq.com/s/H91i0RxqbzaKceJIhgKZ9Q"
trigger_title: "字节Anew Labs跑通湿实验LLM强化学习闭环，从头设计环肽获实测验证"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "从头蛋白与分子设计"
secondary_topics: ["自动化合成与湿实验闭环"]
topic_confidence: 0.95
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-c18b87a973e7fe28"></a>
# Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证

2026-12-17 · Anew Labs 官方技术博客 · 有来源缺口

[本地原件归档](../../../raw/c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d) · 固定材料版本 `digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d@1` · [一手原站](https://anewbt.com/blog/anewmind-wetlab-rl) · [触发线索（DeepTech深科技）](https://mp.weixin.qq.com/s/H91i0RxqbzaKceJIhgKZ9Q)

## 观点
- 观点：Anew Labs 将 3 轮内部 mRNA Display 高通量湿实验数据（约 10⁶ 序列规模）去噪重构为强化学习环境以训练近 1T 参数稀疏 MoE 模型 AnewMind，==在零筛选池先验的环肽从头设计中达成 13% 低通量 HTRF 实测命中率，逼近药化专家基于湿实验池加生信去噪的挑选水平（14%）==。
- 定义：湿实验驱动长程智能体强化学习闭环，指把高噪声多轮生物展示筛选转化为局部突变相对净增益奖励，驱动大模型在确定性缓存工具沙盒中演化出可迁移的物理化学设计策略。
- 背景与归属：场景与利益：字节跳动分拆 AI 制药公司 Anew Labs 于 2026-12-17 发布的一手官方技术博客，旨在展示自研 AnewMind 与 AnewDDE 平台闭环能力。

## 痛点与奖励建模：从百万级高噪展示筛选提炼可迁移信号
- 验证器断层与环肽切口：药物研发缺乏代码编译器式的廉价确定性验证器（Verifier）；低通量 HTRF（均相时间分辨荧光，高精度体外结合活性测定实验）太慢太贵，高通量 mRNA Display（将多肽与编码 mRNA 共价偶联以单轮筛选百万级序列的体外展示技术）原始读数又混杂严重假阳性。团队直取兼顾跨膜性与高选择性、单点突变即可引发构象剧变的环肽赛道。
- 三步奖励环境重构：基于 3 轮约 10⁶ 规模内部 mRNA Display 数据，团队建立三阶去噪机制：
  - 多轮富集速率提取：追踪连续筛选轮次间的富集速度，对初始丰度高却跨轮停滞的背景序列及缺乏相邻轮次支撑的偶发扩增尖峰做不确定性降权。
  - 局部邻域突变构造：为防止模型死记有限阳性集合导致奖励作弊，每次给定母本序列并限制在 1–3 步氨基酸突变内推高活性。
  - 相对母本净增益结算：统一按子代得分减去母本得分计算相对归一化净增益，抹平不同起点基线差异并堵死依托高分模板躺赢的捷径。

## 近 1T 稀疏 MoE 科研沙盒：确定性缓存与长程断点续跑
- 隔离沙盒与同输入确定性缓存：近 1T 参数稀疏 MoE 模型 AnewMind 在云端隔离沙盒中串联推理、验证与修正，按需调用 AnewDDE 引擎旗下的结构预测与打分工具（AnewFold、Protenix v2、OpenDDE、ProteinMPNN、ESMFold2） → 工具网关前置共享确定性缓存确保相同输入返回严格一致结果 → ==消除重复计算并剥离工具层随机方差，保证奖励差异纯粹反映模型策略改进==。
- Partial Rollout 与药化 Skill 内化：单次优化常跨越数十次工具调用与数万至十万级 token，固定窗口硬截断会浪费长轨迹算力并扭曲长度分布 → 引入 Partial Rollout 将超窗轨迹连同会话与沙盒状态原位挂起、跨迭代续跑，并按策略版本号配合重要性采样校正陈旧度（staleness） → ==辅以一线药化经验蒸馏的轻量 Skill 冷启动内化及推理节奏辅助奖励，抑制长程漂移与过早停止==。

## 64 项独立评测、化学直觉迁移与前瞻性 HTRF 湿实验实证
- 推理缩放与奖励分布右移：在 64 道独立测试任务上，平均评测奖励从近 0 爬升至第 25 步峰值 0.184（第 35 步稳于 0.170）；单样本相对净增益中位数由基座的 -0.065 跃升至 +0.169。采样扩展（Inference Scaling）下，强化学习模型单次采样（Best-of-1）平均奖励达 0.152，已超越基座 Best-of-4（0.129）；Best-of-8 达 0.401，逾基座（0.195）两倍。

![Anew Labs 官方图 5：64 项独立测试任务上的推理采样扩展与单样本奖励分布右移](assets/anewmind_wetlab_rl_fig5_scaling.webp)

- 位点去扎堆与残基微环境适配：
  - 位点与化学迁移：基座将 22.3% 修改扎堆于 12 号位（P12）且偏好大体积芳香族与疏水残基（Y、F、W）；强化学习后回调 P12 与 P5 聚集，转向 P6、P4、P2、P3、P1、P7 多位点协同，大幅削减 Y/F/W 并转向极性与带电残基（N、R、D、Q），形成 P6 富集 N、P12 弃 Y/F 转 N/D、P4 偏好 R 的局部界面匹配。
  - 多样性与多步增益：64 道测试题中每题 8 次采样仍均产 6.92 条不同序列（零单模板坍缩），用满 3 位突变的平均净增益达 +0.245，显著高于 1–2 位单点修改。

![Anew Labs 官方图 7：强化学习前后环肽位点与残基二维偏好迁移矩阵（RL − Base）](assets/anewmind_wetlab_rl_fig7_pos_res.webp)

- 35 分钟时限沙盒内的三类自主科研决策：
  - 定量推翻直觉（案例 1）：并行采样 Protenix v2 与 AnewFold 各 5 个二硫键闭合构象锁定 P6/P12 错配点，经 5 次 ProteinMPNN 复测发现双天冬酰胺（N）平均负对数似然（NLL）由组氨酸初猜的 2.23 降至 2.07，改选双 N 获 +0.87 净增益。
  - 多构象分歧对冲（案例 2）：两款折叠模型对 P6 界面分别给出碱性残基邻域与芳香族口袋的冲突预测，模型加跑 OpenDDE 交叉核验，在 P6 置入兼容双界面的极性 N 并配合 P9 填充共识疏水口袋，获 +0.56 净增益。
  - 几何脚本排雷重采（案例 3）：自写几何脚本检出 Protenix v2 初解两成环半胱氨酸相距 14.84 Å（二硫键断裂开链假象）并剔除；面对 OpenDDE 仍开链而 AnewFold 成环的分歧，主动换随机种子重跑 Protenix v2 找回 1.90 Å 闭合共识构象（ipTM 由 0.660 升至 0.961），指导 P6/P12 改造获 +1.22 净增益。

| 验证维度与实验分组 | 起点与任务形态 | 样本规模与评测协议 | 实测命中率 / 指标 |
| --- | --- | --- | --- |
| 跨轮次盲测外推（第 3 轮 → 终轮） | 由第 3 轮序列预测终轮高活性序列 | 1–8 次采样预算对比（随机基线 0.7%） | Best-of-1：8.0% vs 基座 4.5%；Best-of-8：32.0% vs 基座 16.0% |
| 前瞻 HTRF：mRNA Display 原始排序 | 从已筛湿实验池按表观富集速度挑选（Selection） | 化学合成并实测约 100 条环肽 | HTRF 命中率 4%（受测序假阳性严重拖累） |
| 前瞻 HTRF：药化专家 + 生信去噪 | 从已筛湿实验池结合生信过滤挑题（Selection） | 化学合成并实测约 100 条环肽 | HTRF 命中率 14%（依赖现成湿实验筛选池） |
| 前瞻 HTRF：AnewMind 强化学习后 | 随机序列起步开放空间从头设计（De Novo Design） | 零筛选池先验，合成并实测约 100 条环肽 | HTRF 命中率 13%（生成题难度下逼近专家挑题） |

![Anew Labs 官方图 12：前瞻性低通量 HTRF 湿实验三组命中率对比（4% vs 14% vs 13%）](assets/anewmind_wetlab_rl_fig12_htrf.webp)

## 交叉核查与口径边界
- 本工作台核查：对照 Anew Labs 于 2026-09-25 发布的 AnewDDE 预印本（bioRxiv 2026.09.20.752967，彼时披露 AnewMind 为千亿参数全参后训练模型、AnewDesign 纳米抗体 SPR 单数字 nM 命中率 10.7%），本次 AnewMind 已升级为近 1T 参数稀疏 MoE 架构，但总参数与激活参数配比、基座模型来源及单轮 RL 训练算力卡时均未披露。
- 本工作台推断：官方博客虽披露前瞻 HTRF 每组化学合成约 100 条环肽及 13% 从头设计命中率，但未公开测试靶点蛋白名称、判定命中的定量亲和力截断阈值（如 Kd 或 IC50 具体纳摩尔标准）及细胞跨膜渗透率与蛋白酶解稳定性数据，向临床前候选药物转化仍待药代动力学验证。

---

## 原文摘录与一手信源存证

> 在不依赖任何实验结果、直接从头设计（De Novo Design）的条件下，强化学习后的 AnewMind 候选环肽实测命中率达到 13%，高于仅按 mRNA Display 原始信号排序的基线（4%），并逼近“药化专家基于实验结果 + 生信去噪筛选”的效果（14%）。
> — 原文摘录，文字段落 1；证据 `digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d-excerpt-1@2`

> 固定 rollout 窗口会截断大量长尾轨迹，既浪费采样算力，也会造成训练长度分布偏置。为此，团队引入 Partial Rollout 机制：超窗轨迹连同会话与沙盒状态一并挂起，后续从断点原位续跑；再通过控制策略陈旧度（staleness）并配合重要性采样校正，显著提升长轨迹利用率。
> — 原文摘录，文字段落 2；证据 `digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d-excerpt-2@2`

一手材料：

- Training AnewMind on Real Wet-Lab Data: A Closed RL Loop for De Novo Cyclic Peptide Design · Anew Labs · [原站](https://anewbt.com/blog/anewmind-wetlab-rl) · [主体档案：Anew Labs](../entities/companies/Anew%20Labs.md) · [本地原件](../../../raw/4541ab352fc4c4b1fd6b8b0e53a7362d11d58ae9e861a39c348be0879f49eb9a)
  材料版本 `digest-material-4541ab352fc4c4b1fd6b8b0e53a7362d11d58ae9e861a39c348be0879f49eb9a@1`；获取方式 `http_full_text`。
  > Figure 1 | Wet-lab-driven reinforcement learning loop. — 原文提取
  > Large language models (LLMs) have made rapid gains in math and code for a simple reason: compilers and proof checkers return cheap, deterministic pass/fail feedback, letting RL scale through massive trial and error. — 原文提取
- AnewDDE: An Agentic Drug Discovery Engine for Biomolecular Interaction Modelling and Closed-Loop Design (bioRxiv 2026.09.20.752967) · Anew Labs Team, Kai Liu (bioRxiv) · [原站](https://www.biorxiv.org/content/10.64898/2026.09.20.752967v1) · [主体档案：Anew Labs](../entities/companies/Anew%20Labs.md) · [本地原件](../../../raw/cf7fb3db089043493fdc1ce3b4a94500ae6218628ae7a9996f61e2990b73576b)
  材料版本 `digest-material-cf7fb3db089043493fdc1ce3b4a94500ae6218628ae7a9996f61e2990b73576b@1`；获取方式 `http_full_text`。
  > Abstract Accurate modelling of biomolecular interactions is fundamental to drug discovery, yet current artificial intelligence (AI) workflows remain fragmented across structure prediction, affinity estimation, molecular design, and experimental decision-making. — 原文提取
  > Competing Interest Statement The authors have declared no competing interest. — 原文提取

归属与范围：已直接抓取并完整读取 Anew Labs 官方英文技术博客全文（15,063 字符，含 ~10^6 mRNA Display 规模与约 100 条/组前瞻性 HTRF 合成实测口径，并归档 Fig. 5 / Fig. 7 / Fig. 12 三张一手原图至本地 assets），同时交叉核验 AnewDDE bioRxiv 预印本（2026.09.20.752967）与 2026-09 分拆融资治理结构，补齐 Anew Labs 与字节跳动实体档案及分拆/算力供给关系边。

来源缺口：

- `not_disclosed`：Anew Labs 官方技术博客未披露本次环肽筛选与从头设计的具体生物靶点名称、前瞻性 HTRF 湿实验判定阳性的定量亲和力阈值（如 Kd 或 IC50 纳摩尔截断标准）、环肽细胞跨膜渗透率与代谢稳定性数据，以及近 1T 稀疏 MoE 模型 AnewMind 的激活参数量与单轮 RL 算力消耗。 [线索](https://anewbt.com/blog/anewmind-wetlab-rl)

[返回赛道总览](../赛道总览.md#digest-c18b87a973e7fe28) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
