# Ideogram

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：含订阅制、按量积分与 REST API 单价 Apache 2.0 推理代码仓库 托管 ideogram-4-nf4 与 ideogram-4-fp8 权重
- 关联账号与官方入口：
  - GitHub（Ideogram）：[账号主页](https://github.com/ideogram-oss) · 登记对象 `digest-publisher-63138c6b3aa98c97faa1f81b` — Apache 2.0 推理代码仓库
  - Hugging Face（Ideogram）：[账号主页](https://huggingface.co/ideogram-ai) · 登记对象 `digest-publisher-678b5cf5671503a31d101990` — 托管 ideogram-4-nf4 与 ideogram-4-fp8 权重
  - Website（Ideogram）：[机构／作者主页](https://ideogram.ai/) · 登记对象 `digest-publisher-01bf3064065c027d075cd482` — 含订阅制、按量积分与 REST API 单价

<!-- curated-profile:begin -->
## 背景与核心定位
- 公司与创始团队：总部位于多伦多的视觉生成基础模型公司，由前 Google Brain 研究员 Mohammad Norouzi（CEO）、Jonathan Ho、William Chan 与 Chitwan Saharia（Google Imagen 及 DDPM 扩散模型核心作者群）联合创立，主打图像内文字渲染、空间版式可控性与平面设计工作流（[a16z 投资公告](https://a16z.com/announcement/investing-in-ideogram/)）。
- 融资背景：2023 年 8 月完成 \$16.5M 种子轮（Andreessen Horowitz 与 Index Ventures 联合领投），2024 年 2 月完成 \$80M A 轮融资（a16z 领投，Index Ventures、Redpoint Ventures、Pear VC、SV Angel 参投）。
- 模型矩阵与开源策略：2026-06-03 发布首个开源权重图像基础模型 Ideogram 4.0（9.3B 参数单流 DiT + 冻结的 `Qwen3-VL-8B-Instruct` 文本编码器），采用「Apache 2.0 推理代码 + Gated 非商用量化权重 + 自托管商业许可（\$300/月起）+ 托管 API/订阅制」分层变现，并持续迭代闭源托管旗舰模型 Ideogram 4.5 与 Ideogram 4.6（[Ideogram 4.0 技术博客](https://ideogram.ai/blog/ideogram-4.0/)，[授权页](https://ideogram.ai/licensing)）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Mohammad Norouzi](../people/Mohammad%20Norouzi.md) · 创立 · Co-founder & CEO（rule_verified/verified）
- ← [a16z](../funds/a16z.md) · 投资 / 领投 · Seed Co-lead (\$16.5M) & Series A Lead (\$80M, 2024-02) [2023-08-01..至今]（rule_verified/verified）
- ← [Mohammad Norouzi](../people/Mohammad%20Norouzi.md) · 任职 / 隶属 · CEO（rule_verified/verified）
- ← Index Ventures · 投资 / 领投 · Seed Co-lead (\$16.5M) & Series A [2023-08-01..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Ideogram’s Open-Weights Image Model and the Future of Design](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)

2026-06-15 · 来源：AI + a16z · Ideogram · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md) · [微信原件](../../../../raw/4a936f69db25e7087dac582923b10db7c968564d6c182bdfc3e019a299b38b98) · 固定版本 `digest-material-4a936f69db25e7087dac582923b10db7c968564d6c182bdfc3e019a299b38b98@1`

> Yoko Li and Justine Moore speak with Ideogram founder and CEO Mohammad Norouzi about image generation models, design workflows, and the evolving relationship between AI and creative work.

> The conversation covers Ideogram's decision to release an open-weight model, the challenges of generating text and layouts within images, and why controllability has become an increasingly important area of research.

关联一手材料：

- Ideogram 4.0 Technical Details: Open model at the forefront of design（Ideogram）· [原站](https://ideogram.ai/blog/ideogram-4.0/) · [本地原件](../../../../raw/0cbfc3438f6ae55f669480895eef851cf8ca8b16d41b8091a82c37a3e41e373b) · 版本 `digest-material-0cbfc3438f6ae55f669480895eef851cf8ca8b16d41b8091a82c37a3e41e373b@1`
  > Our first open-weight foundation model. A 9.3B single-stream Diffusion Transformer, trained from scratch, with a vision-language text encoder and structured JSON prompts. — 原文提取
- ideogram-oss/ideogram4 官方推理仓 README 与基准明细（Ideogram）· [原站](https://raw.githubusercontent.com/ideogram-oss/ideogram4/main/README.md) · [本地原件](../../../../raw/baac6e04de78b700b52942b716b3eff654aa00449a0ae2ba7c43f47868fd1c8e) · 版本 `digest-material-baac6e04de78b700b52942b716b3eff654aa00449a0ae2ba7c43f47868fd1c8e@1`
  > Ideogram 4 is Ideogram's first open-weight text-to-image model. It is a state-of-the-art foundation model trained from scratch — not a fine-tune of any existing model. — 原文提取
- Ideogram Licensing: Open Weights, Self-Serve Commercial & Enterprise（Ideogram）· [原站](https://ideogram.ai/licensing) · [本地原件](../../../../raw/7db04c36989a36c0b13d24aba268f5a84a0e6d424fbb864542cd238cef1410d2) · 版本 `digest-material-7db04c36989a36c0b13d24aba268f5a84a0e6d424fbb864542cd238cef1410d2@1`
  > Download Ideogram model weights from Hugging Face for research, evaluation, and personal projects. Free under the Ideogram Non-Commercial Model Agreement. — 原文提取
- Ideogram Pricing: Plans, Credits and API Rates（Ideogram）· [原站](https://ideogram.ai/api-pricing) · [本地原件](../../../../raw/f4890b12e7a65143756fc42a8d520d622dabf2f3ea3f7d279c4d812080831379) · 版本 `digest-material-f4890b12e7a65143756fc42a8d520d622dabf2f3ea3f7d279c4d812080831379@1`
  > Each generation uses credits by model and settings. When priority credits run out, you keep generating in the slow queue, except for features that need priority credits. MCP usage draws from the same subscription. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：AI + a16z 第 101 期（42:56）完整音频逐字稿未在 Simplecast RSS 或 a16z 官网发布，且 YouTube 视频（MnCBp01Bci8）触发未登录人机校验，播客现场逐句问答原话未取回。 [线索](https://www.youtube.com/watch?v=MnCBp01Bci8)（关联：[《Ideogram’s Open-Weights Image Model and the Future of Design》](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)）
- `unavailable`：Hugging Face 模型权重仓（ideogram-ai/ideogram-4-fp8 与 ideogram-4-nf4）启用 Gated 许可门禁并返回 HTTP 401，未直接拉取 HF Model Card 完整量化评测对比表。 [线索](https://huggingface.co/ideogram-ai/ideogram-4-nf4)（关联：[《Ideogram’s Open-Weights Image Model and the Future of Design》](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)）
- `not_disclosed`：Ideogram 官方未披露 Ideogram 4.0 训练集群卡数、训练语料规模、自托管商业授权付费客户数及最新 ARR 与毛利率；亦未公开 4.5/4.6 迭代型号的具体参数规模。 [线索](https://ideogram.ai/blog/ideogram-4.0/)（关联：[《Ideogram’s Open-Weights Image Model and the Future of Design》](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)）

- [《Ideogram’s Open-Weights Image Model and the Future of Design》](../../blogs/Ideogram%E2%80%99s%20Open-Weights%20Image%20Model%20and%20the%20Future%20of%20Design.md)：AI + a16z 第 101 期播客（2026-06-15）由 Yoko Li 与 Justine Moore 对话 Ideogram 创始人兼 CEO Mohammad Norouzi；已穿透核验 Ideogram 4.0 官方技术博客（2026-06-03）、GitHub 推理仓（ideogram-oss/ideogram4）、非商用与自托管商业授权条款及托管 API 定价页。播客 42:56 音频全文逐字稿因官方未公布且 YouTube 受人机校验阻断保留 unavailable 缺口。
