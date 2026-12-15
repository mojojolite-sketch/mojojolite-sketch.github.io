---
title: "blender-skills：面向 Cursor、Claude Code、Kiro 与 Codex 的 95 项 Blender MCP 技术美术技能包"
type: blog_digest
sector: "AI应用与开发工具"
source: "Arjun Shukla (@arjun988) · blender-skills (GitHub)"
published_at: "2026-12-11"
raw_sha256: "c9ece14919a3fcdb774f3f96e21633203addb46fa751017964f506b5d1b83880"
material_version: "digest-material-c9ece14919a3fcdb774f3f96e21633203addb46fa751017964f506b5d1b83880@1"
origin_url: "https://github.com/arjun988/blender-skills"
trigger_source: "X (@xqliu)"
trigger_url: "https://x.com/xqliu/status/2132679545287307348"
trigger_title: "@xqliu (Larry 🍀 Orbi)：有人把 Blender 拆成了 94 个 Skill，Claude Code、Cursor、Kiro、Codex 都能装，装完之后你在这"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "code_as_rules_lineage", "system": "blender-skills 1+94 声明式技术美术技能树", "entity": "Arjun Shukla", "mechanism": "以 blender-director 统一路由 12 大类共 94 项子技能与 175+ 共享规范文件（含 SM_/MAT_/UCX_ 命名、面数预算与引擎导出），经 .claude/skills 跨 Cursor、Claude Code、Kiro 与 Codex 复用", "metric_or_tradeoff": "MIT 开源获 7.9k Stars，但 95 个平铺目录与 .mcp.json 驻留带来上下文预载开销，缺乏按需脚本网关隔离", "source_url": "https://github.com/arjun988/blender-skills"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "BlenderMCP 视口截图闭环与 qa-review 清单门禁", "entity": "Arjun Shukla", "mechanism": "经 uvx blender-mcp 连接本机 localhost:9876 驱动 Blender 3.0+，对参考图任务执行相机对齐、分层建模、视口截图比对循环及导出前 asset-optimization 与 qa-review 检查", "metric_or_tradeoff": "Agent Skills Hub 沙盒实测单场景耗时 7.8 分钟（API 成本 1.10 美元，较裸写 bpy 快 37%），但仅靠二维截图无物理碰撞验证", "source_url": "https://github.com/arjun988/blender-skills/blob/main/SKILLS_GUIDE.md"}]
---

<a id="digest-c9ece14919a3fcdb"></a>
# blender-skills：面向 Cursor、Claude Code、Kiro 与 Codex 的 95 项 Blender MCP 技术美术技能包

2026-12-11 · Arjun Shukla (@arjun988) · blender-skills (GitHub) · 有来源缺口

