# MIT HAN Lab

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：arXiv 仅作学术分发通道，代码与模型产出归属 MIT HAN Lab
- 关联账号与官方入口：
  - github（MIT HAN Lab (GitHub)）：[账号主页](https://github.com/mit-han-lab) · 登记对象 `digest-publisher-633b661f2a7a1e2ecfbcdfc8` — arXiv 仅作学术分发通道，代码与模型产出归属 MIT HAN Lab

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [具身智能后训练物理仿真基建：光轮 RoboFinals、PEAR 与 Real2Sim2Real 实证](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E8%BF%9B%E5%85%A5%E5%90%8E%E8%AE%AD%E7%BB%83%E6%97%B6%E4%BB%A3%EF%BC%8C%E8%B0%81%E6%9D%A5%E4%B8%BA%E6%A8%A1%E5%9E%8B%E5%BB%BA%E9%80%A0%E7%89%A9%E7%90%86%E4%B8%96%E7%95%8C%EF%BC%9F.md)

2026-12-05 · 来源：Lightwheel (光轮智能) · RoboFinals RL-Env / Kyle Vedder / MIT PEAR / Google · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E8%BF%9B%E5%85%A5%E5%90%8E%E8%AE%AD%E7%BB%83%E6%97%B6%E4%BB%A3%EF%BC%8C%E8%B0%81%E6%9D%A5%E4%B8%BA%E6%A8%A1%E5%9E%8B%E5%BB%BA%E9%80%A0%E7%89%A9%E7%90%86%E4%B8%96%E7%95%8C%EF%BC%9F.md) · [微信原件](../../../../raw/c7c88792633dcddf5d61c1cb2fac2dbb55a90631fa3a8b56c725ea57430d57a9) · 固定版本 `digest-material-c7c88792633dcddf5d61c1cb2fac2dbb55a90631fa3a8b56c725ea57430d57a9@1`

> 11 月底，前Physical Intelligence 强化学习研究员、宾夕法尼亚大学计算机科学博士Kyle Vedder 在一篇题为《The End of Robot Learning and The Last Research Agenda》的 blog 中抛出了一个判断。如何让强化学习在机器人领域真正奏效，将是机器人学习的最后一项研究议程，而他最看好的技术路线，是“Real2Sim2Real”。

> 过去两年，具身智能行业聊得最多的数据是遥操和 Ego。每次讨论落到仿真上，话题往往很快就会收束到一个老问题。Sim2Real gap 太大，仿真里训出来的策略，放到真机上到底能不能用？

关联一手材料：

- Training Reasoning Models in Simulation to Natively Use Real Robots (PEAR)（MIT HAN Lab）· [原站](https://arxiv.org/html/2611.18562v1) · [本地原件](../../../../raw/2a2e729ed9caa15afc03957e2e3871602e69e2761b75e89c62e00097cf16bb4c) · 版本 `digest-material-2a2e729ed9caa15afc03957e2e3871602e69e2761b75e89c62e00097cf16bb4c@2`
  > Robot-use agents (RUAs) have emerged as a promising approach to general-purpose robot control. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：光轮智能官方 RoboFinals RL-Env 发布稿未公开 RL 训练环境库总任务数量（仅评测侧 RoboFinals-100 明确包含 100 项任务），未披露超 8 分钟汽车维修长程环境的真实机器人迁移成功率与测试分母，也未披露单机并行吞吐 FPS、训练算力消耗或 RL-Env 单独商业营收口径。 [线索](https://lightwheel.ai/robofinals-rl-env)（关联：[《具身智能后训练物理仿真基建：光轮 RoboFinals、PEAR 与 Real2Sim2Real 实证》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E8%BF%9B%E5%85%A5%E5%90%8E%E8%AE%AD%E7%BB%83%E6%97%B6%E4%BB%A3%EF%BC%8C%E8%B0%81%E6%9D%A5%E4%B8%BA%E6%A8%A1%E5%9E%8B%E5%BB%BA%E9%80%A0%E7%89%A9%E7%90%86%E4%B8%96%E7%95%8C%EF%BC%9F.md)）
- `unavailable`：关于 Physical Intelligence 真机在线强化学习论文 RLT 披露采集 5 分钟关键阶段有效数据含环境重置需约 40 分钟总实验时间的引述，本次核验访问 pi.website 触发 HTTP 429 速率限制阻断，未能取回一手原文核对实验条件与样本边界。 [线索](https://www.pi.website/)（关联：[《具身智能后训练物理仿真基建：光轮 RoboFinals、PEAR 与 Real2Sim2Real 实证》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E8%BF%9B%E5%85%A5%E5%90%8E%E8%AE%AD%E7%BB%83%E6%97%B6%E4%BB%A3%EF%BC%8C%E8%B0%81%E6%9D%A5%E4%B8%BA%E6%A8%A1%E5%9E%8B%E5%BB%BA%E9%80%A0%E7%89%A9%E7%90%86%E4%B8%96%E7%95%8C%EF%BC%9F.md)）

- [《具身智能后训练物理仿真基建：光轮 RoboFinals、PEAR 与 Real2Sim2Real 实证》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E8%BF%9B%E5%85%A5%E5%90%8E%E8%AE%AD%E7%BB%83%E6%97%B6%E4%BB%A3%EF%BC%8C%E8%B0%81%E6%9D%A5%E4%B8%BA%E6%A8%A1%E5%9E%8B%E5%BB%BA%E9%80%A0%E7%89%A9%E7%90%86%E4%B8%96%E7%95%8C%EF%BC%9F.md)：已穿透核验光轮智能 RoboFinals RL-Env 官方发布、光轮与 NVIDIA 联合工业 AI 架构稿、Kyle Vedder 博客、Google Developers Blog (Gemini 4 Argon)、MIT HAN Lab PEAR (arXiv:2611.18562v1)、Foresight Residual RL (arXiv:2607.16506) 与 Ultimate3D (arXiv:2507.08513)；RLT 论文原站触发 HTTP 429 限流及光轮 RL-Env 任务总量/真机测试分母未公开，已显式登记为 unavailable / not\_disclosed 缺口。
