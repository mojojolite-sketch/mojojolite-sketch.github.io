# Kaushil Kundalia

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：• 前NVIDIA GR00T成员、Dream Labs API负责人。 • 主研机器人基础模型数据管线与评估基础设施。 • 提出物理闭环下实验变量控制与隐性技术债防范。
- 关联账号与官方入口：
  - GitHub（Kaushil Kundalia）：[账号主页](https://github.com/kaushil24) · 登记对象 `digest-publisher-ed66d256975b81cfd1b72c61` — • 前NVIDIA GR00T成员、Dream Labs API负责人。 • 主研机器人基础模型数据管线与评估基础设施。 • 提出物理闭环下实验变量控制与隐性技术债防范。

<!-- curated-profile:begin -->
## 0. 人物核心画像

- 职务与履历：具身基础模型公司 Dream Labs（2026 年 10 月披露 \$9,000 万种子轮）创始研究员兼 Dream API 负责人；此前为 NVIDIA 通用人形机器人基础模型团队 GR00T 早期核心成员。
- 研究贡献：参与发表 GR00T N1、DreamGen 与 FLARE 等机器人基础模型与隐式世界模型论文；在 Dream Labs 主导云端共享末端执行器策略接口 Dream-1 API、Lance 列式视频数据血缘与真机服务化评测基建。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [NVIDIA](../companies/NVIDIA.md) · 任职 / 隶属 · Early Member, GR00T Team（曾任） [已离任/曾任]（rule_verified/verified）
- → [Dream Labs](../labs/Dream%20Labs.md) · 任职 / 隶属 · Founding Researcher / Dream API Lead（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [前 NVIDIA 工程师 Kaushil Kundalia 复盘具身系统工程：决定机器人能力的 95% 在模型之外](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md)

2026-11-05 · 来源：Kaushil Kundalia (Dream Labs) · D. Sculley et al. (NeurIPS 2015) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md) · [微信原件](../../../../raw/aadcf0a4850a3bfd044d0d45b30a8ff50b72ce5b127bbc44856ec0da654f4701) · 固定版本 `digest-material-aadcf0a4850a3bfd044d0d45b30a8ff50b72ce5b127bbc44856ec0da654f4701@1`

> Kaushil Kundalia 曾是 NVIDIA 机器人基础模型项目 GR00T 的早期成员，如今在Dream Labs 负责机器人基础模型接口 Dream API。在复盘过去两年的研发经历时，他提出一个判断：决定机器人表现的诸多因素中，模型只占很小一部分，周围的数据、控制和评估系统同样左右着实验结果。

> 为什么重要： 即使模型权重完全相同，改变推理与控制的配合方式、每次执行动作的长度，也可能让同一套机器人测试台给出截然不同的分数。对正在搭建实验室的团队来说，控制这些变量，直接关系到能否判断一次改进究竟来自哪里，以及哪些结果值得继续投入。

关联一手材料：

- Hidden Technical Debt in Machine Learning Systems（D. Sculley et al. / Google / NeurIPS）· [原站](https://proceedings.neurips.cc/paper/2015/file/86df7dcfd896fcaf2674f757a2463eba-Paper.pdf) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1J9FSyaSh0leUyzjsdkGmfHyiOd5X39Hc/view?usp=drivesdk) · 版本 `digest-material-1a67da09a8bd5ba9a3577176e30aa2fbd88534e6baf0bc31522b4999f643d2a1@1`
  > D. Sculley, Gary Holt, Daniel Golovin, Eugene Davydov, Todd Phillips \{dsculley,gholt,dgg,edavydov,toddphillips\}@google.com Google, Inc. — PDF p.1


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Kaushil Kundalia关于Dream API与机器人研发笔记的原始英文个人博客手记（kaushil.dev）经实测存在TLS握手异常（SSLError）无法直连抓回，SourceMind中文完整译文已归档入库，保留英文原始手记一手链接缺口。（关联：[《前 NVIDIA 工程师 Kaushil Kundalia 复盘具身系统工程：决定机器人能力的 95% 在模型之外》](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md)）
- `pending_verification`：Kundalia文中关于Dream API为首个面向公众开放的机器人基础模型API的主张（同期存在Pi API及WALL-API-1.0），以及数据管道静默错误对机器人消融实验定量影响比例，保留为研究者手记经验判断，尚未经第三方横向基准复核。（关联：[《前 NVIDIA 工程师 Kaushil Kundalia 复盘具身系统工程：决定机器人能力的 95% 在模型之外》](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md)）

- [《前 NVIDIA 工程师 Kaushil Kundalia 复盘具身系统工程：决定机器人能力的 95% 在模型之外》](../../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md)：完成来源分诊并保留归档NeurIPS 2015经典论文PDF全文（Hidden Technical Debt in Machine Learning Systems）；新增抓取Dream Labs官方Dream-1技术发布页与dreamlabs-co/dreamlabs SDK开源仓快照；核实kaushil.dev因TLS握手异常无法直接抓回，保留英文原始个人手记链接与Dream API首创性声明缺口。
