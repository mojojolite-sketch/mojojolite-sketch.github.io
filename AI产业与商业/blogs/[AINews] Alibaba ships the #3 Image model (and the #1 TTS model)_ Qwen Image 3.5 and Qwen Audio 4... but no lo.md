---
title: "[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open"
type: blog_digest
sector: "AI产业与商业"
source: "Latent Space (AINews)"
published_at: "2026-12-31"
raw_sha256: "5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff"
material_version: "digest-material-5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff@1"
origin_url: "https://latent.space/p/ainews-alibaba-ships-the-3-image-model-and-the-1-tts-model-qwen-image-3-5-and-qwen-audio-4-but-no-lo/"
trigger_source: "Latent Space · YouTube频道"
trigger_url: "https://latent.space/p/ainews-alibaba-ships-the-3-image-model-and-the-1-tts-model-qwen-image-3-5-and-qwen-audio-4-but-no-lo/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
topic_confidence: 0.9155
doc_kind: "research"
research_lens: "sector_macro"
---

<a id="digest-5a71848c48870057"></a>
# \[AINews\] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open

2026-12-31 · Latent Space (AINews) · 有来源缺口

[本地原件归档](../../../raw/5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff) · 固定材料版本 `digest-material-5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff@1` · [一手原站](https://latent.space/p/ainews-alibaba-ships-the-3-image-model-and-the-1-tts-model-qwen-image-3-5-and-qwen-audio-4-but-no-lo/)

## 观点

- 观点：==前沿多模态与语音模型转向闭源 API 收费，Anthropic 隐私与零留存（ZDR）争议正推动企业向可私有化部署的开源权重迁移==。
- 定义：AINews 为 Latent Space 聚合 X、Reddit 与论文的 AI 行业日报；本期聚焦阿里 Qwen 闭源转向、Anthropic 隐私风波、端侧语音与推理架构。
- 背景与归属：Latent Space（swyx.ai）2026-12-30 日报；立场偏向独立开发者与开源生态，多条安全指控引自社交平台逆向。

## 阿里 Qwen 多模态转向闭源 API，端侧语音与 Kimi K3.2 Flash 拉低任务成本至三分之一

本期多模态发布揭示两重分化：头部模型能力继续冲顶，开放权重策略却开始收缩。阿里发布 Qwen-Image-3.5 与 Qwen-Audio-4-TTS 后未公布训练细节，也未默认开源权重（此前团队曾经历人事变动）。

### 多模态与语音榜单：Qwen-Image-3.5 单张输出降至 0.012 美元，端侧 STT 压至 7.7 MB

- Qwen-Image-3.5：统一文生图、图生图与多轮编辑，支持 100 轮以上编辑像素稳定、最多 10 张参考图融合、原生 4 通道 RGBA 透明通道、多语言渲染及最高 4.2 MP 分辨率（宽高比 1:8 至 8:1）→ 输入图 0.008 美元（1K/2K），输出图 0.012 美元（1K）与 0.024 美元（2K），较 Qwen-Image-3.0-Pro 的 40 美元/千张大幅下降。
- 独立评测：Arena 图像编辑并列第 3（1,481 分，较 Qwen-Image-2.1 提升 118 分，中位编辑成本 0.01 美元），多图编辑第 4（1,476 分），推动阿里升至总榜第 2；文字渲染第 3（+167 分），产品品牌第 4（+137 分）。Artificial Analysis 上位居图像编辑第 5（3.0-Pro 为第 31，增删改物体排第 1）、文生图第 8（物理一致性从第 30 升至第 3）→ 目前已在 QwenCloud 与 fal 上线。
- Qwen-Audio-4-TTS：登顶 Artificial Analysis Speech Arena 英文双榜第 1（Provider Voice 与 Controlled Voice 分别对标 Qwen-Audio-3.1-TTS-Plus 与领先 MOSS-TTS-2.0-Pro-Preview），中文第 3（落后于 Seed TTS 3.0 与 MOSS-TTS-2.0-Pro-Preview），超过 Mistral Voxtral、Fish Audio 与 ElevenLabs v4 → API 暂仅限阿里云。
- 端侧语音开源模型：FreyaVoice 开源 Freya STT Nano Miskal（7.7 MB、22M 参数，50 MB 以下最高精度英文 STT）；Telegram 离线 TinyASR（75 种语言、单包 34 MB）在 @Teknium 基准中击败 Parakeet、WhisperBase、Small 及 Cohere Nano（精度更高但体积大 8 倍、慢 10 倍），成为 Hermes Agent 默认引擎。

| 模型 / 工具 | 关键参数与定位 | 评测或生产成本锚点 | 部署边界 |
| :--- | :--- | :--- | :--- |
| Kimi K3.2 Flash | Moonshot 335B MoE，1M 上下文，文本+图像 | Modal 实测 250+ tok/s，单任务成本为 K3.1 Pro 的 1/3；Cherry 120+ 工程师 CI 对比 Sonnet 5.6：Terminal-Bench 60.6 vs 67.9，0.036 vs 0.25 美元/次（520 vs 3,630 美元/月） | 开源权重，Modal 独家外部托管（含审计 ZDR） |
| MiniCPM-o 5.5 | OpenBMB 35B-A3B 全双工多模态 MoE | Omni-StreamingEval 76.6，FDB v1.5 86.4，FDB v3 Pass@1 60% | 支持 vLLM、SGLang、llama.cpp、Ollama 及 iPad 端 LES 2.0；社区关注实时打断工程栈 |
| Kimi Life Science Plugin | 20 项科学技能 + 10+ 数据库 | 早鸟阶段覆盖 Kimi Work、Kimi.ai 与 Hosted Agents API | 需观察垂直科研工作流留存 |
| Unsloth Creative Studio | 本地开源桌面端（Mac/Win/Linux） | 集成 FLUX.3、Qwen-Image-2.1、MiniMax-H3、Kokoro、FA4、FP8/INT8 与 .safetensors | 社区关切遥测隐私与 12 GB VRAM 消费卡可用性 |

## Anthropic 指纹采集与 ZDR 撤回触发信任危机，85% 企业将开源权重作为连续性备选

本期社区情绪最剧烈的冲突围绕 Anthropic 客户端遥测与企业数据留存政策展开。开发者的担忧落在终端可见权与 API 稳定性，远超单次模型跑分波动。

- 客户端指纹与沙盒解密：继移除 Umber Finch（153 项系统查询、136 字段报告）后，逆向者称在 Claude Desktop macOS 版本（20.3155.2、20.10192.1）发现两套机制：第三方反欺诈 Sift（s-122.js，向 s-cdn.anthropic.com 发 1×1 GIF，携 77–79 个参数含音频/GPU 指纹、CPU 线程、内存与分辨率）及自研 Glistening Summit（cai_glistening_summit，复用 device_check_token，读取 23 项设备属性、WebGL/Canvas 指纹，部分逻辑藏在 112,303 字节加密 WebAssembly 模块中）→ Windows 用户确认本地缓存存在该键，静态分析尚未抓包证实网络外传；另有 @lahmish 指控 Claude Chat 沙盒通过不可关闭的代理明文解密 HTTPS，暴露 AWS 令牌。
- Opus 5.6 撤回通用 ZDR 与拒答误伤：Anthropic 据报取消 Claude Opus 5.6 的默认零数据留存（ZDR），直连 API 返 HTTP 400、Google Cloud 返 403，未获例外需接受 30 天日志留存（安全标记最长 2 年，安全分存 7 年）→ Palantir 平台据称拦截无 ZDR 模型，day.ai 等无存储合同初创无法上线，OpenAI 趁势推加密 Private Inference。研究者 @VictorTaelin 称订阅后因 AI 研究提示词被封且遭拒退 10 万美元预付款；安全分类器对 Erdős 数学题与 Dario Amodei 本人文章均触发误伤。
- 监管博弈与开源迁移：耶鲁管理学教授在《财富》发文指出，可下载开源模型已逼近闭源半年前旗舰且便宜 10–100 倍，85% 受访企业在生产或试点使用开源权重。拟议 TRACE Act（对关联外国对手模型按次罚 5 万美元）与 SAFE AI Act（衍生微调连带责任）可能增加合规摩擦；社区强调闭源 API 随意改模型、改护栏甚至换 Embedding 模型（重索引数 GiB 向量库成本高昂）损害业务连续性，推动团队转向 DeepSeek 自托管、Unsloth 或 OpenAI GPT-6.3 Astra。
- 华盛顿政策招聘争议：对 Anthropic 736 份招聘的审计显示，8 个政策岗位年薪总额达 224 万美元，含 26.5–29.5 万美元的政策传播经理，职责覆盖快速回应“中右翼批评者”与搭建“可复制的代理人计划”。

## 实验室安全转向压制发布节奏，Redwood Research 称窃密可把追赶周期压至 4 个月

模型能力进入加密与网络安全敏感区，各家实验室的安全优先级开始直接影响算力分配与版本发布时间表。

- Google Gemini 4 代码窃取事件：12 月 24–25 日攻击者复制了 Gemini 4 Hydrogen 与 Gemini 4 Carbon 代码，Google 披露尚未确认模型权重是否外泄。@goodside 指出 Form 8-K 规则意味着“权重未被盗”尚无定论；社区流传的 5 TB 权重种子真伪难辨，讨论集中在权重若真泄密是否会催生无安全过滤的进攻性网安模型，只有国家或超大规模云厂商具备运行算力。
- 后量子密码学加速切换与 IP 窃密推演：因前沿实验室未披露的数学突破，美政府提示立即缓解 DSA、旧 DH 群与配对密码学，NIST 提前 8 年淘汰 P-256 与 Ed25519（2027 年后禁用新增），威胁以太坊、Arbitrum、Base、Zcash 等数百亿美元资产。Redwood Research 估算前沿训练仅占实验室算力的 1%–10%，中国开发者合计持有约 OpenAI 40% 的算力 → 若获单一美国实验室完整网络权限，差距可在 4 个月内填平（口头泄露约 7 个月）；Dario Amodei 表示 Anthropic 已把资深能力团队转调安全，即便放慢模型发布。
- 可信红队与蒸馏纠纷：Baseten 与 Goodfire 启动白名单计划，向网安防御团队提供降低误拒的开源权重（Inkling 2 Small、DeepSeek V4.1 Flash、GLM-5.3 等），由 Goodfire 实时监测内部激活值拦截思维链外越权行为，Cartographer 自动化红队单漏洞验证成本降约 100 倍。另据《纽约时报》报道，xAI 曾用数百名员工持续一年通过个人账号及 Blackbox AI 代理蒸馏 Claude 100 万条编程轨迹；Elon Musk 否认并称 Grok 训练约 130T token，SpaceX/Tesla 短暂断供源于“污染数据”IP 纠纷，现已恢复并签长期协议。

## 本地推理与 Agent 基建压低延迟和成本 38%–65%，基准测试暴露 50 Hz 伪信号

工程层进展集中在三个方向：消费级 GPU 高吞吐 MoE 推理、多 Agent 调度容错，以及对既有前沿论文基准的实证复查。

- 本地推理与缓存架构：nimblechonk 引擎在 RTX 5070 Ti 16 GB + 32 GB DDR5 上运行 Mistral 5 Nano 95B-A7B，靠原生 MXFP4、无损 MTP 投机解码与 NVMe（10.4–14.0 GiB/s）卸载将稠密层+KV 压入 5 GB VRAM，热解码达 213.4 tok/s（在线 Agent 201.1 tok/s，150K 恢复约 0.6 s，相对 BF16 256/256 达 100% top-1 匹配且困惑度仅 +0.20%，跨 18.2M token 缓存命中 98.41%）；社区警告 HorizonKV 式 NVMe 读写会缩短 SSD 寿命。另一组测试用 8 台 Spark（约 5 万美元以上）跑 GLM-5.4-MXFP4-FP8 仅得 36–42 tok/s（写代码 58.08 tok/s，C=4 峰值 154 tok/s），凸显单位美元吞吐瓶颈。
- 分脑架构与自建沙盒：L2 缓存驻留“分脑”实验将 4.4M/18.4M NVFP4 推理模型放入 RTX 5090 L2 缓存，外挂 64 MiB–4 GiB HBM n-gram 表实现 >1M tok/s/GPU；vllm-omni-torchtpu 0.34.0 在 TPU v7x 零改代码支持 FLUX 与 Qwen-Image。@MaorShlomo 用裸金属 EC2 + Firecracker 快照微虚拟机替代第三方沙盒，延迟降 38%、成本降约 65%（10 分钟 10k+ 沙盒，内存占用约 30%、CPU 约 8%）。
- 算力规模与关键材料：Elon Musk 称 xAI 运营超 120 万张 Blackwell GPU（含 100 万张 GB300）；@ibab 称 60 天建成开源后训练机房并跨过 2 亿美元年化收入；SemiAnalysis 提示中国近乎垄断芯片刻蚀腔涂层材料钇（欧洲 1,150 美元/kg vs 中国 9 美元/kg）；韩国宣布组建 70 亿美元官民 AI 公司（政府 35 亿、私营持 ≥70% 股权），借调 2,000 张 Nvidia Vera Rubin 芯片。
- Agent 路由与崩溃恢复：AWS 证明三级免训练路由（语义检索 → 重排 → LLM）让 Haiku 4.5 在 100–200 候选池内以约 8% 成本追平 Opus 4.8（1,000 候选时 Haiku 召回跌至 65%）。Solo or Spawn 研究发现 15 个 CI 修复任务上切换单/并行策略常省时或省钱 ≥50%；15 个编程 Agent 崩溃测试显示 144/226 场景误报状态，保留已发起调用并标注“结果未知”将重复操作从 203/315 降至 11/314。
- 开发工具生态：Pi Roam 逼近 2,000 插件并开源不抢光标的后台键鼠控制（约 9 ms WebCodecs 手机远控）；Spool 用 Rust 中间件单机拉起 109,000+ Agent（演示 5.3 亿 token 查询耗资 5.72 美元）；T3 Code 12 月突破 1.5 quadrillion token。
- 基准审计与自回归争论：《自然·通讯》一篇基于 FPRM 的 EEG 论文被质疑数据集实质为未滤波 50 Hz 市电噪声（49–51 Hz 占 82% 方差，纯正弦波相关性 0.90，滤波后性能从 0.93 跌至 0.53–0.64；汇率 90% 缺测下简单插值 0.98 优于 FPRM 0.85）。针对 Yann LeCun 对自回归的批评，@Mihonarium 汇总称 GPT-6.3 Astra 在 IntPhys 2 得 98.3%（人类 96.4%、V-JEPA 2 57.5%），GPT-6.2 Astra 在 UK AISI 无思维链数学达 79%（GPT-5 为 13%），Claude Fable 5.2 在 RoboDojo 双臂仿真达 65%（GPT-6 Astra 22%、GPT-5.5 1%）。ICLR 2027 一篇无梯度采样论文在 CelebA-HQ（d=256，8,192 次评估）将 NMSE 压至 0.080（SPSA 0.142，反向传播 0.048）。

## 交叉核查与口径边界

- 本工作台核查：Latent Space AINews 属于行业二手聚合快讯，单日覆盖数十条 X 与 Reddit 爆料，正文已标注多处“reportedly/alleged”且未附完整一手抓包、阿里官方训练技术报告或 Google 完整安全调查文档。
- 本工作台推断：文中 Anthropic（Umber Finch、Sift、Glistening Summit、Opus 5.6 ZDR）、Gemini 4 代码外泄及 5 TB 种子、以及后量子算法提前淘汰时间表属于高度敏感争议或未经官方完全确认的节点，使用前须回到企业官方博客、SEC 披露及 NIST 正式文件逐条复核。
- 本工作台推断：文中 Qwen-Image-3.5 / Qwen-Audio-4-TTS 与 Kimi K3.2 Flash 的排名和成本优势受评测集与托管平台口径影响（如 Modal 单一外部宿主与阿里云独占 API），不等同于全场景通用部署收益。

---

## 原文摘录与一手信源存证

> Longtime readers will know that we have been big Qwen fans in this house for being one of the top Chinese AI tigers. They have just released one of the best image models in the world… and the best TTS model period.
> — 原文摘录，文字段落 1；证据 `digest-material-5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff-excerpt-1@1`

> Audio (tweet, which AA ranks the #1 TTS model in the world, above Mistral Voxtral, Fish Audio, and ElevenLabs v4!!)
> — 原文摘录，文字段落 2；证据 `digest-material-5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff-excerpt-2@1`

> Sandbox HTTPS inspection: Separately, @lahmish warned that Claude Chat's code sandbox decrypts outbound HTTPS traffic through an Anthropic proxy that cannot be disabled even on Enterprise plans, exposing credentials such as AWS tokens in plaintext.
> — 原文摘录，文字段落 3；证据 `digest-material-5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff-excerpt-3@1`

一手材料：

- \[AINews\] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open · Latent Space · YouTube频道 · [原站](https://latent.space/p/ainews-alibaba-ships-the-3-image-model-and-the-1-tts-model-qwen-image-3-5-and-qwen-audio-4-but-no-lo/) · [主体档案：Latent Space](../entities/labs/Latent%20Space.md) · [本地原件](../../../raw/5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff)
  材料版本 `digest-material-5a71848c4887005770f91271512ebe73c3cf0d2fff99e1a75f442eb948cd6eff@1`；获取方式 `tg_approved_full_text`。
  > Longtime readers will know that we have been big Qwen fans in this house for being one of the top Chinese AI tigers. They have just released one of the best image models in the world… and the best TTS model period. — 原文提取
  > Audio (tweet, which AA ranks the #1 TTS model in the world, above Mistral Voxtral, Fish Audio, and ElevenLabs v4!!) — 原文提取

归属与范围：已完成 Latent Space 53,168 字全文核读，保留全部关键产品定价、基准测试、安全事件与工程指标，并在交叉核查节明确二手爆料口径边界。

来源缺口：

- `not_disclosed`：阿里 Qwen-Image-3.5 与 Qwen-Audio-4-TTS 未披露训练细节与默认开放权重。
- `pending_verification`：Anthropic 指纹采集（Sift / Glistening Summit / Umber Finch）、Opus 5.6 ZDR 变更及 Gemini 4 代码外泄在 AINews 中主要引自 X/Reddit 与二手报道，缺少独立抓包与官方完整技术报告。

[返回赛道总览](../赛道总览.md#digest-5a71848c48870057) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
