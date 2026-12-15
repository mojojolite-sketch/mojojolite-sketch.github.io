# Blender Skills

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：承载 95 项 Blender MCP 技能树、12 类标准管线与跨宿主安装规范的官方站点
- 关联账号与官方入口：
  - official\_site（Blender Skills）：[机构／作者主页](https://blender-skills.vercel.app/) · 登记对象 `digest-publisher-354b1c986654b59efdf24017` — 承载 95 项 Blender MCP 技能树、12 类标准管线与跨宿主安装规范的官方站点

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [blender-skills：面向 Cursor、Claude Code、Kiro 与 Codex 的 95 项 Blender MCP 技术美术技能包](../../blogs/blender-skills%EF%BC%9A%E9%9D%A2%E5%90%91%20Cursor%E3%80%81Claude%20Code%E3%80%81Kiro%20%E4%B8%8E%20Codex%20%E7%9A%84%2095%20%E9%A1%B9%20Blender%20MCP%20%E6%8A%80%E6%9C%AF%E7%BE%8E%E6%9C%AF%E6%8A%80%E8%83%BD%E5%8C%85.md)

2026-12-11 · 来源：Arjun Shukla (@arjun988) · blender-skills (GitHub) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/blender-skills%EF%BC%9A%E9%9D%A2%E5%90%91%20Cursor%E3%80%81Claude%20Code%E3%80%81Kiro%20%E4%B8%8E%20Codex%20%E7%9A%84%2095%20%E9%A1%B9%20Blender%20MCP%20%E6%8A%80%E6%9C%AF%E7%BE%8E%E6%9C%AF%E6%8A%80%E8%83%BD%E5%8C%85.md) · [微信原件](../../../../raw/c9ece14919a3fcdb774f3f96e21633203addb46fa751017964f506b5d1b83880) · 固定版本 `digest-material-c9ece14919a3fcdb774f3f96e21633203addb46fa751017964f506b5d1b83880@1`

> 有人把 Blender 拆成了 94 个 Skill，Claude Code、Cursor、Kiro、Codex 都能装，装完之后你在这些 agent 里说一句想要什么场景，它就去驱动 Blender 本体把它做出来，而不是甩给你一段操作步骤。

> README 里写的是 95 个技能，管的是从 blockout 一直到导进引擎的整条管线，作者说这套东西是要把 Cursor、Claude Code 这类工具变成一支随叫随到的技术美术团队。

关联一手材料：

- arjun988/blender-skills: 95 Specialized Skills for Blender Artists (Official GitHub Repository)（Arjun Shukla (@arjun988)）· [原站](https://github.com/arjun988/blender-skills) · [本地原件](../../../../raw/ec26a64036adefc1fd9e0ca64fb7db22df59780c2988943bbba19a264972588f) · 版本 `digest-material-ec26a64036adefc1fd9e0ca64fb7db22df59780c2988943bbba19a264972588f@1`
  > Transform Cursor, Claude Code, Kiro, and Codex into your Senior Technical Art team — not a tutorial bot. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：arjun988/blender-skills 官方仓库未披露 95 个 SKILL.md 目录与 .mcp.json 全量挂载至 Claude Code / Cursor 时的常驻上下文 Token 预载开销，亦未提供高复杂度生产任务（如 15k 三角面预算角色重拓扑与骨骼绑定、Unreal UCX\_ 碰撞体导出一次性通过率）的定量消融基准。 [线索](https://github.com/arjun988/blender-skills)（关联：[《blender-skills：面向 Cursor、Claude Code、Kiro 与 Codex 的 95 项 Blender MCP 技术美术技能包》](../../blogs/blender-skills%EF%BC%9A%E9%9D%A2%E5%90%91%20Cursor%E3%80%81Claude%20Code%E3%80%81Kiro%20%E4%B8%8E%20Codex%20%E7%9A%84%2095%20%E9%A1%B9%20Blender%20MCP%20%E6%8A%80%E6%9C%AF%E7%BE%8E%E6%9C%AF%E6%8A%80%E8%83%BD%E5%8C%85.md)）

- [《blender-skills：面向 Cursor、Claude Code、Kiro 与 Codex 的 95 项 Blender MCP 技术美术技能包》](../../blogs/blender-skills%EF%BC%9A%E9%9D%A2%E5%90%91%20Cursor%E3%80%81Claude%20Code%E3%80%81Kiro%20%E4%B8%8E%20Codex%20%E7%9A%84%2095%20%E9%A1%B9%20Blender%20MCP%20%E6%8A%80%E6%9C%AF%E7%BE%8E%E6%9C%AF%E6%8A%80%E8%83%BD%E5%8C%85.md)：已由 @xqliu X 推文线索穿透至上游开源仓库 github.com/arjun988/blender-skills（含主仓库 README、SKILLS\_GUIDE.md、docs/BLENDER\_MCP\_SETUP.md 及官方文档站 blender-skills.vercel.app），核实 1+94 技能拓扑、PR #14 meshy-3d 增量、localhost:9876 BlenderMCP 桥接边界，并交叉对齐 Agent Skills Hub（zhuyansen/awesome-3d-skills）25 款 3D 工具沙盒实测基准与库内 Uber Agent Skills、RoboCodeVerse 图谱。
