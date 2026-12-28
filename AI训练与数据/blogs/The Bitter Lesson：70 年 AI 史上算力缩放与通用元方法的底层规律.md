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

- 观点：==70 年 AI 史中吃进算力红利的通用方法长期大幅胜出==，手工编码人类先验短期提效，拉长周期触顶并阻塞突破。
- 定义：《The Bitter Lesson》是 Richard S. Sutton 2019 年随笔，归纳可随算力扩展的两类元方法：search 与 learning。
- 背景与归属：Richard S. Sutton（University of Alberta / Amii），incompleteideas.net（2019-03-13）。

## 短期先验救场诱发路径依赖，算力降价反噬人工规则

Sutton 点破一个反复重演的研发错觉：研究者常把可用算力视作常量，急于把「自己以为的人类思维方式」写进系统换取短期指标。摩尔定律推动算力成本指数级下落，大规模算力很快碾压精巧人工先验。两类路线逻辑上无绝对互斥，现实研发却会争抢精力并诱发路径依赖。人工规则还会叠高系统复杂度，削弱吸收通用算力缩放的能力。

历史循环按四步反复上演：

- 1）研究者倾向把人类知识写进智能体。
- 2）短期指标果真上升，同时带来极强智力成就感。
- 3）周期拉长后进入平台期，反过来卡死下一阶段进展。
- 4）突破最终来自靠搜索与学习大规模吃进算力的相反路径 → 击碎人类中心路线后常带「苦涩感」，学界往往消化不彻底。

## 四领域七十年复盘，搜索与学习轮流击穿先验

四个标志性领域的历史轨迹高度一致，通用算力路线逐一接管主场：

| 领域 | 早期人类知识路线 | 转折节点与通用算力方法 | 长期结果 |
| --- | --- | --- | --- |
| 计算机象棋 | 依赖人类棋理与特殊结构剪枝 | 大规模深度搜索 + 专用软硬件（1997 击败 Kasparov） | 简单暴力搜索大幅压倒人类结构路线 |
| 计算机围棋 | 投入巨量精力用棋盘特性规避搜索 | 大规模搜索 + 自博弈学习价值函数（滞后象棋约 20 年） | 早期人工启发式全部无关紧要甚至成累赘 |
| 语音识别与 NLP | 1970 年代 DARPA 竞赛：词法/音素/声道先验 | HMM 统计计算 → 深度学习 + 海量语料训练 | 统计与算力主导整个 NLP，大幅降低人类知识依赖 |
| 计算机视觉 | 边缘检测、广义圆柱体、SIFT 手工特征 | 深度神经网络（仅保留卷积与少量不变性） | 手工特征被全面抛弃，性能大幅跃迁 |

- 双支柱分工：象棋突破依赖搜索、较少依靠学习。围棋突破证实自博弈学习价值函数同样能撬动巨量算力 → ==search（搜索）与 learning（学习）构成吃进算力红利的两大通用支柱==。
- 心理惯性：1997 年象棋界不服，辩称暴力搜索不通用且偏离人类下棋方式。这套抗拒话术在围棋、语音、视觉一再重演。

## 硬编码结构难敌发现元方法，厚脚手架终成负资产

Sutton 归纳两条操作准则。第一，专注随算力增长持续缩放的通用方法（search 与 learning）。第二，承认外部世界与心智内容庞杂难穷举。设计者应放弃手工硬编码「空间、物体、多智能体、对称性」的简化假设，改建能够自主发现近似结构的元方法（“AI agents that can discover like we can, not which contain what we have discovered”）。

回应用户关注的底层元法则映射：

- Convexity to Model Scaling（模型缩放凸性）：评估系统或产品层时，优先押注随基础模型算力与搜索能力上升自然放大的组件（验证反馈循环、真实任务分布、可验证环境、高质量偏好数据）。警惕将筹码压在易被更强模型或更大搜索直接绕过的手工技巧瓶颈。
- Harness Decay（脚手架衰减）：为填补模型短板而堆叠的复杂 prompt 规则、硬编码路由与特例补丁，恰对应 Sutton 警示的「短期提效、长期复杂化并阻碍通用方法接入」。模型代际跃升后，厚重人工脚手架边际收益归零，常转为拖慢迁移的负资产。

## 交叉核查与口径边界

- 本工作台推断：原文成稿于 2019 年，未覆及当下大模型与智能体落地的硬约束。在安全合规、确定性财务/代码接口与不可逆外部操作边界上，最小化确定性护栏（Code-as-Policy 校验门禁）用于封住灾难性尾风险，与算力缩放并行互补。The Bitter Lesson 约束的对象限于「认知表征与决策搜索」，提示别写死人工启发式。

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
