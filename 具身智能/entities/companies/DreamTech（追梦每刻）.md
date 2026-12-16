# DreamTech（追梦每刻）

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：发布 Direct3D-V3 推理代码与 MIT 开源协议实现
- 关联账号与官方入口：
  - GitHub（DreamTech（追梦每刻））：[账号主页](https://github.com/DreamTechAI) · 登记对象 `digest-publisher-65d3aaffc9934e37521fb232` — 发布 Direct3D-V3 推理代码与 MIT 开源协议实现

<!-- curated-profile:begin -->
## 背景与核心定位
- 基本信息：DreamTech（追梦每刻，境内主体含追梦每刻科技（苏州）与追梦每刻智能（深圳）有限公司）创立于 2023 年下半年，研发与运营重心位于深圳和苏州。
- 创始团队与技术：创始人兼 CEO 张飞虎为牛津大学计算机博士（师从 Philip Torr）；公司主攻原生 3D 生成大模型，推出基于 3D-DiT 架构的 Direct3D 系列、引入空间稀疏注意力的 Direct3D-S2（arXiv:2505.17412）及 Direct3D-V3（ACM TOG 2026，MIT 开源推理代码）。
- 关联动向：2026 年作为股东参与格秩科技（Envision AI）天使轮出资，二者在体素稀疏 3D 技术谱系上高度衔接。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → 格秩科技（Envision AI） · 投资 / 领投 · Angel [2026-11-25..至今]（rule_verified/verified）
- ← 张飞虎（Feihu Zhang） · 创立 · Founder [2023-01-01..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [格秩科技 Envision AI 拆解：权龙团队的物理 AI 路线、Direct3D 开源实证与长程操作边界](../../blogs/%E8%8B%B9%E6%9E%9C%E8%83%8C%E5%90%8E%E7%9A%84%E5%8D%8E%E4%BA%BA%E7%A7%91%E5%AD%A6%E5%AE%B6%EF%BC%8C%E8%A6%81%E5%81%9A%E4%B8%80%E5%AE%B6%E7%89%A9%E7%90%86AI%E7%8B%AC%E8%A7%92%E5%85%BD.md)

2026-11-26 · 来源：格秩科技 Envision AI（权龙团队 2026-11-25 首发专访）· DreamTech Direct3D-V3 / HKUST MVSNet 一手论文 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%8B%B9%E6%9E%9C%E8%83%8C%E5%90%8E%E7%9A%84%E5%8D%8E%E4%BA%BA%E7%A7%91%E5%AD%A6%E5%AE%B6%EF%BC%8C%E8%A6%81%E5%81%9A%E4%B8%80%E5%AE%B6%E7%89%A9%E7%90%86AI%E7%8B%AC%E8%A7%92%E5%85%BD.md) · [微信原件](../../../../raw/77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3) · 固定版本 `digest-material-77d4ca33f8897fbf966f2d8a369888a82cce396bec5f6c335bcc65a1092502e3@1`

> 11月25日，香港科技大学教授、前苹果空间智能首席科学家权龙，正式宣布二次创业，成立空间与物理AI公司格秩科技（Envision AI）。 这家今年6月才注册的公司，已于11月完成股权融资，并已牵手海内外多家头部科技大厂、实现了商业创收。

> 团队把自研稀疏表征与空间稀疏注意力机制结合，让模型把计算资源集中在相关的空间位置，减少不必要的运算。团队称，光这一招就让模型训练效率提升了一个数量级。

关联一手材料：

- Direct3D-S2: Gigascale 3D Generation Made Easy with Spatial Sparse Attention (arXiv:2505.17412 / NeurIPS 2025)（DreamTech / 南京大学 / 牛津大学）· [原站](https://arxiv.org/abs/2505.17412) · [本地原件](../../../../raw/da09fadbf27ec681b42708d02fe911d81cf4013f164723114ddecebd2ce7200a) · 版本 `digest-material-da09fadbf27ec681b42708d02fe911d81cf4013f164723114ddecebd2ce7200a@1`
  > Abstract: Generating high-resolution 3D shapes using volumetric representations such as Signed Distance Functions (SDFs) presents substantial computational and memory challenges. — 原文提取
- Direct3D-V3: Latent-Free Diffusion Transformers in the Native Voxel Domain (ACM TOG / SIGGRAPH Asia 2026)（DreamTech / 南京大学 / 香港大学 / 牛津大学）· [原站](https://dreamtechai.github.io/Direct3D-V3/) · [本地原件](../../../../raw/2f2b485a6e3094f0d95dc2e0594a3699ded1513d276c9a10ca0faf514e411093) · 版本 `digest-material-2f2b485a6e3094f0d95dc2e0594a3699ded1513d276c9a10ca0faf514e411093@1`
  > Pass the prepared normal map or white clay image as --image, together with its aligned coarse mesh. For example, use assets/input\_imgs/0\_normal.png as the image path in the inference commands below. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：格秩科技（Envision AI）截至 2026-11-26 尚未上线独立官方网站、技术白皮书或以公司实体名义开源的代码仓库与模型权重；文章与同期媒体所称“单场景建模成本从 100-600 美元压低至 10 美元以内”“推理耗时从小时级降至分钟级”“3000 万份空间物理数据资产及 500 万复杂场景”“数亿元天使轮具体金额及多家海内外大厂商业创收规模”均无独立第三方评测、审计或合同明细公开披露。（关联：[《格秩科技 Envision AI 拆解：权龙团队的物理 AI 路线、Direct3D 开源实证与长程操作边界》](../../blogs/%E8%8B%B9%E6%9E%9C%E8%83%8C%E5%90%8E%E7%9A%84%E5%8D%8E%E4%BA%BA%E7%A7%91%E5%AD%A6%E5%AE%B6%EF%BC%8C%E8%A6%81%E5%81%9A%E4%B8%80%E5%AE%B6%E7%89%A9%E7%90%86AI%E7%8B%AC%E8%A7%92%E5%85%BD.md)）
- `pending_verification`：工商信息披露该公司主体为格秩科技（深圳）有限公司（2026 年 6 月注册，注册资本约 126.697 万元人民币），媒体报道的 2026 年 11 月数亿元融资投资方包括元禾原点、君联资本、南山战新投、初心资本、云天使基金、和利资本与 DreamTech（追梦每刻）等，具体工商股权比例变更与分期交割条款尚待进一步核实；张飞虎在 6D.ai 官网/新闻稿中的确切联合创始人头衔亦待牛津/Niantic 原始档案复核。（关联：[《格秩科技 Envision AI 拆解：权龙团队的物理 AI 路线、Direct3D 开源实证与长程操作边界》](../../blogs/%E8%8B%B9%E6%9E%9C%E8%83%8C%E5%90%8E%E7%9A%84%E5%8D%8E%E4%BA%BA%E7%A7%91%E5%AD%A6%E5%AE%B6%EF%BC%8C%E8%A6%81%E5%81%9A%E4%B8%80%E5%AE%B6%E7%89%A9%E7%90%86AI%E7%8B%AC%E8%A7%92%E5%85%BD.md)）
- `not_disclosed`：格秩科技在重工制造厂房与刚体机械传动（凸轮、槽轮、液压杆）演示中未披露单卡推理帧率（FPS）、几何碰撞穿模率定量指标、可变形/流体/柔性布料接触仿真能力边界，以及其与张飞虎此前创办的 DreamTech（2023 年成立，2026-11-19 刚刚开源 Direct3D-V3）之间的知识产权切分或并表关系。（关联：[《格秩科技 Envision AI 拆解：权龙团队的物理 AI 路线、Direct3D 开源实证与长程操作边界》](../../blogs/%E8%8B%B9%E6%9E%9C%E8%83%8C%E5%90%8E%E7%9A%84%E5%8D%8E%E4%BA%BA%E7%A7%91%E5%AD%A6%E5%AE%B6%EF%BC%8C%E8%A6%81%E5%81%9A%E4%B8%80%E5%AE%B6%E7%89%A9%E7%90%86AI%E7%8B%AC%E8%A7%92%E5%85%BD.md)）
- `pending_verification`：实体关系入库跳过 (权龙（Long Quan） --affiliated\_with--\> Apple)：valid\_to 非法日期（需完整 YYYY-MM-DD）（关联：[《格秩科技 Envision AI 拆解：权龙团队的物理 AI 路线、Direct3D 开源实证与长程操作边界》](../../blogs/%E8%8B%B9%E6%9E%9C%E8%83%8C%E5%90%8E%E7%9A%84%E5%8D%8E%E4%BA%BA%E7%A7%91%E5%AD%A6%E5%AE%B6%EF%BC%8C%E8%A6%81%E5%81%9A%E4%B8%80%E5%AE%B6%E7%89%A9%E7%90%86AI%E7%8B%AC%E8%A7%92%E5%85%BD.md)）

- [《格秩科技 Envision AI 拆解：权龙团队的物理 AI 路线、Direct3D 开源实证与长程操作边界》](../../blogs/%E8%8B%B9%E6%9E%9C%E8%83%8C%E5%90%8E%E7%9A%84%E5%8D%8E%E4%BA%BA%E7%A7%91%E5%AD%A6%E5%AE%B6%EF%BC%8C%E8%A6%81%E5%81%9A%E4%B8%80%E5%AE%B6%E7%89%A9%E7%90%86AI%E7%8B%AC%E8%A7%92%E5%85%BD.md)：微信原文（新质动能，2026-11-26）系对 2026-11-25 多家科技媒体同日首发通稿的二次改写。本工作台穿透抓取了首发专访报道（量子位、投资界）、团队前期已发表的算法谱系原件（HKUST/Altizure MVSNet arXiv:1804.02505；DreamTech Direct3D-S2 arXiv:2505.17412；SIGGRAPH Asia 2026 / ACM TOG Direct3D-V3；蚂蚁灵波 LingBot-Map arXiv:2604.14141 与 LingBot-World 2.0 arXiv:2607.07534）、NVIDIA Seattle Robotics Lab 的 RoboLab-120 实测报告（Astranomy）、NYU AdaJEPA（arXiv:2606.32026）及 2020 年 Niantic 收购 6D.ai 原始报道。逐项核实了团队谱系与 74.8% 基准的隐藏前提（仿真推理期间暂停物理时钟且单集开销 36.40 美元），同时纠正原文将 6D.ai 买方误写为谷歌的事实偏差，并将格秩科技未公开的模型权重、客户合同与单场景 10 美元建模基准显式隔离为 not\_disclosed / pending\_verification 缺口。
