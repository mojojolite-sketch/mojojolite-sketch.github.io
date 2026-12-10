---
title: "刚刚，苏度用9个LLM验证自家S1，缓解了大家的部署焦虑。"
type: blog_digest
sector: "具身智能"
source: "苏度科技（sudo robotics）官方博客"
published_at: "2026-12-06"
raw_sha256: "04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f"
material_version: "digest-material-04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f@1"
origin_url: "https://www.sudo.ai/blog/sudo-skill-foundation-model"
trigger_source: "天南具身公园"
trigger_url: "https://mp.weixin.qq.com/s/6n83RMteb1zC-k6VQIMNdw"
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
# 刚刚，苏度用9个LLM验证自家S1，缓解了大家的部署焦虑。

2026-12-06 · 苏度科技（sudo robotics）官方博客 · 有来源缺口

[本地原件归档](../../../raw/04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f) · 固定材料版本 `digest-material-04dc861a590afb6ffa80902924c70cbcc7493517f61eaddbbe87f68cb4ad747f@1` · [一手原站](https://www.sudo.ai/blog/sudo-skill-foundation-model) · [触发线索（天南具身公园）](https://mp.weixin.qq.com/s/6n83RMteb1zC-k6VQIMNdw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==基础技能（Foundation Skills）是什么（核心定义）==：苏度科技（sudo robotics）提出的物理世界高频闭环短程操作原语层（S1），涵盖抓取、放置、插接、拧紧与柔性布料折叠等可泛化、可组合、可抗扰恢复的动作模块，通过视觉与力觉反馈在动作进行中实时纠偏，向上暴露统一边界框/目标点交接接口，实现与上层大语言模型（S2）解耦协同。
- 背景与归属：本篇拆解直接依据 sudo robotics（苏度科技）于 2026 年 12 月在官网发布的[《基础技能：通用物理智能的基础设施》](https://www.sudo.ai/blog/sudo-skill-foundation-model)及其 2026 年 4 月前序报告[《#sudo R1：仅凭仿真，教会机器人行动》](https://www.sudo.ai/blog/sudo-r1)。苏度科技成立于 2025 年 5 月，由 CEO 韩铮与董事长兼 CTO 苏昊（斯坦福大学博士、前 UCSD 助理教授、复旦大学特聘教授及通用物理智能研究院院长，ImageNet、ShapeNet、PointNet、SAPIEN 与 ManiSkill 核心主导者）联合创立，主攻软硬件全栈自研与虚实融合（Sim-Real Fusion）操作基础模型。
- Empirical 核心结果与实证边界：在固定节拍的电芯插装工位（每组条件 10 次试验、现场手动计时），基础技能全程无需大模型干预即可在无扰动下实现 2.8 秒（范围 2.0–4.7 秒）中位入槽，入槽前拨歪与槽内推开扰动后分别在 7.0 秒（6.4–7.1 秒）与 3.3–3.4 秒（2.5–5.7 秒）内自主恢复到位；在按单配药场景（统一由 Claude Fable 5.2 解析处方），基础技能将整单 3 粒药耗时从大模型直控的 6 分 11 秒压降至 48 秒（单粒约 14 秒对比 57 秒、交接 1 次对比往返 7 次），并在 1–2 厘米尺度药粒抓放精度与指令跟随上明显优于未微调开源 VLA 模型 π0.5；在商超取货（50 元购物卡）与自选麻辣烫（约 500 克目标）两个开放任务中，同一套基础技能成功对接了 9 款国内外大模型完成闭环执行。核心边界在于官方尚未公开多轮统计成功率分母、失败归因分布、硬件 BOM 成本及训练推理算力耗费，且 9 模型场景对照各仅运行 1 次。

> 口径与利益披露：两篇一手材料均为 sudo robotics（苏度科技）官方技术博客，代表软硬件全栈机器人技能底座厂商的工程叙事，核心商业主张是将「基础技能」定位为开发者基础设施，把上层规划选型权让渡给应用方和大模型供应商，从而在端到端大模型厂与通用 VLA 路线之间守住底层执行控制权与利润池。

<!-- primary-visual-gallery:begin -->
![原站图表 · Â· Three trays of pills and a four-compartment organizer; dashed lines mark the compartm…](assets/auto_web_04dc861a_fig1.webp)
<!-- primary-visual-gallery:end -->

### 核心机制与四项真实场景实证

![机制横向对比：大模型直接控制机械臂 vs 大模型 + sudo 基础技能 vs 大模型 + 开源 VLA](assets/auto_04dc861a_matrix.svg)

1. ==固定节拍无 LLM 自主闭环（电芯插装与高频物理抗扰）==
   - 苏度科技参照 1988 年 Hans Moravec《Mind Children》提出的感知运动悖论，将「无需深思熟虑的动作执行」抽象为具备可泛化（跨任务/物体/环境）、可组合（串联成复杂长程工序）与可靠（长时间稳定运行与抗扰恢复）三要素的基础技能（Foundation Skills），覆盖手办对插、传送带抓取玩具鞋与透明瓶、柔性叠布及装盒等刚柔对象。
   - 在动力电池产线双臂电芯插装任务中，左右手各取一颗电芯并转向箱体依次入槽，全程不引入大模型推理以避免额外时延与调用成本。面对入槽前人工拨歪电芯及第一颗插好后被横向推开缩窄间隙两类未预设扰动，策略依赖实时视觉与力觉反馈在数秒内顺势转正或斜向顶回原位（10 次试验现场手动计时：无扰动从对准到插到位中位数约 2.8 秒，范围 2.0–4.7 秒；入槽前拨歪从松手到插到位中位数约 7.0 秒，范围 6.4–7.1 秒；插好后推开一小段与推到另一侧槽壁中位数分别为 3.4 秒与 3.3 秒，范围 2.7–5.7 秒与 2.5–4.7 秒）。

2. ==按单配药三路执行对照（大模型直控 vs 基础技能 vs 开源 π0.5）==
   - 任务要求将辅酶 Q10（早餐后 1 粒）、氨糖片（午饭后 1 片）与磷脂胶囊（睡前 1 粒）从三盘光滑易滚的药粒中逐一夹取并放入四格分时段药盒；药粒长 1–2 厘米、宽不足 1 厘米，过重会捏破胶囊，过轻则会滑落，属于典型的毫米级力控与精细对准任务。
   - 固定上层规划大模型为 Claude Fable 5.2，仅替换底层执行器进行横向对照：

| 执行架构模式 | 上下层交互接口与频率 | 单粒药耗时与交互轮次 | 整单 3 粒总耗时 | 实测动作特征与失败模式 |
| :--- | :--- | :--- | :--- | :--- |
| 大模型直接控制机械臂 | 逐步视觉输入与离散夹爪坐标 | 约 57 秒（来回 7 次；平均调用 10+ 次图像推理） | 6 分 11 秒（371 秒） | 每步静止等待推理数秒至十余秒，运动中无视觉闭环，抓空或掉药需等下一帧才察觉 |
| 大模型 + sudo 基础技能 | 画面框选目标药粒 + 标记药格放置点 | 平均约 14 秒（交接 1 次：框选约 7 秒 + 执行约 6.6 秒） | 48 秒（速度提升约 7.7 倍） | 单次交接后高频连续抓取放置；遇药粒堆叠先自主晃动药盘分离再夹取 |
| 大模型 + 开源 VLA（π0.5） | 一句话文本指令 + 相机图像直出动作 | 动作连贯、单步较快（具体秒数未披露） | 未披露 | 瓶/碗等大物体可执行，但药粒尺度指令跟随失效（夹爪抓向药盒或药盘）且接触与释放高度精度不足 |

   - ✅ ==跨文实证印证（本工作台核查）==：上述结果与本库已收录的 Physical Intelligence [《π0.5 论文（arXiv:2504.16054）》](%CF%800.5%20%28pi0.5%29_%20A%20Vision-Language-Action%20Model%20with%20Open-World%20Generalization%20%28arXiv_2504.16054%29.md) 及 NVIDIA GEAR Lab [《GR00T 2 官方发布》](GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md) 高度互洽：通用开箱即用 VLA 在毫米级接触任务缺乏精细力觉/像素对齐时容易出现目标偏移，而通过「高层语义锚定 + 低层高频运动策略」分工（类似 GR00T 2 Turbo 124 ms 端侧 WAM 对接 Astra 像素涂鸦接口）可立即把端到端慢思考时延瓶颈压缩至单次交接成本。

3. ==九款大语言模型跨模型适配（商超取货与自选麻辣烫）==
   - 在商超取货任务中，系统接收带预算约束的口头模糊需求（周日带两孩野餐、切好的水果与三明治缺酱汁、优先黄瓜味薯片并尽量花完 50 元购物卡）。9 款主流大模型（DeepSeek V4.1 Flash、GLM 5.3 FlashX、Qwen4 Max、GPT-6 Astra、Doubao Seed 2.1 Pro、Claude Fable 5.2、MiniMax M3.1 Flash、Kimi K3.1 Pro、Gemini 4 Argon）各运行 1 次生成差异化购物清单（5–8 件、总价 48.38–50.00 元，其中 6 款余额不足 0.30 元、Kimi K3.1 Pro 刚好花完 50.00 元；如 DeepSeek V4.1 Flash 选取黄瓜味薯片、番茄沙司、一次性纸碗、水果签、酒精湿巾与苏打汽水共 6 件合计 48.88 元）。
   - 货架端全部执行交由同一套基础技能自主完成（左手持篮导航、右手抓取放篮）：面对被蜂蜜遮挡的番茄沙司从上方绕过提出、两排紧贴的 6 罐薯片先带出角罐再提起、伸手抓取水果签被顾客抢先拿走后直接向里顺延改抓后排罐体，以及捏取覆膜纸碗边缘和台面平放湿巾包。
   - 在自选麻辣烫任务中，面对包含动态改口（先说羊肉牛肉都要、随后去掉牛肉卷）、隐含常识（顶饱需加主食、胃不适排除油炸如鱼豆腐与方便面饼、排除啃骨类的鸡爪玉米段与塞牙的金针菇）与分量约束（约 1 斤即 500 克）的口头点单，系统采用「每取完一种食材重新看碗规划下一步」的窄闭环（区别于商超一次性生成完整清单与配药的密集步进直控）。9 款模型均未拿牛肉卷且全数包含菌菇，实际称重落于 370 克（Doubao Seed 2.1 Pro，漏加主食）至 600 克（DeepSeek V4.1 Flash，误夹鱼豆腐），其中 MiniMax M3.1 Flash（5 轮取 24 件、415 克）、Claude Fable 5.2（22 件、430 克）、GPT-6 Astra（20 件、465 克）、Qwen4 Max（26 件、510 克）与 GLM 5.3 FlashX（24 件、400 克）同时满足主食与非油炸约束，而 Kimi K3（435 克）、DeepSeek V4.1 Flash 与 Gemini 4 Argon（440 克）在主食或避炸判断上出现错漏。

4. ==范式演进：从纯仿真 #sudo R1 到虚实融合（Sim-Real Fusion）==
   - 2026 年 4 月发布的[#sudo R1](https://www.sudo.ai/blog/sudo-r1) 聚焦单一泛化抓取原语，采用 0 真机遥操数据、纯仿真强化学习与大规模视觉随机化，在 60 分钟连续一镜到底评测中实现约 98% 首次尝试成功率与接近 100% 两次尝试成功率（15–25 Hz 闭环控制）。
   - 2026 年 12 月的《基础技能》报告进一步明确转向「虚实融合」数据闭环：保留仿真端在物体几何/材质覆盖、边界工况与失败恢复轨迹上的规模优势，同时引入机器人真机采集、UMI 手持设备数据与第一人称人类操作视频补齐真实任务多样性，将能力边界由刚柔抓取拓展至电芯插接、毫米级夹取与布料折叠。
   - ⚠️ ==跨路线对比与披露缺口审计（本工作台核查）==：对比本库同样主打纯仿真/零样本路线且估值高企的英国初创公司 [Machenta](Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)（VDA 架构强调 0 真实像素单次示范），苏度科技在半年内已务实从纯仿真走向仿真+真机/UMI 融合以覆盖接触力学长尾；同时须指出，官方报告未披露不同 LLM 在相同提示词模板下的重复测试次数与失败率、多视角跟踪模块（Harness）的独立耗时，以及训练/推理端是否采用特定国产芯片（如外部传闻涉及的 810E/M890 集群与 CUDA 替代方案），也未给出与通用基座（如 Astra 6.2 12 分钟任务耗时传闻）在同构硬件下的端到端成本对照。

### 横向对比：具身分层架构（sudo Foundation Skills）与同赛道代表路径

| 对比维度 | 苏度科技（sudo robotics） | NVIDIA GEAR Lab（GR00T 2 + Astra） | Physical Intelligence（π0.5） | Machenta（VDA 即时学习） |
| :--- | :--- | :--- | :--- | :--- |
| 分层定位 | S2 通用外接 LLM + S1 高频基础技能 | 上层 Astra 像素涂鸦 API + 2B WAM 端侧控 | 统一 VLA 端到端策略（含高层子任务拆分） | 仿真预训练视觉-动力学-动作模型 |
| 数据底座 | 纯仿真验证起步 → 仿真+真机+UMI+人手融合 | 40.2 万小时第一人称人类视频 + 遥操 + FLORA 标注 | >1 万小时跨本体真机与多源公开集协同 | 宣称 0 真实像素纯仿真合成 + 单次现场示范 |
| 实测时延与粒度 | 配药 48 秒（3 粒）/ 电芯纠偏 2.8–7.0 秒 | Jetson Thor 124 ms 80 步滚动窗口（50 Hz WBC） | 连贯动作输出，但在未微调 1 cm 药粒精度不足 | 单次示范 98%–100%（多为刚体摆盘桌面级） |
| 核心商业杠杆 | 吃透下游执行可靠性与工业无 LLM 节拍场景 | 绑定 DGX/Isaac/Jetson 卖水底座与开放生态 | 构建统一具身通用大模型与 Pi API Beta | 高效少样本即时部署与工业长尾快速适配 |

### 核心观点

- ==观点==：本工作台推断，在通用多模态大模型尚无法将全链路视觉-力觉闭环推理延迟压入 100 ms 以内且单次调用成本未降两个量级前，具身智能最先跑通商业交付的形态是「可插拔通用 LLM 语义规划（S2）+ 跨本体高频力控基础技能（S1）」的硬解耦分工；苏度科技借由九款开闭源 LLM（含大量国产轻量化 Flash 模型）验证 S2 商品化替换可行性，把护城河锚定在工业与服务现场的抗扰动执行成功率与无 LLM 固定节拍交付上，同时通过虚实融合（Sim-Real Fusion）绕开纯真机遥操缩放瓶颈与纯仿真接触动力学鸿沟。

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
