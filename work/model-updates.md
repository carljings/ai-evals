# 模型动态数据源（快照：2026-08-28）

## 阅读规则

- 本文件是网站的机器可解析内容源：每个 `## slug | 模型显示名` 均是一张独立动态卡片；字段顺序和字段名不可改。
- 时间范围以 2026-08-28 向前约 90 天为主。若厂商没有公开“首次发布日期”，`日期`使用官方页面更新时间或官方可确认的版本生效日，并在摘要中明确说明；不把它伪装成首次发布日。
- 能力、价格与评测若来自厂商页面均属于厂商披露；“官方自报”不等于独立榜单。部署、许可、地区可用性和价格应在采购时重新核验。

## 三个 Flash 的辨析

| 用户常用称呼 | 官方名称 / 调用名 | 状态与不能混淆的点 |
|---|---|---|
| GLM5.3 Flash | `GLM-5.3-Flash` | Z.ai 于 2026-08-26 发布；320B 总参数、18B 激活，原生多模态，官方提供权重。`max` 是 reasoning effort，不是另一模型。 |
| 千问3.8 Flash | `qwen3.8-flash` / `Qwen3.8-Flash-Next` | 前者是 Model Studio 托管生产调用名；后者是开放权重的 experimental preview。两者同路线但不是同一交付物。 |
| DeepSeek V4 Flash | `deepseek-v4-flash` / `DeepSeek-V4-Flash-0731` | 前者是稳定 API 名，会指向最新 Flash；后者是 2026-07-31 的公测版本名。主模型官方标为 Text，不等于视觉实验型号。 |

