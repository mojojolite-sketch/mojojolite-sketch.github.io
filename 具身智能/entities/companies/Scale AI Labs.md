# Scale AI Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：Scale AI Labs 官方博客 通过Physical AI Data Engine与UR AI Trainer嵌入工业协作臂数据采集，同时定位水平模型训练基础设施。
- 关联账号与官方入口：
  - official\_blog（Scale AI Labs）：[机构／作者主页](https://labs.scale.com/) · 登记对象 `digest-publisher-11ab626d68d50461e40c8045` — Scale AI Labs 官方博客
  - 公司官网（Scale AI）：[机构／作者主页](https://scale.com/) · 登记对象 `digest-publisher-07988b08822af96329575969` — 通过Physical AI Data Engine与UR AI Trainer嵌入工业协作臂数据采集，同时定位水平模型训练基础设施。

<!-- curated-profile:begin -->
## 0. 核心研究定位与基准实证画像（Curated Dossier）

- 机构概况与利益激励结构：Scale AI Labs（SEAL，Safety, Evaluations, and Alignment Lab）隶属于全球头部 AI 训练数据与人类专家强化学习（RLHF）服务商 Scale AI。其核心学术—商业闭环在于联合顶尖高校与专科专家构建高难度受控智能体评测基准，量化通用前沿模型在垂直高风险行业的失效模式，同时为其商业化专科专家过程监督数据（Clinician-in-the-loop Rubric Data）建立行业质量标准。
- 医疗纵向 EHR 代表作 CliniCARE-Bench（arXiv:2608.07796，2026-08）核心实证：
  - 联合团队与真实病历底座：联合斯坦福大学医学院、埃默里大学、范德堡大学医学中心与加州大学圣克鲁兹分校，基于真实重症与住院去标识化数据库 MIMIC-IV (v3.1) 构建 750 例患者纵向电子病历案例（覆盖 14 个美国医学专业委员会 ABMS 专科、25 类临床审核场景与 10 项核心推理能力）。
  - 受控工具沙箱与四元校准拒答机制：智能体必须在凭证隔离的受控工具服务器中主动检索多表纵向病历，并在 Yes / No / Indeterminate: Lack of Data（缺数待定）/ Indeterminate: Medically Ambiguous（医学模糊待定） 四元空间中作答。
  - 16 个智能体评测核心发现：四分类原始准确率仅 65.3%–76.1%（远低于静态 MedQA / USMLE 的 >90%）；按病例级加权过程量表扣除违规捷径后，无缺陷准确率（Defect-Free Accuracy）进一步暴跌 4.8–14.8 个百分点（最高约 ~20% 表面正确裁决系因错误理由蒙对）；且全部 16 个受测系统均存在系统性拒答不足（Under-Abstention），揭示了当前结果导向 RL 推理模型在证据残缺临床病历中强行臆断的系统安全隐患。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Elorian](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Elorian.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
- → [UC Santa Cruz](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/labs/UC%20Santa%20Cruz.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
- ← [Jade Choghari](../people/Jade%20Choghari.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- → [Universal Robots](../companies/Universal%20Robots.md) · 联合发布 UR AI Trainer（依托 100,000+ 存量协作臂主从遥操数采） [2026-03-16..至今]（decision1_verified/verified）
- ← Sahil Bhaiwala · 任职 / 隶属（曾任） [已离任/曾任]（rule_verified/verified）
- ← Razvan-Gabriel Dumitru · 任职 / 隶属 · Researcher（rule_verified/verified）
- → Vanderbilt University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- ← [Xingang Guo](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Xingang%20Guo.md) · 任职 / 隶属 · Researcher (SEAL Lab)（rule_verified/verified）
- ← Edgar Arakelyan · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Isaac Ng · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [Elorian](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Elorian.md) · 合作 / 联合研发 · Humanity's Sixth Sense (HSS)（rule_verified/verified）
- → Emory University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Stanford University](../labs/Stanford%20University.md) · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Daytona](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Daytona.md) · 合作 / 联合研发 · sandbox\_compute\_infrastructure [2026-12-01..至今]（rule_verified/verified）
- → Center for AI Safety (CAIS) · 合作 / 联合研发 · benchmark [2025-01-24..至今]（human_certified/verified）
- ← Yunzhong He · 任职 / 隶属 · Research [2026-10-14..至今]（human_certified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《估值超170亿！兄弟俩把“世界模型”塞进焊枪，年营收暴涨17倍》（1 条）

关联文章：[《估值超170亿！兄弟俩把“世界模型”塞进焊枪，年营收暴涨17倍》](../../blogs/%E4%BC%B0%E5%80%BC%E8%B6%85170%E4%BA%BF%EF%BC%81%E5%85%84%E5%BC%9F%E4%BF%A9%E6%8A%8A%E2%80%9C%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E2%80%9D%E5%A1%9E%E8%BF%9B%E7%84%8A%E6%9E%AA%EF%BC%8C%E5%B9%B4%E8%90%A5%E6%94%B6%E6%9A%B4%E6%B6%A817%E5%80%8D.md)

> “物理模型足够强的部署第一环，应该是改造现有的工业机械臂，比如ScaleAI的转型，终于找到案例了”
> — 批注：研究一下这家公司，我之前的思路也是

> 导读核心结论：Path Robotics 是什么（核心定义）：将自研多模态感知栈（Sensor Stack v5）、焊接物理世界模型（Weld World Model）与边缘强化学习智能体（Obsidian）封装进交钥匙自主焊接单元（Intelligent Welding Cells）及移动焊接机器人（Welding Robot Rove），直接在现有成熟工业机械臂底座上实现高混合、低批量、装夹存在公差波动场景下的免编程自主焊接（RaaS / WaaS 交付），解决重工制造结构件非标化与熟…


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [估值超170亿！兄弟俩把“世界模型”塞进焊枪，年营收暴涨17倍](../../blogs/%E4%BC%B0%E5%80%BC%E8%B6%85170%E4%BA%BF%EF%BC%81%E5%85%84%E5%BC%9F%E4%BF%A9%E6%8A%8A%E2%80%9C%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E2%80%9D%E5%A1%9E%E8%BF%9B%E7%84%8A%E6%9E%AA%EF%BC%8C%E5%B9%B4%E8%90%A5%E6%94%B6%E6%9A%B4%E6%B6%A817%E5%80%8D.md)

2026-11-13 · 来源：Path Robotics · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%BC%B0%E5%80%BC%E8%B6%85170%E4%BA%BF%EF%BC%81%E5%85%84%E5%BC%9F%E4%BF%A9%E6%8A%8A%E2%80%9C%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E2%80%9D%E5%A1%9E%E8%BF%9B%E7%84%8A%E6%9E%AA%EF%BC%8C%E5%B9%B4%E8%90%A5%E6%94%B6%E6%9A%B4%E6%B6%A817%E5%80%8D.md) · [微信原件](../../../../raw/ef0484bf75e8ad6c86b6dfcae61b1a853cb3e0a2312d625a6f406bbf843bb2a5) · 固定版本 `digest-material-ef0484bf75e8ad6c86b6dfcae61b1a853cb3e0a2312d625a6f406bbf843bb2a5@1`

> 11月10日，位于美国俄亥俄州哥伦布市的机器人公司Path Robotics宣布完成3亿美元（22亿元人民币）E轮融资，本轮融资后公司估值达到24.5亿美元（超170亿元人民币）。

> 为此，Path Robotics开发了一套AI模型Obsidian，专门给搭载焊枪的工业机器人提供算法支持，用于解决焊接自动化难题。

关联一手材料：

- Scale AI + Universal Robots: Enabling Physical AI for Real-World Deployment（Scale AI）· [原站](https://scale.com/blog/scale-ai-universal-robots-physical-ai) · [本地原件](../../../../raw/eee9a5928573f920369e08d0393bfecedf72e6eacc9e81e142057b82746e8427) · 版本 `digest-material-eee9a5928573f920369e08d0393bfecedf72e6eacc9e81e142057b82746e8427@1`
  > , enabling physical AI applications to be deployed in challenging real-world environments. — 原文提取

### [OpenAI计划用机器人建设数据中心 / 破壳机器人开放RoboAPI / Scale AI发布53万条子任务标注数据集](../../blogs/OpenAI%E8%AE%A1%E5%88%92%E7%94%A8%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BB%BA%E8%AE%BE%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%20_%20%E7%A0%B4%E5%A3%B3%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E6%94%BERoboAPI%20_%20Scale%20AI%E5%8F%91%E5%B8%8353%E4%B8%87%E6%9D%A1%E5%AD%90%E4%BB%BB%E5%8A%A1%E6%A0%87%E6%B3%A8%E6%95%B0%E6%8D%AE%E9%9B%86.md)

2026-10-30 · 来源：Scale AI & Hugging Face / PRIME W0 / AcrossDEX / 破壳机器人 / Nua / EU-Startups (Bleu Robotics) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/OpenAI%E8%AE%A1%E5%88%92%E7%94%A8%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BB%BA%E8%AE%BE%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%20_%20%E7%A0%B4%E5%A3%B3%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E6%94%BERoboAPI%20_%20Scale%20AI%E5%8F%91%E5%B8%8353%E4%B8%87%E6%9D%A1%E5%AD%90%E4%BB%BB%E5%8A%A1%E6%A0%87%E6%B3%A8%E6%95%B0%E6%8D%AE%E9%9B%86.md) · [微信原件](../../../../raw/2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d) · 固定版本 `digest-material-2b182ce9bb5eb0289be141cbe3074accd41fe74fafe682ebafb99178930d632d@1`

> Altman 透露 OpenAI 机器人计划：参与数据中心建设，扩大算力供给10 月 29 日发布的 Cheeky Pint 访谈中，OpenAI 首席执行官 Sam Altman 表示，将把公司的机器人项目用于建设数据中心\[1\]。他设想让 AI 控制机器人参与晶圆厂运作、涡轮机或太阳能板制造，再扩大数据中心供给。面对零部件供应瓶颈，他提出用机器人制造更多组件，并将这条降低算力成本的路径定位为长期计划。

> 破壳机器人开放 RoboAPI 技术预览，用语言指令调用 Poke-Aurora 控制机械臂10 月 30 日，破壳机器人（PokeBot）开放 RoboAPI 技术预览\[2\]，让开发者调用 Poke- Aurora 控制机械臂。接口根据相机观测、机器人状态和语言指令预测动作块；配套腕部鱼眼相机与末端位姿控制，官方展示了 UR、Franka 等配置。

关联一手材料：

- FineART: Scale AI’s First Open-Source Robotics Dataset and Model | Scale Labs（Scale AI / Hugging Face）· [原站](https://labs.scale.com/blog/fineart) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1OX3Wqa7OsP0tTAdK07ksGxRjuCINuoY6/view?usp=drivesdk) · 版本 `digest-material-c9e95a68803418d8d32183d48b236ff21ba81f4e3cb22435dd8867eb7d42c3e2@1`
  > In multi-step tasks, each action depends on the last. Missing one step can cause failure in the task. — 原文提取
- FineART: Fine-grained Annotated Robotic Trajectory Dataset and Vision-Language-Action Model for Bimanual Manipulation（Jade Choghari et al. (Scale AI & Hugging Face)）· [原站](https://arxiv.org/html/2609.36416v1) · [本地原件](../../../../raw/e3cbd248d636cc9867a1d8190fc91eabb65494a69b6ffd02b03971340fdda9fa) · 版本 `digest-material-e3cbd248d636cc9867a1d8190fc91eabb65494a69b6ffd02b03971340fdda9fa@1`
  > Robots operating in real-world environments must execute complex, multi-step bimanual tasks over long horizons rather than single, isolated actions. — 原文提取


## 4. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Path Robotics未公开E轮融资对应的当年绝对营收或ARR基准数字、97%+首次合格率的大样本第三方无损探伤（NDT）工件分布明细，以及HII \$600M绩效协议中阶段性技术与交付验收的定量门槛。（关联：[《估值超170亿！兄弟俩把“世界模型”塞进焊枪，年营收暴涨17倍》](../../blogs/%E4%BC%B0%E5%80%BC%E8%B6%85170%E4%BA%BF%EF%BC%81%E5%85%84%E5%BC%9F%E4%BF%A9%E6%8A%8A%E2%80%9C%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E2%80%9D%E5%A1%9E%E8%BF%9B%E7%84%8A%E6%9E%AA%EF%BC%8C%E5%B9%B4%E8%90%A5%E6%94%B6%E6%9A%B4%E6%B6%A817%E5%80%8D.md)）
- `not_disclosed`：Scale AI与Universal Robots联合发布的UR AI Trainer尚未披露在UR 100,000+存量协作臂中的实际付费装机转化率、软件/数据分成比例及工业预训练数据集的具体发布规模。（关联：[《估值超170亿！兄弟俩把“世界模型”塞进焊枪，年营收暴涨17倍》](../../blogs/%E4%BC%B0%E5%80%BC%E8%B6%85170%E4%BA%BF%EF%BC%81%E5%85%84%E5%BC%9F%E4%BF%A9%E6%8A%8A%E2%80%9C%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E2%80%9D%E5%A1%9E%E8%BF%9B%E7%84%8A%E6%9E%AA%EF%BC%8C%E5%B9%B4%E8%90%A5%E6%94%B6%E6%9A%B4%E6%B6%A817%E5%80%8D.md)）
- `unavailable`：Cheeky Pint访谈页面(cheekypint.substack.com/p/why-sam-altman-is-against-a-single)触发Cloudflare 403阻断，未取得Altman原话全文记录，仅能依据外部公开新闻转述确认大意。（关联：[《OpenAI计划用机器人建设数据中心 / 破壳机器人开放RoboAPI / Scale AI发布53万条子任务标注数据集》](../../blogs/OpenAI%E8%AE%A1%E5%88%92%E7%94%A8%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BB%BA%E8%AE%BE%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%20_%20%E7%A0%B4%E5%A3%B3%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E6%94%BERoboAPI%20_%20Scale%20AI%E5%8F%91%E5%B8%8353%E4%B8%87%E6%9D%A1%E5%AD%90%E4%BB%BB%E5%8A%A1%E6%A0%87%E6%B3%A8%E6%95%B0%E6%8D%AE%E9%9B%86.md)）
- `unavailable`：开发者Logan Olson第5版抓糖果演示(x.com/jloganolson/status/2115920901791449142)因X页面抓取受限，未取得一手原帖正文与演示视频。（关联：[《OpenAI计划用机器人建设数据中心 / 破壳机器人开放RoboAPI / Scale AI发布53万条子任务标注数据集》](../../blogs/OpenAI%E8%AE%A1%E5%88%92%E7%94%A8%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BB%BA%E8%AE%BE%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%20_%20%E7%A0%B4%E5%A3%B3%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E6%94%BERoboAPI%20_%20Scale%20AI%E5%8F%91%E5%B8%8353%E4%B8%87%E6%9D%A1%E5%AD%90%E4%BB%BB%E5%8A%A1%E6%A0%87%E6%B3%A8%E6%95%B0%E6%8D%AE%E9%9B%86.md)）
- `pending_verification`：Bleu Robotics声称的10次示范少样本、\<=1小时部署与99%+准确率仅源自创始人在EU-Startups采访口述；破壳机器人RoboAPI与Nua Artificer亦缺乏独立第三方的跨场景复现评测报告。（关联：[《OpenAI计划用机器人建设数据中心 / 破壳机器人开放RoboAPI / Scale AI发布53万条子任务标注数据集》](../../blogs/OpenAI%E8%AE%A1%E5%88%92%E7%94%A8%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BB%BA%E8%AE%BE%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%20_%20%E7%A0%B4%E5%A3%B3%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E6%94%BERoboAPI%20_%20Scale%20AI%E5%8F%91%E5%B8%8353%E4%B8%87%E6%9D%A1%E5%AD%90%E4%BB%BB%E5%8A%A1%E6%A0%87%E6%B3%A8%E6%95%B0%E6%8D%AE%E9%9B%86.md)）

- [《估值超170亿！兄弟俩把“世界模型”塞进焊枪，年营收暴涨17倍》](../../blogs/%E4%BC%B0%E5%80%BC%E8%B6%85170%E4%BA%BF%EF%BC%81%E5%85%84%E5%BC%9F%E4%BF%A9%E6%8A%8A%E2%80%9C%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E2%80%9D%E5%A1%9E%E8%BF%9B%E7%84%8A%E6%9E%AA%EF%BC%8C%E5%B9%B4%E8%90%A5%E6%94%B6%E6%9A%B4%E6%B6%A817%E5%80%8D.md)：二手公众号《具身之家Robots》文章退居触发线索（trigger\_source）；已穿透并归档Path Robotics官方2026-11-10 E轮融资通稿、领投方Georgian投资备忘录、Path Robotics官方技术文档（llms-full.txt与Sales Overview PDF）、Rove发布通稿（2026-04-16）、AF-1发布通稿（2023-09-11）、HII HYPR协议官方新闻稿（2026-08-06）、Case Western Reserve大学创始人履历报道、Yaskawa Motoman战略合作页面，以及Scale AI与Universal Robots联合发布的UR AI Trainer官方原文；保留财务营收绝对值及HII阶段考核细则等未披露缺口。
- [《OpenAI计划用机器人建设数据中心 / 破壳机器人开放RoboAPI / Scale AI发布53万条子任务标注数据集》](../../blogs/OpenAI%E8%AE%A1%E5%88%92%E7%94%A8%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BB%BA%E8%AE%BE%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%20_%20%E7%A0%B4%E5%A3%B3%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E6%94%BERoboAPI%20_%20Scale%20AI%E5%8F%91%E5%B8%8353%E4%B8%87%E6%9D%A1%E5%AD%90%E4%BB%BB%E5%8A%A1%E6%A0%87%E6%B3%A8%E6%95%B0%E6%8D%AE%E9%9B%86.md)：SourceMind八条行业动态全面穿透：除保留Scale AI FineART博客、破壳机器人RoboAPI、Nua博客、PRIME W0与AcrossDEX 1.0论文外，新抓取并快照arXiv:2609.36416v1论文正文（含Tables 1-4与局限声明）、EU-Startups关于Bleu Robotics 500万欧元融资全文以及Nua官网完整SVG实测榜单(ArmNet268 92.84%、RoboReward 0.4308)；Cheeky Pint Altman播客页面返回403且Logan Olson X原帖无法直采，相关未得原件与缺少第三方基准的宣称保留在gaps中。
