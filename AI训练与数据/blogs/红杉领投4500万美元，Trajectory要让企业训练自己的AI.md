---
title: "Trajectory raises $45M to make AI model training accessible to nontechnical experts（Trajectory 4500万美元A轮与企业级持续后训练平台）"
type: blog_digest
sector: "AI训练与数据"
source: "TechCrunch / Marina Temkin"
published_at: "2026-11-02"
raw_sha256: "b7819eb4a7303e3a8df0bef16c200331b6e43c902b32991893882cf567382e0a"
material_version: "digest-material-b7819eb4a7303e3a8df0bef16c200331b6e43c902b32991893882cf567382e0a@1"
origin_url: "https://techcrunch.com/2026/11/02/trajectory-raises-45m-to-make-ai-model-training-accessible-to-nontechnical-experts"
trigger_source: "赛博译栈"
trigger_url: ""
trigger_title: "红杉领投4500万美元，Trajectory要让企业训练自己的AI"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.5805
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "press"
---

<a id="digest-b7819eb4a7303e3a"></a>
# Trajectory raises \$45M to make AI model training accessible to nontechnical experts（Trajectory 4500万美元A轮与企业级持续后训练平台）

2026-11-02 · TechCrunch / Marina Temkin · 有来源缺口

[本地原件归档](../../../raw/b7819eb4a7303e3a8df0bef16c200331b6e43c902b32991893882cf567382e0a) · 固定材料版本 `digest-material-b7819eb4a7303e3a8df0bef16c200331b6e43c902b32991893882cf567382e0a@1` · [一手原站](https://techcrunch.com/2026/11/02/trajectory-raises-45m-to-make-ai-model-training-accessible-to-nontechnical-experts)

## 核心观点

- ==观点==：Trajectory获4500万美元A轮融资，产品核心在于将生产环境人工纠偏转化为企业专有模型的持续后训练。
- ==核心定义==：企业级持续学习后训练平台，把开源模型生产轨迹中的修改与接管信号过滤评估后再训练并重新部署。
- 背景与归属：TechCrunch报道融资消息；利益披露：创始人Ronak Malde陈述商业定位，竞品与模型商挤压属行业结构风险。

## 融资概况与业务定位：填补通用能力与私有规则的错位

据TechCrunch报道，成立约一年的AI初创公司Trajectory于2026年11月2日宣布完成4500万美元A轮融资，投后估值达3亿美元。本轮由红杉资本（Sequoia Capital）领投，英伟达、Bessemer Venture Partners与Bain Capital Ventures跟投。

### 创始团队与早期客户验证

- 三位创始人来自斯坦福大学，曾就职于Google DeepMind与苹果；联合创始人Ronak Malde提出核心痛点：基础模型如同聪明的博士生，缺少特定律所合同审查标准、诊所诊疗习惯或客服退货细则等非公开业务知识。
- 早期客户名单覆盖Harvey、Rogo、Decagon、Mercor及英伟达等垂类应用与AI实验室生态企业。

## 产品机制：从静态Prompt/RAG转向持续后训练循环

当企业AI从外围问答切入核心工作流时，单纯依赖GPT、Claude或开源模型配合Prompt、RAG及Agent框架难以稳定满足细粒度专业规则。Trajectory的产品化路径可拆为四步：

- 生产接入与轨迹采集：企业将开源模型接入Trajectory平台并在实际业务中运行，系统自动记录用户如何纠正模型输出、人工何时接管及具体修改内容。
- 信号筛选与评估门控：对采集到的人工行为信号进行过滤与质量评估（人工修改未必等同于正确答案，流程错误触发的接管需被剔除），避免脏数据污染训练分布。
- 自动化后训练与再部署：由律师、医生等非技术领域专家直接参与定义业务标准并触发模型后训练，验证达标后自动推回生产环境，形成使用、采集、训练、评估、再部署的持续迭代循环。

## 竞争格局与商业化隐忧

企业后训练赛道已出现多家高估值玩家竞争同一生态位：Thinking Machines Lab、Applied Compute（此前报道估值已达32.5亿美元）与Prime Intellect均在布局模型后训练及基础设施；同时基础模型厂商OpenAI与Anthropic也在持续完善自家的微调与后训练工具链。

## 交叉核查与口径边界

本工作台核查原文披露细节，识别出Trajectory商业化仍存四项未解约束：其一，企业客户自身若缺少清晰稳定的评估基准，过滤后的用户反馈仍可能诱导模型偏移；其二，报道未披露法律、金融、医疗等高敏生产数据在跨租户训练时的隐私隔离与合规方案；其三，OpenAI与Anthropic若进一步压低原生后训练门槛，第三方平台的跨模型与无代码界面壁垒将承压；其四，企业更倾向按项目一次性微调还是将其作为持续付费基础设施，尚无公开留存与净收入扩张率数据佐证。本工作台推断，其估值支撑高度依赖能否在垂直客户中证明可量化的生产准确率提升与续费粘性。

---

## 原文摘录与一手信源存证

> Trajectory近日宣布完成4500万美元A轮融资，投后估值达到3亿美元。红杉领投，英伟达、Bessemer Venture Partners和Bain Capital Ventures参与。
> — 原文摘录，PDF p.1；证据 `digest-material-b7819eb4a7303e3a8df0bef16c200331b6e43c902b32991893882cf567382e0a-excerpt-1@1`

> 这家公司成立于一年前，三个创始人来自斯坦福，分别在Google DeepMind和苹果工作过。客户包括Harvey、Rogo、Decagon、Mercor，还有英伟达。
> — 原文摘录，PDF p.1；证据 `digest-material-b7819eb4a7303e3a8df0bef16c200331b6e43c902b32991893882cf567382e0a-excerpt-2@1`

> Trajectory的联合创始人Ronak Malde打了一个比方：基础模型就像一个非常聪明的博士生，但他永远在换新工作。
> — 原文摘录，PDF p.1；证据 `digest-material-b7819eb4a7303e3a8df0bef16c200331b6e43c902b32991893882cf567382e0a-excerpt-3@1`

一手材料：

- Trajectory raises \$45M to make AI model training accessible to nontechnical experts · TechCrunch / Marina Temkin · [原站](https://techcrunch.com/2026/11/02/trajectory-raises-45m-to-make-ai-model-training-accessible-to-nontechnical-experts) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [NotebookLM](https://notebook.google.com/notebook/d14c426f-cce0-46a7-aa8e-efbe2ba1f98f) · [Drive](https://drive.google.com/file/d/1JPolhgX9IWZwiwyuZQ_3gNh-HqHCqutq/view?usp=drivesdk)
  材料版本 `digest-material-67e66a5290a54dd58fa47af14fa3611698f0f5b88908964af44b04d12481caef@1`；获取方式 `http_full_text`。
  > Whether developed by OpenAI or Anthropic or built on open source alternatives, current AI models share a critical limitation: They don’t learn from their mistakes without further training. — 原文提取
  > Businesses adapting these models for specialized fields, such as law and finance, typically get around this by fine-tuning general models. — 原文提取

归属与范围：取得TechCrunch原始报道全文；公司一手公告和可核实公司主体入口未取得，融资关键数字保留媒体归属与待核验边界。

来源缺口：

- `unavailable`：Trajectory公司关于本轮融资的一手公告未取得；当前融资细节以TechCrunch原始报道为来源。
- `not_searched`：Trajectory公司官网或官方账号入口未在本轮定位，未根据报道URL或公司名猜测主页。
- `pending_verification`：3亿美元投后估值、投资方范围与资金用途依赖单一媒体报道，待公司公告或多方一手材料核验。

[返回赛道总览](../赛道总览.md#digest-b7819eb4a7303e3a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
