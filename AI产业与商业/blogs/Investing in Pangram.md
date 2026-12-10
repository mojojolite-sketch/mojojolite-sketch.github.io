---
title: "Investing in Pangram"
type: blog_digest
sector: "AI产业与商业"
source: "Andreessen Horowitz (a16z)"
published_at: "2026-12-03"
raw_sha256: "9c3341562f8108ec93862c0be25fde71279b87621cca7bcd0c90caf3366d09f4"
material_version: "digest-material-9c3341562f8108ec93862c0be25fde71279b87621cca7bcd0c90caf3366d09f4@1"
origin_url: "https://www.a16z.news/p/investing-in-pangram"
trigger_source: "The a16z Show (a16z Podcast)"
trigger_url: "https://www.a16z.news/p/investing-in-pangram"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
topic_confidence: 0.5974
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "exchange"
---

<a id="digest-9c3341562f8108ec"></a>
# Investing in Pangram

2026-12-03 · Andreessen Horowitz (a16z) · 有来源缺口

[本地原件归档](../../../raw/9c3341562f8108ec93862c0be25fde71279b87621cca7bcd0c90caf3366d09f4) · 固定材料版本 `digest-material-9c3341562f8108ec93862c0be25fde71279b87621cca7bcd0c90caf3366d09f4@1` · [一手原站](https://www.a16z.news/p/investing-in-pangram)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Pangram（核心定义）==：面向文本、图像与视频的内容溯源与 AI 检测基础设施平台，输出从 100% 人类创作到 100% AI 生成的连续评分，并细分标注 AI-assisted（人类撰写后经 AI 编辑润色）与完全 AI-generated（完全由 AI 生成）的片段边界，解决生成式 AI 零边际成本泛滥下人类输入难以验证的信任缺口。
- 背景与归属：本文首发于 Andreessen Horowitz（a16z）官方 Substack 通讯（2026 年 12 月 3 日），作者为 a16z 投资合伙人 Olivia Moore。利益披露方面，a16z 系 Pangram 本轮 5000 万美元 Series A 领投方，且 Olivia Moore 随本轮投资加入 Pangram 董事会（Board），全文属于领投机构立场下的投资备忘录，天然侧重正面商业叙事与低误报优势，未充分展开争议案例、未披露估值与营收财务指标。
- 核心实证与边界：备忘录披露 Pangram 公开研究误报率约为万分之一（1/10,000），并在 GPT-6 Astra 发布当日对其输出取得 99.6% 检测准确率。本工作台核查外部实证与工程边界发现：芝加哥大学学者 Brian Jabarian 与 Alex Imas（2025）工作论文测试证实 Pangram 在多数阈值下误报率接近零（假阴性率约 2%–4%）；但 CEO Max Spero 向 Fast Company 透露，面对未专门训练过的「拟人化改写器（humanizer）」工具时，检出率会降至 50%–70%，且 Pangram 模型卡及第三方测试显示其在 50 词以下短文本与非英语多语种样本（18 种语言漏检率 1.99%）上的可靠性明显下降。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: Training process for the Pangram AI-generated text classifier. An initial c…](assets/auto_pdf_9c334156_fig1.webp)
![原论文 p.3 · Figure 2: Overall results. (Left): Accuracy by detection method. (Right): False posit…](assets/auto_pdf_9c334156_fig2.webp)
![原论文 p.4 · Figure 3: Accuracy by Domain. Pangram outperforms GPTZero and Originality on all 10 d…](assets/auto_pdf_9c334156_fig3.webp)
![原论文 p.5 · Figure 4: False Positive and False Negative Rates by Domain. Other models show bias t…](assets/auto_pdf_9c334156_fig4.webp)
![原论文 p.6 · Figure 5: Recall at 1% FPR by LLM that generated the AI text. Pangram’s performance r…](assets/auto_pdf_9c334156_fig5.webp)
![原论文 p.7 · Figure 6: False positive rates on the TOEFL benchmark. Pangram is the only model to a…](assets/auto_pdf_9c334156_fig6.webp)
![原论文 p.11 · Figure 7: Scaling laws: loss and accuracy against number of training examples seen.…](assets/auto_pdf_9c334156_fig7.webp)
<!-- primary-visual-gallery:end -->

### 投资逻辑：内容泛滥下的「人类输入」稀缺性

在生成式 AI 能够以近乎零边际成本按需无限生成文本、图像与视频的环境下，内容供给不再稀缺，可验证的「人类输入（human input）」成为核心稀缺资产。a16z 将 Pangram 定位为使人类输入可验证的基础设施层。

从产品哲学上看，Pangram 创始人 Max Spero、Bradley Emi 与 a16z 均认为，AI 参与度高低与内容质量之间缺乏简单对应关系：100% AI 与 0% 人类创作未必低劣，0% AI 与 100% 人类创作也未必优质，许多场景下深度使用 AI 反而提升产出。真正需要解决的问题在于区分「人类构思并由 AI 辅助润色（AI-assisted）」与「全自动低投入生成（AI-generated）」，避免低成本 AI 垃圾内容淹没教育、出版与招聘流程。

