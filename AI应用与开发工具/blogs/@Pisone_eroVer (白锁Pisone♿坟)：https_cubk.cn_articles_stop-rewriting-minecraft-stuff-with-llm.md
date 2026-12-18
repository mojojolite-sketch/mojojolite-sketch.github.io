---
title: "@Pisone_eroVer (白锁Pisone♿坟)：https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm"
type: blog_digest
sector: "AI应用与开发工具"
source: "cubk.cn · CoreSwap & Horizon 开源代码库"
published_at: "2026-12-09"
raw_sha256: "831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f"
material_version: "digest-material-831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f@1"
origin_url: "https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm"
trigger_source: "X (@Pisone_eroVer)"
trigger_url: "https://x.com/Pisone_eroVer/status/2130544551471513781"
user_comments: "这个好好笑，多拉取一些相关讨论的前言后语"
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.7726
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Horizon", "entity": "Horizon (horizon-rust)", "mechanism": "使用 Claude 辅助生成代码并通过针对 Minecraft 26.3 原版的自动化差分测试集（differential test harnesses）校验世界生成、红石与实体行为一致性", "metric_or_tradeoff": "在 GitHub 获 11,938 stars 并宣称较 Java+Sodium 帧率高 38%、启动快 3.5 倍，但社区实测与生态边界显示其在 Java Mod（.jar）生态兼容性与特定实时场景下存在局限", "source_url": "https://github.com/horizon-rust/horizon"}, {"layer_id": "state_lineage", "pattern_id": "deterministic_ontology_boundary", "system": "CoreSwap", "entity": "unknowbug", "mechanism": "保留 Java Fabric Mod 上层生态，将地形噪声与地表规则通过 JNI 桥接下沉至 C++/Rust 原生动态库（worldgen.dll），并在 Rust 迁移后引入构建期密度函数转译作为一致性预言机", "metric_or_tradeoff": "v1.0.28 实测 16,129 区块生成耗时由 190 秒降至 151 秒（1.26 倍），远低于早期宣传的 10-20 倍，且伴随大块 int[][] 跨 JNI 拷贝、磁盘 JSON 序列化及 Mod 自定义维度兼容缺陷", "source_url": "https://github.com/unknowbug/CoreSwap"}]
---

<a id="digest-831d8f7a00587d5e"></a>
# @Pisone\_eroVer (白锁Pisone♿坟)：https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm

2026-12-09 · cubk.cn · CoreSwap & Horizon 开源代码库 · 有来源缺口

