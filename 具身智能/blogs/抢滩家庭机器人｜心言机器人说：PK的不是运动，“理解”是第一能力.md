---
title: "心言机器人发布巴布 Bubbo 1 与开源 Xinyuan 模型：家庭陪伴的端侧理解路径与留存考题"
type: blog_digest
sector: "具身智能"
source: "心言机器人 (Bubbo 1 发布会 · 中国日报网 / Hugging Face Cylingo)"
published_at: "2026-11-04"
raw_sha256: "08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb"
material_version: "digest-material-08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb@1"
origin_url: "https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html"
trigger_source: "十字路口Crossing"
trigger_url: ""
trigger_title: "抢滩家庭机器人｜心言机器人说：PK的不是运动，“理解”是第一能力"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.4506
doc_kind: "news"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Bubbo OS (S2 / S1 / S0 三层协同门控)", "entity": "心言机器人", "mechanism": "Bubbo OS 构建 S2 云端人物关系认知 + S1 端侧感知门控 + S0 本地安全执行快路，端侧 S1 同步核验信息时效、置信度与对象接受度以克制静音。", "metric_or_tradeoff": "儿童持画靠近到歪头互动数秒内完成，但 S1 门控误触发率与时延技术白皮书未公开", "source_url": "https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Bubbo 1 轮式毛绒交互本体", "entity": "心言机器人", "mechanism": "主动放弃高风险双足与家务抓取臂，采用 65 cm 轮式毛绒机身精简至 6 个驱动自由度，配备双 1.73 英寸眼部 AMOLED 表情屏及 13 类 26 个传感器。", "metric_or_tradeoff": "售价 9,499 元（前千名 7,999 元），规避了灵巧手磨损但无任何物理家务作业能力", "source_url": "https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Xinyuan-VL-2B / 14B 端云协同推理", "entity": "心言机器人", "mechanism": "依托测测 6,600 万用户与 6.6 亿次心理问答语料微调 Qwen2-VL-2B 端侧与 Qwen3-14B 云端基座，并打通智能戒指实时同步生理情绪指标。", "metric_or_tradeoff": "Xinyuan-VL-2B 在 MMB-EN-V11-Test 达 76.5 vs 基线 73.2，但买断价能否覆盖 24 小时云端推理 OpEx 存疑", "source_url": "https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html"}]
---

<a id="digest-08e1374adef04444"></a>
# 心言机器人发布巴布 Bubbo 1 与开源 Xinyuan 模型：家庭陪伴的端侧理解路径与留存考题

2026-11-04 · 心言机器人 (Bubbo 1 发布会 · 中国日报网 / Hugging Face Cylingo) · 有来源缺口

[本地原件归档](../../../raw/08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb) · 固定材料版本 `digest-material-08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb@1` · [一手原站](https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html)

## 观点
- 观点：心言集团孵化的心言机器人推出定价 9,499 元（首发 7,999 元）的 65 厘米轮式陪伴机器人巴布（Bubbo 1），并开源 14B 语言与 2B 视觉模型；2B 模型在 12/18 项基准超越基座，但算力规格与家庭留存尚缺实测。
- 定义：Bubbo 1 是搭载 13 类 26 个传感器、6 自由度机构与双动态表情屏的消费级家庭陪伴体，以 Bubbo OS 从外部视角构建识别多成员身份与关系的“Family Agent”主动感知体系。
- 背景与归属：本文基于 2026 年 10 月 30 日中国日报网发布会报道、心言机器人官网及 Hugging Face Cylingo 官方模型卡（Xinyuan-LLM-14B-0428 / Xinyuan-VL-2B）交叉核查整理，归属具身智能赛道。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · 抢滩家庭机器人｜心言机器人说：PK的不是运动，“理解”是第一能](assets/auto_pdf_08e1374a_p1.webp)
![原论文 p.2 · 测，创始人任永亮说，那次内测结束后，有的员工家小孩舍不得巴布离开，甚至哭着想让它回来。](assets/auto_pdf_08e1374a_p2.webp)
![原论文 p.4 · 第二，不需要唤醒词，它是一个你身边的24h陪伴机器人。](assets/auto_pdf_08e1374a_p4.webp)
![原论文 p.5 · 互动的接受程度如何，任何一项不满足，门控都会关闭，保持安静。](assets/auto_pdf_08e1374a_p5.webp)
![原论文 p.7 · Bubbo OS的架构设计，本质上，是把家庭机器人的需求进行工程化落地。](assets/auto_pdf_08e1374a_p7.webp)
![原论文 p.8 · 在儿童场景，心言能带来什么独特价值？](assets/auto_pdf_08e1374a_p8.webp)
![原论文 p.9 · 一台真正具有“理解力”的机器人，在儿童场景里应该具备怎样的能力？巴布能满足这些需求吗？](assets/auto_pdf_08e1374a_p9.webp)
![原论文 p.10 · 培养孩子的自驱力。](assets/auto_pdf_08e1374a_p10.webp)
![原论文 p.11 · 据华泰证券研报测算，日本 GROOVE X 公司开发的情感陪伴型机器人 LOVOT 三年用户留](assets/auto_pdf_08e1374a_p11.webp)
<!-- primary-visual-gallery:end -->

