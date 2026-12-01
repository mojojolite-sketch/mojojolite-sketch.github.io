# Mohammad Norouzi

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：Ideogram 联合创始人兼 CEO
- 关联账号与官方入口：
  - X（Mohammad Norouzi）：[账号主页](https://x.com/mo_norouzi) · 登记对象 `digest-publisher-f0b1d1c2203d41380f34e898` — Ideogram 联合创始人兼 CEO

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术与产业履历：多伦多大学计算机科学博士（师承 Geoffrey Hinton 体系，专攻语义哈希与结构化表示），前 Google Brain 资深研究科学家（Staff Research Scientist），曾深度参与 Google Imagen 与扩散生成模型核心研发。
- 创业与技术主张：2022–2023 年联合创立 Ideogram 并担任 CEO。在设计生成领域反对仅靠增大参数规模或自由文本提示词的粗放路线，主张通过结构化 JSON 中间表示（`high_level_description` + `style_description` + 带坐标 `bbox` 的 `compositional_deconstruction`）把复杂版式与文字排版约束固化进预训练与推理接口，并以 Ideogram 4.0 开源量化权重拓展开发者与企业私有化部署生态（[AI + a16z 第 101 期](https://a16z.com/podcast/ai-design-and-the-power-of-open-models/)，[Ideogram 4.0 博客](https://ideogram.ai/blog/ideogram-4.0/)）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Ideogram](../companies/Ideogram.md) · 创立 · Co-founder & CEO（rule_verified/verified）
- → [Ideogram](../companies/Ideogram.md) · 任职 / 隶属 · CEO（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Ideogram’s Open-Weights Image Model and the Future of Design](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)

2026-06-15 · 来源：AI + a16z · Ideogram · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md) · [微信原件](../../../../raw/4a936f69db25e7087dac582923b10db7c968564d6c182bdfc3e019a299b38b98) · 固定版本 `digest-material-4a936f69db25e7087dac582923b10db7c968564d6c182bdfc3e019a299b38b98@1`

> Yoko Li and Justine Moore speak with Ideogram founder and CEO Mohammad Norouzi about image generation models, design workflows, and the evolving relationship between AI and creative work.

> The conversation covers Ideogram's decision to release an open-weight model, the challenges of generating text and layouts within images, and why controllability has become an increasingly important area of research.

关联一手材料：

- AI, Design, and the Power of Open Models (AI + a16z Ep. 101)（Andreessen Horowitz (AI + a16z)）· [原站](https://a16z.com/podcast/ai-design-and-the-power-of-open-models/) · [本地原件](../../../../raw/06fbde6a1c6016e0656d7defd9ad4a9a85a74ad869333b7da216859db92725fc) · 版本 `digest-material-06fbde6a1c6016e0656d7defd9ad4a9a85a74ad869333b7da216859db92725fc@1`
  > Yoko Li and Justine Moore speak with Ideogram founder and CEO Mohammad Norouzi about image generation models, design workflows, and the evolving relationship between AI and creative work. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：AI + a16z 第 101 期（42:56）完整音频逐字稿未在 Simplecast RSS 或 a16z 官网发布，且 YouTube 视频（MnCBp01Bci8）触发未登录人机校验，播客现场逐句问答原话未取回。 [线索](https://www.youtube.com/watch?v=MnCBp01Bci8)（关联：[《Ideogram’s Open-Weights Image Model and the Future of Design》](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)）
- `unavailable`：Hugging Face 模型权重仓（ideogram-ai/ideogram-4-fp8 与 ideogram-4-nf4）启用 Gated 许可门禁并返回 HTTP 401，未直接拉取 HF Model Card 完整量化评测对比表。 [线索](https://huggingface.co/ideogram-ai/ideogram-4-nf4)（关联：[《Ideogram’s Open-Weights Image Model and the Future of Design》](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)）
- `not_disclosed`：Ideogram 官方未披露 Ideogram 4.0 训练集群卡数、训练语料规模、自托管商业授权付费客户数及最新 ARR 与毛利率；亦未公开 4.5/4.6 迭代型号的具体参数规模。 [线索](https://ideogram.ai/blog/ideogram-4.0/)（关联：[《Ideogram’s Open-Weights Image Model and the Future of Design》](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)）

- [《Ideogram’s Open-Weights Image Model and the Future of Design》](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)：AI + a16z 第 101 期播客（2026-06-15）由 Yoko Li 与 Justine Moore 对话 Ideogram 创始人兼 CEO Mohammad Norouzi；已穿透核验 Ideogram 4.0 官方技术博客（2026-06-03）、GitHub 推理仓（ideogram-oss/ideogram4）、非商用与自托管商业授权条款及托管 API 定价页。播客 42:56 音频全文逐字稿因官方未公布且 YouTube 受人机校验阻断保留 unavailable 缺口。