## glm-5-3-flash | GLM-5.3-Flash
- 日期：2026-08-26
- 厂商：Z.ai / 智谱
- 状态：已发布；官方开放权重与 API 路线
- 标签：flash,多模态,agent,代码,开放权重,私有化候选
- 摘要：GLM-5 系列首个原生多模态模型；官方称其为 320B 总参数、18B 激活参数，强调代码、浏览器/GUI 闭环、办公文档与金融研究。厂商基准结果仅为官方自报。
- 关键规格：支持图像加文本输入；`reasoning_effort` 为 low/high/max，默认 max；官方模型卡提供 Transformers、vLLM、SGLang 等入口，许可证标为 MIT。官方材料未给出一个可不加条件转述的统一 API 上下文上限。
- 选型提示：可作为中文、代码和视觉 Agent 的公有/私有双路线 POC；18B 激活不等于 18B 的显存需求，必须按量化、KV cache、并发和推理框架压测。
- 官方来源：[发布说明](https://z.ai/blog/glm-5.3-flash) · [官方模型卡](https://huggingface.co/zai-org/GLM-5.3-Flash) · [定价](https://docs.z.ai/guides/overview/pricing)

## qwen3-8-flash | Qwen3.8-Flash（千问3.8 Flash）
- 日期：2026-08-26
- 厂商：阿里云 / Qwen
- 状态：托管生产型号；日期为 Model Studio 官方页面更新时间，非已确认的首次发布日期
- 标签：flash,多模态,长上下文,工具调用,公有API
- 摘要：正式调用 ID 为 `qwen3.8-flash`，支持图像、文本、视频输入和文本输出，并提供函数调用、结构化输出、联网搜索、上下文缓存与 OpenAI/Anthropic 协议兼容。
- 关键规格：官方页列出 1,000,000 上下文、131,072 最大输出；北京区域原价为输入 1 元/百万 token、输出 3 元/百万 token、缓存命中输入 0.1 元/百万 token，价格和地区能力均可能变化。
- 选型提示：高并发的图文/视频理解、工具调用与批处理可优先 A/B；官方未披露其参数，也没有证据表明该托管型号可离线私有部署。
- 官方来源：[Model Studio 型号页](https://help.aliyun.com/zh/model-studio/qwen3-8-flash) · [OpenAI 兼容调用说明](https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions)

## qwen3-8-flash-next | Qwen3.8-Flash-Next
- 日期：2026-08-26
- 厂商：Qwen / 阿里云
- 状态：开放权重 experimental preview；面向 Qwen4 的架构预览
- 标签：flash,moe,多模态,开放权重,实验预览,私有化候选
- 摘要：该模型是与线上 `qwen3.8-flash` 不同的开放权重预览交付物；官方称正式 Flash 基于 Flash-Next 增加生产特性。模型卡中的 benchmark 是 Qwen 自测，不能作为跨平台排名。
- 关键规格：125B 主模型、6B 激活，另含 51B n-gram embeddings 与 4B MTP；官方 Hugging Face 页面将整体规模标作 180B。原生 262,144 上下文、可扩展到 1,000,000，支持图像/视频输入与可调 `reasoning_effort`；许可证为 `qwen-community-1.0`。
- 选型提示：适合有多卡基础设施的架构验证，不宜把 research preview 直接换成生产默认模型；6B 激活也不能用来推断只需 6B 级显存。
- 官方来源：[官方模型卡](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) · [官方路线说明](https://qwen.ai/blog?id=qwen3.8-flash-next)

## deepseek-v4-pro-0813 | DeepSeek-V4-Pro-0813
- 日期：2026-08-13
- 厂商：DeepSeek
- 状态：GA；稳定 API 名为 `deepseek-v4-pro`
- 标签：pro,推理,agent,代码,长上下文,开放权重
- 摘要：DeepSeek V4-Pro 的 0813 版本正式发布，面向复杂推理、Agent 与知识任务；APP、Web 与 API 同步。官方公告中的 Agent 分数受 harness、思考档位和采样条件影响，属于厂商报告。
- 关键规格：官方模型卡列总参数 1.6T、每 token 激活 49B，Text 模型；1M 上下文、最大输出 384K，提供 low/high/max 思考档位、JSON、工具调用和相关 API 能力；官方权重/模型资产标为 MIT。
- 选型提示：适合高价值复杂任务的升级池，而非全量默认私有化部署；资源、带宽和运维成本显著高于 Flash，云 API 与 Flash POC 往往更现实。
- 官方来源：[GA 公告](https://api-docs.deepseek.com/zh-cn/news/news260813/) · [定价与能力页](https://api-docs.deepseek.com/quick_start/pricing/) · [官方模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)

## gemini-3-7-flash | Gemini 3.7 Flash
- 日期：2026-08-13
- 厂商：Google
- 状态：GA；闭源 API 型号
- 标签：flash,多模态,长上下文,agent,公有API
- 摘要：Google 将其定位为编码、Agent、多步执行和多模态推理的日常主力（workhorse）模型。能力与价格为厂商公开说明，实际地区可用性需单独核验。
- 关键规格：1M context、64K 最大输出，支持 low/medium/high thinking；沿用 3.6 Flash 的内置工具能力。官方公开促销价至 2026-12-31 为输入 $0.75、输出 $3.75 / 百万 token，之后价格另有标价。
- 选型提示：长上下文、多模态和成本敏感 Agent 值得纳入同一回归集；闭源，不能作为本地私有化候选。
- 官方来源：[官方发布](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/) · [模型规格与价目](https://ai.google.dev/gemini-api/docs/latest-model)

## grok-4-6 | Grok 4.6
- 日期：2026-08-12
- 厂商：xAI
- 状态：已发布；闭源 API 型号
- 标签：agent,代码,视觉,公有API,长时任务
- 摘要：xAI 将 Grok 4.6 用于长时 Agent、交互/视觉工作、代码和知识工作；宣传中的综合能力为厂商自报，不能替代独立评测。
- 关键规格：官方发布页将其提供给 API、Cursor、Grok Build 等生态；起价为输入 $2、输出 $6 / 百万 token，fast 变体价格为两倍。精确上下文和模态矩阵需以实时 API 文档为准。
- 选型提示：可作为复杂代码和生态集成的公有 API 对照；采购前核验数据驻留、内容政策、网络可达性与失败降级方案。
- 官方来源：[官方发布](https://x.ai/news/grok-4-6)

## qwen3-8-max | Qwen3.8-Max
- 日期：2026-08-03
- 厂商：阿里云 / Qwen
- 状态：托管旗舰；对应开放权重路线为 Qwen3.8-2.4T-A95B
- 标签：max,moe,代码,研究,agent,公有API
- 摘要：Qwen 将其定位为代码、办公、研究与长时任务的旗舰路线；厂商页面的能力描述与基准均属于官方披露。该条不把“Qwen3.8-Max”与 Flash 或 Flash-Next 混作同一模型。
- 关键规格：官方开放权重模型卡列 2.4T 总参数、95B 激活、512 experts（10 routed 加 1 shared），原生 262,144 上下文、可扩展到 1,010,000；该开放权重路线是文本且必须思考。
- 选型提示：适合高质量 API 的复杂任务升级；2.4T 级本地部署只适用于已有成熟 MoE 集群与稳定利用率的场景，非普通企业第一轮私有化选择。
- 官方来源：[Max 型号页](https://help.aliyun.com/zh/model-studio/qwen3-8-max) · [官方权重模型卡](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B)

## deepseek-v4-flash-0731 | DeepSeek-V4-Flash-0731
- 日期：2026-07-31
- 厂商：DeepSeek
- 状态：public beta 更新；稳定 API 名为 `deepseek-v4-flash`
- 标签：flash,moe,agent,代码,长上下文,开放权重
- 摘要：Flash-0731 为 DeepSeek V4 Flash 的重新后训练更新，官方称其结构与 Preview 一致并提升 Agent/代码相关测试。稳定调用名会自动指向最新 Flash，不应把版本名误当成独立可任意拼接的 model ID。
- 关键规格：官方模型卡为约 284B 总参数、13B 每 token 激活（技术文档正文有 285B 的四舍五入口径）；Text 模型，1M 上下文、384K 最大输出，支持思考档位、JSON、工具调用与 Responses API；模型资产 MIT。
- 选型提示：适合日常 Agent、代码生成、结构化输出与高并发默认路由；总权重约 284B，不能按 13B 级机器预算私有化硬件。
- 官方来源：[官方更新日志](https://api-docs.deepseek.com/zh-cn/updates/) · [官方模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash) · [官方定价](https://api-docs.deepseek.com/quick_start/pricing/)

## claude-opus-5 | Claude Opus 5
- 日期：2026-07-24
- 厂商：Anthropic
- 状态：已发布；闭源 API 型号
- 标签：pro,agent,代码,知识工作,公有API
- 摘要：Anthropic 将 Opus 5 定位为复杂代码与知识工作的高端型号，并称在 Opus 4.8 同价位上有提升；这种性能表述为厂商说法。
- 关键规格：可经 Claude、Claude Code 和 Claude Platform/API 使用，强调长时任务、工具与 Agent 工作流；官方公开价为输入 $5、输出 $25 / 百万 token，精确上下文与功能矩阵按 API 文档变化。
- 选型提示：仅用于失败代价高、推理和代码难度高的任务升级；常规流量先测低成本的 Sonnet 5，避免以更贵模型覆盖全部请求。
- 官方来源：[官方发布](https://www.anthropic.com/news/claude-opus-5)

## kimi-k3 | Kimi K3
- 日期：2026-07-16
- 厂商：Moonshot AI
- 状态：官方站点展示/可用记录；首次发布日期需以 Moonshot 后续 model card 为准
- 标签：中文,长上下文,agent,多模态,公有API
- 摘要：官方站展示 Kimi K3 作为长程编程、知识工作与深度推理路线；本条日期是官方页面可确认的展示记录，而不是未经核实的首次发布日期。
- 关键规格：官方资料显示 2.8T、原生多模态和 1M context；Model Studio 的能力记录列文本加图像、函数调用、结构化输出、缓存、动态工具加载，并明确不支持视频。
- 选型提示：适合中文长文档、研究和 Agent 的 API 对照；2.8T 级不应仅凭名称推断可私有化，先核实权重、许可证、地区与企业数据条款。
- 官方来源：[Moonshot 官方站](https://www.moonshot.cn/) · [Model Studio 模型生命周期](https://www.alibabacloud.com/help/en/model-studio/newly-released-models)

## gpt-5-6-family | GPT-5.6 Sol / Terra / Luna（8 月更新）
- 日期：2026-08-21
- 厂商：OpenAI
- 状态：GA 系列的官方价格更新；初始预览 2026-06-26、GA 2026-07-09
- 标签：旗舰,平衡,高吞吐,agent,代码,公有API
- 摘要：GPT-5.6 系列将 Sol 定位为旗舰、Terra 定位为日常平衡、Luna 定位为高吞吐低成本；2026-08-21 的官方更新说明 Sol 价格下调超过 20%。能力与定位均是厂商公开信息。
- 关键规格：系列支持 max，复杂任务可用 ultra 多代理；官方初始公开价为 Sol $5/$30、Terra $2.5/$15、Luna $1/$6 / 百万输入/输出 token，当前控制台价格应重新确认。
- 选型提示：Sol 用于最难端到端交付，Terra 做质量/成本主力，Luna 承担简单高量任务；全部为闭源服务，不作为私有化模型。
- 官方来源：[GPT-5.6 发布](https://openai.com/index/gpt-5-6/) · [Sol 预览与价格](https://openai.com/index/previewing-gpt-5-6-sol/)

## claude-sonnet-5 | Claude Sonnet 5（8 月价格更新）
- 日期：2026-08-10
- 厂商：Anthropic
- 状态：已发布型号的官方长期定价更新；首次发布为 2026-06-30
- 标签：agent,代码,工具调用,公有API,性价比
- 摘要：Sonnet 5 是 Anthropic 面向代码、工具、浏览器/终端与专业工作的 Agent 型号；本条日期为官方长期价格更新，不把它误写为首次发布日。
- 关键规格：官方长期价为输入 $2、输出 $10 / 百万 token；支持 Claude、Claude Code 与 Claude Platform/API，具体上下文与功能按实时 API 文档为准。
- 选型提示：是公有 Agent 的成本/效果主力候选；与 Opus 5 在相同 tool schema、失败重试和业务验收集上比较，再决定升级阈值。
- 官方来源：[官方发布](https://www.anthropic.com/news/claude-sonnet-5)

## minimax-m3 | MiniMax M3
- 日期：2026-06-01
- 厂商：MiniMax
- 状态：已发布；官方称开放权重
- 标签：多模态,桌面操作,agent,代码,开放权重,私有化候选
- 摘要：MiniMax 将 M3 定位为代码与 Agent 模型，并称其同时具备开放权重、原生多模态和桌面操作能力；上述“首个”表述属于厂商自报。
- 关键规格：官方发布页写最高 1M context、图像/视频输入及桌面电脑操作能力，覆盖代码、搜索、Office 与金融工作流；API 价格与详细生产可用性需以控制台为准。
- 选型提示：可纳入私有化多模态/电脑操作 Agent POC；首先隔离桌面权限并实测显存、框架、中文成功率与安全边界，不能只看开放权重标签。
- 官方来源：[官方发布](https://www.minimax.io/blog/minimax-m3)

## mistral-medium-3-5 | Mistral Medium 3.5（当前商业主力）
- 日期：2026-05-22
- 厂商：Mistral AI
- 状态：当前商业主力参考；日期略早于 90 天窗口，因仍为官方近期主力而保留
- 标签：多模态,agent,工具调用,欧洲,公有API
- 摘要：Mistral 将 Medium 3.5 定位于长时任务、同步工具调用和 Agent 编码；它是本次时间窗附近的当前商业主力，而不是在窗口内新发布的型号。
- 关键规格：官方资料注明多模态、Agent/tool calling 和 API/Le Chat/Studio 路线；模型页标作 Modified MIT，具体许可和部署权利必须阅读模型卡，不能笼统等同于完全自由开源。
- 选型提示：适合欧洲区域、企业数据主权与代码 Agent 的公有 API 对照；需本地时优先从 Mistral Small/Large 的官方模型卡确认权重、许可和硬件。
- 官方来源：[官方模型文档](https://docs.mistral.ai/models/mistral-medium-3-5-26-04) · [官方更新日志](https://docs.mistral.ai/resources/changelogs)

## 专项模型当前短名单（Embedding / Rerank / Vision）

| 类型 | 默认候选 | 质量/多模态候选 | 成熟基线 | 关键边界 |
|---|---|---|---|---|
| 文本 Embedding | [Qwen3-Embedding-4B](https://huggingface.co/Qwen/Qwen3-Embedding-4B) | [Qwen3-Embedding-8B](https://huggingface.co/Qwen/Qwen3-Embedding-8B) | [BGE-M3](https://huggingface.co/BAAI/bge-m3) | 维度、pooling、归一化、query/document 指令是索引契约；换模型或维度必须重建索引 |
| 文本 Rerank | [Qwen3-Reranker-0.6B](https://huggingface.co/Qwen/Qwen3-Reranker-0.6B) | [Qwen3-Reranker-4B](https://huggingface.co/Qwen/Qwen3-Reranker-4B) | [bge-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) | 不存在官方可确认的 `Qwen3.8-Reranker`；不同模型 raw logit/概率阈值必须分别校准 |
| 多模态检索 | [Qwen3-VL-Embedding-2B](https://huggingface.co/Qwen/Qwen3-VL-Embedding-2B) | [Qwen3-VL-Reranker-2B](https://huggingface.co/Qwen/Qwen3-VL-Reranker-2B) | OCR 文本 + 文本 Embedding 双路召回 | 图像、截图、视频向量不能替代 OCR 逐字证据；只对召回 top-N 做多模态重排 |
| 视觉/文档理解 | [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | [GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) | [Qwen3-VL](https://github.com/QwenLM/Qwen3-VL) + [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) | VLM 能理解页面，不等于能逐字/逐单元格可靠导出；关键数字必须回链页码、区域和 OCR token |

可靠性验收必须分层：Embedding 用权限过滤后的 Recall@k；Rerank 固定同一 top-N 候选看 nDCG/MRR；OCR 看字符/字段/表格结构；VLM 看答案与页码/区域引用；端到端系统再测 p95、显存、并发、故障恢复和审计。MTEB 与模型卡历史分数只用于候选筛选，不替代本单位金标准。

## 动态更新方法

1. 每周抓取各厂商的 news、release notes、model catalog / model card 与 pricing 页面；仅以厂商官方页面或官方权重仓库为事实来源。
2. 新增条目前先核对“首次发布”“版本更新”“页面更新”和“价格更新”的含义；无首次发布日期时保留页面更新时间并在摘要说明。
3. 变更已有条目时保留旧版本或在摘要中写清稳定 API 名的指向变化；不要将 API 别名、推理档位、第三方量化包当成新模型。
4. 发布前以本文件的每个官方链接做可达性检查，并在页面上将厂商自测、独立公开榜与自建 POC 结果分开展示。
