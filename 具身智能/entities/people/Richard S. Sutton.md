# Richard S. Sutton

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：个人学者主页（University of Alberta / Amii）
- 关联账号与官方入口：
  - Personal Site（Richard S. Sutton）：[机构／作者主页](http://incompleteideas.net/) · 登记对象 `digest-publisher-6cd5caefadbe6c4f2399ed22` — 个人学者主页（University of Alberta / Amii）

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与所属机构：加拿大阿尔伯塔大学（University of Alberta）计算科学教授及强化学习与人工智能实验室（RLAI Lab）创始人，加拿大阿尔伯塔机器智能研究院（Amii）首席科学顾问兼会士，2024 年 ACM A.M. 图灵奖得主（因奠定现代计算强化学习理论与算法基石，与 Andrew G. Barto 共同获奖）。
- 核心研究主业：开创时序差分（TD）学习、Dyna 规划与学习统一架构及策略梯度方法，并提出强调算力与通用搜索方法长期胜出的《The Bitter Lesson》。
- 代表著作与入口：与 Andrew G. Barto 合著强化学习标准教材《Reinforcement Learning: An Introduction》（[教材主页](http://incompleteideas.net/book/the-book-2nd.html)），完整论文与思想文集见 [个人学术主页](http://incompleteideas.net/)。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → University of Alberta · 任职 / 隶属 · Professor of Computing Science（rule_verified/verified）
- → Amii (Alberta Machine Intelligence Institute) · 任职 / 隶属 · Chief Scientific Advisor & Fellow（rule_verified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Markov Decision Process (MDP) — 强化学习数学…》（1 条）

关联文章：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)

- MDP强化学习5步

> 导读核心结论：MDP 与具身强化学习五步闭环是什么（核心定义）：将马尔可夫决策过程（Markov Decision Process, MDP）数学五元组 \$(S, A, P, R, \\gamma)\$ 映射为四足与人形机器人可执行训练流程的工程建模框架，通过对齐智能体—环境边界、控制频率耦合的有效视野 \$1/(1-\\gamma)\$ 以及超时截断自举，解决理论公式与仿真/真机控制接口脱节导致的训练失效问题。


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)

2026-11-07 · 来源：Richard S. Sutton & Andrew G. Barto · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md) · [微信原件](../../../../raw/770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c) · 固定版本 `digest-material-770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c@1`

> Sutton & Barto 教材（第 3 章）用一个四参数的动力学函数 \$p(s',r\\mid s,a)\\doteq\\Pr\{S\_t=s',R\_t=r\\mid S\_\{t-1\}=s,A\_\{t-1\}=a\}\$ 同时刻画下一状态与奖励，对每个 \$(s,a)\$ 有 \$\\sum\_\{s',r\}p(s',r|s,a)=1\$；由它可导出 \$p(s'|s,a)\$、\$r(s,a)\$、\$r(s,a,s')\$，两种写法等价。

> 50 Hz 下 \$\\gamma=0.99\$ 大约 2 s；200 Hz 下只剩约 0.5 s。运控里随控制频率一起改 \$\\gamma\$，否则策略会「变短视」。

关联一手材料：

- Reinforcement Learning: An Introduction (2nd ed., Ch. 3 Finite MDPs)（Richard S. Sutton & Andrew G. Barto）· [原站](http://incompleteideas.net/book/the-book-2nd.html) · [本地原件](../../../../raw/5569c63e1d51d2a0588587e1ec3fbc8d54d73200e9d72ed83ed5b11b22304941) · 版本 `digest-material-5569c63e1d51d2a0588587e1ec3fbc8d54d73200e9d72ed83ed5b11b22304941@1`
  > sources cited in the book (Many thanks to Daniel Plop!) — 原文提取


## 4. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Sutton & Barto 全书 PDF（RLbook2020.pdf，548 页）及 Schulman et al. (arXiv:1707.06347) 完整 PDF 本轮未直采入库；第 3 章、§17.3 与 PPO Table 3 超参已通过官网主页、arXiv 摘要页及网页检索交叉核实后生成快照入库，全本 PDF 待按需补采。 [线索](http://incompleteideas.net/book/RLbook2020.pdf)（关联：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)）
- `not_disclosed`：原笔记引用的二级中文博客（wechat\_robotshub\_ppo\_locomotion\_fundamentals.md）及社区经验值 0.995 未披露可直查的一手实验消融表。（关联：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)）

- [《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)：本导读以 Richard S. Sutton & Andrew G. Barto《Reinforcement Learning: An Introduction》(2nd ed., Ch. 3)、John Schulman et al. (arXiv:1707.06347) 与 Nikita Rudin et al. (arXiv:2109.11978) 为一手核心出处；Robotics\_Notebooks (ImChong) 的 mdp.md 与 embodied-rl-minimal-closed-loop.md 作为结构整理与触发线索。
