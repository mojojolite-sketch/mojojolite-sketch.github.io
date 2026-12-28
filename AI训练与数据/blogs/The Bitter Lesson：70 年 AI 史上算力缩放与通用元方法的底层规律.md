---
title: "The Bitter Lesson：70 年 AI 史上算力缩放与通用元方法的底层规律"
type: blog_digest
sector: "AI训练与数据"
source: "Rich Sutton · incompleteideas.net"
published_at: "2019-03-13"
raw_sha256: "00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613"
material_version: "digest-material-00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613@1"
origin_url: "http://www.incompleteideas.net/IncIdeas/BitterLesson.html"
trigger_source: "Richard S. Sutton"
trigger_url: "http://www.incompleteideas.net/IncIdeas/BitterLesson.html"
trigger_title: "The Bitter Lesson"
user_comments: "作为 Convexity to Model Scaling（押注 AI 放大器、放弃易被算力/搜索绕过的 AI 瓶颈）与 Harness Decay 的底层元法则"
status: "processed"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.7272
doc_kind: "research"
research_lens: "framework_bio"
origin_domain: "other"
---

<a id="digest-00fcfbb531028621"></a>
# The Bitter Lesson：70 年 AI 史上算力缩放与通用元方法的底层规律

2019-03-13 · Rich Sutton · incompleteideas.net · 已整理

