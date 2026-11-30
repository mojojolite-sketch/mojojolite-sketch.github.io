# Nikita Rudin

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：arXiv 作者索引
- 关联账号与官方入口：
  - arXiv（Nikita Rudin）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Rudin%2C+Nikita) · 登记对象 `digest-publisher-8d460fc6a6f990c196defc47` — arXiv 作者索引

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与所属机构：通用人形机器人软件与智能初创公司 Flexion Robotics 联合创始人兼 CEO；此前于苏黎世联邦理工学院机器人系统实验室（[ETH Robotic Systems Lab (RSL)](../labs/ETH%20Robotic%20Systems%20Lab%20%28RSL%29.md)）师从 Marco Hutter 教授获博士学位，并曾任 [NVIDIA](../companies/NVIDIA.md) 研究科学家。
- 核心研究主业：长期深耕足式与人形机器人的大规模 GPU 并行深度强化学习、复杂地形敏捷运动控制与 sim-to-real 迁移，核心参与开源强化学习框架 rsl-rl 以及英伟达 Isaac Gym、Isaac Lab（Orbit）仿真训练平台研发。
- 代表学术贡献：第一作者发表《Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning》（[arXiv:2109.11978](https://arxiv.org/abs/2109.11978)），确立 4096 并行环境、50 Hz 策略 / 200 Hz PD 仿真及超时截断（time-out bootstrapping）运控工程范式，论文详见 [arXiv 作者索引](https://arxiv.org/search/?searchtype=author&query=Rudin%2C+Nikita)。
<!-- curated-profile:end -->

## 1. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Sutton & Barto 全书 PDF（RLbook2020.pdf，548 页）及 Schulman et al. (arXiv:1707.06347) 完整 PDF 本轮未直采入库；第 3 章、§17.3 与 PPO Table 3 超参已通过官网主页、arXiv 摘要页及网页检索交叉核实后生成快照入库，全本 PDF 待按需补采。 [线索](http://incompleteideas.net/book/RLbook2020.pdf)（关联：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)）
- `not_disclosed`：原笔记引用的二级中文博客（wechat\_robotshub\_ppo\_locomotion\_fundamentals.md）及社区经验值 0.995 未披露可直查的一手实验消融表。（关联：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)）

- [《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)：本导读以 Richard S. Sutton & Andrew G. Barto《Reinforcement Learning: An Introduction》(2nd ed., Ch. 3)、John Schulman et al. (arXiv:1707.06347) 与 Nikita Rudin et al. (arXiv:2109.11978) 为一手核心出处；Robotics\_Notebooks (ImChong) 的 mdp.md 与 embodied-rl-minimal-closed-loop.md 作为结构整理与触发线索。

## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Markov Decision Process (MDP) — 强化学习数学…》（1 条）

关联文章：[《Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环》](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)

- MDP强化学习5步

> 导读核心结论：触发材料为 ImChong 维护的开源教学笔记 Robotics\_Notebooks（wiki/formalizations/mdp.md 与 wiki/concepts/embodied-rl-minimal-closed-loop.md，无商业路演利益冲突）。本工作台穿透至 Richard S. Sutton & Andrew G. Barto 标准教材 Chapter 3（incompleteideas.net）、John Schulman et al. PPO 论文（…


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md)

2026-11-07 · 来源：Richard S. Sutton & Andrew G. Barto · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Markov%20Decision%20Process%20%28MDP%29%20%E2%80%94%20%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0%E6%95%B0%E5%AD%A6%E5%BB%BA%E6%A8%A1%E4%B8%8E%E5%85%B7%E8%BA%AB%E8%BF%90%E6%8E%A7%E4%BA%94%E6%AD%A5%E9%97%AD%E7%8E%AF.md) · [微信原件](../../../../raw/770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c) · 固定版本 `digest-material-770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c@1`

> Sutton & Barto 教材（第 3 章）用一个四参数的动力学函数 \$p(s',r\\mid s,a)\\doteq\\Pr\{S\_t=s',R\_t=r\\mid S\_\{t-1\}=s,A\_\{t-1\}=a\}\$ 同时刻画下一状态与奖励，对每个 \$(s,a)\$ 有 \$\\sum\_\{s',r\}p(s',r|s,a)=1\$；由它可导出 \$p(s'|s,a)\$、\$r(s,a)\$、\$r(s,a,s')\$，两种写法等价。

> 50 Hz 下 \$\\gamma=0.99\$ 大约 2 s；200 Hz 下只剩约 0.5 s。运控里随控制频率一起改 \$\\gamma\$，否则策略会「变短视」。

关联一手材料：

- Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning (arXiv:2109.11978)（ETH RSL / NVIDIA）· [原站](https://arxiv.org/abs/2109.11978) · [本地原件](../../../../raw/cf8f9db53a38c202373fee54a3c0d56d747268cfbf25a01f7f20b09de7b604dc) · 版本 `digest-material-cf8f9db53a38c202373fee54a3c0d56d747268cfbf25a01f7f20b09de7b604dc@1`
  > In this work, we present and study a training set-up that achieves fast policy generation for real-world robotic tasks by using massive parallelism on a single workstation GPU. — 原文提取


## 4. 关联实体网络（Verified Entity Ontology）

- → Flexion Robotics · 创立 · Co-Founder & CEO（rule_verified/verified）
- → Flexion Robotics · 任职 / 隶属 · Co-Founder & CEO（rule_verified/verified）
- → [NVIDIA](../companies/NVIDIA.md) · 任职 / 隶属 · Research Scientist（曾任） [已离任/曾任]（rule_verified/verified）
- → [ETH Robotic Systems Lab (RSL)](../labs/ETH%20Robotic%20Systems%20Lab%20%28RSL%29.md) · 任职 / 隶属 · Ph.D. graduate（曾任） [已离任/曾任]（rule_verified/verified）
