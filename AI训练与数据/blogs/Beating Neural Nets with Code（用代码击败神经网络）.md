---
title: "Beating Neural Nets with Code（用代码击败神经网络）"
type: blog_digest
sector: "AI训练与数据"
source: "Jiayi Weng 个人博客（n+e's blog）"
published_at: "2026-12-24"
raw_sha256: "6036a960695396966be43234a5b43e41d78d54ad1f3d12fb9cff493e3c67d7f5"
material_version: "digest-material-6036a960695396966be43234a5b43e41d78d54ad1f3d12fb9cff493e3c67d7f5@1"
origin_url: "https://trinkle23897.github.io/beating-neural-nets/"
trigger_source: "AI寒武纪"
trigger_url: "https://mp.weixin.qq.com/s/WYo7nBa1Ax7sNnhCiOUkaA"
trigger_title: "刚刚，OpenAI翁家翌用6.3 Astra手搓纯代码智能体打败神经网络，震惊瘫坐"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.6209
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
---

<a id="digest-6036a96069539696"></a>
# Beating Neural Nets with Code（用代码击败神经网络）

2026-12-24 · Jiayi Weng 个人博客（n+e's blog） · 有来源缺口

[本地原件归档](../../../raw/6036a960695396966be43234a5b43e41d78d54ad1f3d12fb9cff493e3c67d7f5) · 固定材料版本 `digest-material-6036a960695396966be43234a5b43e41d78d54ad1f3d12fb9cff493e3c67d7f5@1` · [一手原站](https://trinkle23897.github.io/beating-neural-nets/) · [触发线索（AI寒武纪）](https://mp.weixin.qq.com/s/WYo7nBa1Ax7sNnhCiOUkaA)

## 观点

- 观点：6.3 Astra 在无神经网络与无梯度下降条件下生成纯代码策略，==ImageNet-1K Top-1 达 66.0%（领先 AlexNet 9.5 个百分点）==，并在 19×19 围棋自对弈与部分控制任务上超过经典深度 RL 或直下表现。
- 定义：启发式学习（Heuristic Learning，HL）直接用智能体反馈改写策略代码，替代反向传播更新权重；运行时零 LLM token 调用。
- 背景与归属：Jiayi Weng 个人博客 2026-12-24 发文（n+e's blog），声明为个人研究观点，与雇主项目无关。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_6036a960_fig1.webp)
![触发稿配图](assets/auto_web_6036a960_fig2.webp)
![触发稿配图](assets/auto_web_6036a960_fig3.webp)
![触发稿配图](assets/auto_web_6036a960_fig4.webp)
![触发稿配图](assets/auto_web_6036a960_fig5.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

![Beating Neural Nets with Code（用…：Top-1对比](assets/auto_6036a960_bar.svg)

作者追问一个底层假设：神经网络是 AGI 的必经路径，还是人类智力稀缺下的妥协方案。半年前其在 Learning Beyond Gradients 中曾判断“难以想象智能体手写纯 Python 解决 ImageNet”，半年内制约因素从代码表达能力转向编码智能体水平。

- 替代关系：人类标注百万张图靠梯度下降拟合权重 → ==编码智能体成本指数下降时，可直接搜索离散程序空间==（作者猜想 Scaling 曲线下层对应规则数量阶梯式增长，未来可用首批神经 AGI 构建 Heuristic AGI）。
- 图像分类（ImageNet-1K）：6.2 Astra 与 6.3 Astra 各自独立选中 Fisher Vector + 岭回归（呼应 2012 年竞赛亚军 ISI）；6.3 推理代码仅 237 行 Python，经 9 尺度提取 992 个模式组成 239,072 维向量，并增加 top-25 复核启发式（借助 512 个共现类别得分分辨真伪，如波斯猫前四关联类为安哥拉兔、博美、京巴与仓鼠）。

| 模型（ImageNet-1K，50,000 张验证集） | Top-1 | Top-5 | 权重 (MiB) | H200 单图 p95 |
| --- | --- | --- | --- | --- |
| AlexNet（TorchVision） | 56.5% | 79.1% | 233.09 | 17.38 ms |
| HL（6.2 Astra） | 59.3% | 79.5% | 62.28 | 21.54 ms |
| HL（6.3 Astra） | 66.0% | 83.9% | 62.18 | 20.77 ms |
| ResNet-18（TorchVision） | 69.8% | 89.1% | 44.66 | 20.98 ms |

- 视觉外推边界：同一套 Fisher + 岭回归在四项从零训练任务上仍全面落后 CNN → Fashion-MNIST 93.61% vs 94.77%，Omniglot（20-way 单样本）90.00% vs 93.25%，CamVid（mIoU）45.1 vs 55.2，NYU Depth V2（RMSE）0.83 vs 0.71。
- 游戏与控制（EnvPool 1.4.0）：Atari 57 款与前作对比 53 胜 2 平 2 负，Montezuma's Revenge 均值从 400 升至 389,348（RGB 每帧策略 413,929，Agent57 为 9,352.01），但全 57 款对比 Agent57 为 19 胜 1 平 37 负；MuJoCo 11 项（256 起点）对比 Minari 神经策略 7 胜 1 平 3 负（Ant 6,573 vs SAC 5,829，HalfCheetah 14,720 vs TQC 17,634）。
- 19×19 围棋（300 轮，约 2,000 行 C++，34.9 MiB 策略文件）：每轮仅反馈对 Pachi 500、GNU Go 10、KataGo S65M（1 visit）的 3 个胜率数值（不见对局落子），36,000 局自对弈后 → ==对 Pachi 胜率由直下 18.75%（6/32）升至 75.0%（384/512）==，对 GNU Go 54.5%，对 KataGo 12.5%；对 Leela Zero #43/#57 综合估分 1,364 Elo（6.2 版 972 Elo）。
- 代码极简压缩（CIFAR-100）：760 字节 Python（含训练与测试，峰值显存 55 GiB）测试集达 75.54%（接近 ResNet-164 预激活版 75.67%）；1,704 字节达 81.15%（持平 Wide ResNet-28-10 Dropout 五次中位数）。
- 递归自改进（Recursive Self-Improvement，RSI）：神经架构验证一次想法常需重训，代码化策略可局部修复并跑回归测试，有望规避灾难性遗忘。

## 交叉核查与口径边界

以下为本工作台核查（对照一手博文附录 A.2–A.7 与正文口径）：

| 核查项 | 正文口径 | 一手附录 / 边界 |
| --- | --- | --- |
| Montezuma's Revenge | 均值 389,348（关闭 sticky actions，108k 帧上限） | 开启 25% sticky actions、400k 帧上限时均值跌至 15,973，策略对确定性画面高度敏感 |
| Atari 57 横向对比 | 对比 LBG 前作与 Agent57 | 三列开局条件与预处理不同；部分策略开发期参考攻略或模拟器内部信息 |
| 代码与权重可审计性 | EnvPool 1.4.0 已开源 | 配套仓库 beating-neural-nets 仍为私有，ImageNet/围棋/CIFAR-100 原始产物暂待开放 |
| 推理耗时与算力成本 | H200 单图 p95 20.77 ms | 未披露 6.3 Astra 在各任务上的总 token 费用与搜索墙钟耗时 |

---

## 原文摘录与一手信源存证

> 不用一个神经网络，不用一次梯度下降，纯靠AI写出来的Python代码，在ImageNet上跑出了66.0%的Top-1准确率，直接把深度学习开山之作AlexNet甩开了近10个百分点。
> — 原文摘录，文字段落 1；证据 `digest-material-6036a960695396966be43234a5b43e41d78d54ad1f3d12fb9cff493e3c67d7f5-excerpt-1@1`

> 这是OpenAI大神翁家翌（主要负责构建和优化强化学习系统）刚刚公布的研究成果。半年前他还在文章里感叹，现有认知里没有任何智能体能手搓纯Python代码解决ImageNet。半年过去，最新的代码智能体6.3 Astra把这件事做成了。
> — 原文摘录，文字段落 2；证据 `digest-material-6036a960695396966be43234a5b43e41d78d54ad1f3d12fb9cff493e3c67d7f5-excerpt-2@1`

一手材料：

- Beating Neural Nets with Code · Jiayi Weng (n+e's blog) · [原站](https://trinkle23897.github.io/beating-neural-nets/) · [主体档案：Jiayi Weng (n+e's blog)](../entities/people/Jiayi%20Weng%20%28n%2Be%27s%20blog%29.md) · [本地原件](../../../raw/07a1ca03ddf5863b6ff4134902ba4d9c36a34f97796686a7becf736c0ad434c3)
  材料版本 `digest-material-07a1ca03ddf5863b6ff4134902ba4d9c36a34f97796686a7becf736c0ad434c3@1`；获取方式 `http_full_text`。
  > Code was the first form of artificial intelligence. I think it’ll be the last, too. — 原文提取
  > Six months ago, in Learning Beyond Gradients (LBG), I wrote this about ImageNet. — 原文提取

归属与范围：已穿透微信二手编译稿定位并抓取 Jiayi Weng 一手英文博客全文，核对全部实验表格、附录复现条件与局限声明；配套私有 GitHub 仓库已显式登记 unavailable 缺口。按 secondary\_wrapper 原则，导读正文直接基于一手原文撰写且零提及微信触发稿。

来源缺口：

- `unavailable`：配套仓库 github.com/Trinkle23897/beating-neural-nets 在博文附录 A.2 标注为私有（Access is required while the repository is private），ImageNet/四项 CV/围棋/CIFAR-100 完整原始权重与自对弈数据暂无法公开审计。 [线索](https://github.com/Trinkle23897/beating-neural-nets)
- `not_disclosed`：作者未披露各实验消耗的代码智能体总 token 成本与总计算墙钟时间（仅说明围棋直下 32 局耗时两天，6.3 Astra 与 6.2 Astra 均使用 max 档位）。

[返回赛道总览](../赛道总览.md#digest-6036a96069539696) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