## 硬件配置、Bubbo OS 与渠道生态
- 轻量化感知本体：巴布（Bubbo 1）高约 65 厘米，配备 13 类 26 个传感器、6 自由度与两块动态表情屏，内置摄像头非医疗级心率检测并打通测测智能戒指跨端情绪数据，同时兼任家庭智能摄影师。
- 主动伙伴交互策略：创始人任永亮将 Bubbo OS 拆解为独立主体、自主移动、实时多模态感知与语义事件四特征，支持双语与适龄分级对话，并在语音回复引入“延迟感”“呼吸感”“边界感”防止过度依赖；哈工大教授赵妍妍与原国家统计局副局长贾楠均强调长期记忆与居家养老情感交互门槛。
- 量产定价与生态签约：历经两年研发于 2026 年 8 月中旬首台量产下线，10 月 29 日登陆京东等渠道，标准价 9,499 元（前 1,000 名 7,999 元）；联合创始人张新华与瑞迅电子、京东零售、英迈中国、首程机器人、鹰巢科技及波士奔驰签约打通制造与零售。

## 开源模型基座与 18 项视觉基准核查
- 心理垂类语言基座：Xinyuan-LLM-14B-0428 基于 Qwen/Qwen3-14B-Base 以数百万条心理健康与家庭育儿语料微调开源，兼容 sglang、vllm、Ollama 与 llama.cpp，暂不含混合 Thinking 模式，建议推理参数 Temperature 0.8 / TopP 0.8 / TopK 20，且提示静态 YaRN 仅在 65,536 tokens 等长上下文按需开启。
- 2B 端侧多模态防幻觉跃升：Xinyuan-VL-2B 基于 Qwen2-VL-2B-Instruct 以超 500 万条多模态语料微调，在 VLMEvalKit 18 项基准中 12 项领先基座，其中 HallusionBench 由 42.4 升至 55.00、POPE 升至 89.42、MMB-EN 升至 78.9、MMStar 升至 51.87。
- 密集文本与通用推理小幅回落：同组评测中，OCR 与密集视觉问答出现轻微退让，OCRBench 为 782 对 794、TextVQA 为 77.6 对 79.7、AI2D 为 74.2 对 74.7、MMMU 为 40.9 对 41.1、BLINK 为 42.98 对 43.92、MME 为 1854.9 对 1872.0。

## 交叉核查与口径边界
- 硬件与真机数据缺口：本工作台核查确认，产品参数与签约均属厂商通稿口径，模型分数来自 Cylingo 自测模型卡；Bubbo OS 架构白皮书、端侧算力芯片与传感器 BOM、客厅噪声下误触发率及摄像头心率精度均未披露。
- 商业留存考验：本工作台推断，凭借测测垂类心理数据与防幻觉端侧微调切入 8,000 元级消费市场具备差异化，但消费级陪伴硬件的生死线在于新鲜感消退后的 90 天复频与真实家庭长测留存。

---

## 原文摘录与一手信源存证

> 站在2026年的今天，具身智能正在进入更多真实场景。从工厂里的分拣、搬运机械臂，到仓库里穿梭在货架间的轮式机器人，运动能力成为一个重要考量。
> — 原文摘录，PDF p.1；证据 `digest-material-08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb-excerpt-1@1`

> 工厂的任务目标、流程标准和评价指标是清晰的，而家庭不是。家庭成员繁多、关系复杂、生活节奏多样，机器人同一个动作在不同时间、不同关系、不同状态下，可能是帮助，但也可能是打扰。
> — 原文摘录，PDF p.1；证据 `digest-material-08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb-excerpt-2@1`

> 一台机器人想要真正走进家庭，它面对的首要难题是“理解”能力。理解眼前人的情绪，理解当下发生了什么，在理解之后做出判断：是否应该介入，以及以何种方式介入。
> — 原文摘录，PDF p.1；证据 `digest-material-08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb-excerpt-3@1`

一手材料：

- 心言机器人基于Bubbo OS打造伙伴式交互 首次应用于具身家庭智能体“巴布” · 中国日报网 · [原站](https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html) · [主体档案：心言机器人](../entities/companies/%E5%BF%83%E8%A8%80%E6%9C%BA%E5%99%A8%E4%BA%BA.md) / [主体档案：中国日报网](../entities/labs/%E4%B8%AD%E5%9B%BD%E6%97%A5%E6%8A%A5%E7%BD%91.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1NPl5P9N4Ft6jNvIR80L83VJjjSVlGibX/view?usp=drivesdk)
  材料版本 `digest-material-437e1b878bb7c4ef5b0eaf6b0da28c671896c74be0f56d22607076326b5f3b71@2`；获取方式 `http_html`。
  > 中国日报10月30日电（记者 程钰）10月29日，心言机器人在北京举办“神奇伙伴”新品见面会暨年度人文科技对谈，正式发布具身家庭智能体“巴布（Bubbo 1）”。来自科技界、产业界、学界及媒体界的嘉宾共同见证第一代心言机器人的亮相，产品即日起在京东等官方渠道正式发售。 — 原文提取
  > 心言机器人公司成立于2025年，专注家庭情感智能机器人的研发。本次发布会上推出的巴布（Bubbo 1），基于心言自研的Bubbo OS，实现了全新的伙伴式交互，从“外部”视角构建起一套“Family Agent”，识别家庭中的每一位成员并关注成员之间的关系。巴布既为老人提供贴心陪伴，也承接孩子的好奇心，被称为家中的“神奇伙伴”。 — 原文提取
