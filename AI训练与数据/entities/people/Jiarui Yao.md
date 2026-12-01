# Jiarui Yao

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Jiarui Yao）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Yao%2C+Jiarui) · 登记对象 `digest-publisher-eaeb385d7554d34778c396bf`

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术隶属与师承：伊利诺伊大学厄巴纳-香槟分校（UIUC）计算机科学系在读博士生，师从 Tong Zhang（张潼）教授，研究方向涵盖强化学习、大语言模型推理与自主视觉智能体，论文索引见 [arXiv](https://arxiv.org/search/?searchtype=author&query=Yao%2C+Jiarui)。
- 代表成果与研究贡献：2026-11-20 与 Mark Zhao、Pengcheng Wang、Rui Yang、Tong Zhang、Huan Zhang 及 Georgia Tech、Northwestern University 合作者共同发表论文《AutoPILOT: A Visual Agent Harness for Real-Time Gameplay》（[arXiv:2611.28202v2](https://arxiv.org/abs/2611.28202v2)，项目主页 [autopilot-harness.github.io](https://autopilot-harness.github.io/)），提出面向实时环境的开环宏与无网沙箱闭环 Python 控制器架构，并构建 120 款游戏组成的双时钟基准 AFK-Bench。其本科毕业院校及产业界实习任职记录公开资料未披露。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → UIUC · 任职 / 隶属 · PhD Student (Computer Science)（rule_verified/verified）
- → [Tong Zhang](../people/Tong%20Zhang.md) · 合作 / 联合研发 · research\_collaboration [2026-11-20..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [AutoPILOT: A Visual Agent Harness for Real-Time Gameplay](../../blogs/AutoPILOT_%20A%20Visual%20Agent%20Harness%20for%20Real-Time%20Gameplay.md)

2026-11-20 · 来源：UIUC & Georgia Tech (Huan Zhang / Tong Zhang Lab) · arXiv:2611.28202v2 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/AutoPILOT_%20A%20Visual%20Agent%20Harness%20for%20Real-Time%20Gameplay.md) · [微信原件](../../../../raw/001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca) · 固定版本 `digest-material-001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca@1`

> Multimodal foundation models can play video games well when the game waits for them, but often fail when it keeps running.

关联一手材料：

- AutoPILOT: A Visual Agent Harness for Real-Time Gameplay（Tong Zhang）· [原站](https://arxiv.org/abs/2611.28202v2) · [本地原件](../../../../raw/001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca) · 版本 `digest-material-001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca@1`
  > Multimodal foundation models can play video games well when the game waits for them, but often fail when it keeps running. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文项目主页已上线但正文未提供可直接拉取的开源代码库地址，且主表除 GPT-6.1 Sol 跑满 3 个随机种子（360 局）外，Claude Opus 5.5、Qwen4-Max、DeepSeek-V4.1-Flash、GLM-5.3-Flash 与 Hy4-flash 均为节省成本仅评测 1 个种子（1 episode/task）。 [线索](https://arxiv.org/abs/2611.28202v2)（关联：[《AutoPILOT: A Visual Agent Harness for Real-Time Gameplay》](../../blogs/AutoPILOT_%20A%20Visual%20Agent%20Harness%20for%20Real-Time%20Gameplay.md)）
- `pending_verification`：闭环控制器依赖模型编写基于像素颜色/连通域等启发式 Python 代码，在 2D 浏览器游戏表现突出但面对纹理杂乱的 3D 场景尚待验证；此外在敌对实时环境中零重开首局即胜率仅 11.7%（多数胜利依靠失败重开后的控制器迭代），在不可重开的现实高风险控制中适用性受限。 [线索](https://arxiv.org/abs/2611.28202v2)（关联：[《AutoPILOT: A Visual Agent Harness for Real-Time Gameplay》](../../blogs/AutoPILOT_%20A%20Visual%20Agent%20Harness%20for%20Real-Time%20Gameplay.md)）

- [《AutoPILOT: A Visual Agent Harness for Real-Time Gameplay》](../../blogs/AutoPILOT_%20A%20Visual%20Agent%20Harness%20for%20Real-Time%20Gameplay.md)：UIUC 与 Georgia Tech 团队在 arXiv:2611.28202v2 指出多模态大模型在「等待模型思考的暂停环境」与「时钟持续推进的实时环境」之间存在巨大落差，症结在于现有视觉脚手架（如 VISTA）每次模型调用至多输出一个动作，既造成动作按模型延迟（GPT-6.1 Sol 中位 6.1 秒）陈旧失效，又耗尽调用预算。团队提出无训练脚手架 AutoPILOT，在保留 VISTA 视觉检查与记忆工具之上新增两类时序委派工具——开环宏（run\_macro）与沙箱闭环 Python 屏幕控制器（python run(api)，约 0.4 秒/步直接读屏决策），并配合 6 类唤醒事件安全交还控制权；同时构建含 120 款网页游戏、按 60 秒无操作探针三分为「敌对实时 / 良性实时 / 回合制」且支持实时与暂停双时钟对照的 AFK-Bench。实验表明，在相同预算（100 次调用 / 2,000 秒 / 2,000 步）下，GPT-6.1 Sol 配合 AutoPILOT 在 AFK-Bench 实时成功率达 68.6%（VISTA 仅 38.3%），在 GameWorld 实时保持 80.0%（VISTA 从暂停 84.1% 骤降至 42.9%），增益跨闭源与开源模型（DeepSeek-V4.1-Flash、GLM-5.3-Flash、Hy4-flash）成立，并以 VISTA 五分之一的 API 成本达成相同最终胜率。
