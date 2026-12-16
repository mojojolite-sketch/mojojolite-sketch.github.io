# Open X-Embodiment Collaboration (arXiv)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：21 家机器人研究机构联合协作项目
- 关联账号与官方入口：
  - arXiv（Open X-Embodiment Collaboration (arXiv)）：[作者索引](https://arxiv.org/search/?searchtype=author&query=O%27Neill%2C+A) · 登记对象 `digest-publisher-cfafb03eb66e4514e3038e42` — 21 家机器人研究机构联合协作项目

<!-- curated-profile:begin -->
## 背景与核心定位
- 主体性质与成员构成：本条目为全球跨机构机器人联合协作署名集合体，由 [Google DeepMind](../labs/Google%20DeepMind.md)、[Stanford University](../labs/Stanford%20University.md)、[BAIR (Berkeley AI Research)](../labs/BAIR%20%28Berkeley%20AI%20Research%29.md)、[CMU](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md)、[MIT CSAIL](../labs/MIT%20CSAIL.md) 等 21 家初始学术与产业研究机构共同发起（后续扩展至 30 余家实验室，arXiv 署名条目首列 Abby O'Neill 等共同协调者）。
- 核心研究主业：旨在打破单实验室、单机型数据孤岛，验证跨本体（cross-embodiment）大规模操作数据集汇总及通用机器人策略的正迁移效应。
- 代表产出与实证：联合发布 Open X-Embodiment（OXE）数据集与 RT-X 系列模型（[arXiv:2310.08864](https://arxiv.org/abs/2310.08864)），汇总超 100 万条真机轨迹、22 种机器人本体、527 项技能与 160,266 项任务并统一 7 维动作空间，使 RT-2-X 他机技能成功率从 RT-2 的 27.3% 升至 75.8%，成为 Octo 与 OpenVLA 等开源 VLA 的核心预训练语料基座（[arXiv 作者索引](https://arxiv.org/search/?searchtype=author&query=O%27Neill%2C+A)）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Google Research](../labs/Google%20Research.md) · 合作 / 联合研发 · lead coordinator（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [VLA 技术演进全谱系（RT-1 至 MolmoAct2）：从离散词元映射转向流匹配动作专家与增量深度推理](../../blogs/VLA%E7%AE%80%E5%8F%B2%EF%BC%9A%E4%BB%8ERT1%E5%88%B0MolMoAct2.md)

2026-11-02 · 来源：human five（穿透 RT-1 / RT-2 / RT-X / Octo / OpenVLA / π0 / SmolVLA / MolmoAct2 八篇 arXiv 论文） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/VLA%E7%AE%80%E5%8F%B2%EF%BC%9A%E4%BB%8ERT1%E5%88%B0MolMoAct2.md) · [微信原件](../../../../raw/337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc) · 固定版本 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc@1`

> 刚开始在 Twitter 上关注机器人学习社区时，Vision-Language-Action Model （VLA ）是我经常看到的一个词。到了 2026 年，随着每一次所谓的「机器人领域 GPT 时刻」到来，我逐渐发现一件有意思的事情：机器人领域至今仍未就最值得 Scaling 的方向形成共识，不同研究者对不同技术路线有着各自坚定的判断，其中一条路线就是 VLA。

> 我想弄清楚我们是如何走到今天这一步的，从 RT-1 到 MolmoAct 2 这样的新模型，究竟发生了哪些变化？又是哪些架构设计让这些系统真正发挥作用？这篇 Blog 是我追溯这一演进过程、理解其中技术权衡，并尝试开展一些小型实验的记录。说到底，这也是我更新自己对机器人学习领域认知的一种方式。

关联一手材料：

- Open X-Embodiment: Robotic Learning Datasets and RT-X Models（Open X-Embodiment Collaboration）· [原站](https://arxiv.org/abs/2310.08864) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/19M5icHRCE3T5KASJXMwT2m0b2eK48yp7/view?usp=drivesdk) · 版本 `digest-material-13f16aff5afdee583dc25b3c570e9bb0cf6baefb59b539928d919588cd8d9246@1`
  > Fig. 1: We propose an open, large-scale dataset for robot learning curated from 21 institutions across the globe. — PDF p.1


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：human five 个人博文提及的自测 843 条 LIBERO 轨迹离散化脚本、各 Bin 下多步漂移定量曲线及 SmolVLA Checkpoint 语言扰动测试细节尚未随本文公开，留待作者后续博文释放。（关联：[《VLA 技术演进全谱系（RT-1 至 MolmoAct2）：从离散词元映射转向流匹配动作专家与增量深度推理》](../../blogs/VLA%E7%AE%80%E5%8F%B2%EF%BC%9A%E4%BB%8ERT1%E5%88%B0MolMoAct2.md)）

- [《VLA 技术演进全谱系（RT-1 至 MolmoAct2）：从离散词元映射转向流匹配动作专家与增量深度推理》](../../blogs/VLA%E7%AE%80%E5%8F%B2%EF%BC%9A%E4%BB%8ERT1%E5%88%B0MolMoAct2.md)：逐项核验 RT-1 至 MolmoAct2 八篇 arXiv 原始论文 PDF（64K–178K 字符），精准校准参数规模、LIBERO / SO100 / 跨本体指标及 MolmoAct2 55.79 Hz 开环均摊吞吐限制；保留博主 843 条 LIBERO 离散化实验（5.5 倍 RMSE 差异）并补足离线/真机边界。
