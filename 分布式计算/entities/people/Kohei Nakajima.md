# Kohei Nakajima

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：东京大学信息理工学系研究科副教授，物理储备池计算与直接反馈对齐（DFA）光学硬件训练核心学者，联合博士生张永博（Yongbo Zhang）与 NTT 提出 SS-DFA + Single-map 光电深度学习框架。
- 关联账号与官方入口：
  - arXiv Author Index（Kohei Nakajima）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Nakajima%2C+Kohei) · 登记对象 `digest-publisher-deac21b6b4e1393d11a8e13e` — 东京大学信息理工学系研究科副教授，物理储备池计算与直接反馈对齐（DFA）光学硬件训练核心学者，联合博士生张永博（Yongbo Zhang）与 NTT 提出 SS-DFA + Single-map 光电深度学习框架。

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术任职与研究方向：中嶋浩平（Kohei Nakajima），东京大学信息理工学系研究科（兼跨情报学环）副教授，物理储备池计算（Physical Reservoir Computing, PRC）、软体机器人动力学与具身智能领域核心学者，长期探索利用材料形变、光学延迟环及量子/自旋系统等真实物理非线性动力学替代数字神经网络计算。
- 代表成果与光电算力突破：2026 年 11 月联合东京大学一作张永博（Yongbo Zhang）、国吉康夫教授及日本 NTT 器件技术研究所在《Nature Computational Science》发表论文（DOI: 10.1038/s43588-026-01075-w），提出状态跳过直接反馈对齐（SS-DFA）与单映射（Single-map）架构，在 200 米光纤光电延迟环上实现无需逐层测量与内部耦合矩阵校准的物理深度学习（[Nature Computational Science 论文](https://doi.org/10.1038/s43588-026-01075-w) · [东京大学官方报道](https://www.u-tokyo.ac.jp/focus/en/articles/z0105_00457.html) · [arXiv 作者索引](https://arxiv.org/search/?searchtype=author&query=Nakajima%2C+Kohei)）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [University of Tokyo](../labs/University%20of%20Tokyo%20%28Nakajima%20Lab%29.md) · 任职 / 隶属 · Associate Professor（rule_verified/verified）
- → NTT · 合作 / 联合研发 · Optical physical deep learning (Nat. Comput. Sci. 2026) [2026-11-05..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [算力暴砍90%！东京大学用200米光纤跑通深度学习，硬件缺陷竟让AI更聪明](../../blogs/%E7%AE%97%E5%8A%9B%E6%9A%B4%E7%A0%8D90%25%EF%BC%81%E4%B8%9C%E4%BA%AC%E5%A4%A7%E5%AD%A6%E7%94%A8200%E7%B1%B3%E5%85%89%E7%BA%A4%E8%B7%91%E9%80%9A%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%EF%BC%8C%E7%A1%AC%E4%BB%B6%E7%BC%BA%E9%99%B7%E7%AB%9F%E8%AE%A9AI%E6%9B%B4%E8%81%AA%E6%98%8E.md)

2026-11-11 · 来源：东京大学中嶋实验室 & NTT · Nat. Comput. Sci. · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%AE%97%E5%8A%9B%E6%9A%B4%E7%A0%8D90%25%EF%BC%81%E4%B8%9C%E4%BA%AC%E5%A4%A7%E5%AD%A6%E7%94%A8200%E7%B1%B3%E5%85%89%E7%BA%A4%E8%B7%91%E9%80%9A%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%EF%BC%8C%E7%A1%AC%E4%BB%B6%E7%BC%BA%E9%99%B7%E7%AB%9F%E8%AE%A9AI%E6%9B%B4%E8%81%AA%E6%98%8E.md) · [微信原件](../../../../raw/4160969ca9c0def5e0d8d6984d52377c8bf88464dcc7174ca2bd946017ea04d5) · 固定版本 `digest-material-4160969ca9c0def5e0d8d6984d52377c8bf88464dcc7174ca2bd946017ea04d5@1`

> 2026年11月5日，东京大学在官网头条写下这句带着创世纪意味的标题。 他们联合日本电信电话巨头NTT，在《Nature Computational Science》抛出了一项颠覆性成果： 不需要堆叠成千上万颗发烫的硅基晶体管，仅靠一卷200米长的普通光纤环，就能让光子在狂奔中完成深度学习。

> 实测表现令人惊叹 在同等网络规模下， 单轮训练的浮点运算量（FLOPs）最高暴砍90%，可训练参数量削减高达75% 。 如果把这个光学模块像乐高一样插进现代残差网络（ResMLP）， 在分类准确率不降反升的前提下，直接省掉约40%的计算资源 ，正面硬刚“参数越多、算力越贵”的传统缩放定律（Scaling Laws）。

关联一手材料：

- Scalable physical deep learning using optical dynamics with state-skipping training and single-map architecture（东京大学中嶋实验室 & NTT · Nat. Comput. Sci.）· [原站](https://doi.org/10.1038/s43588-026-01075-w) · [本地原件](../../../../raw/5d3305afaece42afeab2bcf18db2ea89db961ae924b2b42e4f06cbb51deff3b0) · 版本 `digest-material-5d3305afaece42afeab2bcf18db2ea89db961ae924b2b42e4f06cbb51deff3b0@1`
  > Primary Source Dossier 1: University of Tokyo & NTT Corporation — Nature Computational Science (2026-11-05) - Article Title: Scalable physical deep learning using optical dynamics with state-skipping training and single-map — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《算力暴砍90%！东京大学用200米光纤跑通深度学习，硬件缺陷竟让AI更聪明》

- 我记得elon也有过类似的讨论，即数据不保存在硬盘里而是持续流通在光纤里

关联文章：[《算力暴砍90%！东京大学用200米光纤跑通深度学习，硬件缺陷竟让AI更聪明》](../../blogs/%E7%AE%97%E5%8A%9B%E6%9A%B4%E7%A0%8D90%25%EF%BC%81%E4%B8%9C%E4%BA%AC%E5%A4%A7%E5%AD%A6%E7%94%A8200%E7%B1%B3%E5%85%89%E7%BA%A4%E8%B7%91%E9%80%9A%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%EF%BC%8C%E7%A1%AC%E4%BB%B6%E7%BC%BA%E9%99%B7%E7%AB%9F%E8%AE%A9AI%E6%9B%B4%E8%81%AA%E6%98%8E.md)

> 追查结论摘要：核心结论：东京大学与 NTT 论文（Nature Computational Science, 10.1038/s43588-026-01075-w）是用 200 m 光纤延迟环做模拟非线性特征映射计算（靠器件正弦失真与制造公差升维，仅在小规模基准省去最高 90% 数字矩阵乘加 FLOPs，墙插电费仍受 60 Gbaud 光电转换与 4-bit 有效精度锁死）；而用户记忆中 John Carmack 与 Elon Musk（2026-02-07） 讨论并由乌普萨拉大学（arX…

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：东京大学与 NTT 在 Nature Computational Science（10.1038/s43588-026-01075-w）中未披露 200 米光纤光电延迟环实验台架（含连续波激光器、TEC 温控、60 Gbaud 任意波形发生器 AWG、射频驱动放大器与实时示波器 ADC）的端到端整机墙插能耗（Joules/sample），无法直接与现代 CMOS GPU 实测单样本推理/训练电表能耗做同口径对比。 [线索](https://doi.org/10.1038/s43588-026-01075-w)（关联：[《算力暴砍90%！东京大学用200米光纤跑通深度学习，硬件缺陷竟让AI更聪明》](../../blogs/%E7%AE%97%E5%8A%9B%E6%9A%B4%E7%A0%8D90%25%EF%BC%81%E4%B8%9C%E4%BA%AC%E5%A4%A7%E5%AD%A6%E7%94%A8200%E7%B1%B3%E5%85%89%E7%BA%A4%E8%B7%91%E9%80%9A%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%EF%BC%8C%E7%A1%AC%E4%BB%B6%E7%BC%BA%E9%99%B7%E7%AB%9F%E8%AE%A9AI%E6%9B%B4%E8%81%AA%E6%98%8E.md)）
- `not_disclosed`：乌普萨拉大学 Fiber Memory 架构（arXiv:2607.08407）的 1,000 km 多芯光纤循环回路与 0.7 pJ/bit 直检 CPO 分光接收机目前停留在系统级解析建模阶段，尚无千公里级多芯光纤闭环长期循环误码率（BER）与全光 3R 再生器实硅硬件流片数据。 [线索](https://arxiv.org/abs/2607.08407)（关联：[《算力暴砍90%！东京大学用200米光纤跑通深度学习，硬件缺陷竟让AI更聪明》](../../blogs/%E7%AE%97%E5%8A%9B%E6%9A%B4%E7%A0%8D90%25%EF%BC%81%E4%B8%9C%E4%BA%AC%E5%A4%A7%E5%AD%A6%E7%94%A8200%E7%B1%B3%E5%85%89%E7%BA%A4%E8%B7%91%E9%80%9A%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%EF%BC%8C%E7%A1%AC%E4%BB%B6%E7%BC%BA%E9%99%B7%E7%AB%9F%E8%AE%A9AI%E6%9B%B4%E8%81%AA%E6%98%8E.md)）

- [《算力暴砍90%！东京大学用200米光纤跑通深度学习，硬件缺陷竟让AI更聪明》](../../blogs/%E7%AE%97%E5%8A%9B%E6%9A%B4%E7%A0%8D90%25%EF%BC%81%E4%B8%9C%E4%BA%AC%E5%A4%A7%E5%AD%A6%E7%94%A8200%E7%B1%B3%E5%85%89%E7%BA%A4%E8%B7%91%E9%80%9A%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%EF%BC%8C%E7%A1%AC%E4%BB%B6%E7%BC%BA%E9%99%B7%E7%AB%9F%E8%AE%A9AI%E6%9B%B4%E8%81%AA%E6%98%8E.md)：微信原文为公众号「算子宇宙」（作者 Modulo）对东京大学与 NTT 光计算论文的二手中文编译稿（作为底层 trigger\_source 归档）；本工作台已穿透绑定上游一手论文（Nature Computational Science DOI 10.1038/s43588-026-01075-w 及 Research Square 预印本 10.21203/rs.3.rs-8145052/v1）、东京大学官方新闻稿（Let there be light, 2026-11-05），同时溯源核实了 2026-02-07 John Carmack 与 Elon Musk 关于 200 km / 256 Tbps 光纤在途延迟线缓存与真空激光存储的一手讨论、SpaceX 收购 1.6T 光模块商 Mesh Optical Technologies（2026-07-06）及乌普萨拉大学 Fiber Memory 论文（arXiv:2607.08407）。
