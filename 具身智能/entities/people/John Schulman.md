# John Schulman

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：arXiv 作者索引
- 关联账号与官方入口：
  - arXiv（John Schulman）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Schulman%2C+John) · 登记对象 `digest-publisher-77f3aa79073f75a2a7aca14f` — arXiv 作者索引

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与职业轨迹：John Schulman 博士毕业于 UC Berkeley（师从 Pieter Abbeel），2015 年 12 月联合创立 OpenAI；2024 年 8 月离职加入 Anthropic 对齐科学团队；2025 年初联合前 OpenAI CTO Mira Murati 创立 Thinking Machines Lab 并出任首席科学家。
- 核心科研贡献：在 OpenAI 期间主导提出信赖域策略优化（TRPO）与近端策略优化（PPO，arXiv:1707.06347）算法，奠定现代大语言模型基于人类反馈强化学习（RLHF）后训练与具身运控优化的基础。
- 最新动向：在 Thinking Machines Lab 推进前沿推理与开放权重模型研发。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Thinking Machines Lab](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Thinking%20Machines%20Lab.md) · 任职 / 隶属 · Chief Scientist（decision1_verified/verified）
- → [OpenAI](../companies/OpenAI.md) · 创立 · Co-founder（decision1_verified/verified）
- → [Thinking Machines Lab](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Thinking%20Machines%20Lab.md) · 创立 · Co-founder（rule_verified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Markov Decision Process (MDP) — 强化学习数学…》（1 条）

关联文章：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)

- MDP强化学习5步

> 导读要点：观点：将物理仿真与策略梯度全驻留单卡 GPU，把四足机器人复杂地形训练从数十小时缩至二十分钟内；极短采样视界须配套超时自举与课程方能收敛。


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)

2026-11-07 · 来源：Richard S. Sutton & Andrew G. Barto · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md) · [微信原件](../../../../raw/770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c) · 固定版本 `digest-material-770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c@1`

> Sutton & Barto 教材（第 3 章）用一个四参数的动力学函数 \$p(s',r\\mid s,a)\\doteq\\Pr\{S\_t=s',R\_t=r\\mid S\_\{t-1\}=s,A\_\{t-1\}=a\}\$ 同时刻画下一状态与奖励，对每个 \$(s,a)\$ 有 \$\\sum\_\{s',r\}p(s',r|s,a)=1\$；由它可导出 \$p(s'|s,a)\$、\$r(s,a)\$、\$r(s,a,s')\$，两种写法等价。

> 50 Hz 下 \$\\gamma=0.99\$ 大约 2 s；200 Hz 下只剩约 0.5 s。运控里随控制频率一起改 \$\\gamma\$，否则策略会「变短视」。

关联一手材料：

- Proximal Policy Optimization Algorithms (arXiv:1707.06347)（OpenAI (Schulman et al.)）· [原站](https://arxiv.org/abs/1707.06347) · [本地原件](../../../../raw/657aa2af5c41bee0c9d9c16a7cff2fb1d247139faa88a91a93ff82f8d51410a7) · 版本 `digest-material-657aa2af5c41bee0c9d9c16a7cff2fb1d247139faa88a91a93ff82f8d51410a7@1`
  > Abstract:We propose a new family of policy gradient methods for reinforcement learning, which alternate between sampling data through interaction with the environment, and optimizing a "surrogate" objective function using stochastic gradient ascent. — 原文提取


## 4. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Sutton & Barto 全书 PDF（RLbook2020.pdf，548 页）及 Schulman et al. (arXiv:1707.06347) 完整 PDF 本轮未直采入库；第 3 章、§17.3 与 PPO Table 3 超参已通过官网主页、arXiv 摘要页及网页检索交叉核实后生成快照入库，全本 PDF 待按需补采。 [线索](http://incompleteideas.net/book/RLbook2020.pdf)（关联：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)）
- `not_disclosed`：原笔记引用的二级中文博客（wechat\_robotshub\_ppo\_locomotion\_fundamentals.md）及社区经验值 0.995 未披露可直查的一手实验消融表。（关联：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)）

- [《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)：本导读以 Richard S. Sutton & Andrew G. Barto《Reinforcement Learning: An Introduction》(2nd ed., Ch. 3)、John Schulman et al. (arXiv:1707.06347) 与 Nikita Rudin et al. (arXiv:2109.11978) 为一手核心出处；Robotics\_Notebooks (ImChong) 的 mdp.md 与 embodied-rl-minimal-closed-loop.md 作为结构整理与触发线索。