[本地原件归档](../../../raw/831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f) · 固定材料版本 `digest-material-831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f@1` · [一手原站](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm) · [触发线索（X (@Pisone\_eroVer)）](https://x.com/Pisone_eroVer/status/2130544551471513781)

> [!IMPORTANT]
> 用户关注点（TG）：这个好好笑，多拉取一些相关讨论的前言后语

## 观点
- 观点：独立开发者 cubk 以 Minecraft 两大 Rust/C++ 重写项目 CoreSwap 与 Horizon 为靶，戳破“换用原生语言必快十倍”的 AI 编程迷信，指出跨边界序列化、生态兼容裂缝与 JVM 即时编译优势使脱离真实 Mod 生态的跑分沦为空城基准。
- 定义：对 2026 年下半年“LLM 驱动 Minecraft Java 转 Rust/C++ 风潮”的工程批判与实证拆解。
- 背景与归属：cubk（@cubk1）2026-11-27 发于 cubk.cn（2,525 阅读，tuxzz 补 C/Fortran 勘误），12-09 经 @Pisone_eroVer 在 X 破圈（23.78 万浏览、1,321 赞）；同步核查 CoreSwap（28 stars）与 Horizon（11,938 stars）。

## 提问前提与推演框架
- 提问前提：2026 年下半年大模型显著压低了跨语言重写代码的前期门槛，社区涌现出一批宣称用 Rust 或 C++ 重写 Java 版 Minecraft 即可提速数倍甚至十倍的项目；这类重写在真实负载与模组生态中究竟释放了多大性能红利，还是制造了隐蔽的工程代价。
- 推导链条：第一步回溯 CoreSwap 从 C++ 高调宣发到 Rust 重构、再到 Horizon 借助 Claude 走红的演进节点，对比宣称倍数与实测数据落差；第二步拆解公开仓库的通信架构与 Issue 故障记录，识别跨语言边界搬运与生态割裂的具体病灶；第三步以真实场景帧率采样为锚，对比原生语言静态编译与 JVM 运行时即时编译的实际表现。
- 分歧与隐含假设：社区争议的焦点在于原生语言本身的执行效率能否覆盖跨边界拷贝损耗与抛弃现有模组生态的成本。高调重写叙事隐含两项脆弱前提：一是把脱离复杂插件与玩家负载的空图跑分等同于线上真实体验，二是假定 JVM 在长期运行的碎片化游戏逻辑中必然落后于大模型生成的原生重写代码。

## 一、从 CoreSwap 炒作到 Horizon 走红的重写链条
- 2026-08-04，unknowbug 创建 CoreSwap，在 B 站宣称用 C++ 重写 Minecraft 区块生成可“逐位一致且提速 10–20 倍”，同时贬低 Paper 治标不治本、Cuberite 毁掉 Mod 生态。
- 2026-08-30，CoreSwap 改用 Rust 重写为单一 worldgen.dll；至 2026-09-11 的 v1.0.28 版本，其官方 README 实测加速比已回落至约 1.26–1.3 倍（16,129 区块由 190 秒降至 151 秒，4,225 区块由 47–50 秒降至 36–38 秒）。
- 2026-10-03，Ludovic Marie（@ludovic111）发起 horizon-rust/horizon（playhorizon.dev），借助大量 Claude 会话与差分测试用 Rust 从零重写 Minecraft 26.3，迅速斩获 11,938 Stars，宣称在 9800X3D + RTX 5080 下比 Java + Sodium + Lithium + FerriteCore 帧率高 38%、启动快 3.5 倍。

## 二、概念界定、架构反模式与“空城基准”实证
- 概念通俗界定：JNI（跨语言本地接口）是 Java 虚拟机调用 C/C++ 或 Rust 本地动态库的标准桥梁，频繁跨越内存边界会引入显著的数据转换与拷贝开销；JVM JIT（即时编译）指 Java 虚拟机在程序运行期间持续监测热点逻辑，将其动态编译并内联为高度优化的机器码；空城基准则指剥离真实玩家负载与海量第三方 Mod、仅在空旷测试地图下测得的局部跑分，往往与线上实战体验严重脱节。
- 同进程内磁盘 JSON 通信反模式：区块生成 Mod 本与游戏同处一个 JVM 进程，本可直接通过 JNI 传递内存数组，CoreSwap 早期却将地形数据、世界高度与方块映射（blocks.json）序列化为磁盘 JSON 再交给 Native 解析，并在热路径经 JNI 频繁搬运 3–10 MB 的 int[][] 二维数组。
- 公开仓库 Issue 暴露密集兼容裂缝与机翻笑料：仓库目录曾因浏览器整页机翻闹出荒诞译名并在 Issue #15/#19/#20 引发互怼；真实生态故障涵盖 Issue #25（反射失败致地形塑形静默缺失）、Issue #24（自定义维度变裸石）、Issue #18（热路径无条件 STDOUT 刷屏）、Issue #17（下界缺层）与 Issue #16（msvcp140.dll 空指针致 JVM 崩溃）。
- 真实场景采样与架构结论：Horizon 虽避开 JNI 桥接，却彻底抛弃 JVM 生态导致海量 Forge/Fabric .jar 整合包无法运行；在 cubk 实测的“天坑乱斗”56 秒挂机采样中，Horizon（Vulkan）全程帧率反低于 Fabric 26.3 + Sodium JIT（Vulkan），印证 JVM JIT 在碎片化游戏逻辑中的深厚优化壁垒。本工作台推断，大模型虽大幅压低了“写出可编译重写版”的前期成本，却放大了开发者对架构瓶颈、跨边界拷贝与长尾生态兼容性的误判，性能工程仍须以剖析器实测数据为锚，远离唯语言标签论。

## 交叉核查与口径边界
- 本工作台核查 CoreSwap v1.0.28 README、公开 Issues（#15–#25）与 Horizon 仓库元数据均印证上述加速比回落与生态故障；cubk 原文亦采纳 tuxzz 反馈修正了 C/Fortran 示例归因。
- X 原推下的 56 条回复、24 条引用帖及 B 站早期宣发视频受登录与媒体流限制未能抓取全文，相关上下文暂记为不可得。

---

## 原文摘录与一手信源存证

> @Pisone\_eroVer (白锁Pisone♿坟)：https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm 白锁Pisone♿坟 (@Pisone\_eroVer) 2026-12-09T14:06:19+08:00 X (Twitter)  【作者简介 @Pisone\_eroVer (白锁Pisone♿坟)】：绘画账户：
> — 原文摘录，文字段落 1；证据 `digest-material-831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f-excerpt-1@1`

> (Twitter)  【作者简介 @Pisone\_eroVer (白锁Pisone♿坟)】：绘画账户： @PisoneDimension，长期接稿中 最好的宝宝： @innerleiyun  一只猫，乐天派，是无可救药的混乱善良。 /furry/beatsgame/CGdrawing/🏳️‍🌈-G Chinese/English
> — 原文摘录，文字段落 2；证据 `digest-material-831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f-excerpt-2@1`

一手材料：

- 别他妈使用 Rust 重写 Minecraft 的东西了 · cubk · [原站](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm) · [主体档案：cubk](../entities/people/cubk.md) · [本地原件](../../../raw/c2b29abaef2c0551ce32cc9915a0e63a373aa8af9f67f8ba9a883a8dca5d331e)
  材料版本 `digest-material-c2b29abaef2c0551ce32cc9915a0e63a373aa8af9f67f8ba9a883a8dca5d331e@2`；获取方式 `http_full_text`。
  > 在公园 2026 年，由于狗屁通 6，无损音频 5.5之类的高端溜溜梅释放，当个创世神社区里突然爆发了一场烈度堪比大炼钢的别样的 Native 重写大战，首先登场的就是 CoreSwap 使用 native 重写了区块生成就发视频炒作自己做了最伟大的优化 Mod、然后就是 Horizon 使用 Rust 重写了 26.3 更是将这个别样的大炼钢行动推到了一个崭新的高度，进行了编程史上比较少有的，丑角表演。 — 原文提取
  > 说起为什么要重写，这些傻小子大概会说啊，C还有Rust这个速度暴打你这个老Java啊，然后马上亮出一张编程语言天梯图来给自己的言论站台。然后看着一众 Native 语言领先了 Java 一大截然后开始高潮。 — 原文提取
- CoreSwap: We took the 'Java' out of Minecraft Java Edition · unknowbug · [原站](https://github.com/unknowbug/CoreSwap) · [主体档案：unknowbug](../entities/people/unknowbug.md) · [本地原件](../../../raw/c2c3af880eec343bd015e5aedeef1c5ddf5ce79fa35f03324f9133deafa1c304)
  材料版本 `digest-material-c2c3af880eec343bd015e5aedeef1c5ddf5ce79fa35f03324f9133deafa1c304@2`；获取方式 `http_full_text`。
  > We took the 'Java' out of Minecraft Java Edition. Same mods. Same worlds. Different FPS. — 原文提取
  > Rewrite Minecraft Java Edition's performance-critical cores — world generation (and eventually entity AI / pathfinding) — in native code, while keeping the full Java mod ecosystem intact. — 原文提取
- Horizon: Minecraft 26.3 rewritten in Rust · Horizon Team · [原站](https://github.com/horizon-rust/horizon) · [主体档案：Horizon Team](../entities/companies/Horizon%20Team.md) · [本地原件](../../../raw/efe009e2ab89c2a8cbda998d3151576eea4c61dea0ccab5f96157b90aae1d220)
  材料版本 `digest-material-efe009e2ab89c2a8cbda998d3151576eea4c61dea0ccab5f96157b90aae1d220@2`；获取方式 `http_full_text`。
  > You need your own copy of Minecraft: Java Edition. — 原文提取
  > \*Against Java Edition with Sodium, Lithium, FerriteCore and ImmediatelyFast on a Ryzen 7 9800X3D with an RTX 5080. More computers on the benchmarks page. — 原文提取

归属与范围：已取回 @Pisone\_eroVer 原推与配图、cubk.cn 一手原文全文、unknowbug/CoreSwap 与 horizon-rust/horizon 一手仓库 README/目录树/Issues 及 tuxzz 勘误引用的 Benj Dicken / Roope Kangas 基准溯源。X 评论区回复与 B 站视频原片受平台限制登记 unavailable。

来源缺口：

- `unavailable`：X 推文（Pisone\_eroVer/status/2130544551471513781）评论区 56 条回复与 24 条引用帖受 X 登录墙限制无法直接抓取全文。 [线索](https://x.com/Pisone_eroVer/status/2130544551471513781)
- `unavailable`：CoreSwap 早期 B 站宣发视频原片与 cubk.cn 页面下挂 GitHub Discussions 评论区受动态登录与媒体流限制未能取回正文。 [线索](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm)
- `pending_verification`：实体关系入库跳过 (Ludovic Marie --founded--\> Horizon (horizon-rust))：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）

[返回赛道总览](../赛道总览.md#digest-831d8f7a00587d5e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
