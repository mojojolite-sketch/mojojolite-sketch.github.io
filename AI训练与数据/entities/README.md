# AI训练与数据 · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 78 | 43 | 42 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 48 | 70 | 41 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 5 | 8 | 7 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 26 | 35 | 28 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| @smc90 (X) | [X](https://x.com/smc90) | [查看档案](companies/%40smc90%20%28X%29.md) |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [查看档案](labs/a16z%20YouTube.md) |
| AMI Labs | [official\_site](https://amilabs.xyz/) | [查看档案](companies/AMI%20Labs.md) |
| Ari Spiesberger | [GitHub](https://github.com/AriSpiesberger) | [查看档案](people/Ari%20Spiesberger.md) |
| AutoPILOT | [GitHub Pages](https://autopilot-harness.github.io/) | [查看档案](companies/AutoPILOT.md) |
| Baseten | [GitHub](https://github.com/basetenlabs) | [查看档案](companies/Baseten.md) |
| Baseten (X) | [X](https://x.com/baseten) | [查看档案](companies/Baseten%20%28X%29.md) |
| Charlie O'Neill (arXiv) | [arXiv](https://arxiv.org/search/?query=Charles+O%27Neill&searchtype=author) | [查看档案](people/Charlie%20O%27Neill%20%28arXiv%29.md) |
| Davide Paglieri | [arXiv](https://arxiv.org/search/?searchtype=author&query=Paglieri%2C+D) | [查看档案](people/Davide%20Paglieri.md) |
| DC-Bench Project | [GitHub Pages](https://dc-bench-memory.github.io/) | [查看档案](companies/DC-Bench%20Project.md) |
| dc-bench-memory | [Hugging Face](https://huggingface.co/dc-bench-memory) | [查看档案](companies/dc-bench-memory.md) |
| Deepak Pathak (arXiv Author Index) | [arXiv](https://arxiv.org/search/?searchtype=author&query=Pathak%2C+D) | [查看档案](people/Deepak%20Pathak%20%28arXiv%20Author%20Index%29.md) |
| deepseek-ai | [Hugging Face](https://huggingface.co/deepseek-ai) | [查看档案](companies/deepseek-ai.md) |
| Deva Ramanan | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Ramanan%2C+Deva) | [查看档案](people/Deva%20Ramanan.md) |
| Discovery Loop | [Official Site](https://www.discoveryloop.com/) | [查看档案](companies/Discovery%20Loop.md) |
| Discovery Loop | [X](https://x.com/DiscoLoopAI) | [查看档案](companies/Discovery%20Loop.md) |
| Ezra Erives | [arXiv](https://arxiv.org/search/?searchtype=author&query=Erives%2C+Ezra) | [查看档案](people/Ezra%20Erives.md) |
| facebook (AI at Meta) | [Hugging Face](https://huggingface.co/facebook) | [查看档案](companies/facebook%20%28AI%20at%20Meta%29.md) |
| Formal Conjectures | [web](https://google-deepmind.github.io/formal-conjectures/) | [查看档案](companies/Formal%20Conjectures.md) |
| FrontierCS | [website](https://frontier-cs.org/) | [查看档案](companies/FrontierCS.md) |
| FrontierCS | [github](https://github.com/FrontierCS) | [查看档案](companies/FrontierCS.md) |
| Game2Player | [GitHub Pages](https://game2player.github.io/) | [查看档案](companies/Game2Player.md) |
| Gautam Rajendrakumar Gare | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Gare%2C+Gautam) | [查看档案](people/Gautam%20Rajendrakumar%20Gare.md) |
| Huan Zhang | [arXiv](https://arxiv.org/search/?searchtype=author&query=Zhang%2C+Huan) | [查看档案](people/Huan%20Zhang.md) |
| Ineffable Intelligence | [Official Website](https://www.ineffable.ai/) | [查看档案](companies/Ineffable%20Intelligence.md) |
| Ineffable Intelligence | [X](https://x.com/IneffableLabs) | [查看档案](companies/Ineffable%20Intelligence.md) |
| Jia Shi | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Shi%2C+Jia) | [查看档案](people/Jia%20Shi.md) |
| John Galeotti | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Galeotti%2C+John) | [查看档案](people/John%20Galeotti.md) |
| Jonas Mueller | [Hugging Face](https://huggingface.co/jonasmueller) | [查看档案](people/Jonas%20Mueller.md) |
| Lambda Inc. | [official\_site](https://lambda.ai/) | [查看档案](companies/Lambda%20Inc..md) |
| Latent Space | [Beehiiv](https://lspace.beehiiv.com/) | [查看档案](companies/Latent%20Space.md) |
| Mercor Intelligence | [GitHub](https://github.com/Mercor-Intelligence) | [查看档案](companies/Mercor%20Intelligence.md) |
| Muchen AI（沐晨科技） | [Product Portal](https://cooperation.muchenai.com/) | [查看档案](companies/Muchen%20AI%EF%BC%88%E6%B2%90%E6%99%A8%E7%A7%91%E6%8A%80%EF%BC%89.md) |
| Muchen AI（沐晨科技） | [Product Portal](https://data.muchenai.com/) | [查看档案](companies/Muchen%20AI%EF%BC%88%E6%B2%90%E6%99%A8%E7%A7%91%E6%8A%80%EF%BC%89.md) |
| Muchen AI（沐晨科技） | [Official Site](https://muchenai.com/) | [查看档案](companies/Muchen%20AI%EF%BC%88%E6%B2%90%E6%99%A8%E7%A7%91%E6%8A%80%EF%BC%89.md) |
| Peter Holderrieth | [arXiv](https://arxiv.org/search/?searchtype=author&query=Holderrieth%2C+Peter) | [查看档案](people/Peter%20Holderrieth.md) |
| Qiuyang Mang | [arxiv](https://arxiv.org/search/?searchtype=author&query=Mang%2C+Qiuyang) | [查看档案](people/Qiuyang%20Mang.md) |
| Subham Sekhar Sahoo | [arXiv](https://arxiv.org/search/?searchtype=author&query=Sahoo%2C+Subham+Sekhar) | [查看档案](people/Subham%20Sekhar%20Sahoo.md) |
| Substrate Magazine (Cat Tang) | [Substack](https://read.substratemag.com/) | [查看档案](companies/Substrate%20Magazine%20%28Cat%20Tang%29.md) |
| Substrate Magazine (Cat Tang) YouTube | [YouTube](https://www.youtube.com/@substratemag) | [查看档案](companies/Substrate%20Magazine%20%28Cat%20Tang%29%20YouTube.md) |
| The a16z Show | [Simplecast](https://a16z.simplecast.com/) | [查看档案](companies/The%20a16z%20Show.md) |
| TTS-Eval-VisGen | [official\_site](https://tts-eval-visgen.github.io/) | [查看档案](labs/TTS-Eval-VisGen.md) |
| UK DSIT (Sovereign AI) | [Official Government Portal](https://www.gov.uk/government/organisations/department-for-science-innovation-and-technology) | [查看档案](labs/UK%20DSIT%20%28Sovereign%20AI%29.md) |
| UniPat AI | [GitHub](https://github.com/UniPat-AI) | [查看档案](companies/UniPat%20AI.md) |
| Yitao Xu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Xu%2C+Yitao) | [查看档案](people/Yitao%20Xu.md) |
| Zhiqiu Lin | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Lin%2C+Zhiqiu) | [查看档案](people/Zhiqiu%20Lin.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @eriktorenberg (X) | [X](https://x.com/eriktorenberg) | [The Five Worlds of Computing \| Tim Roughgarde…](https://a16z.simplecast.com/episodes/the-five-worlds-of-computing-tim-roughgarden-on-p-vs-np-LhBWSJZU) | 1 | 1 | 1 | — | [查看档案](people/%40eriktorenberg%20%28X%29.md) |
| @Tim\_Roughgarden (X) | [X](https://x.com/Tim_Roughgarden) | [The Five Worlds of Computing \| Tim Roughgarde…](https://a16z.simplecast.com/episodes/the-five-worlds-of-computing-tim-roughgarden-on-p-vs-np-LhBWSJZU) | 1 | 1 | 1 | — | [查看档案](people/%40Tim_Roughgarden%20%28X%29.md) |
| Alexander Sasha Vezhnevets | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Alexander%20Sasha%20Vezhnevets.md) |
| Alexandr Wang | [x](https://x.com/alexandr_wang) | [Alexandr Wang post quoting Forbes scoop on Go…](https://x.com/alexandr_wang/status/2131616741126193171) +1 | 1 | 2 | 4 | — | [查看档案](people/Alexandr%20Wang.md) |
| Ali Ansari | [x](https://x.com/aliansarinik) | [Ali Ansari response to Brendan Foody on expor…](https://x.com/aliansarinik/status/2127985140710473853) | 1 | 1 | 4 | — | [查看档案](people/Ali%20Ansari.md) |
| Ari Spiesberger | [GitHub](https://github.com/AriSpiesberger)、[arXiv](https://arxiv.org/search/?searchtype=author&query=Spiesberger%2C+Ari) | [Soft Contamination Means Benchmarks Test Shal…](https://arxiv.org/abs/2602.12413) | 1 | 1 | 2 | arXiv:2602.12413 并列第一作者 Ari Spiesberger 公开代码账号（托管 SDTD 污染扫描与微调复现脚本） ar… | [查看档案](people/Ari%20Spiesberger.md) |
| Aviral Kumar | [Personal Site](https://aviralkumar2907.github.io/)、[arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Kumar%2C+Aviral) | [Regularized Score Centering (arXiv:2611.21791…](https://arxiv.org/pdf/2611.21791v1) +1 | 2 | 2 | 2 | Carnegie Mellon University 助理教授。 | [查看档案](people/Aviral%20Kumar.md) |
| Bertie Vidgen | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Vidgen%2C+Bertie) | [OWE-Bench: A long-horizon benchmark for measu…](https://arxiv.org/abs/2611.30017v1) | 1 | 1 | 0 | — | [查看档案](people/Bertie%20Vidgen.md) |
| Brendan Foody | [x](https://x.com/BrendanFoody) | [Brendan Foody on Mercor anti-distillation pol…](https://x.com/BrendanFoody/status/2127960806012981252) | 1 | 1 | 4 | — | [查看档案](people/Brendan%20Foody.md) |
| Charlie O'Neill | [Official Website](https://charlesponeill.com/)、[GitHub](https://github.com/charlieoneill11) | [The Michael Scott Paper Company of AI](https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/) +4 | 3 | 5 | 6 | Baseten 联合研发负责人、Base Labs 主理人、Parsed 联合创始人 公开研究代码与实验仓库。 | [查看档案](people/Charlie%20O%27Neill.md) |
| Charlie O'Neill (arXiv) | [arXiv](https://arxiv.org/search/?query=Charles+O%27Neill&searchtype=author) | [Trying to actually define continual learning](https://charlesponeill.com/posts/defining-continual-learning/) +2 | 1 | 3 | 2 | Base Labs / Parsed KV Cache 压缩核心预印本。 | [查看档案](people/Charlie%20O%27Neill%20%28arXiv%29.md) |
| Charlie O'Neill (X) | [X](https://x.com/oneill_c) | [Trying to actually define continual learning](https://charlesponeill.com/posts/defining-continual-learning/) | 1 | 1 | 2 | 公开发表开源模型经济性、RL 与持续学习观点。 | [查看档案](people/Charlie%20O%27Neill%20%28X%29.md) |
| Chelsea Finn | [Personal Site](https://cbfinn.github.io/) | [Meta-Rubrics: Learning to Discover Rubrics at…](https://arxiv.org/abs/2612.49083v1) | 1 | 1 | 1 | Stanford University 教授。 | [查看档案](people/Chelsea%20Finn.md) |
| Chenlu Ye | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Ye%2C+Chenlu) | [Regularized Score Centering (arXiv:2611.21791…](https://arxiv.org/pdf/2611.21791v1) | 1 | 1 | 1 | — | [查看档案](people/Chenlu%20Ye.md) |
| Christina Qi | [Official Website](https://www.christinaqi.com/)、[X](https://x.com/christinaqi) | [Databento raises \$100M Series C at a \$1.1B va…](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation) | 1 | 1 | 3 | Databento 联合创始人兼 CEO（MIT 本科期间曾联合创立高频对冲基金 Domeyard LP，日均交易额峰值约 70 亿美元）。… | [查看档案](people/Christina%20Qi.md) |
| David Silver | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/David%20Silver.md) |
| Davide Paglieri | [arXiv](https://arxiv.org/search/?searchtype=author&query=Paglieri%2C+D) | [AI Agents Can Self-Govern](https://arxiv.org/abs/2612.07908) | 1 | 1 | 1 | Google DeepMind Research Scientist，专攻大规模多智能体协作与自主科学发现 | [查看档案](people/Davide%20Paglieri.md) |
| Deepak Pathak | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Pathak%2C+Deepak) | [Attributes Should Come from Images, Not Class…](https://arxiv.org/abs/2607.18695v2) | 1 | 1 | 0 | — | [查看档案](people/Deepak%20Pathak.md) |
| Deepak Pathak (arXiv Author Index) | [arXiv](https://arxiv.org/search/?searchtype=author&query=Pathak%2C+D) | [How Should We Scale Visual Generation at Test…](https://arxiv.org/abs/2612.11710v1) | 1 | 1 | 0 | — | [查看档案](people/Deepak%20Pathak%20%28arXiv%20Author%20Index%29.md) |
| Deming Li | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Deming%20Li.md) |
| Deva Ramanan | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Ramanan%2C+Deva) | [Attributes Should Come from Images, Not Class…](https://arxiv.org/abs/2607.18695v2) | 1 | 1 | 0 | — | [查看档案](people/Deva%20Ramanan.md) |
| Dwarkesh Patel | [Substack](https://www.dwarkesh.com/) | [Responding to objections to recursive self-im…](https://www.dwarkesh.com/p/rsiobjections) +1 | 2 | 2 | 3 | — | [查看档案](people/Dwarkesh%20Patel.md) |
| Edward Hu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Hu%2C+Edward) | [OWE-Bench: A long-horizon benchmark for measu…](https://arxiv.org/abs/2611.30017v1) | 1 | 1 | 0 | — | [查看档案](people/Edward%20Hu.md) |
| Ezra Erives | [arXiv](https://arxiv.org/search/?searchtype=author&query=Erives%2C+Ezra) | [An Introduction to Flow Matching and Diffusio…](https://arxiv.org/abs/2506.02070) | 1 | 1 | 2 | MIT 6.S184 Flow Matching and Diffusion Models 讲义共同作者。 | [查看档案](people/Ezra%20Erives.md) |
| Feng Luo | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Luo%2C+Feng) | [Game2Player: Scaling Gameplay Experience for …](https://arxiv.org/abs/2611.24154v1) | 1 | 1 | 2 | — | [查看档案](people/Feng%20Luo.md) |
| Gautam Rajendrakumar Gare | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Gare%2C+Gautam) | [Attributes Should Come from Images, Not Class…](https://arxiv.org/abs/2607.18695v2) | 1 | 1 | 0 | CMU 第一作者 | [查看档案](people/Gautam%20Rajendrakumar%20Gare.md) |
| Hao Bai | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Bai%2C+Hao) | [Regularized Score Centering (arXiv:2611.21791…](https://arxiv.org/pdf/2611.21791v1) | 1 | 1 | 1 | 项目主页 biechi.github.io/blog/rsc/，GitHub 开源仓库 BiEchi/rsc | [查看档案](people/Hao%20Bai.md) |
| Hongyuan Yuan | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Hongyuan%20Yuan.md) |
| Huan Zhang | [arXiv](https://arxiv.org/search/?searchtype=author&query=Zhang%2C+Huan) | [Game2Player: Scaling Gameplay Experience for …](https://arxiv.org/abs/2611.24154v1) +1 | 2 | 2 | 4 | UIUC 教授，论文资深作者 | [查看档案](people/Huan%20Zhang.md) |
| Jacob Cole | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Cole%2C+Jacob) | [OWE-Bench: A long-horizon benchmark for measu…](https://arxiv.org/abs/2611.30017v1) | 1 | 1 | 0 | — | [查看档案](people/Jacob%20Cole.md) |
| Jean-Rémi King (@JeanRemiKing) | [X](https://x.com/JeanRemiKing) | [@JeanRemiKing (Jean-Rémi King)：We're very hap…](https://x.com/JeanRemiKing/status/2130621090518974743) | 1 | 1 | 3 | — | [查看档案](people/Jean-R%C3%A9mi%20King%20%28%40JeanRemiKing%29.md) |
| Jeff Dean | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Jeff%20Dean.md) |
| Jia Shi | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Shi%2C+Jia) | [Attributes Should Come from Images, Not Class…](https://arxiv.org/abs/2607.18695v2) | 1 | 1 | 0 | CMU 合著者 | [查看档案](people/Jia%20Shi.md) |
| Jianyi Liu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Liu%2C+Jianyi) | [Did You Get the Reasoning You Paid For? Refer…](https://arxiv.org/pdf/2611.35912v1) | 1 | 1 | 1 | — | [查看档案](people/Jianyi%20Liu.md) |
| Jiarui Yao | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Yao%2C+Jiarui) | [AutoPILOT: A Visual Agent Harness for Real-Ti…](https://arxiv.org/abs/2611.28202v2) | 1 | 1 | 2 | — | [查看档案](people/Jiarui%20Yao.md) |
| Jiayi Weng (n+e's blog) | [personal\_blog](https://trinkle23897.github.io/) | [Beating Neural Nets with Code](https://trinkle23897.github.io/beating-neural-nets/) | 1 | 1 | 2 | 博客声明为个人观点，不代表雇主立场。 | [查看档案](people/Jiayi%20Weng%20%28n%2Be%27s%20blog%29.md) |
| Joel Z. Leibo | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Joel%20Z.%20Leibo.md) |
| John Galeotti | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Galeotti%2C+John) | [Attributes Should Come from Images, Not Class…](https://arxiv.org/abs/2607.18695v2) | 1 | 1 | 0 | CMU 合著者 | [查看档案](people/John%20Galeotti.md) |
| Jonas Mueller | [Hugging Face](https://huggingface.co/jonasmueller) | [VIALS: A Benchmark for Visual Interpretation …](https://arxiv.org/abs/2608.21357) | 1 | 1 | 2 | Handshake AI 前沿评测负责人，AutoML 与数据策展研究者。 | [查看档案](people/Jonas%20Mueller.md) |
| Kelvin Li | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Kelvin%20Li.md) |
| Leonid Karlinsky | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Leonid%20Karlinsky.md) |
| Marco Pavone | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Marco%20Pavone.md) |
| Mark Zhao | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Zhao%2C+Mark) | [AutoPILOT: A Visual Agent Harness for Real-Ti…](https://arxiv.org/abs/2611.28202v2) | 1 | 1 | 2 | — | [查看档案](people/Mark%20Zhao.md) |
| Martin Dimakis | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Dimakis%2C+Martin) | [OWE-Bench: A long-horizon benchmark for measu…](https://arxiv.org/abs/2611.30017v1) | 1 | 1 | 0 | — | [查看档案](people/Martin%20Dimakis.md) |
| Max Jaderberg | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Max%20Jaderberg.md) |
| Oriol Vinyals | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Oriol%20Vinyals.md) |
| Pengcheng Wang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Wang%2C+Pengcheng) | [Game2Player: Scaling Gameplay Experience for …](https://arxiv.org/abs/2611.24154v1) +1 | 2 | 2 | 4 | — | [查看档案](people/Pengcheng%20Wang.md) |
| Percy Liang | [arxiv](https://arxiv.org/search/?searchtype=author&query=Liang%2C+Percy) | [Rewriting Scaling Laws for Synthetic Data wit…](https://arxiv.org/abs/2610.31867) | 1 | 1 | 2 | Stanford University / CRFM（arXiv 作者索引） | [查看档案](people/Percy%20Liang.md) |
| Peter Holderrieth | [arXiv](https://arxiv.org/search/?searchtype=author&query=Holderrieth%2C+Peter) | [An Introduction to Flow Matching and Diffusio…](https://arxiv.org/abs/2506.02070) +1 | 1 | 2 | 2 | MIT CSAIL 研究者，MIT 6.S184 课程讲义与 Generator Matching 第一作者。 | [查看档案](people/Peter%20Holderrieth.md) |
| Phillip Isola | [MIT CSAIL](https://web.mit.edu/phillipi/) | [The Platonic Representation Hypothesis (Huh e…](https://arxiv.org/abs/2405.07987) +2 | 1 | 3 | 1 | MIT 教授 Phillip Isola 官方主页。 | [查看档案](people/Phillip%20Isola.md) |
| Qiuyang Mang | [arxiv](https://arxiv.org/search/?searchtype=author&query=Mang%2C+Qiuyang) | [FrontierCS 2: A Benchmark for Computer Scienc…](https://arxiv.org/abs/2610.29932) | 1 | 1 | 1 | UC Berkeley 一作作者检索 | [查看档案](people/Qiuyang%20Mang.md) |
| Quoc Le | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Quoc%20Le.md) |
| Richard S. Sutton | [official\_site](http://incompleteideas.net/) | [The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html) | 2 | 1 | 4 | University of Alberta 教授、Amii 首席科学顾问公开学术网站 | [查看档案](people/Richard%20S.%20Sutton.md) |
| Ronak Malde | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Malde%2C+Ronak) | [Trajectory 获 Sequoia Capital 领投、NVIDIA 与 Bess…](https://www.sequoiacap.com/companies/trajectory/) | 1 | 1 | 1 | — | [查看档案](people/Ronak%20Malde.md) |
| Ru Zhang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Zhang%2C+Ru) | [Did You Get the Reasoning You Paid For? Refer…](https://arxiv.org/pdf/2611.35912v1) | 1 | 1 | 1 | — | [查看档案](people/Ru%20Zhang.md) |
| Rui Yang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Yang%2C+Rui) | [Game2Player: Scaling Gameplay Experience for …](https://arxiv.org/abs/2611.24154v1) +1 | 2 | 2 | 4 | — | [查看档案](people/Rui%20Yang.md) |
| Sanjay Ghemawat | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Sanjay%20Ghemawat.md) |
| Sarah Guo | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Sarah%20Guo.md) |
| Shani Singh (@iykshani) | [x](https://x.com/iykshani) | [LLM post training and RL from the ground up, …](https://x.com/iykshani/status/2132494929977065958) | 1 | 1 | 0 | 个体研究员/实验室成员账号，发布 LLM 后训练与 RLVR 消融实验。 | [查看档案](people/Shani%20Singh%20%28%40iykshani%29.md) |
| Shreya Shankar | [official\_site](https://www.sh-reya.com/) | [Who Validates the Validators? Aligning LLM-As…](https://arxiv.org/abs/2404.12272) | 1 | 1 | 4 | EvalGen 与 SPADE 论文第一作者公开研究入口 | [查看档案](people/Shreya%20Shankar.md) |
| Shuang Wu | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Shuang%20Wu.md) |
| Subham Sekhar Sahoo | [arXiv](https://arxiv.org/search/?searchtype=author&query=Sahoo%2C+Subham+Sekhar) | [Simple and Effective Masked Diffusion Languag…](https://arxiv.org/abs/2406.07524) | 1 | 1 | 2 | Simple and Effective Masked Diffusion Language Models (MDLM) 第一作者。 | [查看档案](people/Subham%20Sekhar%20Sahoo.md) |
| Tim Roughgarden | [website](https://timroughgarden.org/) | [The Five Worlds of Computing \| Tim Roughgarde…](https://a16z.simplecast.com/episodes/the-five-worlds-of-computing-tim-roughgarden-on-p-vs-np-LhBWSJZU) | 1 | 1 | 1 | — | [查看档案](people/Tim%20Roughgarden.md) |
| Tong Zhang | [arXiv](https://arxiv.org/search/?searchtype=author&query=Zhang%2C+Tong) | [Game2Player: Scaling Gameplay Experience for …](https://arxiv.org/abs/2611.24154v1) +3 | 4 | 4 | 5 | — | [查看档案](people/Tong%20Zhang.md) |
| Tong Zhang (BUPT) | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Zhang%2C+Tong) | [Did You Get the Reasoning You Paid For? Refer…](https://arxiv.org/pdf/2611.35912v1) | 1 | 1 | 1 | 同单位合著者：Ru Zhang（通讯作者）、Jianyi Liu | [查看档案](people/Tong%20Zhang%20%28BUPT%29.md) |
| Victor Barres | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Barres%2C+Victor) | [OWE-Bench: A long-horizon benchmark for measu…](https://arxiv.org/abs/2611.30017v1) | 1 | 1 | 0 | — | [查看档案](people/Victor%20Barres.md) |
| Vivien Cheng (@viviencheng\_\_) | [X](https://x.com/viviencheng__) | [Plato's Key](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) | 1 | 1 | 2 | 第一作者公开社交账号 | [查看档案](people/Vivien%20Cheng%20%28%40viviencheng__%29.md) |
| Weiqi Wang | [arXiv](https://arxiv.org/search/cs?searchtype=author&query=Wang%2C+W) | [\[2609.33848\] QwenGyre: An Elastic Reinforceme…](https://arxiv.org/abs/2609.33848) | 1 | 1 | 0 | • 论文作者，聚焦弹性RL训练长时程智能体。 • arXiv仅证明同名署名，不合并社交账号。 | [查看档案](people/Weiqi%20Wang.md) |
| Xingang Guo | [GitHub](https://github.com/xingang2) | [Humanity's Sixth Sense (HSS): Benchmarking In…](https://arxiv.org/abs/2610.08966) | 1 | 1 | 2 | — | [查看档案](people/Xingang%20Guo.md) |
| Xirui Jiang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Jiang%2C+Xirui) | [Game2Player: Scaling Gameplay Experience for …](https://arxiv.org/abs/2611.24154v1) +1 | 2 | 2 | 4 | — | [查看档案](people/Xirui%20Jiang.md) |
| Xuanchang Zhang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Zhang%2C+Xuanchang) | [Regularized Score Centering (arXiv:2611.21791…](https://arxiv.org/pdf/2611.21791v1) | 1 | 1 | 1 | — | [查看档案](people/Xuanchang%20Zhang.md) |
| Yilun Du | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Yilun%20Du.md) |
| Yitao Xu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Xu%2C+Yitao) | [Where Do Spatial Answers Come From? Tracing U…](https://arxiv.org/abs/2612.28669v1) | 1 | 1 | 0 | — | [查看档案](people/Yitao%20Xu.md) |
| Yuke Zhu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Zhu%2C+Yuke) | [PhySpark: Physics-Aligned Post-Training for V…](https://arxiv.org/html/2612.08573v1) | 1 | 1 | 1 | NVIDIA / UT Austin | [查看档案](people/Yuke%20Zhu.md) |
| Yuxi Chen | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Chen%2C+Yuxi) | [Game2Player: Scaling Gameplay Experience for …](https://arxiv.org/abs/2611.24154v1) | 1 | 1 | 2 | — | [查看档案](people/Yuxi%20Chen.md) |
| Zhiqiu Lin | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Lin%2C+Zhiqiu) | [Attributes Should Come from Images, Not Class…](https://arxiv.org/abs/2607.18695v2) | 1 | 1 | 0 | CMU 合著者 | [查看档案](people/Zhiqiu%20Lin.md) |
| 刘宇 | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/%E5%88%98%E5%AE%87.md) |
| 吴睿睿 | — | 待补 | 2 | 0 | 4 | — | [查看档案](people/%E5%90%B4%E7%9D%BF%E7%9D%BF.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @smc90 (X) | [X](https://x.com/smc90) | [The Five Worlds of Computing \| Tim Roughgarde…](https://a16z.simplecast.com/episodes/the-five-worlds-of-computing-tim-roughgarden-on-p-vs-np-LhBWSJZU) | 1 | 1 | 1 | — | [查看档案](companies/%40smc90%20%28X%29.md) |
| AMI Labs | [official\_site](https://amilabs.xyz/) | [Proving and Improving the Platonic Representa…](https://arxiv.org/abs/2610.39302) | 2 | 1 | 5 | 与 arXiv:2610.39302 作者署名机构一致。 | [查看档案](companies/AMI%20Labs.md) |
| Anthropic | [网站](https://www.anthropic.com/) | [Chain of Thought Monitorability: A New and Fr…](https://arxiv.org/abs/2507.11473) +1 | 2 | 2 | 2 | 与库内既有 Anthropic 主体一致 | [查看档案](companies/Anthropic.md) |
| AutoPILOT | [GitHub Pages](https://autopilot-harness.github.io/) | [AutoPILOT: A Visual Agent Harness for Real-Ti…](https://arxiv.org/abs/2611.28202v2) | 1 | 1 | 2 | AutoPILOT 与 AFK-Bench 项目主页 | [查看档案](companies/AutoPILOT.md) |
| Baseten | [Official Website](https://www.baseten.co/)、[GitHub](https://github.com/basetenlabs) | [The Michael Scott Paper Company of AI](https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/) +5 | 3 | 6 | 6 | 开源模型推理、后训练与智能体执行基础设施平台 开源 Truss 等部署工具链 | [查看档案](companies/Baseten.md) |
| Baseten (X) | [X](https://x.com/baseten) | [The Michael Scott Paper Company of AI](https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/) | 2 | 1 | 4 | 发布推理引擎、RL 训练及开放模型基准动态。 | [查看档案](companies/Baseten%20%28X%29.md) |
| Databento | [Official Website](https://databento.com/)、[GitHub](https://github.com/databento) | [Databento raises \$100M Series C at a \$1.1B va…](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation) +5 | 1 | 6 | 3 | 金融与 AI 基础设施实时及历史市场数据平台，在 Equinix NY4/FR2、CyrusOne Aurora 自建共置抓包节点，提供零加… | [查看档案](companies/Databento.md) |
| DC-Bench Project | [GitHub Pages](https://dc-bench-memory.github.io/) | [DC-Bench: Does Agent Memory Keep What Decisio…](https://arxiv.org/abs/2612.01503v1) | 1 | 1 | 2 | — | [查看档案](companies/DC-Bench%20Project.md) |
| dc-bench-memory | [Hugging Face](https://huggingface.co/dc-bench-memory) | [DC-Bench: Does Agent Memory Keep What Decisio…](https://arxiv.org/abs/2612.01503v1) | 1 | 1 | 2 | — | [查看档案](companies/dc-bench-memory.md) |
| deepseek-ai | [Hugging Face](https://huggingface.co/deepseek-ai) | [deepseek-ai/DeepSpec — DeepSpec: a full-stack…](https://github.com/deepseek-ai/DeepSpec) | 1 | 1 | 1 | — | [查看档案](companies/deepseek-ai.md) |
| DeepSeek（深度求索） | [Official Website](https://www.deepseek.com/)、[GitHub](https://github.com/deepseek-ai) | [deepseek-ai/DeepSpec — DeepSpec: a full-stack…](https://github.com/deepseek-ai/DeepSpec) +2 | 2 | 3 | 2 | — | [查看档案](companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) |
| Discovery Loop | [Official Site](https://www.discoveryloop.com/)、[X](https://x.com/DiscoLoopAI) | [Our Seed Round — Discovery Loop](https://www.discoveryloop.com/blog/our-seed-round/) +2 | 1 | 3 | 2 | Continuous Exploration Discovery Loop 官方 X 账号 | [查看档案](companies/Discovery%20Loop.md) |
| Elorian | [机构官网](https://elorian.ai/) | [Humanity's Sixth Sense (HSS): Benchmarking In…](https://arxiv.org/abs/2610.08966) | 1 | 1 | 2 | — | [查看档案](companies/Elorian.md) |
| facebook (AI at Meta) | [Hugging Face](https://huggingface.co/facebook) | [facebook/universal-brain-base](https://huggingface.co/facebook/universal-brain-base) | 1 | 1 | 3 | — | [查看档案](companies/facebook%20%28AI%20at%20Meta%29.md) |
| facebookresearch | [github](https://github.com/facebookresearch) | [facebookresearch/universal-brain: Universal B…](https://github.com/facebookresearch/universal-brain) | 1 | 1 | 3 | Meta Research 官方 GitHub | [查看档案](companies/facebookresearch.md) |
| Formal Conjectures | [web](https://google-deepmind.github.io/formal-conjectures/) | [google-deepmind/formal-conjectures — A collec…](https://github.com/google-deepmind/formal-conjectures) | 1 | 1 | 0 | 项目文档与浏览门户 | [查看档案](companies/Formal%20Conjectures.md) |
| FrontierCS | [website](https://frontier-cs.org/)、[github](https://github.com/FrontierCS) | [Delete the Paper, Beat the Authors: Introduci…](https://bair.berkeley.edu/blog/2026/12/02/fcs2/) +2 | 1 | 3 | 1 | 实时更新模型 FCI、通过率与单次运行成本 托管 FrontierCS 与 FrontierCS-2 基准仓库 | [查看档案](companies/FrontierCS.md) |
| G2i | [Website](https://www.g2i.ai/) | [AI Skills Augmentation: Data Sample Dataset a…](https://www.g2i.ai/research/ai-skills-augmentation) +1 | 1 | 2 | 3 | — | [查看档案](companies/G2i.md) |
| Game2Player | [GitHub Pages](https://game2player.github.io/) | [Game2Player: Scaling Gameplay Experience for …](https://arxiv.org/abs/2611.24154v1) | 1 | 1 | 2 | 项目官网（关联 GitHub 代码仓库与 Hugging Face 模型集合） | [查看档案](companies/Game2Player.md) |
| Generalist AI | [Official Website](https://generalistai.com/) | [Generalist AI GEN-1.5 One-Shot Physical Promp…](https://generalistai.com/blog/gen-1-5) | 1 | 1 | 1 | — | [查看档案](companies/Generalist%20AI.md) |
| Google Cloud | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Google%20Cloud.md) |
| Handshake AI | [Official Website](https://joinhandshake.com/) | [What Frontier Labs Buy: A Data Deep Dive with…](https://latent.space/p/handshake/) +3 | 1 | 4 | 2 | 涵盖 9 个行业与 20 余种金融分析方法。 | [查看档案](companies/Handshake%20AI.md) |
| Ineffable Intelligence | [Official Website](https://www.ineffable.ai/)、[X](https://x.com/IneffableLabs) | [Ineffable Intelligence — Mission, Beliefs & A…](https://www.ineffable.ai/) +1 | 1 | 2 | 4 | Ineffable Intelligence 官方博客 官网页脚关联官方 X 账号 | [查看档案](companies/Ineffable%20Intelligence.md) |
| Isomorphic Labs | [website](https://www.isomorphiclabs.com/) | [Powering AI-Driven Drug Discovery with Presid…](https://www.youtube.com/watch?v=IiKf3BgBezE) +1 | 1 | 2 | 5 | — | [查看档案](companies/Isomorphic%20Labs.md) |
| Lambda Inc. | [official\_site](https://lambda.ai/) | [How Should We Scale Visual Generation at Test…](https://arxiv.org/abs/2612.11710v1) | 1 | 1 | 0 | — | [查看档案](companies/Lambda%20Inc..md) |
| Latent Space | [Beehiiv](https://lspace.beehiiv.com/) | [Inside the AI Training Data Market — Gabe Gre…](https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i) | 1 | 1 | 3 | — | [查看档案](companies/Latent%20Space.md) |
| Mercor | [Hugging Face](https://huggingface.co/mercor)、[web](https://mercor.com/)、[Official Site](https://www.mercor.com/) | [Organizing human intelligence for the entire …](https://www.mercor.com/blog/organizing-human-intelligence-for-the-entire-economy) +2 | 3 | 3 | 5 | Mercor 官方 Hugging Face 开源基准与数据集组织入口。 Mercor 主站入口 | [查看档案](companies/Mercor.md) |
| Mercor Intelligence | [GitHub](https://github.com/Mercor-Intelligence) | [Introducing OWE-Bench for Long-Horizon Engine…](https://www.mercor.com/blog/introducing-owe-bench/) | 1 | 1 | 1 | GitHub 官方组织入口 | [查看档案](companies/Mercor%20Intelligence.md) |
| Mercor Research | [Official Site](https://www.mercor.com/research/) | [A benchmark map of the US economy \| Mercor](https://www.mercor.com/research/labor-index/benchmark-map/) +2 | 3 | 3 | 1 | Mercor 研究主页 | [查看档案](companies/Mercor%20Research.md) |
| Meta | [Official Website](https://ai.meta.com/) | [Meta-Rubrics: Learning to Discover Rubrics at…](https://arxiv.org/abs/2612.49083v1) | 1 | 1 | 1 | 一作 Anikait Singh 与通讯/资深作者 Rémi Munos 归属 Meta Superintelligence Labs。 | [查看档案](companies/Meta.md) |
| micro1 | [web](https://www.micro1.ai/) | [Protecting the American data moat](https://www.micro1.ai/blog/protecting-the-american-data-moat) +1 | 1 | 2 | 4 | — | [查看档案](companies/micro1.md) |
| Modal | [Official Site](https://modal.com/) | [Modal-Bench: measuring coding agent performan…](https://modal.com/blog/modal-bench-measuring-coding-agent-performance-on-production-cloud-workloads) | 1 | 1 | 1 | — | [查看档案](companies/Modal.md) |
| Muchen AI（沐晨科技） | [Official Site](https://muchenai.com/)、[Product Portal](https://data.muchenai.com/)、[Product Portal](https://cooperation.muchenai.com/) | [沐晨科技官网与公司简介（重庆沐晨人工智能科技有限公司）](https://muchenai.com/) +2 | 1 | 3 | 2 | 企业官网主站入口 公开数据集子站，聚合于母体 Muchen AI（沐晨科技） 数据合作子站，聚合于母体 Muchen AI（沐晨科技） | [查看档案](companies/Muchen%20AI%EF%BC%88%E6%B2%90%E6%99%A8%E7%A7%91%E6%8A%80%EF%BC%89.md) |
| NVIDIA | [Official Website](https://www.nvidia.com/) | [NVIDIA, Ineffable Intelligence Team Up to Bui…](https://www.ineffable.ai/blog/nvidia-ineffable-intelligence-team-up-to-build-the-future-of-reinforcement-learning-infrastructure) +1 | 2 | 2 | 4 | 论文主导研究机构官网。 | [查看档案](companies/NVIDIA.md) |
| OpenAI | [Official Site](https://openai.com/) | [Chain of Thought Monitorability: A New and Fr…](https://arxiv.org/abs/2507.11473) +1 | 2 | 2 | 2 | 复用库内既有 OpenAI 主体 | [查看档案](companies/OpenAI.md) |
| OpenWorldEngineer Leaderboard | [Official Site](https://openworldengineer.mercor.com/) | [Introducing OWE-Bench for Long-Horizon Engine…](https://www.mercor.com/blog/introducing-owe-bench/) | 1 | 1 | 1 | OWE-Bench 官方榜单站点 | [查看档案](companies/OpenWorldEngineer%20Leaderboard.md) |
| ORC (Orchestrator) | [Website](https://orc.ai/) | [ORC AI (Orchestrator) — Multi-Agent Coding Pl…](https://orc.ai/) | 1 | 1 | 3 | — | [查看档案](companies/ORC%20%28Orchestrator%29.md) |
| Safe Superintelligence | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Safe%20Superintelligence.md) |
| Scale AI Labs | [Official Site](https://labs.scale.com/)、[huggingface](https://huggingface.co/ScaleAI)、[github](https://github.com/scaleapi) | [Humanity's Sixth Sense (HSS): Benchmarking In…](https://arxiv.org/abs/2610.08966) +6 | 5 | 7 | 5 | — | [查看档案](companies/Scale%20AI%20Labs.md) |
| Skild AI | [official](https://www.skild.ai/) | [Generalist AI GEN-1.5 One-Shot Physical Promp…](https://generalistai.com/blog/gen-1-5) | 1 | 1 | 1 | 通用机器人模型与全栈部署公司 | [查看档案](companies/Skild%20AI.md) |
| Substrate Magazine (Cat Tang) | [Substack](https://read.substratemag.com/) | [Open Source AI with Baseten's Co-Head of Rese…](https://read.substratemag.com/p/open-source-ai-with-basetens-co-head-4a9306ca) | 1 | 1 | 2 | 承载一手长篇文字实录与音频节目。 | [查看档案](companies/Substrate%20Magazine%20%28Cat%20Tang%29.md) |
| Substrate Magazine (Cat Tang) YouTube | [YouTube](https://www.youtube.com/@substratemag) | [Open Source AI with Baseten's Co-Head of Rese…](https://read.substratemag.com/p/open-source-ai-with-basetens-co-head-4a9306ca) | 1 | 1 | 2 | 对应库内既有主体档案 Substrate Magazine（Cat Tang）登记之 YouTube 入口。 | [查看档案](companies/Substrate%20Magazine%20%28Cat%20Tang%29%20YouTube.md) |
| Surge AI | [Official Website](https://surgehq.ai/) | [Surge AI Official Website — Human Intelligenc…](https://surgehq.ai/) | 2 | 1 | 4 | 美国头部 RLHF 与专家数据服务商 | [查看档案](companies/Surge%20AI.md) |
| The a16z Show | [Simplecast](https://a16z.simplecast.com/) | [The Five Worlds of Computing \| Tim Roughgarde…](https://a16z.simplecast.com/episodes/the-five-worlds-of-computing-tim-roughgarden-on-p-vs-np-LhBWSJZU) +1 | 2 | 2 | 3 | — | [查看档案](companies/The%20a16z%20Show.md) |
| Thinking Machines Lab | — | 待补 | 1 | 0 | 0 | — | [查看档案](companies/Thinking%20Machines%20Lab.md) |
| Trajectory | [Official Website](https://trajectory.ai/) | [Trajectory 获 Sequoia Capital 领投、NVIDIA 与 Bess…](https://www.sequoiacap.com/companies/trajectory/) | 1 | 1 | 1 | — | [查看档案](companies/Trajectory.md) |
| UniPat AI | [Official Website](https://unipat.ai/)、[GitHub](https://github.com/UniPat-AI) | [Blog · UniPat AI — Benchmarks, Research & Uni…](https://unipat.ai/blog) | 1 | 1 | 2 | AI 训练数据合成、RL 环境与评测基准公司 UniPat AI 托管 BabyVision、SWE-Vision、UniScientist… | [查看档案](companies/UniPat%20AI.md) |
| 腾讯 | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/%E8%85%BE%E8%AE%AF.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z | [web](https://a16z.com/)、[Podcast](https://feeds.simplecast.com/JGE3yC0V) | [OpenAI’s Mark Chen: The Future Is Models Alig…](https://www.youtube.com/shorts/5OszlMNUZD0) +2 | 2 | 3 | 3 | 发行机构官网 | [查看档案](funds/a16z.md) |
| Conviction | [website](https://www.conviction.com/) | [Powering AI-Driven Drug Discovery with Presid…](https://www.youtube.com/watch?v=IiKf3BgBezE) | 1 | 1 | 5 | — | [查看档案](funds/Conviction.md) |
| Fifth Down Capital | [Official Website](https://fifthdown.com/) | [Databento raises \$100M Series C at a \$1.1B va…](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation) | 1 | 1 | 3 | 由 Andrew Spellman 创立的投资机构，Pre-revenue 阶段即投资 Databento 并领投其 2026 年 11 月… | [查看档案](funds/Fifth%20Down%20Capital.md) |
| Radical Ventures | [Official Site](https://radical.vc/) | [Our Investment in Discovery Loop](https://radical.vc/articles/our-investment-in-discovery-loop/) | 1 | 1 | 2 | AI 专项风险投资基金，由 Layer 6 两位联合创始人创办 | [查看档案](funds/Radical%20Ventures.md) |
| Sequoia Capital | [Official Website](https://www.sequoiacap.com/) | [Trajectory 获 Sequoia Capital 领投、NVIDIA 与 Bess…](https://www.sequoiacap.com/companies/trajectory/) +1 | 2 | 2 | 5 | 红杉资本官网，对齐库内已有 Sequoia Capital 实体 | [查看档案](funds/Sequoia%20Capital.md) |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [OpenAI’s Mark Chen: The Future Is Models Alig…](https://www.youtube.com/shorts/5OszlMNUZD0) | 1 | 1 | 2 | — | [查看档案](labs/a16z%20YouTube.md) |
| Arb Research | [Official Site](https://arbresearch.com/) | [Soft Contamination Means Benchmarks Test Shal…](https://arxiv.org/abs/2602.12413) | 1 | 1 | 2 | 独立机器学习泛化与 AI 评估研究机构（Gavin Leech、Tomáš Gavenčiak、Juan Vazquez 联合主导），arX… | [查看档案](labs/Arb%20Research.md) |
| BAIR (Berkeley AI Research) | [Official Research Lab](https://bair.berkeley.edu/) | [Delete the Paper, Beat the Authors: Introduci…](https://bair.berkeley.edu/blog/2026/12/02/fcs2/) | 1 | 1 | 1 | 同主体统一归入 BAIR 实体。 | [查看档案](labs/BAIR%20%28Berkeley%20AI%20Research%29.md) |
| Brown University Computer Science | [official\_site](https://cs.brown.edu/) | [Proving and Improving the Platonic Representa…](https://arxiv.org/abs/2610.39302) | 2 | 1 | 5 | 与 arXiv:2610.39302 署名机构一致。 | [查看档案](labs/Brown%20University%20Computer%20Science.md) |
| Carnegie Mellon University (CMU) | [Official Website](https://www.cmu.edu/) | [Attributes Should Come from Images, Not Class…](https://arxiv.org/abs/2607.18695v2) +1 | 2 | 2 | 1 | 支撑作者与机构归属。 | [查看档案](labs/Carnegie%20Mellon%20University%20%28CMU%29.md) |
| Forbes Australia | [web](https://www.forbes.com.au/) | [Mercor and Micro1 billionaire CEOs clash over…](https://www.forbes.com.au/news/innovation/mercor-and-micro1-billionaire-ceos-clash-over-selling-ai-training-data-to-china/) | 1 | 1 | 4 | — | [查看档案](labs/Forbes%20Australia.md) |
| GalilAI Group | [github](https://github.com/galilai-group) | [Proving and Improving the Platonic Representa…](https://arxiv.org/abs/2610.39302) | 2 | 1 | 5 | 托管论文复现代码与 runs.csv 实验登记表。 | [查看档案](labs/GalilAI%20Group.md) |
| Google DeepMind | [website](https://deepmind.google/)、[github](https://github.com/google-deepmind) | [Stop Regressing: Training Value Functions via…](https://arxiv.org/abs/2403.03950v1) +4 | 5 | 5 | 7 | Google DeepMind 官方主站 Google DeepMind 官方 GitHub 组织入口 | [查看档案](labs/Google%20DeepMind.md) |
| Griffith University | [机构官网](https://www.griffith.edu.au/) | [Just Ask Jev: Reinforcement Learning for Cali…](https://arxiv.org/abs/2609.29429) | 1 | 1 | 1 | • 澳大利亚格里菲斯大学（Griffith University），Ruoqi Guo 与 Yi Liu 等人发表 RLCDAlignBen… | [查看档案](labs/Griffith%20University.md) |
| Handshake-AI-Research | [GitHub](https://github.com/Handshake-AI-Research) | [What Frontier Labs Buy: A Data Deep Dive with…](https://latent.space/p/handshake/) +1 | 1 | 2 | 2 | 含 VIALS 开源仓库。 | [查看档案](labs/Handshake-AI-Research.md) |
| Hazy Research | [Web](https://hazyresearch.stanford.edu/) | [Plato's Key](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) | 1 | 1 | 2 | 一手研究博文发布机构官网 | [查看档案](labs/Hazy%20Research.md) |
| Latent Space (@LatentSpacePod) | [网站](https://latent.space/)、[YouTube](https://www.youtube.com/@LatentSpacePod) | [What Frontier Labs Buy: A Data Deep Dive with…](https://latent.space/p/handshake/) +3 | 3 | 4 | 8 | swyx .ai 主办的 AI 工程研究媒体 同一主体多入口归并 | [查看档案](labs/Latent%20Space%20%28%40LatentSpacePod%29.md) |
| Latent Space (X) | [X](https://x.com/latentspacepod) | [What Frontier Labs Buy: A Data Deep Dive with…](https://latent.space/p/handshake/) | 1 | 1 | 2 | 播客更新、Newsletter 与 AI Engineer 大会官方社媒入口。 | [查看档案](labs/Latent%20Space%20%28X%29.md) |
| LMSYS Org | [official\_site](https://lmsys.org/) | [Chatbot Arena: An Open Platform for Evaluatin…](https://arxiv.org/abs/2403.04132) | 1 | 1 | 4 | Large Model Systems Organization 官方入口 | [查看档案](labs/LMSYS%20Org.md) |
| METR | [Website](https://metr.org/) | [Independent Assessment of AI R&D Acceleration…](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) | 1 | 1 | 2 | — | [查看档案](labs/METR.md) |
| MTS | [YouTube](https://www.youtube.com/@mtsituation) | [Why AI Research Won't Hit Fast Takeoff \| Char…](https://www.youtube.com/watch?v=xE3ZtaomcxI) | 1 | 1 | 2 | Monitoring the Situation (MTS) 科技与商业直播访谈频道 | [查看档案](labs/MTS.md) |
| Nanyang Technological University | [机构官网](https://www.ntu.edu.sg/) | [Just Ask Jev: Reinforcement Learning for Cali…](https://arxiv.org/abs/2609.29429) | 1 | 1 | 1 | • 新加坡南洋理工大学（NTU），Gelei Deng 参与 AI 安全与对齐失效零样本检测研究。 | [查看档案](labs/Nanyang%20Technological%20University.md) |
| No Priors | [YouTube](https://www.youtube.com/@NoPriorsPodcast) | [Powering AI-Driven Drug Discovery with Presid…](https://www.youtube.com/watch?v=IiKf3BgBezE) | 1 | 1 | 5 | — | [查看档案](labs/No%20Priors.md) |
| NVIDIA | [Official Site](https://research.nvidia.com/) | [PhySpark: Physics-Aligned Post-Training for V…](https://arxiv.org/html/2612.08573v1) +2 | 2 | 3 | 4 | — | [查看档案](labs/NVIDIA.md) |
| NYU Courant Institute | [official\_site](https://cims.nyu.edu/) | [Proving and Improving the Platonic Representa…](https://arxiv.org/abs/2610.39302) | 2 | 1 | 5 | 与 arXiv:2610.39302 署名机构一致。 | [查看档案](labs/NYU%20Courant%20Institute.md) |
| TechCrunch | [web](https://techcrunch.com/) | [Trajectory raises \$45M to make AI model train…](https://techcrunch.com/2026/11/02/trajectory-raises-45m-to-make-ai-model-training-accessible-to-nontechnical-experts) +3 | 4 | 4 | 13 | — | [查看档案](labs/TechCrunch.md) |
| TTS-Eval-VisGen | [official\_site](https://tts-eval-visgen.github.io/) | [How Should We Scale Visual Generation at Test…](https://arxiv.org/abs/2612.11710v1) | 1 | 1 | 0 | — | [查看档案](labs/TTS-Eval-VisGen.md) |
| UC Berkeley EECS | [official\_site](https://eecs.berkeley.edu/) | [Who Validates the Validators? Aligning LLM-As…](https://arxiv.org/abs/2404.12272) +1 | 2 | 2 | 8 | UC Berkeley 电子工程与计算机科学系官方入口 | [查看档案](labs/UC%20Berkeley%20EECS.md) |
| UC Santa Cruz | [高校官网](https://www.ucsc.edu/) | [Humanity's Sixth Sense (HSS): Benchmarking In…](https://arxiv.org/abs/2610.08966) | 1 | 1 | 2 | 加州大学圣克鲁兹分校（University of California, Santa Cruz），多模态与视觉推理合作研究高校。 | [查看档案](labs/UC%20Santa%20Cruz.md) |
| UCSC-VLAA | [github](https://github.com/UCSC-VLAA) | [What If We Recaption Billions of Web Images w…](https://arxiv.org/abs/2406.08478) | 1 | 1 | 2 | 托管 Recap-DataComp-1B 说明与复现入口。 | [查看档案](labs/UCSC-VLAA.md) |
| UK DSIT (Sovereign AI) | [Official Government Portal](https://www.gov.uk/government/organisations/department-for-science-innovation-and-technology) | [UK backs company building breakthrough AI tha…](https://www.gov.uk/government/news/uk-backs-company-building-breakthrough-ai-that-can-discover-new-knowledge) | 1 | 1 | 4 | 英国科学、创新与技术部（DSIT）官方发布入口 | [查看档案](labs/UK%20DSIT%20%28Sovereign%20AI%29.md) |


待补账号入口：Discovery Loop Inc. (SEC Form D)、Mercor (OWE-Bench · arXiv:2611.30017v1)、NBER (National Bureau of Economic Research)。

arXiv作者索引仅用于按署名检索论文，不能证明同名作者的账号身份。
