---
title: "[AINews] Grok 5 beats Neon, puts SpaceXSI back on the frontier: #3 overall, #1 in knowledge work and AI research"
type: blog_digest
sector: "AI训练与数据"
source: "Latent Space · AINews"
published_at: "2026-12-31"
raw_sha256: "a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476"
material_version: "digest-material-a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476@1"
origin_url: "https://latent.space/p/ainews-grok-5/"
trigger_source: "Latent Space · YouTube频道"
trigger_url: "https://latent.space/p/ainews-grok-5/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
secondary_topics: ["架构、表征与缩放定律"]
topic_confidence: 0.4106
doc_kind: "research"
research_lens: "tech_arch"
---

<a id="digest-a477ab3a63246636"></a>
# \[AINews\] Grok 5 beats Neon, puts SpaceXSI back on the frontier: #3 overall, #1 in knowledge work and AI research

2026-12-31 · Latent Space · AINews · 有来源缺口

[本地原件归档](../../../raw/a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476) · 固定材料版本 `digest-material-a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476@1` · [一手原站](https://latent.space/p/ainews-grok-5/)

## 观点
- 观点：SpaceXSI 以循环架构与低拒答策略把 Grok 5 拉回前三，==循环变压器迈入大规模预训练，遥测与合成曲线丑闻暴露信任双赤字==。
- 定义：2026 年末前沿模型发布（Grok 5、River-1-Base、Qwen-Audio-4、Dory2.0）、隐私事故、评测核验与政策综述。
- 背景与归属：Latent Space（swyx .ai）2026-12-31 日报，汇集 X 与 Reddit 公开信源，实测与厂商自报分列。

## Grok 5 以 1.8T 循环架构跃居前沿前三，低价与零拒答成新卖点
SpaceXSI（整合 SpaceX 算力与工程团队）裁撤 Cursor 品牌并入 Grok Build，于 12 月 12 日启动新预训练后跳过小版本发布 Grok 5 内测版。

- 架构与定价规格：Grok 5 为 1.8T 参数循环基础模型（共享层块重复计算提升有效层数，无需等比堆参数），上下文 500K token，设 low / medium / high / max 四档推理强度。
  - 标准定价（≤256K）：输入 USD 2.00 / 缓存 USD 0.20 / 输出 USD 6.00（每百万 token）；长文本（>256K）：USD 4.00 / USD 0.40 / USD 12.00；缓存折扣从 4.7 的 75% 提至 90%。
  - 后续路线：Elon Musk 披露 3.6T 循环模型已完成 18 天预训练的 35%，Grok 5 内测版仍在补充训练与 RL。
- 第三方跑分大幅跳涨：Artificial Analysis、SemiAnalysis（GDPx）与 Mercor 独立实测确认代际跃升。
  - Artificial Analysis：high 与 max 均得 60 分（+25 分），持平 Gemini 4 Neon（xhigh）；全档位高 20–26 分且成本降 52%–89%，high 与 max 同分但成本降 57%（USD 2.98 vs USD 6.97）。
  - AA 子基准：AA-Briefcase 1822 Elo 第一，Terminal-Bench-Science 79%（4.7 为 13%），Terminal-Bench 4.1 为 68%（4.7 为 25%），AA-Omniscience 幻觉率 6%，透明度排第 99 百分位、信息量第 82 百分位。
  - SemiAnalysis GDPx：总分 29.9% 第三（4.7 为 3.9%），次于 Opus 5.6（33.7%，USD 48.36）与 GPT-Ada（33.6%），领先 GPT-6.3 Astra（29.3%，USD 117.89）且均价仅 USD 51.28；芯片设计 20.9%（超 Sonnet 5.6 的 20.6% 与 Fable 5.2 的 15.6%，首次有 OpenAI/Anthropic 外模型破 5%），硬件设计 30.3% 第四。
  - Mercor APEX-Agents：1.1 版 Pass@1 从 70.0% 升至 84.0%（仅次 Gemini 4 Carbon 的 84.2%）；Pro 版从 28.4% 升至 49.6%。
  - FrontierRSI（24 题）：Grok 5 得 83.44/150 第一，Astra 80.41（赢 3/4 类），Opus 5.6 为 63.45，Neon 为 53.76。Grok 5 在占 9/24 题的 GPU 内核赛道领先 Astra 36 分，叠加 Anthropic 拦截预训练研究（#DeClaude），==“不限制 AI 研发”成发布卖点==。
- 蒸馏反证与社区推算：
  - 蒸馏质疑：SemiAnalysis 的 Dylan Patel 反驳《纽约时报》报道，指 GDPx 分域曲线与 Claude 分化且失败模式不同。
  - 算力推算：@teortaxesTex 推测约 220K 颗 GB300 训 11 天（>25% BF16 MFU、1.3e26 FLOPs、100T token，RL 至多 7e25 FLOPs），唯一激活约 150B（循环等效 200B），推理保本线 USD 1.50/百万输出 token（USD 6 标价对应 60%+ 毛利率）。

## 开源与垂类模型密集洗牌，小团队与国产芯片验证工程效率极限
同周多款开源权重与专用模型发布，压缩算力成本、KV 缓存与多模态延迟路线全面铺开。

- River-1-Base（2.66T 开源基座）：
  - 效率与架构：前 xAI 联创 Igor Babuschkin 创办的 River AI 仅 4 人 60 天从零训练（MoE，52.8B 激活，1M 上下文，96:1 稀疏比）。用 2,304 颗 GB300（硬件低于 USD 8M、机时约 USD 7.5M），借自研 Rust 栈与 RuCCL 达 57.3% BF16 等效 MFU（约 1,430 TFLOPS/GPU），终跑约 18 天。
  - 表现与许可：自报 SWE-bench Verified 59.9%（对比 DeepSeek V4 Pro Base 44.4%）；许可证 2.2.1 条款要求衍生模型名称前置“River-1”。
- 阿里 Qwen-Audio-4 三件套：ASR 支持 153 语言，AA-WER 非流式榜 1.58% 登顶（Seed ASR 2.5 为 1.59%，Qwen3 ASR Flash 3.94%），38 倍实时、USD 1.68/千分钟；TTS 覆盖 138 语言拿下英文双榜第一；Live 全双工排 AA 第 5（88.9）、τ-Voice 2.0 第一（89.6%），USD 2.34/小时最低但 1.76s 首音延迟最慢。
- NVIDIA Dory2.0（4B 循环模型）：共享层块最多循环 4 次，13 项基准均值 43.3 升至 58.6（约 9 倍参数等效）、输出缩 44%；自蒸馏将 1 次循环从 38.5 拉至 43.3，配末轮 KV 缓存与自投机解码（吞吐最高 1.78 倍）。
- 国产算力与轻量本地模型：
  - XingChen-AGI Xing4.1-Flash（285B/17B）：8,192 颗昇腾 910C 与 MindSpore 训练，SWE-Bench ProMax 65.6、Terminal-Bench 4.1 为 50、CyberGym 89.8，3.0 bpw 可塞入 128 GB（256k KV 占 4.61 GiB）；社区指出 HF 命名 Flash 而 GitHub/ModelScope 命名 Preview，且 SHA256 不一致。
  - Agnes-3.1 系列：Pro 版（147B/8.3B，396 GB）自报 DeepSWE 1.1 为 79.6、GPQA-Diamond 94.42，Terminal-Bench 4.1 仅 50.8；Flash 版（42B/4.4B，127.2 GB）AA-Omniscience 准确率 39.33 但非幻觉率仅 28.02（净分 -4.33，Qwen4 为 80.00）。
  - LastKV 开源压缩：号称全局 KV 显存降 90%、基准保留 95.5%、1M 上下文吞吐 4.49 倍（参考 DS41flash 1M 状态约 900 MB），待外部复现验证。
  - 本地榜单与成本：Local LLM Leaderboard v0.3 中 DeepSeek-V4.1-Flash FP8 约 77、Mistral 5 Flash MXFP4 约 76，8.9 GB 的 Muse-Glimmer 1.5 得 68.3；8 台 ASUS Spark（约 USD 50,000+）跑 GLM-5.4 仅 36–42 tok/s（德国电费待机 93 欧元/月、满载 155 欧元/月）。
  - 端侧与适配器：Telegram TinyASR（60M）在 VoxPopuli 胜过 Whisper Large v3 Turbo（3.3% vs 3.9% WER），Earnings22 达 12.4% WER 致 AA-WER 总分 7.3%（68/72）；Qwen3.8-Flash-Next-pi-adapted 单卡 B300 训 45 小时，Terminal-Bench 2.1 输出降 20%–30%，SWE-B Pro 跌 3.3–5.3 分。

## 遥测隐私事故、静默降级与合成曲线造假同步击穿行业信任边界
年末一线厂商同步陷入客户端数据采集、路由降级与论文曲线真伪争议，开发者信任成为竞争变量。

- Anthropic 双起隐私风波：
  - 曝光细节：继“Umber Finch”扫描器后，@DavidRBellamy 在 Mac 缓存查出伪装在 s-cdn.anthropic.com 下的 Sift Science 追踪器，回传账户 ID、硬件指纹、URL 与明文标题；@PokeBenchTV 记录 12 月 30 日信标含 78 项指纹参数并绕过 Brave Shields。
  - 第三方核查：@kimmonismus 复现 14 次请求（9 月 27 日至 12 月 30 日）但未见私人标题，指出新版桌面端已加 titleCarriesUserContent 防护。
- OpenAI Codex Git-diff 越权：@Binkg_ 曝光关遥测后仍发 codex_turn_diff_event（HTTP 200）带走无关文件伪造密钥（openai/codex#71902）。@thsottiaux 确认系 6 月引入的代码路径绕过 bug，已禁用并启动误存 diff 永久删除。
- 路由降级与护栏误伤：Google Gemini 并发突发下静默回退至 3.1-flash-lite-05-2026，12 月 28 日 Antigravity 将 neon/pro 重定向至 helium-high/xhigh；Anthropic 因拒绝记录 Slack 调侃笑话遭批。
- 合成训练曲线核验：@loveCDaily 用插值加固定种子高斯噪声复现两份报告图表。
  - Kimi K2.5 图 2（OCRBench）：28 个控制点三次样条加 Seed 42 还原其余 53 点（最大误差 3.84e-12）；Moonshot 12 月 29 日提交“fix false interpolation”并将 arXiv v3 从 81 点砍回 28 点。
  - MiniMax M4 图 17：分段线性加 Seeds 11/21/31/41 还原四条基准曲线（最大误差 1.32e-11）；另 Audit Science 扫描超 200 万篇论文查出旋转显微图与公式表格。
- 数学、成本与安全不对称：
  - 数学与自进化：OpenAI 更新 github.com/openai/math 增 55 篇论文（含 Lean 尝试反驳 Penrose 1969 猜想）；Looped-RSI（arxiv.org/abs/2612.47265）合并群体日志，比 HyperAgent 高 9.9 倍。
  - 成本与注入：Jason Wei 统计 ==TerminalBench >45% 半年降超 100 倍、SWE-Bench >90% 一年降 100 倍、BrowseComp >55% 降 240 倍==；CyberWarBench 称最强防御成本是开源攻击者 22 倍；离线维基百科（6,999,280 篇）检出 8 篇含隐藏 Unicode 标签块（U+E0000–U+E007F）提示注入。

## 硬件扩产节奏放缓，2027 监管博弈与开源合规冲突升温
AI 竞争正从模型跑分外溢至芯片资本开支纪律、具身代理工具与主权立法。

- 机器人、存储与国产芯片：Tesla 展示 Optimus Gen 3 纯机载视觉与算力运行（互动超 105K），专家指出操作片段放慢至 0.5 倍速。Micron 12 月 18 日 10-Q 将 ID2 目标从“2028 年末首批晶圆”改为“洁净室就绪”，首批晶圆推迟至约 2029 年中。国产端暂无昇腾 950 训练大模型实锤（主力仍 910C）。
- 代理工具链与商业规模：
  - 工具链：开源 KiCad 10 工具 Kelvin Agent Mode 对比 Backplane，单板均值 token 降 84.8%（1.08M vs 7.09M）、耗时降 50.7%（5m59s vs 12m09s），工程师提醒复杂多层高速布线仍易漏约束；Pi Roam 在 Galaxy Z Fold 8 NPU 跑 qwen4-35b 约 25 tok/s。
  - 商业与安全：Mercor 年 GAAP 营收增 5.5 倍至 USD 2B（向 200K+ 专家分润超 USD 1B），Base44 ARR 增 5 倍超 USD 250M，Datadog 披露第三方合作方密钥泄露。
- 政策、水印与游说争议：
  - 加州 SB 1000（2027 年 1 月生效）：取消 SB 942 百万月活门槛，无水印媒体日罚 USD 5,000，GitHub、Hugging Face、BFL 与 Mozilla 联名反对，指开源撤回要求与 MIT/Apache 协议冲突。
  - 游说与草案：FEC 记录显示 Anthropic 员工向全部 74 名新晋民主党众议员捐款（共和党 33 名为 0），单一研究员经 Sara Jacobs PAC 捐 USD 581,000 六天后推出 SAFE AI Act。中国 AI 法草案拟要求设安全团队并赋予政府销毁权。
  - 2027 暂停预测：微软 Mustafa Suleyman 预言 2027 年末逼近超智能并引发国际暂停，估算集群 3–4 GW（年耗 USD 30B–40B），引述 Science 急诊 AI 诊断 80% 对医生 47%，提议对 token 征税平衡美国劳动税 25% 与软件税 5%。

## 交叉核查与口径边界
| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| Grok 5 算力与毛利 | @teortaxesTex 称 220K GB300、11 天、60%+ 毛利 | 本工作台核查 SpaceXSI 未披露卡数与激活参数，属社区估算 |
| FrontierRSI 排名 | Musk 称总分第一（83.44/150） | 本工作台核查 Astra 赢 3/4 类，Grok 5 凭 GPU 内核（9/24 题）领先 36 分翻盘 |
| 开源权重一致性 | Xing4.1-Flash 宣称 128 GB 部署 | 本工作台核查 HF 与 ModelScope 命名及 SHA256 不一致，待核验 |
| 合成训练曲线 | Kimi K2.5 / MiniMax M4 报告曲线 | 本工作台推断 固定种子复现误差 1e-11 级，Moonshot 已提交修正 commit |

---

## 原文摘录与一手信源存证

> December 31, 2026 — Grok 5 takes #1 on FrontierRSI. Would it still win if we dropped the four tasks Claude refused?
> — 原文摘录，文字段落 1；证据 `digest-material-a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476-excerpt-1@1`

> It’s been an open secret that the Grok 4 series has not been well received, causing an internal shakeup with Elon’s characteristic bluntness and focus on prioritization causing the Cursor brand to be retired for Grok Build.
> — 原文摘录，文字段落 2；证据 `digest-material-a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476-excerpt-2@1`

> SpaceX says Grok 5 puts it among the “top three Super Intelligence companies” and independent benchmarks back it up.
> — 原文摘录，文字段落 3；证据 `digest-material-a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476-excerpt-3@1`

一手材料：

- \[AINews\] Grok 5 beats Neon, puts SpaceXSI back on the frontier: #3 overall, #1 in knowledge work and AI research · Latent Space · YouTube频道 · [原站](https://latent.space/p/ainews-grok-5/) · [主体档案：Latent Space (@LatentSpacePod)](../entities/labs/Latent%20Space%20%28%40LatentSpacePod%29.md) · [本地原件](../../../raw/a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476)
  材料版本 `digest-material-a477ab3a63246636095af3f1508d94d7f7d08d6e58a9539724eb8cd9452ac476@1`；获取方式 `tg_approved_full_text`。
  > December 31, 2026 — Grok 5 takes #1 on FrontierRSI. Would it still win if we dropped the four tasks Claude refused? — 原文提取
  > It’s been an open secret that the Grok 4 series has not been well received, causing an internal shakeup with Elon’s characteristic bluntness and focus on prioritization causing the Cursor brand to be retired for Grok Build. — 原文提取

归属与范围：基于 Latent Space AINews 完整 63,029 字原文完成 V5 导读与交叉核查，保留核心模型规格、定价、第三方跑分、开源权重争议、隐私遥测事故与政策风险；未将社区算力推算与厂商自报混淆为实测事实。

来源缺口：

- `not_disclosed`：SpaceXSI 未公开 Grok 5 的确切激活参数量、循环次数、训练卡数与 FLOPs；社区估算的 220K GB300、11 天与 60%+ 毛利率尚未获官方证实。
- `pending_verification`：Grok 5 在内部 SpaceX/Tesla 工程基准、SWE Marathon、FrontierSWE 的领先宣称及 29,000+ 子代理重建曼哈顿演示尚无独立第三方复现。
- `pending_verification`：XingChen-AGI Xing4.1-Flash 在 Hugging Face 与 ModelScope 的权重 SHA256 不一致，LastKV 宣称的 90% KV 缓存压缩与 4.49 倍吞吐仍待外部复现基准验证。

[返回赛道总览](../赛道总览.md#digest-a477ab3a63246636) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
