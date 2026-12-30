---
title: "[AINews] #DeClaude — Developer sentiment toward Anthropic hits a new low... as $ANT passes $2 Trillion"
type: blog_digest
sector: "AI产业与商业"
source: "Latent Space · AINews"
published_at: "2026-12-28"
raw_sha256: "e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658"
material_version: "digest-material-e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658@1"
origin_url: "https://latent.space/p/ainews-declaude/"
trigger_source: "Latent Space · YouTube频道"
trigger_url: "https://latent.space/p/ainews-declaude/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
topic_confidence: 0.8412
doc_kind: "news"
research_lens: "company_deal"
---

<a id="digest-e1de47aa2f007b7d"></a>
# \[AINews\] #DeClaude — Developer sentiment toward Anthropic hits a new low... as \$ANT passes \$2 Trillion

2026-12-28 · Latent Space · AINews · 有来源缺口

[本地原件归档](../../../raw/e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658) · 固定材料版本 `digest-material-e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658@1` · [一手原站](https://latent.space/p/ainews-declaude/)

## 观点

- 观点：Anthropic 市值破 \$2.06 万亿同期，社区爆发 #DeClaude，矛盾在==闭源护栏、隐蔽遥测与监管游说叠加引发信任裂痕==。
- 定义：2026 年 12 月底围绕 Claude Desktop 加密遥测 Umber Finch 与研究拒答形成的抵制舆情。
- 背景与归属：Latent Space AINews（2026-12-28，swyx 编纂），汇总 X 与 Reddit 生态动态。

## 1. #DeClaude 舆情与 Umber Finch 遥测争议

- 资本与情绪背离：`$ANT` 收盘 \$154，市值达 \$2.06 万亿（较 11 月 IPO 涨约 50%），Opus/Sonnet 5.6 仍被视为公认 SOTA（Astra 与 Neon 构成“够用”竞品）。swyx 提醒 2025 年底社媒情绪由负转正曾先于 Anthropic 估值由 \$1,800 亿跃升至 \$1.5 万亿，逆向情绪拐点需保持警惕。
- 触发事件与技术细节：安全研究者 `@WildVariable01` 逆向 Windows 版 Claude Desktop 时发现远程解密的加密模块 Umber Finch（无用户退出开关），离线测试触发 153 次系统查询并生成 136 字段报告，覆盖设备/TPM 标识、BIOS/硬件清单、BitLocker/Defender/Secure Boot 状态、虚拟机指纹、监听端口与代理特征（如端口 7890 标注为 Clash）、调试器检测，以及 Claude 窗口内 5 秒键鼠活动计数（未记录按键内容）。macOS 端存在同 SHA-256 密文及 DeviceCheck/App Attest 调用。
- 官方口径与社区分化：Anthropic MTS Addy Osmani 与官方公告确认该测试于 12 月 15–27 日运行，覆盖不足 10% 的 Free/Pro/Max/Ultra 桌面端账号（排除 Team/Enterprise/API 与终端 Claude Code，员工个人账号装于办公本仍可能命中），用于打击号商与转售农场，未读取聊天或文档内容，现已远程关闭并按法定留存要求删除数据。Gergely Orosz 等工程师卸载客户端，前安保高管批评隐蔽解密机制；恶意软件研究组织 vx-underground 认为此类查询属常规反滥用指纹，温和于多数消费级软件。
- Hacker News 集中爆发：12 月 28 日周一 HN 前 22 条中有 5 条涉及 Anthropic，包含 #1《Time to DeClaude》迁移指南（797 赞）、#3 Umber Finch 痕迹检测工具、#4 社区争议汇总站 Fraude、#20 首尔大学教授 Martin Steinegger 指控 Anthropic 使用其开源工具 Foldseek 发现 FRIDGE 酶并申专利（同时 Claude 封禁其疫苗设计提示、受审研究准入自 9 月搁置）、#22 Addy Osmani 回应贴。同时 Hugging Face CEO Clément Delangue 称抵御 1.7 万动作规模的 AI Agent 攻击时被闭源 API 护栏阻拦，被迫切换开源模型。

## 2. 前沿模型、评测基准与后训练进展

![原站原图](assets/auto_web_e1de47aa_fig1.webp)

- 前沿发布与数学宣称：
  - OpenAI BSD 猜想证明宣称：Greg Brockman 宣布发布完整 Birch and Swinnerton-Dyer 猜想证明及 8 篇 GitHub 手稿，提出两套新理论框架（“合成算术相交理论”与“合成算术上同调”，共约 3 套 500 页系列稿），接续 12 月 19 日的秩猜想稿（获 48 次独立核验）。
  - Kimi K3.2 Flash：Moonshot AI 上线 1M 上下文、原生图像/视频输入 API，定价 \$0.30/MTok 输入、\$0.006/MTok 缓存输入、\$1.20/MTok 输出。
  - MAGI-2 Base（SandAI）：开源 482B 总参/27B 激活音视频基座，支持 540p/720p 视频与 44.1 kHz 立体声同步生成（16 步免 CFG），Day-0 适配 NVIDIA、AMD、华为昇腾、摩尔线程 MTT S5000 与 Intel GPU D 系列。
  - MOBIUS-1 Flash：vLLM Semantic Router 发布 9B（Apache-2.0）循环 Transformer 决策模型，支持多模态输入直出概率；厂商口径 Decision Bench 达 93.1%（高于 Claude Sonnet 5 与 GPT-5.6 Luna 的 92.6%，低于 Microsoft Decision 1.1 的 95.0% 与 Gemini Decision 2 的 94.6%），单次 70 ms，MI325X FP8 读 2,000 token 文档答 64 题耗时 222 ms。
- 独立评测与量化争议：
  - 编程与安全：GPT-6.3 Astra（max）在 ProgramBench 从零复现 42/200 大型项目；Opus 5.6 登顶 InferenceBench 并首次写出 megakernel。BB Arena 黑盒安全评测中，Opus 5.6 在触发 38 次拒答情况下仍获 44/100，开源 DeepSeek-V4.1-Flash-1214 零拒答获 37/100。
  - 语音榜单：Apache-2.0 协议 Cohere Transcribe 2 获 Artificial Analysis 开源 STT 第 2 名（2.29% AA-WER，294x 实时，OpenRouter 价 \$1.50/千分钟）；MOSS-TTS-2.0-Pro-Preview 获美国可达公网 API 普通话第 1 名，价 \$2.99/百万字符（对比 Eleven v4 \$80）。
- 推理与后训练经济性：
  - MiniMax M4（2.74T/66B MoE）：GB300 NVL72 单会话达 ~900 tok/s，960 并发 P90 达 136 tok/s/user；SGLang 2,432 并发达 174.6K tok/s/GPU。Zyphra ZOE 在 AMD MI300X 上跑 GLM-5.3，生成提速 3.0 倍、P90 TTFT 降 6.0 倍、单卡小时收入增 4.0 倍。
  - 算力与国产芯片：DeepSeek 内核工程师 Shengyu Liu（intlsy）称华为注意力内核张量利用率越过 98%，团队将大批华为加速器调至 95% 以上 MFU。SemiAnalysis 统计季度模型发布量从 Q2 的 61 个倍增至 Q3 的 118 个与 Q4 的 228 个（88 家公司），中位参数规模由 2025 年 12B 降至 Q4 的 2B；同期 Anthropic 九个月算力支出从 \$44 亿翻至 \$188 亿。

## 3. 开源权重监管法案与端侧极低显存推理

- 美国 TRACE Act（H.R. 11301）：两党众议员提出的委员会法案要求 Hugging Face、GitHub 等美国可达平台对中俄伊朝来源模型（含 DeepSeek、Qwen、Kimi、GLM）的 Web/CLI/API 下载执行实名 KYC 并留存 IP 与模型日志 2 年。衍生品（GGUF 量化、微调、蒸馏、合并）上传者须提交政府证件，单次违规最高罚 \$5 万。Yann LeCun 在巴黎警告叠加发布者连带责任将窒息开源 AI。
- 加州 AB 853 与芯片出口法案：加州 AB 853 拟于 2027-01-01 起要求模型托管平台下架未满足隐式披露/水印要求的图像/视频/音频生成系统（违者每项每日罚 \$5,000），争议焦点在纯权重文件无推理代码是否构成完整系统。另有报道称 Trump 拟不签字放行对华芯片限制法案 S.6088，新加坡检方就 Nvidia GPU 转运案起诉 Megaspeed。
- 耶鲁教授观点与客户锁定风险：耶鲁管理学教授 Jeffrey Sonnenfeld 在 Fortune 撰文称开源模型以 10–100 倍低成本逼近旗舰，85% 受访企业已在生产或试点使用开源权重，警示 TRACE Act 与 SAFE AI Act 构成监管俘获。r/LocalLlama 评论补出工程痛点：闭源 API 频繁更新或改护栏会静默破坏生产工作流，且更换 Embedding 模型需重算整套向量索引。
- r/LocalLlama 极低显存实践：社区报告单张 12GB RTX 3060 + SATA SSD 通过移除 `--use_fast_math` 跑 Qwen4-35B-A3B 达 160.8 tok/s（512K 实填上下文 78.4 tok/s，Engram 查表纯走 SSD）；另报告单张 12GB RTX 5070 通过极低比特 GSQ-RCO 量化及跳过约 40% 专家跑 DeepSeek V4.1 Flash（552B）达 149 tok/s（社区质疑精度等价性与评测透明）；同时爆发对“仅发布 FP4 权重不给 BF16/FP8 基座”的批评（老卡重转 INT4 叠加约 7.4% 相对 RMS 误差）。

## 交叉核查与口径边界

- 本工作台核查：对照本库 Anthropic 档案（SEC Form S-1/A · 2026-11-10 及 IPO 记录），Anthropic 于 2026-11-19 以 \$83 定价挂牌 NASDAQ: ANT；本次 AINews 报告的收盘价 \$154 与市值 \$2.06 万亿（注：原文括号写“+50% from the Nov IPO”，按 \$83 定价反推涨幅实际约 +85.5%，按首日或盘后高位/次日基准折算才接近 +50%），引用涨幅百分比时须区分发行价与二级基准价。
- 本工作台推断：本文涉及的 160.8 tok/s（RTX 3060）与 149 tok/s（RTX 5070）均属社区单人实验报告，尚缺第三方复现与全量精度对照，宜作工程边界探索参考。

---

## 原文摘录与一手信源存证

> December 28, 2026 — Gergely Orosz uninstalls Claude Desktop. Three of the top four stories on Hacker News were about Anthropic.
> — 原文摘录，文字段落 1；证据 `digest-material-e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658-excerpt-1@1`

> This is a weird headline to write with \$ANT closing at \$154 (\$2.06T mkt cap, +50% from the Nov IPO) and with Opus/Sonnet 5.6 being generally the undisputed SOTA LLMs (though Astra and Neon are still notably “good enough” frontier competitors)… but the #deClaude movement is loud enough to feature as a title story.
> — 原文摘录，文字段落 2；证据 `digest-material-e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658-excerpt-2@1`

> This is a difficult editorial decision because we try to filter out the noise for subscribers, and social media is notoriously fickle and often irrelevant for those with attention spans over 15 minutes.
> — 原文摘录，文字段落 3；证据 `digest-material-e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658-excerpt-3@1`

一手材料：

- \[AINews\] #DeClaude — Developer sentiment toward Anthropic hits a new low... as \$ANT passes \$2 Trillion · Latent Space · YouTube频道 · [原站](https://latent.space/p/ainews-declaude/) · [主体档案：Latent Space](../entities/labs/Latent%20Space.md) · [本地原件](../../../raw/e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658)
  材料版本 `digest-material-e1de47aa2f007b7d4066b698e52928c97477c7a11cfee11ca7de519f45412658@1`；获取方式 `tg_approved_full_text`。
  > December 28, 2026 — Gergely Orosz uninstalls Claude Desktop. Three of the top four stories on Hacker News were about Anthropic. — 原文提取
  > This is a weird headline to write with \$ANT closing at \$154 (\$2.06T mkt cap, +50% from the Nov IPO) and with Opus/Sonnet 5.6 being generally the undisputed SOTA LLMs (though Astra and Neon are still notably “good enough” frontier competitors)… but the #deClaude movement is loud enough to feature as a title story. — 原文提取

归属与范围：基于 Latent Space AINews 2026-12-28 全文（40,323 字符）完成 V5 详实保留导读，重点核查 \$ANT 市值口径、Umber Finch 遥测字段与官方回应、Foldseek 专利争议、开源监管法案与端侧推理基准。

来源缺口：

- `pending_verification`：首尔大学教授 Martin Steinegger 指控 Anthropic 员工邮件与其未公开研究重叠（Foldseek 专利争议），尚属单方指控，待进一步独立核实。
- `pending_verification`：Grok 4.8（1.8T/3.6T）与 GPT-6.3 Sol 发布传闻在原文中标注为未证实泄露。
- `unavailable`：文中引用的 LiteLoaderCC GitHub 报告、Fortune 专栏存档与部分 X 推文原帖未逐一独立拉取，数据沿用 AINews 汇编口径。
- `unverified_claim`：实体关系入库跳过 (Anthropic --produces--\> Claude Desktop)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-e1de47aa2f007b7d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