### 产品矩阵、技术精度与核查纠偏

Pangram 从文本检测起步，现已扩展至图像与视频模态，构建了面向个人与企业的双端分发网络：
- 个人消费者端：提供 Web 应用、Chrome 浏览器扩展、Gmail 插件，以及在 X 平台直接 `@pangram` 触发帖子检测的轻量化入口。
- 企业集成端：支持标准 API、MCP（Model Context Protocol）协议接入及定制化工作流集成。

在市场成立条件上，AI 检测属于典型的「高精度门槛」赛道，早期产品因误报率过高（如曾将美国《独立宣言》（Declaration of Independence）判定为 AI 生成）而丧失公信力。Pangram 强调通过公开学术研究、向研究者免费开放测试权限以及设立已确认误报赏金（bounty）机制来建立信任。本工作台核查 arXiv 技术报告（arXiv:2402.14873）及后续技术报道，Pangram 核心训练壁垒在于基于 Transformer 分类器结合「负样本挖掘（negative mining / synthetic mirror）」：利用 2022 年前确定为人类创作的历史语料，一旦模型产生误报或高不确定性判断，即自动生成同主题的 AI 合成镜像文本进行对比微调，从而将误报率压缩至主流竞品难以企及的量级。

| 核查维度 | a16z 备忘录表述 | 本工作台核查与外部一手补充 | 偏差与边界说明 |
| :--- | :--- | :--- | :--- |
| 误报率与准确率 | 公开研究误报率约 1/10,000；GPT-6 Astra 发布日准确率 99.6% | Pangram 4 模型卡称 52 万英文样本漏检率 0.37%；GPT-6 Astra 假阴性率 0.41%；Pangram 4 宣称误报率降至 1/24,000 | 自测高准确率成立，但 50 词以下短文本与多语种（1.99% 漏检）精度显著回落 |
| 对抗绕过能力 | 未提及改写绕过风险 | Max Spero 向 Fast Company 承认，针对未训练过的 humanizer 工具，检出率仅 50%–70% | 存在持续的攻防拉锯，模型需不断针对新改写工具追加定向训练 |
| 行业需求增速 | 作文竞赛投稿量同比上升 53%，求职申请量上升 43% | 备忘录未披露上述两组百分比数据的统计样本、时间区间与原始出处 | 属于定性趋势佐证，缺乏独立审计口径，不宜直接外推至全行业均值 |
| 融资与参投方 | 仅披露 a16z 领投 5000 万美元 Series A | Business Wire 通稿及 Bloomberg 披露：FirstMark、Menlo Ventures、Haystack、ScOp Venture Capital 参投，估值约 2.5 亿美元（较 2026 年 7 月 5000 万美元估值涨 5 倍） | 补全了完整资本结构与 5 个月估值跃迁轨迹 |

### 创始团队履历与公司演进

Pangram 的高检测精度依托于两位斯坦福大学（Stanford）本科同寝室校友组成的创始团队：
- Max Spero（联合创始人兼 CEO）：曾任职于 Google 与自动驾驶公司 Nuro。
- Bradley Emi（联合创始人）：曾参与早期 Tesla Autopilot 研发，并在 AI 生物医药公司 Absci 从事 AI 研究。

两人于 2023 年重聚创业，最初公司名为 Checkfor.ai，切入点是验证线上交易平台的评论真实性。Olivia Moore 早在 Pre-seed 阶段即接触过 Max Spero，当时因阶段过早放弃投资并对此抱有遗憾；直至 2026 年 7 月 Pangram 完成由 Menlo Ventures 领投的 900 万美元融资（估值 5000 万美元）并实现与 Substack 的集成后，公司业务加速扩张，最终促成本轮 a16z 领投 5000 万美元 Series A 并由 Olivia Moore 出任董事。

### 商业落地场景与行业治理争议

当前 Pangram 的核心付费客群集中在承受 AI 批量提交冲击的机构端，包括学校、出版机构与招聘团队，用于评估投稿或求职背后的真实人类投入。根据 Business Wire 披露，Substack 已引入 Pangram 提升内容透明度，新闻可信度评级机构 NewsGuard 则利用其实时识别 AI 内容农场。在消费端，面对消费者对合成内容截然相反的态度（部分用户拥抱如《Fruit Love Island》等 AI 创作内容，另一部分用户高度排斥），Pangram 充当内容溯源校验器。

本工作台核查显示，伴随 Pangram 在传统出版界与新闻业成为事实上的检测标准，其引发的外部治理争议同样在升温：2026 年下半年多起文学奖（如非洲凯恩奖、CBC 文学奖）入围或获奖作品因被 Pangram 标红而陷入抄袭/代写风波；部分作家与非英语母语创作者担忧，过度依赖 AI 检测器会导致作者刻意规避特定修辞结构以求「看起来像人类」，进而造成文风扁平化。对此，Max Spero 于 2026 年 12 月公开表态称，任何 AI 检测工具都不应被视作「绝对不会出错的裁决者」，机构在审稿与评估中仍需将检测分数视为辅助信号结合人工判断。

