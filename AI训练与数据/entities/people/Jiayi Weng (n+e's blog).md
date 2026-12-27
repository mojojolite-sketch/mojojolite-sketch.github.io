# Jiayi Weng (n+e's blog)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：博客声明为个人观点，不代表雇主立场。
- 关联账号与官方入口：
  - personal\_blog（Jiayi Weng (n+e's blog)）：[机构／作者主页](https://trinkle23897.github.io/) · 登记对象 `digest-publisher-771c7fe356a04f0866c8e079` — 博客声明为个人观点，不代表雇主立场。

<!-- curated-profile:begin -->
- 身份与代表作：翁家翌（Jiayi Weng，GitHub / 博客 ID: trinkle23897），OpenAI 强化学习系统工程师，开源强化学习基建 EnvPool 等项目主要作者。
- 研究与公开写作：个人博客 n+e's blog（trinkle23897.github.io）持续发布启发式学习（Heuristic Learning）系列实验，包括 Learning Beyond Gradients 与 Beating Neural Nets with Code。
- 立场边界：作者在 2026-12-24 博文中显式声明内容仅代表个人观点，与雇主项目、产品计划或内部工作无关。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Beating Neural Nets with Code（用代码击败神经网络）](../../blogs/Beating%20Neural%20Nets%20with%20Code%EF%BC%88%E7%94%A8%E4%BB%A3%E7%A0%81%E5%87%BB%E8%B4%A5%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%EF%BC%89.md)

2026-12-24 · 来源：Jiayi Weng 个人博客（n+e's blog） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Beating%20Neural%20Nets%20with%20Code%EF%BC%88%E7%94%A8%E4%BB%A3%E7%A0%81%E5%87%BB%E8%B4%A5%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%EF%BC%89.md) · [微信原件](../../../../raw/6036a960695396966be43234a5b43e41d78d54ad1f3d12fb9cff493e3c67d7f5) · 固定版本 `digest-material-6036a960695396966be43234a5b43e41d78d54ad1f3d12fb9cff493e3c67d7f5@1`

> 不用一个神经网络，不用一次梯度下降，纯靠AI写出来的Python代码，在ImageNet上跑出了66.0%的Top-1准确率，直接把深度学习开山之作AlexNet甩开了近10个百分点。

> 这是OpenAI大神翁家翌（主要负责构建和优化强化学习系统）刚刚公布的研究成果。半年前他还在文章里感叹，现有认知里没有任何智能体能手搓纯Python代码解决ImageNet。半年过去，最新的代码智能体6.3 Astra把这件事做成了。

关联一手材料：

- Beating Neural Nets with Code（Jiayi Weng (n+e's blog)）· [原站](https://trinkle23897.github.io/beating-neural-nets/) · [本地原件](../../../../raw/07a1ca03ddf5863b6ff4134902ba4d9c36a34f97796686a7becf736c0ad434c3) · 版本 `digest-material-07a1ca03ddf5863b6ff4134902ba4d9c36a34f97796686a7becf736c0ad434c3@1`
  > Code was the first form of artificial intelligence. I think it’ll be the last, too. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：配套仓库 github.com/Trinkle23897/beating-neural-nets 在博文附录 A.2 标注为私有（Access is required while the repository is private），ImageNet/四项 CV/围棋/CIFAR-100 完整原始权重与自对弈数据暂无法公开审计。 [线索](https://github.com/Trinkle23897/beating-neural-nets)（关联：[《Beating Neural Nets with Code（用代码击败神经网络）》](../../blogs/Beating%20Neural%20Nets%20with%20Code%EF%BC%88%E7%94%A8%E4%BB%A3%E7%A0%81%E5%87%BB%E8%B4%A5%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%EF%BC%89.md)）
- `not_disclosed`：作者未披露各实验消耗的代码智能体总 token 成本与总计算墙钟时间（仅说明围棋直下 32 局耗时两天，6.3 Astra 与 6.2 Astra 均使用 max 档位）。（关联：[《Beating Neural Nets with Code（用代码击败神经网络）》](../../blogs/Beating%20Neural%20Nets%20with%20Code%EF%BC%88%E7%94%A8%E4%BB%A3%E7%A0%81%E5%87%BB%E8%B4%A5%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%EF%BC%89.md)）

- [《Beating Neural Nets with Code（用代码击败神经网络）》](../../blogs/Beating%20Neural%20Nets%20with%20Code%EF%BC%88%E7%94%A8%E4%BB%A3%E7%A0%81%E5%87%BB%E8%B4%A5%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%EF%BC%89.md)：已穿透微信二手编译稿定位并抓取 Jiayi Weng 一手英文博客全文，核对全部实验表格、附录复现条件与局限声明；配套私有 GitHub 仓库已显式登记 unavailable 缺口。按 secondary\_wrapper 原则，导读正文直接基于一手原文撰写且零提及微信触发稿。