[本地原件归档](../../../raw/00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613) · 固定材料版本 `digest-material-00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613@1` · [一手原站](http://www.incompleteideas.net/IncIdeas/BitterLesson.html)

> [!IMPORTANT]
> 用户关注点（TG）：作为 Convexity to Model Scaling（押注 AI 放大器、放弃易被算力/搜索绕过的 AI 瓶颈）与 Harness Decay 的底层元法则

## 观点

- 观点：==70 年 AI 史中借力算力持续缩放的通用方法长期大幅胜出==；手工编码人类先验短期提效，长期触顶并阻碍突破。
- 定义：==《The Bitter Lesson》是 Richard S. Sutton 2019 年方法论随笔==，归纳可随算力无限扩展的两类元方法：search 与 learning。
- 背景与归属：Richard S. Sutton（University of Alberta / Amii），incompleteideas.net（2019-03-13）。

## 命题界定、主旨定义与操作框架

Sutton 瞄准一个反复重演的研发错觉：研究者常把可用算力视为常量，试图把「自己以为的人类思维方式」直接写进系统，以此换取短期指标提升；一旦算力成本按摩尔定律指数级下降，大规模算力很快压倒精巧人工先验。两者在逻辑上无绝对互斥（现实研发中却会争抢精力、诱发路径依赖），且人工规则会把系统复杂化，削弱其吸收通用算力缩放的能力。

原文总结出四步历史循环：

- 1）研究者倾向把人类知识写进智能体。
- 2）短期内确实提效，且带来极强的智力成就感。
- 3）拉长周期后陷入平台期，反而阻塞下一阶段进展。
- 4）突破最终来自靠搜索与学习大规模吃进算力的相反路径；因击碎了备受偏爱的人类中心路线，结果常带「苦涩感」且被学界消化不彻底。

## 四个领域的 70 年历史实证

| 领域 | 早期人类知识路线 | 转折节点与通用算力方法 | 长期结果 |
| --- | --- | --- | --- |
| 计算机象棋 | 依赖人类棋理与特殊结构剪枝 | 大规模深度搜索 + 专用软硬件（1997 击败 Kasparov） | 简单暴力搜索大幅压倒人类结构路线 |
| 计算机围棋 | 投入巨量精力用棋盘特性规避搜索 | 大规模搜索 + 自博弈学习价值函数（滞后象棋约 20 年） | 早期人工启发式全部无关紧要甚至成累赘 |
| 语音识别与 NLP | 1970 年代 DARPA 竞赛：词法/音素/声道先验 | HMM 统计计算 → 深度学习 + 海量语料训练 | 统计与算力主导整个 NLP，大幅降低人类知识依赖 |
| 计算机视觉 | 边缘检测、广义圆柱体、SIFT 手工特征 | 深度神经网络（仅保留卷积与少量不变性） | 手工特征被全面抛弃，性能大幅跃迁 |

- 关键对比：象棋突破靠搜索、较少依赖学习；围棋突破证明自博弈学习价值函数同样能撬动巨量算力 → ==search（搜索）与 learning（学习）构成吃进算力红利的两大通用支柱==。
- 心理学阻力：1997 年象棋学界并不服气，辩称「暴力搜索不通用，也不是人类下棋方式」；同一心理惯性在围棋、语音、视觉一再复发。

## 元方法原则与工作台 Convexity / Harness Decay 映射

Sutton 提出两条操作原则：其一，专注可随算力大幅增长继续缩放的通用方法（search 与 learning）；其二，承认外部世界与心智内容极其庞杂且不可穷举——不要手工把「空间、物体、多智能体、对称性」的简化假设硬编码进模型，转而构建能够自行发现这些近似结构的元方法（“AI agents that can discover like we can, not which contain what we have discovered”）。

回应用户关注点——作为 Convexity to Model Scaling 与 Harness Decay 的底层元法则：

- Convexity to Model Scaling（模型缩放凸性）：在评估系统或产品层时，优先押注随基础模型算力与搜索能力上升而自然放大的组件（验证反馈回路、真实任务分布、可验证环境与高质量偏好数据），警惕把精力压在很快会被更强模型/更大搜索直接绕过的手工技巧瓶颈上。
- Harness Decay（脚手架衰减）：当下为弥补模型短板叠满的复杂 prompt 规则、硬编码路由与特例补丁，直接对应 Sutton 警示的「短期提效、长期复杂化并阻碍通用方法接入」；模型代际跃升后，厚重人工脚手架不仅边际收益归零，还常成为拖慢迁移的负资产。

## 交叉核查与口径边界

- 本工作台推断：原文写于 2019 年，未涉及当下大语言模型与智能体落地中的现实约束——在安全合规、确定性财务/代码接口与不可逆外部操作边界上，最小化确定性护栏（Code-as-Policy 校验门禁）属控制灾难性尾风险的必要边界（与算力缩放并行互补）；The Bitter Lesson 指向的是「认知表征与决策搜索」不要写死人工启发式。

---

## 原文摘录与一手信源存证

> and it is instructive to review some of the most prominent.
> — 原文摘录，文字段落 1；证据 `digest-material-00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613-excerpt-1@2`

> play a big role in the 1997 program that first beat a world champion).
> — 原文摘录，文字段落 2；证据 `digest-material-00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613-excerpt-2@2`

> certain kinds of invariances, and perform much better.
> — 原文摘录，文字段落 3；证据 `digest-material-00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613-excerpt-3@2`

一手材料：

- The Bitter Lesson · Richard S. Sutton · [原站](http://www.incompleteideas.net/IncIdeas/BitterLesson.html) · [主体档案：Richard S. Sutton](../entities/people/Richard%20S.%20Sutton.md) · [本地原件](../../../raw/00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613)
  材料版本 `digest-material-00fcfbb531028621d0b24da8d77f05741496be587349a614c5fe7831ffee1613@2`；获取方式 `http_full_text`。
  > and it is instructive to review some of the most prominent. — 原文提取
  > play a big role in the 1997 program that first beat a world champion). — 原文提取

归属与范围：《The Bitter Lesson》构成两项框架的直接历史公理：1）Convexity to Model Scaling 对应只投资随 search 与 learning 算力上升自动增值的元层（环境、奖励、验证数据），避开试图取代搜索的短期领域先验；2）Harness Decay 解释了为弥补当前模型缺陷而堆砌的厚重提示词补丁与手工状态机为何会在下一代算力跃升时快速贬值并增加迁移阻力。

[返回赛道总览](../赛道总览.md#digest-00fcfbb531028621) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