### 核心观点

- ==观点==：基于 a16z 备忘录与本工作台核查，Pangram 凭借「万分之一」级超低误报率与负样本镜像训练壁垒，在 AI 文本检测赛道建立了显著的机构级口碑与多平台分发网络，并借由 5000 万美元 Series A 估值跃升至 2.5 亿美元；但其商业护城河正面临前沿模型文风泛化、未训练改写器（50%–70% 检出率）的持续对抗，以及出版教育场景下「检测分数误用」引发的行业反弹，长期留存将取决于其向图像/视频多模态与企业工作流合规定价的成功延伸。

---

## 原文摘录与一手信源存证

> In a world where all content can be infinitely generated by AI on-demand, the most scarce and valuable resource becomes human input. Pangram is the foundational layer that makes that human input verifiable, which is why we at a16z are excited to lead their \$50 million Series A.
> — 原文摘录，文字段落 1；证据 `digest-material-9c3341562f8108ec93862c0be25fde71279b87621cca7bcd0c90caf3366d09f4-excerpt-1@2`

> Per its published research, Pangram’s false positive rate is about 1 in 10,000. On the day GPT-6 Astra was released, Pangram was 99.6% accurate on its outputs, and this accuracy is only improving over time.
> — 原文摘录，文字段落 2；证据 `digest-material-9c3341562f8108ec93862c0be25fde71279b87621cca7bcd0c90caf3366d09f4-excerpt-2@2`

一手材料：

- Investing in Pangram · The a16z Show (a16z Podcast) · [原站](https://www.a16z.news/p/investing-in-pangram) · [主体档案：a16z](../entities/funds/a16z.md) / [主体档案：a16z News](../entities/funds/a16z%20News.md) · [本地原件](../../../raw/9c3341562f8108ec93862c0be25fde71279b87621cca7bcd0c90caf3366d09f4)
  材料版本 `digest-material-9c3341562f8108ec93862c0be25fde71279b87621cca7bcd0c90caf3366d09f4@1`；获取方式 `tg_approved_full_text`。
  > In a world where all content can be infinitely generated by AI on-demand, the most scarce and valuable resource becomes human input. Pangram is the foundational layer that makes that human input verifiable, which is why we at a16z are excited to lead their \$50 million Series A. — 原文提取
  > Per its published research, Pangram’s false positive rate is about 1 in 10,000. On the day GPT-6 Astra was released, Pangram was 99.6% accurate on its outputs, and this accuracy is only improving over time. — 原文提取
- Technical Report on the Pangram AI-Generated Text Classifier · Pangram Labs (Bradley Emi, Max Spero)  · [原站](https://arxiv.org/abs/2402.14873) · [主体档案：Pangram Labs](../entities/companies/Pangram%20Labs.md) · [本地原件](../../../raw/f1eb97124e98a18e49716518fad624d912eb44e8f3aa930d0b4808580dafe0e5)
  材料版本 `digest-material-f1eb97124e98a18e49716518fad624d912eb44e8f3aa930d0b4808580dafe0e5@1`；获取方式 `http_full_text`。
  > Abstract:We present Pangram Text, a transformer-based neural network trained to distinguish text written by large language models from text written by humans. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已通过原文链接及外部权威报道、技术论文完成交叉核查：确认 a16z.news 为 Andreessen Horowitz 官方 Substack 渠道首发原文（2026-12-03），并与 Business Wire 通稿、Bloomberg 估值报道、arXiv:2402.14873 技术报告及 Fast Company/TechCrunch 采访核对边界条件。

来源缺口：

- `not_disclosed`：a16z 备忘录未披露 Pangram 5000 万美元 Series A 的投后估值（Bloomberg 报道为 2.5 亿美元）、历史营收/ARR 及客户付费转化率等核心财务指标。
- `not_disclosed`：备忘录引用的「作文竞赛投稿量同比上升 53%」与「求职申请量上升 43%」未注明统计来源、样本范围与时间口径。
- `not_disclosed`：备忘录提及 Pangram 已扩展至图像与视频检测，但未披露图像与视频模态在公开基准测试下的准确率与误报率数据。
- `conflict`：备忘录突出 99.6% 检测准确率与万分之一误报率，但 CEO Max Spero 在外部采访中披露面对未针对性训练的 humanizer 改写工具检出率降至 50%–70%，且短文本（50 词以下）及多语种检测精度存在明显下降边界。
- `unverified_claim`：实体关系入库跳过 (Max Spero --founded--\> Pangram Labs)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `unverified_claim`：实体关系入库跳过 (Bradley Emi --founded--\> Pangram Labs)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `unverified_claim`：实体关系入库跳过 (Menlo Ventures --invested\_in--\> Pangram Labs)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `unverified_claim`：实体关系入库跳过 (Substack --partners\_with--\> Pangram Labs)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-9c3341562f8108ec) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