- Bubbo - 心言机器人官方网站 · 北京心言机器人科技有限公司 · [原站](https://www.xyrobot.com/) · [主体档案：心言机器人](../entities/companies/%E5%BF%83%E8%A8%80%E6%9C%BA%E5%99%A8%E4%BA%BA.md) · [本地原件](../../../raw/cdc9c235b7bb5e0e95cce0acdf74b721ea36856231987c89dad6887f79d4324f)
  材料版本 `digest-material-cdc9c235b7bb5e0e95cce0acdf74b721ea36856231987c89dad6887f79d4324f@1`；获取方式 `http_full_text`。
  > 将触摸等互动信号与当下情境结合，以动态眼部表情传达回应。一个眼神，让家人更容易读懂这一刻的互动。 — 原文提取
- Cylingo/Xinyuan-LLM-14B-0428 模型卡 · Cylingo Group (心言集团) · [原站](https://huggingface.co/Cylingo/Xinyuan-LLM-14B-0428) · [主体档案：Cylingo (心言集团)](../entities/companies/Cylingo%20%28%E5%BF%83%E8%A8%80%E9%9B%86%E5%9B%A2%29.md) · [本地原件](../../../raw/bfe87feceab57310c43d2401cfae66c90abbf3d581f6702fdf1f3e365e0ff9d8)
  材料版本 `digest-material-bfe87feceab57310c43d2401cfae66c90abbf3d581f6702fdf1f3e365e0ff9d8@1`；获取方式 `http_full_text`。
  > ## Xinyuan-LLM-14B-0428 Highlights Xinyuan-LLM-14B-0428 is the first foundational model in the mental health industry, launched by Cylingo Group. — 原文提取
  > 1. \*\*The First All-Scenario Mental Health Support Foundation Model with 24/7 Intelligent Capabilities\*\*   2. \*\*Covering Diverse Mental Health Scenarios and Building Personalized Psychological Profiles\*\*   3. — 原文提取
- Cylingo/Xinyuan-VL-2B 端侧多模态模型卡 · Cylingo Group (心言集团) · [原站](https://huggingface.co/Cylingo/Xinyuan-VL-2B) · [主体档案：Cylingo (心言集团)](../entities/companies/Cylingo%20%28%E5%BF%83%E8%A8%80%E9%9B%86%E5%9B%A2%29.md) · [本地原件](../../../raw/5e34b086c50bd2a9d58b3c6626979268dc50c5647a9ef7194a19629468210e3d)
  材料版本 `digest-material-5e34b086c50bd2a9d58b3c6626979268dc50c5647a9ef7194a19629468210e3d@1`；获取方式 `http_full_text`。
  > \*\*Xinyuan-VL-2B\*\* is a high-performance multimodal large model for the end-side from the Cylingo Group, which is fine-tuned with \`Qwen/Qwen2-VL-2B-Instruct\`, and uses more than 5M of multimodal data as well as a small amount of plain text data. — 原文提取
  > It performs well on several authoritative Benchmarks. — 原文提取

归属与范围：完成来源分诊并保留中国日报网新品发布会一手新闻稿；新增抓取心言机器人官网（xyrobot.com）、心言集团官网（cylingo.com）及Hugging Face Cylingo组织下Xinyuan-LLM-14B-0428与Xinyuan-VL-2B模型卡快照；核对9499元/7999元定价、13类26个传感器与Qwen基座微调路径，同时标出Xinyuan-VL-Emo/LLM-Psy及Bubbo OS白皮书未公开、LOVOT留存指标与端侧门控实测待核验。

来源缺口：

- `unavailable`：心言机器人10月29日“神奇伙伴”新品见面会完整演讲幻灯片、Bubbo OS三层系统架构（S2/S1/S0）技术白皮书，以及文章点名的Xinyuan-VL-Emo、Xinyuan-LLM-Psy专用模型未在Hugging Face Cylingo组织或官网独立公开发布全文与权重报告（公开可见为Xinyuan-LLM-14B-0428、Xinyuan-VL-2B与Xinyuan-QS-72B），保留技术文档原件缺口。
- `pending_verification`：巴布S1端侧门控误触发率与响应时延、全双工自适应分级对话实测效果、非医疗级心率监测精度，以及华泰证券关于日本GROOVE X LOVOT三年留存率90%、日均互动逾1小时与国内教育陪伴机器人市场超10亿美元（+89%）的引述数据，保留为发布会披露与研报转引口径，尚未经第三方独立长周期家庭实测复核。

[返回赛道总览](../赛道总览.md#digest-08e1374adef04444) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
