---
title: "抢滩家庭机器人｜心言机器人说：PK的不是运动，“理解”是第一能力"
type: blog_digest
sector: "具身智能"
source: "心言机器人 (Bubbo 1 发布会 · 中国日报网 / Hugging Face Cylingo)"
published_at: "2026-11-04"
raw_sha256: "08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb"
material_version: "digest-material-08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb@1"
origin_url: "https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html"
trigger_source: "十字路口Crossing"
trigger_url: ""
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
# 抢滩家庭机器人｜心言机器人说：PK的不是运动，“理解”是第一能力

2026-11-04 · 心言机器人 (Bubbo 1 发布会 · 中国日报网 / Hugging Face Cylingo) · 有来源缺口

[本地原件归档](../../../raw/08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb) · 固定材料版本 `digest-material-08e1374adef044440089220525e3c595d638a43a8c20465e79c176fecf9d05cb@1` · [一手原站](https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==巴布（Bubbo 1）是什么（核心定义）==：北京心言机器人科技有限公司推出的消费级具身家庭陪伴智能体，搭载自研 Bubbo OS 与多模态情感交互栈，通过 13 类 26 个传感器、6 自由度机构及双动态表情屏构建“Family Agent”主动感知体系，旨在填补传统屏幕端 AI 依赖显式唤醒、缺乏家庭成员关系记忆与情绪共情能力的场景缺口。
- 背景与归属：心言机器人成立于 2025 年，由心言集团（Cylingo Group，测测母公司）孵化，创始人兼 Bubbo 1 首席设计师为任永亮，联合创始人张新华负责生态合作；开源基座与端侧视觉语言模型由 Cylingo Group 在 Hugging Face 公开发布（含基于 Qwen/Qwen3-14B-Base 微调的 Xinyuan-LLM-14B-0428 与基于 Qwen/Qwen2-VL-2B-Instruct 微调的 Xinyuan-VL-2B，均采用 Apache-2.0 协议）。
- 核心实证与边界：硬件与商业层面，巴布（Bubbo 1）身高约 65 厘米，首台量产机于 2026 年 8 月中旬下线，10 月 29 日在京东等官方渠道正式发售，定价 9499 元（前 1000 名订购优惠价 7999 元）；模型实证层面，Xinyuan-VL-2B 在 VLMEvalKit 的 18 项公开视觉语言基准中有 12 项高于基座模型 Qwen2-VL-2B（如 HallusionBench 从 42.4 升至 55.00、MMB-EN 从 74.3 升至 78.9、POPE 从 86.82 升至 89.42），但在 OCRBench（782 对 794）、TextVQA（77.6 对 79.7）、AI2D（74.2 对 74.7）、MMMU（40.9 对 41.1）、BLINK（42.98 对 43.92）和 MME（1854.9 对 1872.0）上略低于基座。实证边界在于：Bubbo OS 系统架构白皮书、端侧算力芯片与传感器 BOM 规格、端侧响应时延及误触发率、非医疗级摄像头心率监测精度、长周期家庭留存数据均未见公开技术文档或第三方实测复核，且开源模型卡仅验证通用文本与图文能力，未包含真机多模态情感交互实测指标。
> 口径与利益披露：核心产品参数、定价、生态签约与高管观点引自 [中国日报网发布会通稿](https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html) 及 [心言机器人官网](https://www.xyrobot.com/)，属于厂商官方发布口径；模型权重与基准评测得分引自心言集团官方 [Xinyuan-LLM-14B-0428 模型卡](https://huggingface.co/Cylingo/Xinyuan-LLM-14B-0428) 与 [Xinyuan-VL-2B 模型卡](https://huggingface.co/Cylingo/Xinyuan-VL-2B)，由 Cylingo Group 自行微调并提交评测。

### 一、核心机制与关键数据

1. 硬件本体与在场感知配置
- 根据 [心言机器人官网](https://www.xyrobot.com/) 与 [中国日报网报道](https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html)，巴布（Bubbo 1）采用约 65 厘米身高的圆润奶油杏外观，机身集成 13 类共 26 个传感器，运动与表达输出配置为 6 个自由度及两块动态表情屏，结合触摸信号与当下情境通过眼神变化传达反馈。
- 生理与跨端情绪联动方面，机身内置基于摄像头的非医疗级心率检测功能用于提示对象心率波动，并与测测智能戒指实现跨设备数据共享，持续补充用户情绪状态输入；功能形态上亦承担家庭“智能摄影师”角色，用于记录家庭互动影像。

2. Bubbo OS 伙伴式交互与对话机制
- 在 [发布会现场](https://cn.chinadaily.com.cn/a/202610/30/WS6ae48b54e4b09a165c792b4d.html)，任永亮将巴布的伙伴式交互拆解为四项特征：独立主体、自主移动、实时多模态感知、语义事件。系统通过 Bubbo OS 从外部视角构建 Family Agent，重点识别家庭不同成员的身份、历史发言及成员间关系，使交互从被动工具应答转为主动走近与回应。
- 对话策略与适龄适配方面，巴布默认提供双语能力，并在语音回复中引入“延迟感”“呼吸感”和“边界感”以防止用户产生过度依赖；同时内置分级对话机制，依据用户的理解与接受能力输出相应深度的回复。哈尔滨工业大学计算学部长聘教授赵妍妍在现场对谈中指出，情感理解需依次跨越情感感知、情感认知与情感交互三层，依赖丰富多模态信号、充足上下文、主动跟随移动感知以及长期用户记忆功能；全国政协常委、国家统计局原副局长贾楠则提出需重点打磨适配独居与居家养老场景的多方位情感交流能力。

3. Cylingo 开源底层模型基座与评测表现
- 泛心理与家庭陪伴语言基座 [Cylingo/Xinyuan-LLM-14B-0428](https://huggingface.co/Cylingo/Xinyuan-LLM-14B-0428) 同步发布于 Hugging Face 与 ModelScope，基于 Alibaba Cloud 的 Qwen/Qwen3-14B-Base 在数百万条心理健康与家庭育儿场景数据上微调并按 Apache-2.0 协议开源，定位于全天候场景心理支持（All-Scenario Mental Health Support）与个性化心理画像构建（Personalized Psychological Profiles），支持 sglang（0.4.6.post1 及以上）、vllm（0.8.5 及以上）搭建 OpenAI 兼容接口以及 Ollama、LMStudio、MLX-LM、llama.cpp、KTransformers 本地部署。模型卡明确指出其暂不包含 Qwen3 风格的混合 Thinking 模式，Best Practices 建议标准推理采用 Temperature 0.8、TopP 0.8、TopK 20、MinP 0 参数；同时提醒静态 YaRN 的 rope_scaling 缩放因子在短文本输入下保持恒定可能影响短文本性能，仅建议在处理长上下文时按需启用（如 65536 tokens 场景设 factor 为 2.0）。
- 端侧多模态模型 [Cylingo/Xinyuan-VL-2B](https://huggingface.co/Cylingo/Xinyuan-VL-2B) 基于 Qwen/Qwen2-VL-2B-Instruct，使用超 500 万条多模态数据与少量纯文本数据微调并按 Apache-2.0 协议开源，推理接口与 Qwen2-VL-2B-Instruct 一致（在 transformers 中通过 Qwen2VLForConditionalGeneration、AutoProcessor、AutoTokenizer 及 qwen_vl_utils 的 process_vision_info 加载视觉输入）。在 VLMEvalKit 框架及 opencompass/open_vlm_leaderboard 下的 18 项基准中，幻觉控制与中英文综合视觉理解提升显著（HallusionBench 达到 55.00，POPE 达到 89.42，MMStar 达到 51.87），文档 OCR 与高密度文本问答则小幅回落于基座模型之下。

4. 量产节奏、定价与渠道生态签约
- 巴布（Bubbo 1）经过两年研发后于 2026 年 8 月中旬实现首台量产下线，10 月 29 日通过京东等官方渠道发售，标准售价 9499 元，前 1000 名订购优惠价 7999 元。
- 发布会现场由联合创始人张新华与陕西瑞迅电子、京东零售智能机器人事业部、英迈（中国）、北京首程机器人公司、北京鹰巢科技、波士投资-波士奔驰等伙伴签署战略合作，覆盖供应链制造、零售渠道及场景生态协同。

### 横向对比

以下为 [Cylingo/Xinyuan-VL-2B 模型卡](https://huggingface.co/Cylingo/Xinyuan-VL-2B) 披露的 2B 级别端侧开源多模态模型在 VLMEvalKit 公开基准上的量化对比：

| 评测基准 | MiniCPM-2B | InternVL-2B | Qwen2-VL-2B | Xinyuan-VL-2B |
| :--- | :--- | :--- | :--- | :--- |
| MMB-EN / MMB-CN | 69.1 / 66.5 | 74.4 / 71.2 | 74.3 / 73.8 | 78.9 / 76.12 |
| MMB-EN-V11-Test / MMB-CN-V11-Test | 65.8 / 64.5 | 70.2 / 68.9 | 73.2 / 71.2 | 76.5 / 74.3 |
| HallusionBench | 36.2 | 36.2 | 42.4 | 55.00 |
| POPE | 86.3 | 86.3 | 86.82 | 89.42 |
| MMStar | 39.1 | 49.8 | 47.5 | 51.87 |
| RealWorld / SEEDBench_IMG | 55.8 / 67.1 | 57.3 / 70.9 | 62.9 / 72.86 | 63.9 / 73.4 |
| CCBench / MMT-Bench / SEEDBench2_Plus | 45.3 / 53.5 / 51.9 | 74.7 / 50.8 / 59.9 | 53.7 / 54.5 / 62.23 | 55.5 / 55.2 / 62.98 |
| AI2D / MMMU / BLINK | 56.3 / 38.2 / 41.2 | 74.1 / 36.3 / 42.8 | 74.7 / 41.1 / 43.92 | 74.2 / 40.9 / 42.98 |
| MME / OCRBench / TextVQA | 1808.6 / 605 / 74.1 | 1876.8 / 781 / 73.4 | 1872.0 / 794 / 79.7 | 1854.9 / 782 / 77.6 |

### 核心观点

- ==观点==：本工作台推断，心言机器人选择避开双足运动控制的高功耗与高 BOM 赛道，以约 65 厘米轮式桌面交互形态切入 7999 至 9499 元消费级价位，依托测测母公司 Cylingo Group 积累的心理垂类语料（Xinyuan-LLM-14B-0428）与 2B 端侧多模态防幻觉微调（Xinyuan-VL-2B），在软件侧确立了清晰的差异化定位；但消费级家庭陪伴机器人的商业化核心瓶颈在于长周期新鲜感消退后的留存率以及真实客厅噪声下的主动唤醒准确率，目前 Bubbo OS 尚未公开端侧算力配置、误触发率及第三方家庭长测留存数据，其“主动感知与记忆陪伴”能否兑现为高留存产品仍待量产交付后的真实用户反馈检验。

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
