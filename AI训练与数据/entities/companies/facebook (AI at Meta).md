# facebook (AI at Meta)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：—
- 关联账号与官方入口：
  - Hugging Face（facebook (AI at Meta)）：[账号主页](https://huggingface.co/facebook) · 登记对象 `digest-publisher-0f26a950fd3db040682b92dc`

<!-- curated-profile:begin -->
- 主体定位：Facebook（现母公司 Meta Platforms, NASDAQ: META）创立于 2004 年，为全球规模最大的社交网络与数字广告巨头之一。在 Nikesh Arora 2026 年 11 月访谈引述的数据中，其核心应用家族每日活跃交互规模已达约 36.5 亿用户级入口，构成极高并发的企业基础设施暴露面。
- 战略关联：2014 年 Facebook 在 Oculus 尚处于工业园原型阶段且刚完成 CES 晚宴展示后即果断全资收购 Oculus，直接截胡 Nikesh Arora 与 Egon Durban 的个人天使支票；在 AI 与开源权重模型（如 Llama 系列）时代，其庞大的终端用户入口亦与企业级安全防护需求高度耦合。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Oculus](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/Oculus.md) · 并购 / 接盘（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [@JeanRemiKing (Jean-Rémi King)：We're very happy to release Universal Brain Model 🧠](../../blogs/%40JeanRemiKing%20%28Jean-R%C3%A9mi%20King%29%EF%BC%9AWe%27re%20very%20happy%20to%20release%20Universal%20Brain%20Model%20%F0%9F%A7%A0.md)

2026-12-09 · 来源：Meta FAIR · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%40JeanRemiKing%20%28Jean-R%C3%A9mi%20King%29%EF%BC%9AWe%27re%20very%20happy%20to%20release%20Universal%20Brain%20Model%20%F0%9F%A7%A0.md) · [微信原件](../../../../raw/f6fc592e6d001d87c7b7fe4471f745ccacb21a0aceb2d081d42af5476c288928) · 固定版本 `digest-material-f6fc592e6d001d87c7b7fe4471f745ccacb21a0aceb2d081d42af5476c288928@1`

> A single foundation model to scale with human brain activity: trained on \>100k hours of EEG, MEG, intracranial, fMRI & fNIRS recordings, it ranks first on every device of NeuralBench.

关联一手材料：

- facebook/universal-brain-base（AI at Meta (facebook)）· [原站](https://huggingface.co/facebook/universal-brain-base) · [本地原件](../../../../raw/97c2baf2f336080f110bd525226da12c10ec1e2d9fc0afe6a0cd020a2cd379b3) · 版本 `digest-material-97c2baf2f336080f110bd525226da12c10ec1e2d9fc0afe6a0cd020a2cd379b3@1`
  > load\_processor and load\_encoder take device="eeg", "meg", "ieeg", "fnirs" and "fmri"; load\_encoder(..., representation="registers") returns the 4 register tokens instead, and hf://facebook/universal-brain-base@\<revision\> pins a revision. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：在NeuralBench全五类设备取得总分第一的universal-brain-large（308M编码器参数 / 354M总参数）权重仍标记为coming soon，未公布具体发布时间表，且已发布的v0.1权重（xtiny至base）基于可分发子集训练而非完整113,100小时研究合集。 [线索](https://github.com/facebookresearch/universal-brain)（关联：[《@JeanRemiKing (Jean-Rémi King)：We're very happy to release Universal Brain Model 🧠》](../../blogs/%40JeanRemiKing%20%28Jean-R%C3%A9mi%20King%29%EF%BC%9AWe%27re%20very%20happy%20to%20release%20Universal%20Brain%20Model%20%F0%9F%A7%A0.md)）
- `extraction_failed`：6.83 MB技术报告PDF（universal\_brain\_model.pdf）在GitHub页面受iframe预览机制限制未能直接抽取原始PDF全文，五设备细分基准分数表及部分消融实验数字依据Meta FAIR官方演示页、GitHub README、Hugging Face模型卡及独立技术媒体对报告的引用核验。 [线索](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf)（关联：[《@JeanRemiKing (Jean-Rémi King)：We're very happy to release Universal Brain Model 🧠》](../../blogs/%40JeanRemiKing%20%28Jean-R%C3%A9mi%20King%29%EF%BC%9AWe%27re%20very%20happy%20to%20release%20Universal%20Brain%20Model%20%F0%9F%A7%A0.md)）
- `unavailable`：一手获取失败：Universal Brain Model | Meta FAIR (ValueError) [线索](https://aidemos.atmeta.com/universal-brain/)（关联：[《@JeanRemiKing (Jean-Rémi King)：We're very happy to release Universal Brain Model 🧠》](../../blogs/%40JeanRemiKing%20%28Jean-R%C3%A9mi%20King%29%EF%BC%9AWe%27re%20very%20happy%20to%20release%20Universal%20Brain%20Model%20%F0%9F%A7%A0.md)）

- [《@JeanRemiKing (Jean-Rémi King)：We're very happy to release Universal Brain Model 🧠》](../../blogs/%40JeanRemiKing%20%28Jean-R%C3%A9mi%20King%29%EF%BC%9AWe%27re%20very%20happy%20to%20release%20Universal%20Brain%20Model%20%F0%9F%A7%A0.md)：已由X首发帖（@JeanRemiKing, 2026-12-09）穿透定位并读取Meta FAIR官方交互演示与博客页（aidemos.atmeta.com/universal-brain/）、GitHub官方仓库（facebookresearch/universal-brain）及Hugging Face模型卡（facebook/universal-brain-base），并交叉核验了基于技术报告的第三方独立技术报道（THE DECODER、XenoSpectrum）。6.83 MB技术报告PDF本身因浏览器iframe限制未能直接抽取全文，相关实验消融与差异已在gaps中登记。
