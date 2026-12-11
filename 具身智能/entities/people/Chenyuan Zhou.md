# Chenyuan Zhou

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
Chenyuan Zhou（周晨原）为上海交通大学 ACM 致远荣誉计划计算机科学专业本科生，研究方向聚焦机器人学、计算机视觉、多模态学习与持续学习，重点探索面向物理直觉推理与真实环境测试时自适应的具身世界模型。2026 年 6 月至 9 月期间，其在 Stanford University 计算机科学系担任研究实习生，由 Yejin Choi 与 Leonidas Guibas 共同指导，并受博士后研究员 Yining Hong 指导，作为共同第一作者主导完成论文 T2-z（arXiv:2610.22364v1）及对应开源仓库（GitHub 账号 huagailuowen）实现。此前其曾在上海交通大学 RHOS 实验室随卢策吾、李永露开展精密工具操作相关的机器人自适应研究。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [T2-z: Test-Time Optimization of Environment Latents for Robotic World Models](../../blogs/T2-z_%20Test-Time%20Optimization%20of%20Environment%20Latents%20for%20Robotic%20World%20Models.md)

2026-10-15 · 来源：arXiv · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/T2-z_%20Test-Time%20Optimization%20of%20Environment%20Latents%20for%20Robotic%20World%20Models.md) · [微信原件](../../../../raw/c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3) · 固定版本 `digest-material-c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3@1`

> We introduce T2-Z for test-time optimization of environment latents, which augments a robotic world model with a learnable environment latent to condition world predictions.

> Across 7 simulated settings and 4 real-world robotic tasks, T2-Z reduces object prediction error metric from 15.20 to 7.00 and raises action success from 33.73% to 72.96%.


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：真机四项任务（Ball Friction、Door Close、Stick Balance、Soft Pull）逐任务全基线的完整 LPIPS 与 PSNR 分项表未在检索获取的 HTML 片段中逐行完整展开，部分细节依赖正文与摘要披露的汇总均值及 Soft Pull / Stick Balance 分项报道。 [线索](https://arxiv.org/abs/2610.22364v1)（关联：[《T2-z: Test-Time Optimization of Environment Latents for Robotic World Models》](../../blogs/T2-z_%20Test-Time%20Optimization%20of%20Environment%20Latents%20for%20Robotic%20World%20Models.md)）
- `pending_verification`：arXiv:2610.22364v1 为 2026 年 10 月发布的预印本（CC BY 4.0），尚无同行评审录用信息及独立第三方团队的真机复现基准；其在双臂协同、移动操作及高动态接触安全探测下的表现待验证。 [线索](https://arxiv.org/abs/2610.22364v1)（关联：[《T2-z: Test-Time Optimization of Environment Latents for Robotic World Models》](../../blogs/T2-z_%20Test-Time%20Optimization%20of%20Environment%20Latents%20for%20Robotic%20World%20Models.md)）
- `unverified_claim`：实体关系入库跳过 (Chenyuan Zhou --affiliated\_with--\> Stanford University)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《T2-z: Test-Time Optimization of Environment Latents for Robotic World Models》](../../blogs/T2-z_%20Test-Time%20Optimization%20of%20Environment%20Latents%20for%20Robotic%20World%20Models.md)）

- [《T2-z: Test-Time Optimization of Environment Latents for Robotic World Models》](../../blogs/T2-z_%20Test-Time%20Optimization%20of%20Environment%20Latents%20for%20Robotic%20World%20Models.md)：已穿透定位并核查 arXiv:2610.22364v1 摘要页与 HTML 全文、官方 GitHub 仓库（T2-z-latent-optimization/T2-z）及关联基座模型 BWM（arXiv:2607.29302）技术细节，同时核验了 arXiv 页面元数据与 arXivLabs 生态索引状态。另核查到待收录上下文中未覆盖实体「TIME」系论文标题词汇「Test-Time」触发的词面误匹配，已于 entity\_profiles 依规补充 TIME 客观背景档案，并在正文导读中保持聚焦机器人世界模型主线，未引入无关媒体业务叙述。
