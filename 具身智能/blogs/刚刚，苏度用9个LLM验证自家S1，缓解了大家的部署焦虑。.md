---
title: "苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核"
type: blog_digest
sector: "具身智能"
source: "苏度科技（sudo robotics）官方博客"
published_at: "2026-12-06"
raw_sha256: "04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f"
material_version: "digest-material-04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f@1"
origin_url: "https://www.sudo.ai/blog/sudo-skill-foundation-model"
trigger_source: "天南具身公园"
trigger_url: "https://mp.weixin.qq.com/s/6n83RMteb1zC-k6VQIMNdw"
trigger_title: "刚刚，苏度用9个LLM验证自家S1，缓解了大家的部署焦虑。"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8009
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "sudo Foundation Skills 快慢分层架构", "entity": "苏度科技（sudo robotics）", "mechanism": "由通用 LLM 充当上层 S2 完成需求解析与画面目标框选，底层 S1 基础技能以高频视觉-力觉闭环连续执行抓取、放置与插接。", "metric_or_tradeoff": "按单配药 3 粒总耗时 48 秒对比 LLM 直控 6 分 11 秒（单粒 14 秒 vs 57 秒）且可无缝替换 9 款 LLM；但多轮成功率分母未披露。", "source_url": "https://www.sudo.ai/blog/sudo-skill-foundation-model"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "sudo 虚实融合数据闭环（Sim-Real Fusion）", "entity": "苏度科技（sudo robotics）", "mechanism": "以 #sudo R1 零真机数据纯仿真泛化训练为基线，扩展融合仿真边界恢复数据与真机遥操、UMI 手持及第一人称人类操作数据。", "metric_or_tradeoff": "#sudo R1 60 分钟评测首试成功率约 98%、两次近 100%（15–25 Hz）；虚实融合覆盖布料折叠与毫米级配药，但数据配比未披露。", "source_url": "https://www.sudo.ai/blog/sudo-skill-foundation-model"}, {"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "视觉-力觉高频闭环抗扰操作", "entity": "苏度科技（sudo robotics）", "mechanism": "无预设轨迹与 LLM 干预，依托实时视觉与力觉反馈在动作过程中纠偏电芯入槽歪斜、挤位偏移及密排货架遮挡抓空。", "metric_or_tradeoff": "电芯插装 10 次无扰动中位 2.8 秒，拨歪恢复 7.0 秒（6.4–7.1 秒），推开恢复 3.3–3.4 秒；仅测双臂夹爪未及灵巧手。", "source_url": "https://www.sudo.ai/blog/sudo-skill-foundation-model"}]
---

<a id="digest-04dc861a590afb6f"></a>
# 苏度科技（sudo robotics）基础技能（S1）架构与九模型实测复核

2026-12-06 · 苏度科技（sudo robotics）官方博客 · 有来源缺口

[本地原件归档](../../../raw/04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f) · 固定材料版本 `digest-material-04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f@1` · [一手原站](https://www.sudo.ai/blog/sudo-skill-foundation-model) · [触发线索（天南具身公园）](https://mp.weixin.qq.com/s/6n83RMteb1zC-k6VQIMNdw)

## 观点
- 观点：==多模态大模型尚无法将视觉-力觉闭环压入 100 ms 且降本两个量级前，「可插拔 LLM 规划（S2）+ 跨本体高频力控基础技能（S1）==」是具身智能最先跑通交付的解耦分工；苏度科技以九款 LLM 验证 S2 可替换性，并借虚实融合绕开纯真机与纯仿真鸿沟。
- 定义：基础技能（Foundation Skills）是苏度科技的高频闭环短程操作原语层（S1），涵盖抓取、放置、插接、拧紧与折布，向上暴露统一边界框/目标点接口。
- 背景与归属：据 sudo robotics 官网 2026-12《基础技能》及 2026-04《#sudo R1》报告；由 CEO 韩铮与 CTO 苏昊（SAPIEN/ManiSkill 主导者）创立。利益披露：官方博客代表底座厂商叙事，意在守住底层执行控制权。

<!-- primary-visual-gallery:begin -->
![原站图表 · Â· Three trays of pills and a four-compartment organizer; dashed lines mark the compartm…](assets/auto_web_04dc861a_fig1.webp)
<!-- primary-visual-gallery:end -->

## 行业基线与痛点
具身智能在真实操作场景落地面临三项工程痛点：
- 大模型直接控机延迟与闭环缺失：多模态大模型尚无法将视觉-力觉闭环压入 100 ms 并降本两个量级。按单配药对照中，直接用 Claude Fable 5.2 输出逐步图像判断与离散坐标，单粒耗时约 57 秒（往返 7 次），整单 3 粒总耗时 6 分 11 秒（371 秒），每步静止等待推理，运动中无闭环。
- 开源端到端 VLA 小尺度接触偏移：面对 1–2 厘米光滑易滚药粒（辅酶 Q10、氨糖片、磷脂胶囊），未微调的开源 π0.5 以文本指令直出动作时，出现药粒尺度指令跟随失效与释放精度不足。
- 纯真机遥操与纯仿真接触鸿沟：2026 年 4 月 #sudo R1 虽以 0 真机遥操纯仿真 RL 实现 15–25 Hz 抓放（60 分钟首试约 98%），但精密插接与柔性折布等复杂接触长尾仍难靠纯仿真独立跨越。

## 架构分类与工程打法
苏度科技通过统一边界框/目标点接口将上层规划（S2）与底层高频力控（S1）解耦，并在四项真实场景与架构演进中验证工程打法：
- 按单配药三路执行对照：面对 1–2 厘米光滑易滚药粒，固定上层为 Claude Fable 5.2，仅替换底层执行器：

| 执行架构模式 | 上下层交互接口 | 单粒耗时与交互轮次 | 整单 3 粒总耗时 | 实测表现 |
| :--- | :--- | :--- | :--- | :--- |
| 大模型直接控制 | 逐步图像输入与离散坐标 | 约 57 秒（往返 7 次） | 6 分 11 秒（371 秒） | 每步静止等待推理，运动中无闭环 |
| 大模型 + sudo 基础技能 | 框选药粒 + 标记药格点 | 约 14 秒（交接 1 次） | 48 秒（提速约 7.7 倍） | 高频连续抓放，堆叠时自主晃盘分离 |
| 大模型 + 开源 π0.5 | 文本指令直出动作 | 未披露 | 未披露 | 药粒尺度指令跟随失效、释放精度不足 |

- 固定节拍无 LLM 自主闭环（电芯插装）：动力电池产线双臂电芯插装全程不调用大模型，依托实时视觉与力觉反馈抵抗人工拨歪与横向推开扰动。10 次试验手动计时显示：无扰动中位入槽 2.8 秒（2.0–4.7 秒）；入槽前拨歪恢复 7.0 秒（6.4–7.1 秒）；插好后推开恢复 3.3–3.4 秒（2.5–5.7 秒）。
- 九款大模型可插拔适配（商超取货与自选麻辣烫）：在 50 元野餐购物卡与约 500 克多约束点单（动态剔除牛肉卷、避油炸与加主食）中，同一套基础技能对接 9 款国内外大模型（DeepSeek V4.1 Flash、GLM 5.3 FlashX、Qwen4 Max、GPT-6 Astra、Doubao Seed 2.1 Pro、Claude Fable 5.2、MiniMax M3.1 Flash、Kimi K3.1 Pro、Gemini 4 Argon）。商超单次清单总价 48.38–50.00 元，货架遮挡与被抢夺由底层自主绕行改抓；麻辣烫采用窄闭环重规划，实际称重 370–600 克，其中 5 款满足全部饮食约束。
- 虚实融合数据底座演进：12 月报告从 #sudo R1 纯仿真 RL 转向仿真叠加真机、UMI 手持与第一人称人类视频，补齐精密插接与柔性折布接触长尾。

| 对比维度 | 苏度科技 Foundation Skills | NVIDIA GR00T 2 + Astra | Physical Intelligence π0.5 | Machenta VDA |
| :--- | :--- | :--- | :--- | :--- |
| 分层定位 | S2 外接 LLM + S1 高频基础技能 | 像素涂鸦 API + 2B WAM 端侧控 | 统一 VLA 端到端策略 | 仿真预训练视觉-动力学模型 |
| 数据底座 | 仿真 + 真机 + UMI + 人类视频 | 40.2 万小时人手视频 + 遥操 | >1 万小时跨本体真机集 | 宣称 0 真实像素纯仿真 |
| 实测粒度 | 配药 48 秒 / 电芯纠偏 2.8–7.0 秒 | Jetson Thor 124 ms / 50 Hz | 未微调 1 cm 药粒精度不足 | 桌面摆盘单次示范 98%–100% |

## 落地边界与选型约束
- 工况分层边界：固定节拍、强接触扰动产线（如电芯插装）可直接由 S1 无 LLM 闭环执行；多约束语义规划场景（配药、商超、麻辣烫）适用 S2+S1 解耦，借框选与目标点单次交接压缩推理轮次并保持 S2 可替换。
- 接触长尾约束：毫米级小件、精密插接与柔性折布任务中，未微调 VLA 易偏移，纯仿真亦难独立兜底，落地须投入真机、UMI 手持与人类视频的虚实融合数据。
- 商业交付验证缺口：选型前须补齐未披露的多轮成功率分母、失败归因、硬件 BOM 与算力成本；9 款 LLM 场景对照各仅跑 1 次，缺乏方差检验，且须结合厂商叙事立场审慎采信。

## 交叉核查与口径边界
- 本工作台核查：官方未披露多轮统计成功率分母、失败归因分布、硬件 BOM 与训练推理算力成本；9 款 LLM 场景对照各仅运行 1 次，缺乏同模板重复方差检验，亦未证实外部芯片集群传闻。
- 本工作台核查：按单配药结果与站内 π0.5 及 GR00T 2 文献互洽——通用开箱 VLA 在毫米级接触任务易偏移，而苏度半年内从纯仿真务实转向虚实融合，印证纯仿真尚未独立跨越复杂接触力学长尾。

---

## 原文摘录与一手信源存证

> 这次苏度在 blog 里面说他们已经开发了一批基础技能，可以随意的组合。 比如抓取、放置、插接、折叠等等，然后也不会只局限在刚性物体上，柔性的东西比如布料也都可以 Cover。
> — 原文摘录，文字段落 1；证据 `digest-material-04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f-excerpt-1@2`

> 两种方式的对比，是 6分11秒 vs 48秒。 三粒药整单下来，48 秒对 6 分 11 秒（苏度现场计时）。
> — 原文摘录，文字段落 2；证据 `digest-material-04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f-excerpt-2@2`

一手材料：

- 基础技能：通用物理智能的基础设施 — sudo robotics · sudo robotics（苏度科技） · [原站](https://www.sudo.ai/blog/sudo-skill-foundation-model) · [主体档案：sudo robotics (@sudo\_robotics)](../entities/companies/sudo%20robotics%20%28%40sudo_robotics%29.md) / [主体档案：苏度科技（sudo robotics）](../entities/companies/%E8%8B%8F%E5%BA%A6%E7%A7%91%E6%8A%80%EF%BC%88sudo%20robotics%EF%BC%89.md) · [本地原件](../../../raw/51df0bb998fb2e55d0053e65c794f947b45cdb96c9a992f55a4331aac8433aa4)
  材料版本 `digest-material-51df0bb998fb2e55d0053e65c794f947b45cdb96c9a992f55a4331aac8433aa4@1`；获取方式 `http_full_text`。
  > 物理世界中的高效执行，绕不开基础技能。松鼠剥开一颗坚果，猫接住从桌边掉落的东西，动作都迅速而准确，而它们既不会算术，也不会说话。人也是如此：拧开一个瓶盖只需两三秒，手指感到打滑便握紧一些，瓶盖一松，力道随之收住，整个过程几乎不经过思考。这类动作背后有一套独立的机制：反应快，代价低，边执行边调整，无需先想清楚再行动。 — 原文提取
  > 这类动作看上去毫不费力，对机器而言却最为棘手。机器人学家汉斯·莫拉维克在 1988 年写道：让计算机在下棋、智力测验上达到成年人的水平并不太难；要让它在感知和行动上具备一岁孩子的能力，却很困难，甚至无法做到。他的解释是，人脑中负责感知和运动的部分沉淀着十亿年的经验，我们称为推理的过程只是思维最薄的一层表面，靠更古老、也更强大的感知与运动能力支撑。只是这部分能力太过熟练，我们自己难以察觉，本来困难的事才显得轻而易举。 — 原文提取
- #sudo R1：仅凭仿真，教会机器人行动 — sudo robotics · sudo robotics（苏度科技） · [原站](https://www.sudo.ai/blog/sudo-r1) · [主体档案：苏度科技（sudo robotics）](../entities/companies/%E8%8B%8F%E5%BA%A6%E7%A7%91%E6%8A%80%EF%BC%88sudo%20robotics%EF%BC%89.md) · [本地原件](../../../raw/a0655243028cf3f83c078e5bbc223fb0bdf7b6504fd588d548e3973e22954163)
  材料版本 `digest-material-a0655243028cf3f83c078e5bbc223fb0bdf7b6504fd588d548e3973e22954163@1`；获取方式 `http_full_text`。
  > 具身智能已经学会了“思考”，也开始迈向“行动”——但距离真正可靠还有差距。大语言模型能够规划多步任务、解析复杂指令，并对物理世界进行推理。然而，操作能力依然脆弱：目前还没有任何系统能够在真实世界千变万化的条件下，稳定抓取从未见过的物体。在这一点得到突破之前，物理 AI 在制造、物流、农业与养老等领域的巨大经济潜力，都将被一道再强的高层智能也无法替代的能力门槛所锁住。 — 原文提取
  > 我们正式推出 #sudo R1——一套软硬件全栈自研的一体化机器人系统，由以操作为核心的基础模型驱动，聚焦于物体抓取（object picking）这一物理操作的入口原语。几乎每一项有实际价值的操作任务都始于一次抓取，因此我们秉持一个朴素的信念：如果抓取无法在真实世界的长尾物体上稳定奏效，众多下游任务便无从谈起。 — 原文提取

归属与范围：已完成官方一手博客《基础技能：通用物理智能的基础设施》（2026-12）与前序报告《#sudo R1》（2026-04）穿透取证，补齐苏度科技（sudo robotics）、苏昊及 MiniMax 主体档案与本体关系，并登记多轮成功率分母、训练推理算力芯片及硬件成本未披露缺口。

来源缺口：

- `not_disclosed`：官方博客未披露电芯插装、按单配药及商超/麻辣烫多轮统计的完整成功率分母、失败样本分类与硬件本体 BOM 成本；商超与麻辣烫 9 款大模型对比仅各运行 1 次，缺乏多随机种子方差与长时运行 MTBF 数据。 [线索](https://www.sudo.ai/blog/sudo-skill-foundation-model)
- `not_disclosed`：官方博客第 04 节提出「虚实融合（仿真+真机+UMI+第一人称人类操作数据）」闭环，但未披露各类数据源配比权重、模型参数规模、端侧推理延迟与训练/推理芯片平台（未官方确认外部提及的平头哥 810E/M890 集群优化或 Astra 6.2 12 分钟对比数据）。 [线索](https://www.sudo.ai/blog/sudo-skill-foundation-model)

[返回赛道总览](../赛道总览.md#digest-04dc861a590afb6f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