[本地原件归档](../../../raw/c9ece14919a3fcdb774f3f96e21633203addb46fa751017964f506b5d1b83880) · 固定材料版本 `digest-material-c9ece14919a3fcdb774f3f96e21633203addb46fa751017964f506b5d1b83880@1` · [一手原站](https://github.com/arjun988/blender-skills) · [触发线索（X (@xqliu)）](https://x.com/xqliu/status/2132679545287307348)

## 观点

- ==观点==：==blender-skills 向三维软件外延的提效本质是技术美术 SOP 预编码==，压缩建模耗时但受限于单桥接与二维截图验收。
- ==定义==：==含 95 项 SKILL.md 与 175+ 规范、经 BlenderMCP 驱动 Blender 3.0+ 的跨宿主技能包==。
- 背景与归属：Arjun Shukla（@arjun988）开源仓库；利益披露：合入 Meshy 官方贡献付费 API 技能。

## 1+94 技能拓扑与跨宿主声明式分发

[arjun988/blender-skills](https://github.com/arjun988/blender-skills) 创建于 2026-07-05（前身为 `aaa-blender-skills`，2026-07-10 发布 v1.3.0，MIT 协议，受 `jeffallan/claude-skills` 启发），截至 2026-12-15 累计获 7.9k Stars 与 669 Forks。该项目将通用编程 Agent 改造为面向 Blender 的技术美术（Technical Art）执行编队，主要产物是 `.claude/skills/` 下的 95 个技能目录与 175 余份参考规范文档（同时在 `.cursor/skills/` 维护同步镜像）：

- 顶层编排层（1 项）：`blender-director` 担任总控路由，先解析用户自然语言需求或参考图，锁定游戏品类可读性、美术风格与面数预算，再自动串联下游专业技能，禁止直接向用户输出手工 UI 点击教程。
- 生产与管线骨干层（39 项）：横跨四大工程工序——Modeling（10 项，含 `blender-modeler`、`hard-surface`、`prop-artist`、`vehicle-artist`、`environment-artist`、`vegetation-artist`、`character-artist`、`creature-artist`、`character-archetypes` 及外部 API 生成技能 `meshy-3d`）、Production（8 项，含 `sculpting`、`retopology`、`uv-workflow`、`materials`、`texture-workflow`、`hair-groom`、`cloth-sim`、`lookdev`）、Technical（9 项，含 `geometry-nodes`、`lighting`、`camera-cinematography`、`rendering`、`compositing`、`animation`、`rigging`、`vfx-fx`、`physics-sim`）与 Pipeline（12 项，含 `procedural-modeling`、`scene-assembly`、`set-dressing`、`asset-optimization`、`lod-pipeline`、`collision-proxy`、`export-pipeline`、`unity-export`、`unreal-export`、`godot-export`、`qa-review`、`archviz`）。
- 风格、世界观与品类约束层（55 项）：涵盖 Core Styles（8 项，如 `psx-horror-style`、`lowpoly-style`、`voxel-style`、`isometric-style`）、Extended Styles（15 项，如 `hd-2d-style`、`pixel-art-style`、`frutiger-aero-style`、`stop-motion-craft-style`）、Horror Packs（8 项，如 `liminal-space-style`、`analog-found-footage-horror`）、Worlds 与 Moods（各 5 项，如 `sci-fi-punk-worlds`、`brutalist-mood`）、Gameplay Genre（13 项，如 `genre-soulslike`、`genre-shooter`、`genre-metroidvania-roguelike`）以及主机年代视觉包 `visual-console-eras`（PS1–PS5、CRT、VHS 胶片颗粒）。长尾子类型统一收拢在各技能的 `references/` 目录内，避免裂变为数百个微型技能。
- 共享工业命名与预算标准：`.claude/skills/references/` 强制注入统一前缀契约（集合 `COL_`、静态网格 `SM_`、材质 `MAT_`、贴图 `T_`、动画 `AN_`、骨骼 `ARM_`、几何节点 `GN_`、相机 `CAM_`、灯光 `LGT_`、Unreal 凸包碰撞体 `UCX_`、特效 `FX_`）及 `polycount-budgets.md` 面数红线。

在跨宿主安装上，同一套 `SKILL.md` 文件夹零改写适配四类主流编码代理：Claude Code 读取 `.claude/skills/` 与根目录 `.mcp.json`（仓库已附 `.claude-plugin/` 插件清单，Anthropic Marketplace 上架审核期间通过 GitHub 克隆直装）；Cursor 读取 `.cursor/skills/` 与 `.cursor/mcp.json`；AWS Kiro 与 OpenAI Codex 则通过复制或软链 `.claude/skills/*` 至各自宿主技能目录并重启生效。

## BlenderMCP 执行桥接与参考图视觉闭环

根据官方 [SKILLS_GUIDE.md](https://github.com/arjun988/blender-skills/blob/main/SKILLS_GUIDE.md) 与 [docs/BLENDER_MCP_SETUP.md](https://github.com/arjun988/blender-skills/blob/main/docs/BLENDER_MCP_SETUP.md)，`blender-skills` 自身不包含任何 MCP 服务端或 Blender 插件实现，底层控制通道完全建立在社区开源桥接器 `BlenderMCP`（[ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender)，38.8k Stars）之上：

- 本地进程通信链路：运行环境要求 Blender 3.0+、Python 3.10+（推荐并在配置中锁定 Python 3.11）及 `uv` 包管理器。用户需在运行中的 Blender GUI 内安装 `addon.py` 并在 N 侧栏点击 Connect to Claude，使插件监听本地 TCP 套接字 `localhost:9876`（环境变量 `BLENDER_HOST` 与 `BLENDER_PORT`）；宿主侧通过 `uvx --python 3.11 blender-mcp` 启动 MCP Server，调用场景检查、物体创建、材质赋予、视口截图与任意 `bpy` 代码执行工具，并可选挂载 Sketchfab、Poly Haven、Hyper3D、Hunyuan3D 或 `MESHY_API_KEY`（生成/重贴图 GLB 后导回 Blender 并衔接 `asset-optimization`）。
- 12 条标准化生产串联管线：以硬表面道具与游戏载具为例，`blender-director` 自动编排 `vehicle-artist` → `lod-pipeline` → `collision-proxy` → `materials` → `unreal-export` 或 `unity-export` → `qa-review`；游戏角色管线则串联 `character-archetypes` → `character-artist` → `sculpting` → `retopology` → `hair-groom` → `cloth-sim` → `uv-workflow` → `texture-workflow` → `rigging` → `animation` → `export-pipeline`。
- 参考图对齐闭环（Reference Image Match）：当用户附带概念图或实拍照片时，`blender-director` 强制先读取 `reference-image-match.md` 并填写 `reference-analysis-template.md`，按「相机透视对齐（Camera match）→ 几何层级搭建（Geometry tiers）→ 材质与灯光 → 视口截图循环比对（Screenshot compare loop）→ `visual-match-checklist.md` → `validation-checklist.md`」闭环迭代，明确将「跳过截图比对直接交付参考图任务」与「未跑 `asset-optimization` / `qa-review` 即导出」列为硬性反模式。
- 运行与安全红线：`BLENDER_MCP_SETUP.md` 明确提示两项工程约束——其一，`localhost:9876` 套接字仅允许单一 MCP 客户端独占连接（同时开启 Cursor 与 Claude Desktop 会触发端口冲突，且首次冷启动调用偶发超时需重试）；其二，`execute_blender_code` 工具直接在宿主机 Blender 进程内无沙盒执行任意 Python 代码，操作前须备份 `.blend` 工程文件。

## 交叉核查与口径边界

| 核查项 | 仓库表观口径 | 一手实证与口径边界 |
| :--- | :--- | :--- |
| 技能数量（94 vs 95） | GitHub 顶部 About 简介写 94 项，正文写 95 项 | 本工作台核查：v1.3.0 初始为 1+93=94 项；2026-12-11 合入 `@ericli-meshy` 提交的 PR #14 新增 `meshy-3d` 后升至 95 项，About 摘要未同步修改 |
| 代码语言（TypeScript 97%） | GitHub 语言统计栏显示 TypeScript 97%、CSS 2.7% | 分母错觉：TypeScript 全数来自 `site/` 文档站源码，技能包本体 100% 为纯 Markdown 规范文件，零自研 MCP 代码 |
| 沙盒提效与准确率上限 | 宣称将编码代理变为资深技术美术团队 | [Agent Skills Hub](https://github.com/zhuyansen/awesome-3d-skills) Linux 沙盒实测（Claude Opus 5.5 建 Morning Loaf 场景）：裸写 `bpy` 耗时 12.3 分钟（\$0.87）已全对；挂载 `blender-skills` 缩至 7.8 分钟（\$1.10，观感 5/5），增益在于提速 37% 与风格标准化 |

## 横向对比：跨宿主技能治理与三维资产验证演进

| 评估维度 | blender-skills（Arjun Shukla） | mcp-for-blender（Siddharth Ahuja） | Uber Agent Skills（aifx / Skill Workshop） | RoboCodeVerse（arXiv:2612.10470） |
| :--- | :--- | :--- | :--- | :--- |
| 架构层级定位 | 上层声明式技术美术 Playbook（95 项 `SKILL.md` + 175+ 参考规范） | 底层 Blender TCP Socket 插件与 MCP 工具桥接器（38.8k Stars） | 企业级 5,300+ 技能跨宿主市场、生命周期编译与盲测消融平台 | 具身操作仿真验证闭环 3D 编码关节资产合成管线（19,849 个资产） |
| 宿主与上下文治理 | 文件夹全量复制至 `.claude/skills` 与 `.cursor/skills` 并启用 `.mcp.json` | 单一 MCP Server 暴露场景读写、外部资产下载与 `execute_blender_code` | 三段式按需加载 + Code Mode 明令禁用 `.mcp.json`（消除 50k–70k Token 预载） | 无头 CPU 集群批处理生成 `model.py`（Blender）与 `robot.urdf` |
| 质量验收机制 | 二维视口截图比对循环 + Markdown 静态清单（`qa-review`） | 交由调用方 LLM 自行检查视口截图或返回日志 | 5/80/15 真实轨迹评测 + 洁净室盲判消融 + `log-papercut` 自动报障 | MuJoCo 五重物理测试（凸包碰撞、关节运动范围、oracle 可执行性） |
| 实测成本与适用边界 | 沙盒单场景 7.8 分钟 / \$1.10（5/5 分），适配人工在环游戏美术快制 | 沙盒单场景 6.1 分钟 / \$0.54（5/5 分），轻量单场景交互入口 | 数仓技能盲判胜率 87%，支撑月均超 100 万次企业研发调用 | 单资产 API 成本低且具备物理可交互保证，直接用于 VLA 策略后训练 |

本工作台推断：对照库内 Uber Agent Skills 的上下文成本审计与 RoboCodeVerse 的物理仿真闭环，`blender-skills` 验证了「通用编码代理 + 领域 SOP 技能包 + 软件 MCP 桥接」向非代码创意工业（DCC）横向迁移的可行性，尤其在命名规范（`SM_`/`UCX_`）与风格词表对齐上降低了人工返工；但当前 95 个技能平铺驻留叠加 `.mcp.json` 常驻工具描述容易在小窗口或长会话中引发上下文膨胀，且 55 个风格与情绪子包停留在提示词先验层。面向工业级 3D 生产与物理 AI 资产交付，下一阶段演进需走通两步：一是引入类似 `aifx` 的按需路由与脚本化几何 Linter（在 Blender 无头模式下确定性校验非流形边、法线翻转、UV 重叠率与面数上限），二是将验收信号从二维视口截图升级为目标引擎（Unreal/Unity/MuJoCo）内的无头导入与物理碰撞回归门禁。

---

## 原文摘录与一手信源存证

> 有人把 Blender 拆成了 94 个 Skill，Claude Code、Cursor、Kiro、Codex 都能装，装完之后你在这些 agent 里说一句想要什么场景，它就去驱动 Blender 本体把它做出来，而不是甩给你一段操作步骤。
> — 原文摘录，文字段落 1；证据 `digest-material-c9ece14919a3fcdb774f3f96e21633203addb46fa751017964f506b5d1b83880-excerpt-1@1`

> README 里写的是 95 个技能，管的是从 blockout 一直到导进引擎的整条管线，作者说这套东西是要把 Cursor、Claude Code 这类工具变成一支随叫随到的技术美术团队。
> — 原文摘录，文字段落 2；证据 `digest-material-c9ece14919a3fcdb774f3f96e21633203addb46fa751017964f506b5d1b83880-excerpt-2@1`

一手材料：

- arjun988/blender-skills: 95 Specialized Skills for Blender Artists (Official GitHub Repository) · Arjun Shukla (@arjun988) · [原站](https://github.com/arjun988/blender-skills) · [主体档案：Blender Skills](../entities/labs/Blender%20Skills.md) / [主体档案：Arjun Shukla](../entities/people/Arjun%20Shukla.md) · [本地原件](../../../raw/ec26a64036adefc1fd9e0ca64fb7db22df59780c2988943bbba19a264972588f)
  材料版本 `digest-material-ec26a64036adefc1fd9e0ca64fb7db22df59780c2988943bbba19a264972588f@1`；获取方式 `http_full_text`。
  > Transform Cursor, Claude Code, Kiro, and Codex into your Senior Technical Art team — not a tutorial bot. — 原文提取
  > Marketplace listing is currently under review by Anthropic. — 原文提取
- Blender Skills Guide: Decision Trees, Subtype Coverage Map, and Workflow Combinations (SKILLS\_GUIDE.md) · Arjun Shukla (@arjun988) · [原站](https://github.com/arjun988/blender-skills/blob/main/SKILLS_GUIDE.md) · [主体档案：Arjun Shukla](../entities/people/Arjun%20Shukla.md) · [本地原件](../../../raw/743afd5d53d7b36b0425a9b1e0c46ed44bcccaa43adcd62c06284359900f9922)
  材料版本 `digest-material-743afd5d53d7b36b0425a9b1e0c46ed44bcccaa43adcd62c06284359900f9922@1`；获取方式 `http_full_text`。
  > Decision trees and workflow combinations for the Blender Skills Pack (95 skills). — 原文提取
  > For any Blender asset task, blender-director analyzes the request and routes to specialist skills. You can also invoke skills directly. — 原文提取
- Blender MCP Setup Guide: Client Configuration, Socket Architecture, and Security Note (docs/BLENDER\_MCP\_SETUP.md) · Arjun Shukla (@arjun988) · [原站](https://github.com/arjun988/blender-skills/blob/main/docs/BLENDER_MCP_SETUP.md) · [主体档案：Arjun Shukla](../entities/people/Arjun%20Shukla.md) · [本地原件](../../../raw/f5df3fdacc9ad17d3e0069a9b06d67b69d09c06497262c9d6ee840a1eacbc34f)
  材料版本 `digest-material-f5df3fdacc9ad17d3e0069a9b06d67b69d09c06497262c9d6ee840a1eacbc34f@1`；获取方式 `http_full_text`。
  > Connect BlenderMCP to Cursor or Claude Code so the Blender Skills Pack can execute operations directly in Blender. — 原文提取
  > Optional: store API keys in Edit → Preferences → Add-ons → Blender MCP for Sketchfab, Hyper3D, Hunyuan3D. — 原文提取

归属与范围：已由 @xqliu X 推文线索穿透至上游开源仓库 github.com/arjun988/blender-skills（含主仓库 README、SKILLS\_GUIDE.md、docs/BLENDER\_MCP\_SETUP.md 及官方文档站 blender-skills.vercel.app），核实 1+94 技能拓扑、PR #14 meshy-3d 增量、localhost:9876 BlenderMCP 桥接边界，并交叉对齐 Agent Skills Hub（zhuyansen/awesome-3d-skills）25 款 3D 工具沙盒实测基准与库内 Uber Agent Skills、RoboCodeVerse 图谱。

来源缺口：

- `not_disclosed`：arjun988/blender-skills 官方仓库未披露 95 个 SKILL.md 目录与 .mcp.json 全量挂载至 Claude Code / Cursor 时的常驻上下文 Token 预载开销，亦未提供高复杂度生产任务（如 15k 三角面预算角色重拓扑与骨骼绑定、Unreal UCX\_ 碰撞体导出一次性通过率）的定量消融基准。 [线索](https://github.com/arjun988/blender-skills)

[返回赛道总览](../赛道总览.md#digest-c9ece14919a3fcdb) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
