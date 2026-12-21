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
- 观点：Anew Labs 把 3 轮约 10⁶ 条内部 mRNA Display 筛选数据去噪重构为 RL 环境，训练近 1T 参数稀疏 MoE 模型 AnewMind，在零筛选池先验的环肽从头设计中达成 13% 低通量 HTRF 实测命中率，逼近药化专家基于湿实验池挑题水平（14%）。
- 定义：湿实验驱动长程智能体 RL 闭环，指将高噪声多轮生物展示转化为局部突变相对净增益奖励，驱动大模型在确定性缓存工具沙盒中演化出可迁移的物理化学设计策略。
- 背景与归属：字节跳动分拆 AI 制药公司 Anew Labs 于 2026-12-17 发布一手官方技术博客，展示 AnewMind 与 AnewDDE 闭环能力。

## 操作手册：从百万级高噪展示构建可迁移奖励环境

药物研发缺乏代码编译器式的廉价确定性验证器。高精度低通量 HTRF（均相时间分辨荧光）测定慢且昂贵，而单轮覆盖百万级序列的高通量 mRNA Display 原始读数混杂大量假阳性。团队切入兼顾跨膜性与高选择性、单点突变即可引发构象剧变的环肽，按三步重构 RL 环境：

| 环境构建步骤 | 工程操作做法 | 针对的失真与作弊风险 |
| --- | --- | --- |
| 1. 多轮富集速率提取 | 追踪连续 3 轮筛选间的富集斜率，对高初始丰度但停滞的背景序列及缺乏邻轮支撑的尖峰做不确定性降权 | 剥离测序假阳性与偶发 PCR 扩增噪声 |
| 2. 局部邻域突变构造 | 每次给定已知母本序列，严格限定模型在 1–3 步氨基酸突变窗口内寻找活性提升路径 | 防止模型死记有限阳性集合造成过拟合 |
| 3. 相对母本净增益结算 | 统一用子代得分减去母本得分结算归一化净增益 | 抹平起点基线差异，堵死依托高分模板躺赢的捷径 |

## 确定性工具沙盒与长程断点续跑机制

- 隔离沙盒与同输入缓存：近 1T 参数稀疏 MoE 模型 AnewMind 在云端隔离沙盒内串联推理、工具验证与修正，按需调度 AnewDDE 旗下结构预测与打分器（AnewFold、Protenix v2、OpenDDE、ProteinMPNN、ESMFold2）。工具网关前置共享确定性缓存，保证相同输入严格返回一致结果，从工程层消除重复算力并剥离随机方差，使奖励差异纯粹反映策略改进。
- Partial Rollout 与药化 Skill 内化：单条轨迹常跨越数十次工具调用与数万至十万级 token，硬截断会浪费长轨迹并扭曲长度分布。系统将超窗轨迹连同会话与沙盒状态原位挂起、跨迭代续跑，再按策略版本号结合重要性采样校正陈旧度（staleness）。同时将一线药化经验蒸馏为轻量 Skill 冷启动内化，配合推理节奏辅助奖励抑制漂移与早停。

## 64 项评测、化学偏好迁移与 HTRF 前瞻实证

- 推理缩放与分布右移：在 64 道独立测试任务上，平均评测奖励由近 0 爬升至第 25 步峰值 0.184（第 35 步稳于 0.170），单样本相对净增益中位数由基座 -0.065 跃升至 +0.169。AnewMind 单次采样（Best-of-1）平均奖励 0.152，已超过基座 Best-of-4（0.129）；Best-of-8 达 0.401，高于基座（0.195）两倍。

![Anew Labs 官方图 5：64 项独立测试任务上的推理采样扩展与单样本奖励分布右移](assets/anewmind_wetlab_rl_fig5_scaling.webp)

- 位点去扎堆与多样性保持：基座模型把 22.3% 修改扎堆在 P12 并偏爱大体积芳香族与疏水残基（Y、F、W）。强化学习后回调 P12 与 P5 聚集，转向 P6、P4、P2、P3、P1、P7 多位点协同，大幅削减 Y/F/W 并转向极性与带电残基（N、R、D、Q），形成 P6 富集 N、P12 转 N/D、P4 偏好 R 的局部界面匹配。64 题中每题 8 次采样平均产出 6.92 条不同序列（无单模板坍缩），用满 3 位突变的净增益达 +0.245，明显高于 1–2 位单点修改。

![Anew Labs 官方图 7：强化学习前后环肽位点与残基二维偏好迁移矩阵（RL − Base）](assets/anewmind_wetlab_rl_fig7_pos_res.webp)

- 35 分钟时限沙盒的三类自主排障案例：
  - 定量推翻直觉：并行采样 Protenix v2 与 AnewFold 各 5 个二硫键闭合构象锁定 P6/P12 错配点，经 5 次 ProteinMPNN 复测确认双天冬酰胺（N）平均 NLL 由组氨酸初猜的 2.23 降至 2.07，改选双 N 获 +0.87 净增益。
  - 多构象分歧对冲：两款折叠模型对 P6 界面分别给出碱性邻域与芳香族口袋预测时，模型加跑 OpenDDE 交叉核验，在 P6 置入兼容双界面的极性 N 并于 P9 填充共识疏水口袋，获 +0.56 净增益。
  - 几何脚本排雷重采：自写几何脚本检出 Protenix v2 初解两成环半胱氨酸间距 14.84 Å（二硫键断裂开链假象）并剔除；面对 OpenDDE 仍开链与 AnewFold 成环的分歧，主动切换随机种子重跑 Protenix v2 找回 1.90 Å 闭合共识构象（ipTM 由 0.660 升至 0.961），指导 P6/P12 改造获 +1.22 净增益。

| 验证维度与实验分组 | 任务形态与起点条件 | 样本规模与评测协议 | 实测命中率与对照 |
| --- | --- | --- | --- |
| 跨轮盲测外推（第 3 轮至终轮） | 由第 3 轮序列预测终轮高活性序列 | 1–8 次采样预算（随机基线 0.7%） | Best-of-1：8.0% 对基座 4.5%；Best-of-8：32.0% 对基座 16.0% |
| 前瞻 HTRF：原始展示排序 | 从已筛湿实验池按表观富集速度挑选 | 化学合成并实测约 100 条环肽 | 命中率 4%（受测序假阳性拖累） |
| 前瞻 HTRF：专家 + 生信去噪 | 从已筛湿实验池结合生信过滤挑题 | 化学合成并实测约 100 条环肽 | 命中率 14%（依赖现成筛选池） |
| 前瞻 HTRF：AnewMind RL 后 | 零筛选池先验，随机起点从头设计 | 化学合成并实测约 100 条环肽 | 命中率 13%（逼近专家挑题） |

![Anew Labs 官方图 12：前瞻性低通量 HTRF 湿实验三组命中率对比（4% vs 14% vs 13%）](assets/anewmind_wetlab_rl_fig12_htrf.webp)

## 口径边界与待核查缺口

- 架构演进核查：对照 2026-09-25 AnewDDE 预印本（bioRxiv 2026.09.20.752967，当时披露 AnewMind 为千亿全参后训练、纳米抗体 SPR 单数字 nM 命中率 10.7%），本次已升级为近 1T 稀疏 MoE，但总参数与激活参数配比、基座来源及单轮 RL 算力卡时均未披露。
- 转化边界（本工作台推断）：博客未公开前瞻 HTRF 靶点蛋白名称、定量亲和力截断阈值（Kd 或 IC50 具体纳摩尔标准）、细胞跨膜渗透率及蛋白酶解稳定性数据，向临床前候选推进仍需完整药代动力学验证。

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
