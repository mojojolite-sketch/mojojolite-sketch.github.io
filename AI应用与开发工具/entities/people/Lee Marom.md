# Lee Marom

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：MIT CEE 研究员，FormalGen 框架主要作者与软件实现者
- 关联账号与官方入口：
  - arxiv（Lee Marom）：[作者索引](https://arxiv.org/search/cs?searchtype=author&query=Marom%2C+L) · 登记对象 `digest-publisher-d091a7e5745261525e489640` — MIT CEE 研究员，FormalGen 框架主要作者与软件实现者

<!-- curated-profile:begin -->
Lee Marom 为麻省理工学院（MIT）土木与环境工程系（CEE）研究者，在 Markus J. Buehler 指导下从事生物材料智能、应用范畴论与科学 AI 研究。其作为第一作者兼主要软件实现者主导开发了 FormalGen 多智能体框架（arXiv:2611.41809，Apache-2.0 开源），并合著《Frontiers of biological material intelligence》（MRS Bulletin, 2025）及《A category-theoretic framework from biological mechanics to engineered stimulus-response systems》（JMPS, 2026）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [MIT LAMM](../labs/MIT%20LAMM.md) · 任职 / 隶属 · Researcher, MIT CEE（rule_verified/verified）
- → [Markus J. Buehler](../people/Markus%20J.%20Buehler.md) · 师承（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [MIT LAMM FormalGen：面向多尺度材料设计的范畴论接口、Z3 筛查与 Lean 4 形式化验证框架](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMIT%E8%AE%A9%E6%95%B0%E5%AD%A6%E8%AF%81%E6%98%8E%E7%A5%9E%E5%99%A8Lean%E6%9D%80%E8%BF%9B%E7%89%A9%E7%90%86%E5%AD%A6%E5%92%8C%E5%B7%A5%E7%A8%8B%E5%AD%A6%EF%BC%8CAI%E6%9C%BA%E5%88%B6%E7%BB%84%E5%90%88%E8%BF%8E%E6%9D%A5%E5%85%A8%E6%96%B0Scaling%20Law.md)

2026-12-09 · 来源：MIT LAMM (arXiv:2611.41809) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMIT%E8%AE%A9%E6%95%B0%E5%AD%A6%E8%AF%81%E6%98%8E%E7%A5%9E%E5%99%A8Lean%E6%9D%80%E8%BF%9B%E7%89%A9%E7%90%86%E5%AD%A6%E5%92%8C%E5%B7%A5%E7%A8%8B%E5%AD%A6%EF%BC%8CAI%E6%9C%BA%E5%88%B6%E7%BB%84%E5%90%88%E8%BF%8E%E6%9D%A5%E5%85%A8%E6%96%B0Scaling%20Law.md) · [微信原件](../../../../raw/7c7c6bbf1b64927562ac88616d32521765b3bcaef76df3d2de705ccbcba65896) · 固定版本 `digest-material-7c7c6bbf1b64927562ac88616d32521765b3bcaef76df3d2de705ccbcba65896@1`

> 论文提出的框架仅以科学文献中的 32 种机制为起点，就生成了近 60,000 条新颖的物理定律链，并在无需额外搜索证明的情况下，通过机器验证了这些定律链的适用范围。

> 随着机制库从 8 种增加到 32 种，单个定律的证明数量增加了 4 倍，而经过形式化认证的双机制链数量则增加了 27 倍。可验证组合的空间增长速度远超底层物理知识库。

关联一手材料：

- FormalGen: Agentic formalization and verification of physical mechanisms for compositional design（MIT LAMM (arXiv:2611.41809)）· [原站](https://arxiv.org/abs/2611.41809) · [本地原件](../../../../raw/dd2c9b316df7535c65541bea7dc37bd2ed91b80ad0b477b7f60553cfd8ff174f) · 版本 `digest-material-dd2c9b316df7535c65541bea7dc37bd2ed91b80ad0b477b7f60553cfd8ff174f@1`
  > Artificial intelligence (AI) is undergoing a transition from open-ended to formal mathematical reasoning. — PDF p.1


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：arXiv:2611.41809v1 与 lamm-mit/FormalGen 仓库未披露 32 种机制自动形式化及 21 次完整记录运行中调用 gpt-6-astra（max reasoning effort，单次上限 128,000 output tokens）的实际 Token 消耗、API 费用与总墙钟耗时，也未公布跨语料库构建 2,225 篇文献全文解析所需的端到端算力预算。 [线索](https://arxiv.org/abs/2611.41809)（关联：[《MIT LAMM FormalGen：面向多尺度材料设计的范畴论接口、Z3 筛查与 Lean 4 形式化验证框架》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMIT%E8%AE%A9%E6%95%B0%E5%AD%A6%E8%AF%81%E6%98%8E%E7%A5%9E%E5%99%A8Lean%E6%9D%80%E8%BF%9B%E7%89%A9%E7%90%86%E5%AD%A6%E5%92%8C%E5%B7%A5%E7%A8%8B%E5%AD%A6%EF%BC%8CAI%E6%9C%BA%E5%88%B6%E7%BB%84%E5%90%88%E8%BF%8E%E6%9D%A5%E5%85%A8%E6%96%B0Scaling%20Law.md)）
- `pending_verification`：向日葵向光弯曲与竹子梯度壁厚耦合机制尚处于数值仿真验证阶段：CalculiX 刚度比 2.447 是在人工预设 53° 与 0° 两种纤维角条件下测得，而在 JAX 有限应变黏结层测试中纤维仅能转至 16°–18° 且基体超出强度极限，全杆件网格加密、可旋转纤维锁止硬件及实物样机实验验证均尚未完成。 [线索](https://github.com/lamm-mit/FormalGen/blob/main/examples/sunflower_bamboo/README.md)（关联：[《MIT LAMM FormalGen：面向多尺度材料设计的范畴论接口、Z3 筛查与 Lean 4 形式化验证框架》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMIT%E8%AE%A9%E6%95%B0%E5%AD%A6%E8%AF%81%E6%98%8E%E7%A5%9E%E5%99%A8Lean%E6%9D%80%E8%BF%9B%E7%89%A9%E7%90%86%E5%AD%A6%E5%92%8C%E5%B7%A5%E7%A8%8B%E5%AD%A6%EF%BC%8CAI%E6%9C%BA%E5%88%B6%E7%BB%84%E5%90%88%E8%BF%8E%E6%9D%A5%E5%85%A8%E6%96%B0Scaling%20Law.md)）

- [《MIT LAMM FormalGen：面向多尺度材料设计的范畴论接口、Z3 筛查与 Lean 4 形式化验证框架》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8CMIT%E8%AE%A9%E6%95%B0%E5%AD%A6%E8%AF%81%E6%98%8E%E7%A5%9E%E5%99%A8Lean%E6%9D%80%E8%BF%9B%E7%89%A9%E7%90%86%E5%AD%A6%E5%92%8C%E5%B7%A5%E7%A8%8B%E5%AD%A6%EF%BC%8CAI%E6%9C%BA%E5%88%B6%E7%BB%84%E5%90%88%E8%BF%8E%E6%9D%A5%E5%85%A8%E6%96%B0Scaling%20Law.md)：已穿透核验 MIT LAMM 团队 arXiv:2611.41809v1 论文全文与官方开源仓库 lamm-mit/FormalGen（含 README、workflow/verification/discovery/testing 文档及 sunflower\_bamboo 算例说明），同步建立 MIT LAMM、Markus J. Buehler 与 Lee Marom 主体档案及图谱关系，并显式登记实证边界与未披露成本缺口。
