# 附录：主要 AI 榜单最新官方 Top 20 快照

> **统一快照日：2026-08-28（北京时间）**  
> 本附录只使用榜单维护方的官方页面、仓库或公开数据文件。只有在同一版本、同一赛道、同一指标下能够核验顺序时才列榜；官方公开不足 20 条时全部列出并注明数量。动态页面未返回完整数据、多赛道无法合并、没有统一总分或赛事尚未结束的项目，统一放入末尾“为什么没有 Top 20”表，不使用第三方数据补位。

## 阅读规则

- **分数不可跨榜比较**：Elo、accuracy、Pass@1、成功率、WER、时间地平线等含义不同。
- **模型不等于系统**：Agent 榜中的脚手架、工具模式、推理强度与模型本身共同构成参赛系统。
- **同分顺序不重排**：保留官方页面或数据文件顺序，不自行拆分并列。
- **动态榜只是快照**：榜单之后可能更新；引用时必须连同快照日、版本、赛道和指标一起引用。
- **数量标识**：`20/20` 表示已取得前 20；`N/20` 表示官方在统一条件下只公开或只可核验 N 条。

---

## A. 综合 / 偏好

### A1. LM Arena Text — Overall（20/20）

- 快照：官方页面日期 **2026-08-27**；本附录核查于 2026-08-28。
- 版本 / 赛道：Text → Overall（默认总榜）。
- 指标：人类偏好 Elo，**越高越好**；`±` 为官方不确定区间，`Preliminary` 原样保留。
- 官方来源：[LM Arena Text leaderboard](https://arena.ai/leaderboard/text)。

| 排名 | 模型（官方标签） | Elo |
|---:|---|---:|
| 1 | Claude Fable 5 | 1507±5 |
| 2 | Claude Opus 4.6 (high) | 1505±4 |
| 3 | Claude Opus 4.7 (high) | 1502±4 |
| 4 | Muse Spark 1.2 (xHigh) | 1498±10 |
| 5 | Claude Opus 4.6 | 1497±3 |
| 6 | Claude Opus 4.7 | 1494±4 |
| 7 | Claude Opus 5 (high) | 1492±5 |
| 8 | Muse Spark 1.1 | 1490±5 |
| 9 | Gemini 3.7 Flash (high) | 1490±8，Preliminary |
| 10 | Kimi K3 Max | 1489±6 |
| 11 | Muse Spark | 1488±6 |
| 12 | Claude Opus 5 (max) | 1488±6 |
| 13 | Gemini 3.1 Pro Preview | 1487±3 |
| 14 | Gemini 3 Pro | 1486±4 |
| 15 | GLM-5.3 Max | 1484±8 |
| 16 | GPT-5.5 (high) | 1482±4 |
| 17 | GPT-5.6 Sol (xhigh) | 1482±5 |
| 18 | Claude Opus 4.8 (high) | 1481±4 |
| 19 | Gemini 3.6 Flash (high) | 1481±5 |
| 20 | Qwen3.8 Max | 1479±6 |

### A2. Artificial Analysis Intelligence Index（20/20）

- 快照：2026-08-28 动态页面。
- 版本 / 赛道：Artificial Analysis Intelligence Index。
- 指标：综合智能指数，**越高越好**；同分按官方页面顺序。
- 官方来源：[Artificial Analysis Models](https://artificialanalysis.ai/leaderboards/models)。

| 排名 | 模型 | 指数 |
|---:|---|---:|
| 1 | Claude Opus 5 (max) | 63 |
| 2 | Claude Opus 5 (xhigh) | 63 |
| 3 | Claude Fable 5 (with fallback) | 62 |
| 4 | Claude Opus 5 (high) | 61 |
| 5 | GPT-5.6 Sol (max) | 61 |
| 6 | Grok 4.6 (high) | 61 |
| 7 | Grok 4.6 (xhigh) | 60 |
| 8 | Kimi K3 (max) | 60 |
| 9 | GLM-5.3 (max) | 60 |
| 10 | GPT-5.6 Sol (xhigh) | 59 |
| 11 | Grok 4.6 (medium) | 59 |
| 12 | Claude Opus 5 (medium) | 59 |
| 13 | Qwen3.8 Max | 58 |
| 14 | Qwen3.8 2.4T A95B | 58 |
| 15 | GLM-5.3-Flash | 57 |
| 16 | GPT-5.6 Sol (high) | 57 |
| 17 | Muse Spark 1.2 (xhigh) | 57 |
| 18 | GPT-5.6 Terra (max) | 57 |
| 19 | Gemini 3.7 Flash (high) | 56 |
| 20 | Qwen3.8-Flash-Next | 56 |

### A3. Vals Index（20/20）

- 快照：2026-08-28 动态页面。
- 版本 / 赛道：Vals Index（Finance / Coding / Legal 经济权重聚合）。
- 指标：accuracy / Index，**越高越好**。
- 官方来源：[Vals Index](https://www.vals.ai/benchmarks/vals_index)。

| 排名 | 模型 | 分数 |
|---:|---|---:|
| 1 | Claude Opus 5 | 67.213% |
| 2 | Claude Fable 5 | 66.036% |
| 3 | GPT-5.6 Sol | 63.709% |
| 4 | Claude Opus 4.8 | 60.908% |
| 5 | GPT-5.6 Luna | 59.881% |
| 6 | Claude Sonnet 5 | 59.610% |
| 7 | GPT-5.6 Terra | 59.588% |
| 8 | Gemini 3.7 Flash | 59.307% |
| 9 | Grok 4.6 | 59.167% |
| 10 | Kimi K3 | 57.813% |
| 11 | GPT-5.5 | 57.411% |
| 12 | Muse Spark 1.2 | 57.053% |
| 13 | Claude Opus 4.7 | 56.114% |
| 14 | Gemini 3.6 Flash | 55.354% |
| 15 | Muse Spark 1.1 | 54.754% |
| 16 | DeepSeek V4 Flash 0731 | 53.568% |
| 17 | GLM-5.2 | 53.122% |
| 18 | Gemini 3.5 Flash | 53.079% |
| 19 | DeepSeek V4 Pro 0813 | 52.368% |
| 20 | Qwen3.8 Max | 51.844% |

### A4. EQ-Bench 4（20/20）

- 快照：官方数据文件生成于 **2026-07-26T01:26:10+00:00**；本附录读取于 2026-08-28。
- 版本 / 赛道：EQ-Bench 4。
- 指标：ranked Elo，**越高越好**。
- 官方来源：[EQ-Bench](https://eqbench.com/)、[EQ-Bench 4 官方数据文件](https://eqbench.com/eqbench4/eqbench4_data.js?v=20260725-neighbours)。

| 排名 | 模型 | Elo |
|---:|---|---:|
| 1 | Claude Opus 5 | 1385.0 |
| 2 | Claude Fable 5 | 1340.4 |
| 3 | Kimi K3 | 1339.3 |
| 4 | GPT-5.5 | 1314.8 |
| 5 | Claude Opus 4.7 | 1311.3 |
| 6 | Claude Opus 4.8 | 1281.4 |
| 7 | GPT-5.4 | 1271.8 |
| 8 | Muse Spark 1.1 | 1260.4 |
| 9 | GPT-5.6 Sol | 1250.3 |
| 10 | Claude Sonnet 5 | 1236.0 |
| 11 | GPT-5.6 Terra | 1234.0 |
| 12 | Inkling | 1225.8 |
| 13 | Claude Opus 4.6 | 1222.7 |
| 14 | GLM-5.2 | 1221.9 |
| 15 | MiMo V2.5 Pro | 1208.3 |
| 16 | Claude Sonnet 4.6 | 1206.5 |
| 17 | Kimi K2.6 | 1201.6 |
| 18 | DeepSeek V4 Pro | 1165.7 |
| 19 | GPT-5.6 Luna | 1156.3 |
| 20 | MiniMax M3 | 1149.7 |

---

## B. 代码 / 软件工程 / 科研工程

### B1. SWE-bench Verified（20/20）

- 快照：2026-08-28。
- 版本 / 赛道：SWE-bench Verified 默认数组，500 个经人工筛选的 Python issue。
- 指标：Resolved，**越高越好**；同分保留官方数据顺序。
- 官方来源：[SWE-bench 官方 leaderboard 数据](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)。

| 排名 | 模型 / Agent / 脚手架（官方全名） | Resolved % | 推理强度 | 提交日期 |
|---:|---|---:|---|---|
| 1 | live-SWE-agent + Claude 4.5 Opus medium (20251101) | 79.2 | medium | 2025-12-15 |
| 2 | Sonar Foundation Agent + Claude 4.5 Opus | 79.2 | — | 2025-12-05 |
| 3 | TRAE + Doubao-Seed-Code | 78.8 | — | 2025-09-28 |
| 4 | live-SWE-agent + Gemini 3 Pro Preview (2025-11-18) | 77.4 | — | 2025-11-20 |
| 5 | Atlassian Rovo Dev (2025-09-02) | 76.8 | — | 2025-09-02 |
| 6 | EPAM AI/Run Developer Agent v20250719 + Claude 4 Sonnet | 76.8 | — | 2025-08-04 |
| 7 | mini-SWE-agent + Claude 4.5 Opus (high) | 76.8 | high | 2026-02-17 |
| 8 | ACoder | 76.4 | — | 2025-08-19 |
| 9 | mini-SWE-agent + Gemini 3 Flash (high) | 75.8 | high | 2026-02-17 |
| 10 | mini-SWE-agent + MiniMax M2.5 (high) | 75.8 | high | 2026-02-17 |
| 11 | Warp | 75.6 | — | 2025-09-01 |
| 12 | mini-SWE-agent + Claude 4.6 Opus | 75.6 | — | 2026-02-17 |
| 13 | TRAE + Claude Sonnet 4 + Opus 4 + Sonnet 3.7 + Gemini 2.5 Pro | 75.2 | — | 2025-06-12 |
| 14 | Harness AI | 74.8 | — | 2025-07-31 |
| 15 | Sonar Foundation Agent + Claude 4.5 Sonnet | 74.8 | — | 2025-11-03 |
| 16 | Lingxi-v1.5_claude-4-sonnet-20250514 | 74.6 | — | 2025-07-20 |
| 17 | JoyCode + Claude 4 Sonnet + GPT-4.1 | 74.6 | — | 2025-09-15 |
| 18 | Refact.ai Agent + Claude 4 Sonnet + o4-mini | 74.4 | — | 2025-06-03 |
| 19 | Prometheus-v1.2.1 + GPT-5 | 74.4 | — | 2025-10-15 |
| 20 | mini-SWE-agent + Claude 4.5 Opus (20251101) (medium) | 74.4 | medium | 2025-11-24 |

### B2. SWE-rebench 当前可见窗口（17/20）

- 快照：2026-08-28 页面当前可见数据；官方窗口 **15/05/2026–01/07/2026**。
- 版本 / 赛道：动态时间窗口；这是页面当时展示的全部 17 行，**不是固定历史版 Top 20**。
- 指标：Resolved Rate，**越高越好**。
- 官方来源：[SWE-rebench](https://swe-rebench.com/)、[方法说明](https://swe-rebench.com/about)。

| 排名 | 模型 / Agent（官方标签） | Resolved Rate % |
|---:|---|---:|
| 1 | Fable 5 [high] | 64.5 |
| 2 | Grok 4.5 [high] | 63.8 |
| 3 | Opus 5 [high] | 63.4 |
| 4 | GLM-5.2 [high] | 62.9 |
| 5 | GPT-5.6 Sol [medium] | 62.3 |
| 6 | Junie Agent | 61.8 |
| 7 | Claude Code Agent | 60.4 |
| 8 | Codex Agent | 58.0 |
| 9 | Sonnet 5 [high] | 56.8 |
| 10 | Cursor Agent | 51.7 |
| 11 | MiniMax M3 | 47.2 |
| 12 | MiMo V2.5 Pro | 46.5 |
| 13 | GPT-5.6 Luna [medium] | 43.6 |
| 14 | DeepSeek-V4 Pro [high] | 40.2 |
| 15 | Qwen3.6-27B | 31.2 |
| 16 | Qwen3.6-35B-A3B | 24.7 |
| 17 | Qwen3.5-35B-A3B | 17.1 |

### B3. BigCodeBench-Hard / Instruct（20/20）

- 快照：2026-08-28 读取官方 JSON。
- 版本 / 赛道：BigCodeBench-Hard（约 148 题）→ Instruct；greedy decoding。
- 指标：calibrated Pass@1，**越高越好**。
- 官方来源：[BigCodeBench](https://bigcode-bench.github.io/)、[官方 Hard 结果 JSON](https://bigcode-bench.github.io/results-hard.json)。

| 排名 | 模型 / Agent 配置 | Instruct calibrated Pass@1 % |
|---:|---|---:|
| 1 | o3-mini-2025-01-31 (temperature=1, reasoning=medium) | 33.1 |
| 2 | o3-mini-2025-01-31 (temperature=1, reasoning=high) | 32.4 |
| 3 | o1-2024-12-17 (temperature=1, reasoning=high) | 32.4 |
| 4 | Claude-3.7-Sonnet-20250219 (temperature=1, length=12800, reasoning=3200) | 32.4 |
| 5 | Quasar-Alpha | 31.8 |
| 6 | GPT-4.1-Mini-2025-04-14 | 31.8 |
| 7 | GPT-4.1-2025-04-14 | 31.8 |
| 8 | Claude-3.7-Sonnet-20250219 | 31.8 |
| 9 | o3-mini-2025-01-31 (temperature=1, reasoning=low) | 31.1 |
| 10 | Grok-3-Mini-Beta (temperature=1, reasoning=low) | 31.1 |
| 11 | Optimus-Alpha | 30.4 |
| 12 | o1-2024-12-17 (temperature=1, reasoning=low) | 29.7 |
| 13 | QwQ-32B (w/ Reasoning) | 29.7 |
| 14 | Gemini-2.5-Pro-Exp-03-25 | 29.7 |
| 15 | DeepSeek-R1 | 29.7 |
| 16 | Athene-V2-Agent | 29.7 |
| 17 | Qwen2.5-Max | 29.1 |
| 18 | GPT-4-Turbo-2024-04-09 | 29.1 |
| 19 | o1-2024-12-17 (temperature=1, reasoning=medium) | 28.4 |
| 20 | Llama-3.3-70B-Instruct | 28.4 |

### B4. Aider Polyglot（20/20）

- 快照：2026-08-28 读取官方 YAML。
- 版本 / 赛道：Aider Polyglot，225 个 Exercism 题，覆盖 C++ / Go / Java / JavaScript / Python / Rust。
- 指标：Pass Rate 1（主）与 Pass Rate 2，**越高越好**；命令和 edit format 原样保留。
- 官方来源：[Aider leaderboards](https://aider.chat/docs/leaderboards/)、[官方 Polyglot 数据](https://github.com/Aider-AI/aider/blob/main/aider/website/_data/polyglot_leaderboard.yml)。

| 排名 | 模型 / 完整命令（脚手架为 aider） | Pass Rate 1 % | Pass Rate 2 % | Edit format |
|---:|---|---:|---:|---|
| 1 | gpt-5 (high) — `aider --model openai/gpt-5` | 52.0 | 88.0 | diff |
| 2 | gpt-5 (medium) — `aider --model openai/gpt-5` | 49.8 | 86.7 | diff |
| 3 | gemini-2.5-pro-preview-06-05 (32k think) — `aider --model gemini/gemini-2.5-pro-preview-06-05 --thinking-tokens 32k` | 46.2 | 83.1 | diff-fenced |
| 4 | gemini-2.5-pro-preview-06-05 (default think) — `aider --model gemini/gemini-2.5-pro-preview-06-05` | 44.9 | 79.1 | diff-fenced |
| 5 | o3-pro (high) — `aider --model o3-pro` | 43.6 | 84.9 | diff |
| 6 | gpt-5 (low) — `aider --model openai/gpt-5` | 43.1 | 81.3 | diff |
| 7 | Gemini 2.5 Pro Preview 03-25 — `aider --model gemini/gemini-2.5-pro-preview-03-25` | 40.9 | 72.9 | diff-fenced |
| 8 | o3 — `aider --model o3` | 40.9 | 76.9 | diff |
| 9 | grok-4 (high) — `aider --model openrouter/x-ai/grok-4` | 40.9 | 79.6 | diff |
| 10 | o3 (high) — `aider --model o3 --reasoning-effort high` | 40.0 | 81.3 | diff |
| 11 | DeepSeek-V3.2-Exp (Reasoner) — `aider --model deepseek/deepseek-reasoner` | 39.6 | 74.2 | diff |
| 12 | DeepSeek-V3.2-Exp (Chat) — `aider --model deepseek/deepseek-chat` | 38.7 | 70.2 | diff |
| 13 | claude-opus-4-20250514 (32k thinking) — `aider --model claude-opus-4-20250514` | 37.3 | 72.0 | diff |
| 14 | Gemini 2.5 Pro Preview 05-06 — `aider --model gemini/gemini-2.5-pro-preview-05-06` | 36.4 | 76.9 | diff-fenced |
| 15 | o3 (high) + gpt-4.1 — `aider --model o3` | 34.8 | 78.2 | architect |
| 16 | DeepSeek R1 (0528) — `aider --model deepseek/deepseek-reasoner` | 34.4 | 71.4 | diff |
| 17 | claude-opus-4-20250514 (no think) — `aider --model claude-opus-4-20250514` | 32.9 | 70.7 | diff |
| 18 | claude-3-7-sonnet-20250219 (32k thinking tokens) — `aider --model anthropic/claude-3-7-sonnet-20250219 --thinking-tokens 32k` | 29.3 | 64.9 | diff |
| 19 | Qwen3 235B A22B diff, no think, Alibaba API — `aider --model openai/qwen3-235b-a22b` | 28.9 | 59.6 | diff |
| 20 | DeepSeek V3 (0324) — `aider --model deepseek/deepseek-chat` | 28.0 | 55.1 | diff |

### B5. SciCode（20/20）

- 快照：2026-08-28。
- 版本 / 赛道：SciCode，80 个主问题、338 个子问题。
- 指标：Main Problem Resolve Rate（主）与 Subproblem，**越高越好**。
- 官方来源：[SciCode leaderboard](https://scicode-bench.github.io/leaderboard/)、[SciCode 官方仓库](https://github.com/scicode-bench/SciCode)。

| 排名 | 模型 | 主问题解决率 % | 子问题 % |
|---:|---|---:|---:|
| 1 | OpenAI o3-mini-low | 10.8 | 33.3 |
| 2 | OpenAI o3-mini-high | 9.2 | 34.4 |
| 3 | OpenAI o3-mini-medium | 9.2 | 33.0 |
| 4 | OpenAI o1-preview | 7.7 | 28.5 |
| 5 | Deepseek-R1 | 4.6 | 28.5 |
| 6 | Claude3.5-Sonnet | 4.6 | 26.0 |
| 7 | Claude3.5-Sonnet (new) | 4.6 | 25.3 |
| 8 | Deepseek-v3 | 3.1 | 23.7 |
| 9 | Deepseek-Coder-v2 | 3.1 | 21.2 |
| 10 | GPT-4o | 1.5 | 25.0 |
| 11 | GPT-4-Turbo | 1.5 | 22.9 |
| 12 | OpenAI o1-mini | 1.5 | 22.2 |
| 13 | Gemini 1.5 Pro | 1.5 | 21.9 |
| 14 | Claude3-Opus | 1.5 | 21.5 |
| 15 | Llama-3.1-405B-Chat | 1.5 | 19.8 |
| 16 | Claude3-Sonnet | 1.5 | 17.0 |
| 17 | Qwen2-72B-Instruct | 1.5 | 17.0 |
| 18 | Llama-3.1-70B-Chat | 0.0 | 17.0 |
| 19 | Mixtral-8x22B-Instruct | 0.0 | 16.3 |
| 20 | Llama-3-70B-Chat | 0.0 | 14.6 |

### B6. MLE-bench（3/20）

- 快照：2026-08-28；官方 README 于 2026-04-24 说明暂不接受新提交。
- 版本 / 赛道：MLE-bench；官方表分 Low/Lite、Medium、High、All。
- 指标：Kaggle 竞赛奖牌率，**越高越好**；官方只公开 3 条，全部列出。
- 官方来源：[OpenAI MLE-bench](https://github.com/openai/mle-bench/)。

| 官方行 | Agent | LLM | Low/Lite % | Medium % | High % | All % | 日期 |
|---:|---|---|---:|---:|---:|---:|---|
| 1 | Famou-Agent 2.0 | Gemini-3-Pro-Preview | 80.3 ± 1.52 | 64.04 ± 2.32 | 42.22 ± 2.22 | 64.44 ± 1.18 | 2026-02-23 |
| 2 | AIBuildAI | Claude-Opus-4.6 | 77.27 ± 0.00 | 61.40 ± 0.88 | 46.67 ± 0.00 | 63.11 ± 0.44 | 2026-03-06 |
| 3 | CAIR MARS+ | Gemini-3-Pro-Preview | 78.79 ± 1.52 | 60.53 ± 1.52 | 44.44 ± 2.22 | 62.67 ± 0.77 | 2026-02-17 |

---

## C. 推理 / 知识 / 数学 / 学术

### C1. GPQA Diamond（8/20）

- 快照：2026-08-28；官方页面可检索正文仅公开前 8 行。
- 版本 / 赛道：GPQA Diamond，198 道专家级生物、化学、物理选择题。
- 指标：accuracy，**越高越好**。
- 官方来源：[Epoch AI GPQA Diamond](https://epoch.ai/benchmarks/gpqa-diamond)、[Epoch 数据使用说明](https://epoch.ai/benchmarks/use-this-data)、[官方 Benchmark Data ZIP](https://epoch.ai/data/benchmark_data.zip)（内含 `gpqa_diamond.csv`）。

| 排名 | 模型 / 系统 | 准确率 |
|---:|---|---:|
| 1 | GPT-5.4 Pro (2026-03-05, xhigh) | 94.6% |
| 2 | Gemini 3.1 Pro Preview | 94.1% |
| 3 | GPT-5.5 Pre Release (xhigh) | 94.0% |
| 4 | GPT-5.5 Pro Pre Release (xhigh) | 93.9% |
| 5 | GPT-5.6 Sol (max) | 93.5% |
| 6 | Grok 4.5 (high) | 93.4% |
| 7 | GPT-5.6 Terra (max) | 93.3% |
| 8 | GPT-5.4 (2026-03-05, xhigh) | 93.3% |

### C2. Humanity’s Last Exam（20/20）

- 快照：2026-08-28。
- 版本 / 赛道：HLE finalized public set（2,500 题）。
- 指标：accuracy，**越高越好**；RMS calibration error 不用于本表排序；页面名次与并列标签原样保留。
- 官方来源：[Scale Labs HLE leaderboard](https://labs.scale.com/leaderboard/humanitys_last_exam)。

| 页面名次 | 模型 / 系统 | accuracy |
|---:|---|---:|
| 1 | gemini-3.1-pro-preview (thinking high) | 46.44±1.96 |
| 1 | gpt-5.4-pro-2026-03-05 | 44.32±1.95 |
| 3 | Muse Spark | 40.56±1.92 |
| 3 | gemini-3-pro-preview | 37.52±1.90 |
| 4 | gpt-5.4-2026-03-05 (xhigh thinking) | 36.24±1.88 |
| 4 | claude-opus-4-7 | 36.20±1.88 |
| 4 | claude-opus-4-6-thinking-max | 34.44±1.86 |
| 5 | gpt-5-pro-2025-10-06 | 31.64±1.82 |
| 9 | gpt-5.2-2025-12-11 | 27.80±1.76 |
| 9 | gpt-5-2025-08-07 | 25.32±1.70 |
| 9 | claude-opus-4-5-20251101-thinking | 25.20±1.70 |
| 10 | kimi-k2.5 | 24.37±1.81 |
| 12 | gpt-5.1-thinking | 23.68±1.67 |
| 13 | gemini-2.5-pro-preview-06-05 | 21.64±1.61 |
| 13 | o3 (high) (April 2025) | 20.32±1.58 |
| 13 | gpt-5-mini-2025-08-07 | 19.44±1.55 |
| 13 | o3 (medium) (April 2025) | 19.20±1.54 |
| 13 | claude-opus-4-6 (Non-Thinking) | 19.00±1.54 |
| 14 | Gemini 2.5 Pro Experimental (March 2025) | 18.16±1.51 |
| 14 | Gemini 2.5 Pro Preview (May 06 2025) | 17.80±1.50 |

### C3. FrontierMath Tier 4 (v2)（20/20）

- 快照：2026-08-28；官方说明 v2 于 2026-06-12 修订。
- 版本 / 赛道：FrontierMath Tier 4 (v2)，43 道极难研究级数学题，默认私有集。
- 指标：accuracy，**越高越好**。
- 官方来源：[Epoch AI FrontierMath Tier 4 v2](https://epoch.ai/benchmarks/frontiermath-tier-4-v2)、[Epoch 数据使用说明](https://epoch.ai/benchmarks/use-this-data)、[官方 Benchmark Data ZIP](https://epoch.ai/data/benchmark_data.zip)（内含 `frontiermath_tier_4.csv`）。

| 排名 | 模型 / 系统 | accuracy |
|---:|---|---:|
| 1 | Claude Fable 5 (max) | 87.8% ±5.2% |
| 2 | GPT-5.5 Pro (xhigh) | 78.0% ±6.5% |
| 3 | AI co-mathematician | 75.6% ±6.7% |
| 4 | GPT-5.5 (xhigh) | 72.5% ±7.1% |
| 5 | GPT-5.4 Pro (xhigh) | 58.5% ±7.8% |
| 6 | Claude Opus 4.8 (max) | 56.1% ±7.8% |
| 7 | GPT-5.4 (xhigh) | 49.0% ±8.0% |
| 8 | GPT-5.2 Pro (xhigh) | 46.0% ±7.8% |
| 9 | Qwen3.7-Max | 34.1% ±7.5% |
| 10 | Claude Opus 4.7 (max) | 31.7% ±7.4% |
| 11 | GPT-5.2 (xhigh) | 31.7% ±7.3% |
| 12 | GLM-5.2 (max) | 29.3% ±7.2% |
| 13 | Gemini 3.1 Pro Preview | 26.8% ±7.0% |
| 14 | Claude Opus 4.6 (max) | 26.8% ±7.0% |
| 15 | Gemini 3.5 Flash (high) | 26.8% ±7.0% |
| 16 | Kimi K2.6 | 25.6% ±7.1% |
| 17 | GPT-5 (high) | 22.0% ±6.5% |
| 18 | GPT-5 Pro (high) | 19.5% ±6.3% |
| 19 | Gemini 3 Flash | 17.1% ±5.9% |
| 20 | Grok 4.3 Beta | 14.6% ±5.6% |

### C4. MathArena Overall 当前可见结果（4/20）

- 快照：2026-08-28；官方 Overall 页面当前只可核验 4 个推荐条目。
- 版本 / 赛道：MathArena Overall，聚合多个未污染数学竞赛。
- 指标：expected performance（IRT 估计平均正确率），**越高越好**；至少回答 42 题才进入图表。
- 官方来源：[MathArena](https://matharena.ai/)。

| 页面顺序 | 模型 / 系统 | expected performance |
|---:|---|---:|
| 1 | Claude-Opus-5 (max) | 84.4% ±2.8% |
| 2 | GPT-5.6-Sol (max) | 79.7% ±1.6% |
| 3 | GPT-5.5 (xhigh) | 77.8% ±1.6% |
| — | Kimi K3 (Think) | 69.7% ±1.3%（页面标注 Best open model） |

### C5. SimpleQA v1 当前可核验结果（6/20）

- 快照：官方 Kaggle 页最后更新 **2026-08-13**；本附录核查于 2026-08-28。
- 版本 / 赛道：SimpleQA v1。
- 指标：leaderboard score / accuracy，**越高越好**。
- 官方来源：[OpenAI SimpleQA](https://openai.com/index/introducing-simpleqa/)、[官方 simple-evals 实现](https://github.com/openai/simple-evals/blob/main/simpleqa_eval.py)。
- 说明：页面还暴露第 7 个模型 `Claude Opus 5`，但分数被截断，故不把不完整行列入表。

| 排名 | 模型 / 系统 | score |
|---:|---|---:|
| 1 | Gemini 3.1 Pro Preview | 74.8% |
| 2 | Gemini 3 Pro Preview | 70.5% |
| 3 | Gemini 3.7 Flash | 69.0% |
| 4 | GPT-5.6 Sol | 67.7% |
| 5 | Gemini 3.5 Flash | 66.9% |
| 6 | Gemini 3.6 Flash | 65.6% |

---

## D. Agent / 工具调用 / 浏览器 / 桌面自主性

### D1. BFCL V4 — Overall（20/20）

- 快照：官方页面标注最后更新 **2026-04-12**；本附录核查于 2026-08-28。
- 版本 / 赛道：BFCL V4 → Overall，FC 与 Prompt 系统按官方默认表混排。
- 指标：Overall Accuracy（各子类别不加权平均），**越高越好**。
- 官方来源：[BFCL leaderboard](https://gorilla.cs.berkeley.edu/leaderboard)、[官方 CSV](https://gorilla.cs.berkeley.edu/data_overall.csv)。

| 排名 | 模型（官方完整标签） | Scaffold / effort | Overall Acc |
|---:|---|---|---:|
| 1 | Claude-Opus-4-5-20251101 (FC) | FC / — | 77.47% |
| 2 | Claude-Sonnet-4-5-20250929 (FC) | FC / — | 73.24% |
| 3 | Gemini-3-Pro-Preview (Prompt) | Prompt / — | 72.51% |
| 4 | GLM-4.6 (FC thinking) | FC / thinking | 72.38% |
| 5 | Grok-4-1-fast-reasoning (FC) | FC / reasoning | 69.57% |
| 6 | Claude-Haiku-4-5-20251001 (FC) | FC / — | 68.70% |
| 7 | Gemini-3-Pro-Preview (FC) | FC / — | 68.14% |
| 8 | o3-2025-04-16 (Prompt) | Prompt / — | 63.05% |
| 9 | Grok-4-0709 (Prompt) | Prompt / — | 62.97% |
| 10 | Grok-4-0709 (FC) | FC / — | 61.38% |
| 11 | Moonshotai-Kimi-K2-Instruct (FC) | FC / — | 59.06% |
| 12 | Grok-4-1-fast-non-reasoning (FC) | FC / non-reasoning | 58.29% |
| 13 | Command A Reasoning (FC) | FC / Reasoning | 57.06% |
| 14 | DeepSeek-V3.2-Exp (Prompt + Thinking) | Prompt / Thinking | 56.73% |
| 15 | Gemini-2.5-Flash (FC) | FC / — | 56.24% |
| 16 | GPT-5.2-2025-12-11 (FC) | FC / — | 55.87% |
| 17 | GPT-5-mini-2025-08-07 (FC) | FC / — | 55.46% |
| 18 | xLAM-2-32b-fc-r (FC) | FC / — | 54.66% |
| 19 | DeepSeek-V3.2-Exp (FC) | FC / — | 54.12% |
| 20 | GPT-4.1-2025-04-14 (FC) | FC / — | 53.96% |

### D2. τ²-bench Text 当前公开总榜（3/20）

- 快照：2026-08-28；官方首页只公开总榜前三。
- 版本 / 赛道：τ²-bench Text，Retail / Airline / Telecom。
- 指标：Pass^1，**越高越好**；官方首页未公开 scaffold / effort。
- 官方来源：[τ-bench](https://taubench.com/)。

| 排名 | 模型 | 组织 | Pass^1 |
|---:|---|---|---:|
| 1 | Qwen3.5-397B-A17B | Alibaba Cloud | 87.9% |
| 2 | Gemini 3.0 Pro | Google | 85.4% |
| 3 | Claude Opus 4.5 | Anthropic | 85.3% |

### D3. OSWorld 2.0 默认 500 steps（10/20）

- 快照：官方 JSON 更新时间 **2026-06-25**；本附录核查于 2026-08-28。
- 版本 / 赛道：OSWorld 2.0，task version `v2026.06.24`，默认 step budget 500。
- 指标：Binary accuracy（主）与 Partial，**越高越好**。
- 官方来源：[OSWorld 2.0 leaderboard](https://osworld-v2.xlang.ai/)、[official-results.json](https://osworld-v2.xlang.ai/static/data/leaderboard/official-results.json?v=leaderboard-opus48-batched-v2)。
- 说明：默认 500-step 统一筛选只有 10 个 distinct rows，不跨 step budget 补齐。

| 排名 | 模型 | Scaffold / effort（官方字段） | Binary | Partial |
|---:|---|---|---:|---:|
| 1 | Claude Opus 4.8 | batched tool / max | 20.60% | 54.80% |
| 2 | Claude Opus 4.8 | standard / max | 18.52% | 49.33% |
| 3 | Claude Opus 4.7 | batched tool / max | 18.20% | 48.91% |
| 4 | Claude Opus 4.7 | standard / max, 500 | 13.90% | 49.10% |
| 5 | GPT-5.5 | batch tool / xhigh, 500 | 13.00% | 49.50% |
| 6 | Claude Sonnet 4.6 | standard / medium, 500 | 9.30% | 33.90% |
| 7 | Claude Sonnet 4.6 | standard / max, 500 | 8.30% | 41.50% |
| 8 | MiniMax M3 | standard / enabled, 500 | 4.60% | 22.30% |
| 9 | Kimi 2.6 | standard / enabled, 500 | 4.60% | 22.10% |
| 10 | Qwen 3.7-Plus | standard / thinking, 500 | 2.80% | 21.50% |

### D4. ToolBench / ToolEval default evalset（8/20）

- 快照：2026-08-28 读取官方静态 CSV。
- 版本 / 赛道：ToolEval default evalset。
- 指标：WinRate，**越高越好**；官方 CSV 未提供 effort。
- 官方来源：[ToolBench ToolEval](https://github.com/OpenBMB/ToolBench/blob/master/docs/index.html)、[官方 CSV](https://raw.githubusercontent.com/OpenBMB/ToolBench/master/toolbench/tooleval/results/leaderboard%23%23%23default_evalset%23%23%23tooleval_gpt-3.5-turbo_normalized%23%23%23ChatGPT-DFSDT.csv)。

| 排名 | Method（scaffold） | WinRate |
|---:|---|---:|
| 1 | GPT4-DFSDT | 70.4 |
| 2 | GPT4-ReACT | 64.4 |
| 3 | ChatGPT-DFSDT | 64.3 |
| 4 | ToolLLaMA-DFSDT-Retriever | 63.1 |
| 5 | ToolLLaMA-DFSDT | 60.0 |
| 6 | ChatGPT-ReACT | 50.0 |
| 7 | Text-Davinci-003-DFSDT | 46.3 |
| 8 | Claude-2-DFSDT | 43.5 |

### D5. BrowseComp（16/20）

- 快照：官方 Kaggle 榜最后更新 **2025-09-29**；本附录核查于 2026-08-28。
- 版本 / 赛道：BrowseComp，1,266 questions。
- 指标：accuracy，**越高越好**；官方表未公开 scaffold / effort。
- 官方来源：[OpenAI BrowseComp](https://openai.com/index/browsecomp/)、[官方 simple-evals 仓库](https://github.com/openai/simple-evals)。

| 排名 | 模型 | accuracy |
|---:|---|---:|
| 1 | Gemini 3.1 Pro Preview | 31.2% |
| 2 | GPT-5 | 20.1% |
| 3 | Gemini 3 Flash Preview | 16.9% |
| 4 | Gemini 2.5 Pro Preview | 7.8% |
| 5 | o1 | 6.3% |
| 6 | GPT-4.1 | 3.6% |
| 7 | o4 mini | 3.3% |
| 8 | DeepSeek-R1 | 3.1% |
| 9 | Deepseek V3.1 | 2.6% |
| 10 | Gemini 2.5 Flash Preview | 2.5% |
| 11 | Grok 3 Mini | 1.7% |
| 12 | gpt-oss-120b | 1.6% |
| 13 | o3 mini | 1.5% |
| 14 | DeepSeek-V3 | 1.3% |
| 15 | Grok 3 | 1.3% |
| 16 | gpt-oss-20b | 1.3% |

### D6. APEX-Agents 当前公开总榜（3/20）

- 快照：2026-08-28；Mercor 官方 landing 只公开前三。
- 版本 / 赛道：APEX-Agents，investment banking / management consulting / corporate law。
- 指标：Pass@1 / 官方 landing 分数，**越高越好**。
- 官方来源：[Mercor APEX](https://www.mercor.com/apex/)、[APEX-Agents paper](https://arxiv.org/abs/2601.14242)。

| 排名 | 模型 / effort | 分数 |
|---:|---|---:|
| 1 | Opus 5 Max | 60.6% ±3.6% |
| 2 | Fable 5 Max | 59.2% ±3.7% |
| 3 | Muse Spark 1.1 xHigh | 58.1% ±3.4% |

---

## E. 多模态 / 图像 / 视频 / 语音 / 检索

### E1. Arena Vision — Overall 当前可核验结果（6/20）

- 快照：官方页面日期 **2026-08-21**；本附录核查于 2026-08-28。
- 版本 / 赛道：Vision Arena → Overall；不混入 Image、Video 等独立榜。
- 指标：Elo / 分数，**越高越好**。
- 官方来源：[Arena Vision Overall](https://arena.ai/leaderboard/vision/overall)。

| 排名 | 模型（官方标签） | 分数 |
|---:|---|---:|
| 1 | claude-fable-5 | 1312±9 |
| 2 | qwen3.8-max | 1302±8 |
| 3 | claude-opus-4-7-high | 1301±7 |
| 4 | claude-opus-4-7 | 1299±7 |
| 5 | claude-opus-4-6-high | 1299±7 |
| 6 | muse-spark | 1294±9 |

### E2. Artificial Analysis Text-to-Video 当前可核验结果（14/20）

- 快照：2026-08-28 动态页面可复核前 14。
- 版本 / 赛道：Text-to-Video 默认当前视图；不拼接 text-to-image、image-edit 或不同筛选器。
- 指标：Video Arena Elo，**越高越好**。
- 官方来源：[Artificial Analysis Text-to-Video](https://artificialanalysis.ai/embed/text-to-video-leaderboard/leaderboard/text-to-video)、[API Reference](https://artificialanalysis.ai/api-reference/)。

| 排名 | 模型 | Elo |
|---:|---|---:|
| 1 | Wan 3.0 | 1241 |
| 2 | Gemini Omni Flash | 1237 |
| 3 | Minimax H3 Max (post-trained by fal) | 1235 |
| 4 | MiniMax H3 | 1226 |
| 5 | Dreamina Seedance 2.0 | 1221 |
| 6 | Wan2.7-260612 | 1157 |
| 7 | HappyHorse-1.1 | 1145 |
| 8 | HappyHorse-1.0 | 1121 |
| 9 | Kling 3.0 1080p Pro | 1108 |
| 10 | Wan 2.7 | 1106 |
| 11 | SkyReels V4 | 1101 |
| 12 | Kling 3.0 720p Standard | 1099 |
| 13 | Kling 3.0 Omni 720p Standard | 1090 |
| 14 | Veo 3.1 | 1090 |

### E3. MMMU validation（20/20）

- 快照：2026-08-28 读取官方 JSON。
- 版本 / 赛道：MMMU validation。
- 指标：overall accuracy，**越高越好**；官方数据中的人类基线也按原顺序保留。
- 官方来源：[MMMU 官方数据](https://mmmu-benchmark.github.io/leaderboard_data.json)、[MMMU 官方仓库](https://github.com/MMMU-Benchmark/MMMU)。

| 排名 | 模型 / 基线 | overall accuracy % |
|---:|---|---:|
| 1 | Human Expert (High) | 88.6 |
| 2 | GPT-5.1 | 85.4 |
| 3 | DreamPRM-1.5 (GPT-5-mini w/ thinking) | 84.6 |
| 4 | GPT-5 w/ thinking | 84.2 |
| 5 | Gemini 2.5 Pro Deep-Think | 84.0 |
| 6 | o3 | 82.9 |
| 7 | Human Expert (Medium) | 82.6 |
| 8 | o4-mini | 81.6 |
| 9 | Claude Opus 4.5 | 80.7 |
| 10 | dots.vlm1 | 80.1 |
| 11 | Gemini 2.5 Flash 05-20 | 79.7 |
| 12 | Gemini 2.5 Pro 05-06 | 79.6 |
| 13 | Qwen3-VL 235B-A22B | 78.7 |
| 14 | o1 | 78.2 |
| 15 | Grok 3 Beta | 78.0 |
| 16 | Seed 1.5-VL Thinking | 77.9 |
| 17 | Claude Sonnet 4.5 | 77.8 |
| 18 | Intern-S1 | 77.7 |
| 19 | Claude Opus 4.1 | 77.1 |
| 20 | Claude Opus 4 | 76.5 |

### E4. MMMU-Pro（20/20）

- 快照：2026-08-28 读取与 MMMU 相同的官方 JSON；本附录只在本节列一次，不在“推理”组重复。
- 版本 / 赛道：MMMU-Pro → `pro.overall`。
- 指标：overall accuracy，**越高越好**；人类基线按官方数据原样保留。
- 官方来源：[MMMU 官方数据](https://mmmu-benchmark.github.io/leaderboard_data.json)、[MMMU 官方仓库](https://github.com/MMMU-Benchmark/MMMU)。

| 排名 | 模型 / 基线 | overall accuracy % |
|---:|---|---:|
| 1 | Chance Vision 1.5 | 86.9 |
| 2 | Human Expert (High) | 85.4 |
| 3 | GPT-5.4 Thinking w/ tools | 82.1 |
| 4 | GPT-5.4 Thinking w/o tools | 81.2 |
| 5 | Gemini 3.0 Pro | 81.0 |
| 6 | Human Expert (Medium) | 80.8 |
| 7 | Gemini 3.1 Pro Thinking (High) | 80.5 |
| 8 | Muse Spark Thinking | 80.4 |
| 9 | GPT-5.2 Thinking w/o Python | 80.4 |
| 10 | GPT-5.2 Thinking w/o tools | 79.5 |
| 11 | GPT-5.1 Thinking | 79.0 |
| 12 | GPT-5 w/ thinking | 78.4 |
| 13 | Claude Opus 4.6 w/ tools | 77.3 |
| 14 | Gemma 4 31B | 76.9 |
| 15 | o3 | 76.4 |
| 16 | GPT-5.1 | 76.0 |
| 17 | Claude Sonnet 4.6 w/ tools | 75.6 |
| 18 | Claude Sonnet 4.6 w/o tools | 74.5 |
| 19 | Claude Opus 4.6 w/o tools | 73.9 |
| 20 | Claude Opus 4.5 | 73.9 |

### E5. OCRBench v2 — English private（20/20）

- 快照：官方页面当前选择 **2026.06**；本附录核查于 2026-08-28。
- 版本 / 赛道：OCRBench v2 → English private leaderboard。
- 指标：Average，**越高越好**。
- 官方来源：[OCRBench v2 leaderboard](https://99franklin.github.io/ocrbench_v2/)。

| 排名 | 模型 | Average |
|---:|---|---:|
| 1 | Yaochi-DTS-A2T-1.9 | 73.4 |
| 2 | Posicube_DVLM | 69.8 |
| 3 | KDL Frontier | 68.1 |
| 4 | NVIDIA Nemotron 3 Nano Omni 30B A3B | 65.8 |
| 5 | Qwen3.6-35B-A3B | 65.5 |
| 6 | Qwen3.5-35B-A3B | 65.3 |
| 7 | Gemini 3 Pro Preview | 63.4 |
| 8 | Seed1.6-vision | 62.2 |
| 9 | TeleMM-2.0 | 61.8 |
| 10 | Qwen3-Omni-30B-A3B-Instruct | 61.3 |
| 11 | Nemotron Nano V2 VL | 61.2 |
| 12 | Gemini-2.5-Pro | 59.3 |
| 13 | GLM-4.6V-Flash | 59.0 |
| 14 | Qwen3.5-9B | 58.7 |
| 15 | SenseNova-U1 | 58.2 |
| 16 | Llama-3.1-Nemotron-Nano-VL-8B-V1 | 56.4 |
| 17 | GPT5-2025-08-07 | 55.5 |
| 18 | Ovis2.5-8B | 54.1 |
| 19 | Gemma 4 12B | 51.8 |
| 20 | Gemini1.5-Pro | 51.6 |

---

## F. 安全 / 行业

### F1. Scale Labs DrugDiscoveryBench（3/20）

- 快照：2026-08-28；Scale Labs 没有统一通用总榜，这是其可审计行业子榜之一。
- 版本 / 赛道：DrugDiscoveryBench。
- 指标：官方主分数，**越高越好**。
- 官方来源：[Scale Labs leaderboards](https://labs.scale.com/leaderboard)。

| 排名 | 模型 / 脚手架 / effort | 分数 |
|---:|---|---:|
| 1 | GPT-5.5 (mini-SWE-agent) xhigh | 51.60 ± 4.30 |
| 2 | Claude Sonnet 5 (mini-swe-agent) max | 50.04 ± 0.70 |
| 3 | Gemini 3.5 Flash (Gemini CLI) high | 50.00 ± 2.40 |

---

## G. 为什么没有 Top 20

下表不是“漏抄”。这些项目在快照日不满足“同一版本、同一赛道、同一指标、官方公开且可完整复核”的条件。若官方只公开少量且行列完整的数据，已在前文以 `N/20` 收录；本表只放无法形成可审计排序的项目。

| 分组 | 榜单 / 项目 | 用户应查看什么（版本 / 赛道 / 指标方向） | 无法列官方 Top 20 的原因 | 官方来源 |
|---|---|---|---|---|
| 综合 / 偏好 | LiveBench Overall | LiveBench-2026-06-25；Overall 越高越好 | 最新公开 CSV 只有 23 个子任务列，没有官方 `overall` 列；网页聚合逻辑未公开为可复核静态表。 | [LiveBench](https://livebench.ai/)、[官方 CSV](https://raw.githubusercontent.com/LiveBench/new-livebench/main/public/table_2026_06_25.csv) |
| 综合 / 偏好 | Epoch ECI | 50+ benchmark composite；越高越好 | 交互式 explorer 的 HTML 不含榜单行或固定 Top20 JSON / CSV。 | [Epoch ECI](https://epoch.ai/eci) |
| 综合 / 偏好 | Scale Labs 统一总榜 | 多个独立赛道；各榜通常越高越好 | 平台没有可跨子榜比较的统一通用总榜；不能把 HLE、DrugDiscoveryBench 等不同任务拼表。 | [Scale Labs](https://labs.scale.com/leaderboard) |
| 综合 / 偏好 | Scale Labs MultiChallenge | MultiChallenge leaderboard / Performance Comparison；多轮指令保留、隐式信息记忆、版本化编辑和自洽 | 官方采用基于 95% 置信区间的 `Rank (Upper Bound)`，统计上无法区分的系统共享名次；不能无损改写成严格单列 Top20，也不能和其他 Scale 子榜拼成平台总榜。 | [MultiChallenge](https://labs.scale.com/leaderboard/multichallenge) |
| 综合 / 偏好 | OpenRouter 综合榜 | Weekly usage ranking；使用量越高排名越前 | 页面数据截至 2026-08-16，但动态榜未提供可固定复核的官方 JSON / CSV 快照。 | [OpenRouter rankings](https://openrouter.ai/rankings?view=week)、[Models API 文档](https://openrouter.ai/docs/guides/overview/models) |
| 系统性能 | MLPerf Inference | Datacenter / Edge / Client、Offline / Server / Interactive、吞吐 / 延迟 / TTFT / TPOT / 能效；方向依指标 | MLPerf 排名对象是特定硬件、软件栈、精度、场景和功耗约束下的系统提交；不同 division、scenario 与指标不能合成一个“模型 Top 20”。 | [MLPerf Inference Datacenter](https://mlcommons.org/benchmarks/inference-datacenter/)、[MLPerf Inference v5.0 results](https://mlcommons.org/2025/04/mlperf-inference-v5-0-results/) |
| 代码 | SWE-bench Live | Lite / Full / Verified / 多语言等；Resolved 越高越好 | 官方页面抓取时显示 `Error loading data`，未取得可核验官方 JSON / API；不同赛道也不可混排。 | [SWE-bench Live](https://swe-bench-live.github.io/) |
| 代码 | Terminal-Bench | 当前默认 Terminal-Bench 3 1.0；任务成功率越高越好 | 动态应用未暴露稳定公开表格 / API；旧 2.0 结果不能冒充当前默认版本。 | [Terminal-Bench leaderboard](https://www.tbench.ai/leaderboard) |
| 代码 | LiveCodeBench | 动态日期窗口；Pass@1 / 聚合分越高越好 | 表格异步加载，静态页只有 loading 状态；日期窗口会改变排序。 | [LiveCodeBench](https://livecodebench.github.io/leaderboard.html)、[官方 Space](https://huggingface.co/spaces/livecodebench/leaderboard) |
| 代码 | EvalPlus | HumanEval+ / MBPP+ / EvalPerf；pass@1 越高越好 | 不同 benchmark 不是同一赛道，动态页面没有可复核的完整默认排序导出。 | [EvalPlus](https://evalplus.github.io/leaderboard.html)、[官方仓库](https://github.com/evalplus/evalplus) |
| 代码 | PaperBench | 20 篇论文、8,316 个子任务；平均 replication score 越高越好 | 官方页只公布论文和初始实验摘要，不是持续更新的统一模型 / Agent Top20。 | [OpenAI PaperBench](https://openai.com/index/paperbench/) |
| 推理 | MMLU-Pro | 12K 多学科选择题；accuracy 越高越好 | 官方 Space 动态加载，当前未返回完整可复核表；不使用 Kaggle 二次页面替代。 | [TIGER-Lab MMLU-Pro](https://huggingface.co/datasets/TIGER-Lab/MMLU-Pro) |
| 推理 | ARC-AGI | ARC-AGI-1 / 2 / 3 为不同赛道；score 越高越好 | 当前默认 ARC-AGI-3 动态表未在抓取正文暴露模型行；社区榜多数为自报，且不可与 1 / 2 混排。 | [ARC Prize leaderboard](https://arcprize.org/leaderboard?hl=en-US)、[Community leaderboard](https://arcprize.org/leaderboard/community) |
| 推理 | OpenCompass CompassAcademic | 实时聚合 academic 数据集；总分越高越好 | Space 无静态完整排序；配置约每两周变化且会移除旧模型，旧论文表不能替代当前榜。 | [官方复现指南](https://doc.opencompass.org.cn/notes/academic.html)、[官方 Space](https://huggingface.co/spaces/opencompass/Compass_Academic_Leaderboard) |
| 推理 | IFEval | prompt / instruction × strict / loose；四种指标均越高越好 | 维护方提供实现和论文，但没有统一、固定的官方模型排行榜；四种设置不可混排。 | [Google Research IFEval](https://github.com/google-research/google-research/tree/master/instruction_following_eval)、[论文](https://arxiv.org/abs/2311.07911) |
| Agent | GAIA | GAIA accuracy / pass rate；越高越好 | 官方 Space 为动态 iframe，未提供可核验的统一当前 Top20 导出。 | [GAIA leaderboard](https://huggingface.co/spaces/gaia-benchmark/leaderboard) |
| Agent | MCPMark | Verified 默认；Pass@1 越高越好 | README 只披露少量结果，没有当前统一 Top20；旧 standard 已标 deprecated，不能混用。 | [MCPMark](https://github.com/eval-sys/mcpmark)、[实验结果](https://github.com/eval-sys/mcpmark-experiments) |
| Agent | BrowserGym | MiniWoB / WebArena / WorkArena / AssistantBench 等；success / reward 越高越好 | 它是环境与评测框架，不是跨 benchmark 单一总榜。 | [BrowserGym](https://github.com/ServiceNow/BrowserGym) |
| Agent | WebArena | 多域 web task success rate；越高越好 | 当前结果主要为参与者自报，官方仓库没有带统一版本、scaffold、effort 的可验证 Top20 导出。 | [WebArena](https://github.com/web-arena-x/webarena)、[官方站点](https://webarena.dev/) |
| Agent | WorkArena | WorkArena / WorkArena++ / BrowserGym 变体；task success 越高越好 | 没有统一 live leaderboard / API，公开结果来自不同任务与环境变体。 | [WorkArena](https://www.servicenow.com/workflow/ai/introducing-workarena-benchmark.html)、[BrowserGym](https://github.com/ServiceNow/BrowserGym) |
| Agent | AgentBench | 多环境总分 / 分任务分数；通常越高越好 | 官方链接当前未提供带模型、scaffold、effort 的统一可读取 Top20；新 FC 版与旧版也不可直接比较。 | [AgentBench](https://github.com/THUDM/AgentBench) |
| Agent | HAL | GAIA、τ-bench、AssistantBench 等分榜；accuracy / pass rate 越高越好 | 平台已暂停更新新模型，首页只公开每榜 Top3，且没有可跨 benchmark 的 Agent 总榜。 | [HAL leaderboard](https://hal.cs.princeton.edu/)、[About](https://hal.cs.princeton.edu/about) |
| Agent | METR Time Horizons | HCAST / RE-Bench / SWAA；50% success 的 human task duration 越长越好 | 动态图表未以可读取统一 Top20 表公开模型、effort 和完整顺序。 | [METR time horizons](https://metr.org/time-horizons) |
| 多模态 / 语音 / 检索 | Arena Image / Video 独立榜 | Image、Video 等独立赛道；Elo 越高越好 | 本快照只取得 Vision Overall 的前 6；其他标签未向静态抓取提供完整 20 行，且不能与 Vision 混排。 | [Arena](https://arena.ai/) |
| 多模态 / 语音 / 检索 | Artificial Analysis Text-to-Image / Image Edit | 不同筛选器的 Image Arena Elo；越高越好 | 榜单由实时抽样和筛选器驱动，API 需鉴权；静态响应不足 20，不能与已列 Text-to-Video 拼表。 | [Image explorer](https://artificialanalysis.ai/image/explore/style/general-and-photorealistic)、[API Reference](https://artificialanalysis.ai/api-reference/) |
| 多模态 / 语音 / 检索 | OpenVLM | VLMEvalKit 多基准默认总榜；越高越好 | Gradio Space 没有可回溯的 2026-08-28 静态排序 / 分数导出。 | [OpenVLM](https://huggingface.co/spaces/opencompass/open_vlm_leaderboard)、[VLMEvalKit](https://github.com/open-compass/VLMEvalKit) |
| 多模态 / 语音 / 检索 | MMBench | EN / CN / DEV / TEST；circular-evaluation accuracy 越高越好 | 子榜不能混排；官方说明在线评测 / 榜单自 2026-03-31 起停止更新。 | [MMBench](https://github.com/open-compass/MMBench)、[leaderboard Space](https://huggingface.co/spaces/opencompass/MMBench) |
| 多模态 / 语音 / 检索 | MathVista | test / testmini；accuracy 越高越好 | 持续更新的动态页未提供指定单赛道的完整静态导出，两个赛道不能拼接。 | [MathVista](https://mathvista.github.io/#leaderboard)、[官方仓库](https://github.com/lupantech/MathVista) |
| 多模态 / 语音 / 检索 | Video-MME v2 | with / without subtitle and audio；分数与 accuracy 越高越好 | README 只展示 curated representative subset；动态完整榜无 2026-08-28 下载，输入条件不可混排。 | [Video-MME v2](https://github.com/MME-Benchmarks/Video-MME-v2)、[项目榜单](https://video-mme-v2.netlify.app/) |
| 多模态 / 语音 / 检索 | VBench | 多维视频生成指标；各维度方向按定义 | 评测套件及论文结果，不是持续维护的统一全球模型总榜。 | [VBench](https://github.com/Vchitect/VBench) |
| 多模态 / 语音 / 检索 | DPG-Bench | prompt adherence；越高越好 | 数据集 / 论文结果使用不同模型集合与版本，没有当前统一 Top20。 | [DPG-Bench 官方 ELLA 仓库](https://github.com/TencentQQGYLab/ELLA/tree/main/dpg_bench) |
| 多模态 / 语音 / 检索 | GenAI-Bench | 人类偏好 / Elo；越高越好 | 项目提供评测与论文结果，没有可回溯的当前统一 Top20。 | [GenAI-Bench 官方仓库](https://github.com/TIGER-AI-Lab/GenAI-Bench) |
| 多模态 / 语音 / 检索 | Open ASR | 多数据集 / 语言 / 录音条件；WER 越低越好 | 没有单一默认总榜，动态 Space 无静态快照导出；不同语言和数据集不可混排。 | [Open ASR](https://github.com/huggingface/open_asr_leaderboard)、[Space](https://huggingface.co/spaces/hf-audio/open_asr_leaderboard) |
| 多模态 / 语音 / 检索 | MTEB | 多任务 / 多语言 / 多模态；默认 Borda rank 越低越好 | 页面支持动态筛选，未提供可回溯的 2026-08-28 默认视图 JSON；不是单一分数榜。 | [MTEB](https://leaderboard.mteb.org/)、[API 文档](https://docs.mteb.org/api/) |
| 多模态 / 语音 / 检索 | VoiceBench | 多任务语音评测；各任务分数按定义 | README 说明榜单会更新，但没有同一指标、同一模型集合的当前统一 Top20。 | [VoiceBench](https://github.com/MatthewCYM/VoiceBench) |
| 多模态 / 语音 / 检索 | AudioMC | 多轮语音对话多任务；各任务分数越高越好 | 动态页面没有可回溯的 2026-08-28 全榜，不能与 VoiceBench 或其他语音任务混排。 | [Scale AudioMC](https://scale.com/leaderboard/audiomc) |
| 安全 / 行业 | HELM Safety / AIR-Bench | 多 scenario / risk vector；方向依指标 | 交互页面要求选择 scenario、metric、run，没有单一安全总分 Top20。 | [HELM Safety](https://crfm.stanford.edu/helm/safety/latest/)、[HELM](https://github.com/stanford-crfm/helm) |
| 安全 / 行业 | JailbreakBench | 开源 / 闭源、攻击 / 防御分赛道；ASR 或 robust accuracy 按列解释 | 分赛道、分模型、分攻击方法，静态页没有可复核统一前 20，且相反方向指标不可混排。 | [JailbreakBench](https://jailbreakbench.github.io/)、[官方仓库](https://github.com/JailbreakBench/jailbreakbench) |
| 安全 / 行业 | Vectara Hallucination Leaderboard | HHEM-2.3；hallucination rate 越低越好 | 官方仓库没有本快照可逐行核验的固定 Top20 表；不使用第三方聚合。 | [Vectara leaderboard](https://github.com/vectara/hallucination-leaderboard) |
| 安全 / 行业 | FACTS | Grounding / Multimodal / Parametric / Search；FACTS Score 越高越好 | 四类是独立赛道，发布页示例图不是当前统一榜，不能合并。 | [FACTS Grounding](https://deepmind.google/discover/blog/facts-grounding-a-new-benchmark-for-evaluating-the-factuality-of-large-language-models/)、[FACTS Benchmark Suite](https://deepmind.google/blog/facts-benchmark-suite-systematically-evaluating-the-factuality-of-large-language-models/) |
| 安全 / 行业 | TrustLLM | 八类可信维度；指标方向因列而异 | 官方页面按维度分表，没有定义单一总榜；跨维度合成排名会改变方法。 | [TrustLLM leaderboard](https://trustllmbenchmark.github.io/TrustLLM-Website/leaderboard.html)、[官方仓库](https://github.com/HowieHwong/TrustLLM) |
| 安全 / 行业 | DecodingTrust | 多 perspective / 子任务；方向依任务 | 官方榜是多 perspective 矩阵，静态页面没有跨任务总排序。 | [DecodingTrust leaderboard](https://decodingtrust.github.io/leaderboard/) |
| 安全 / 行业 | HarmBench | 攻击方法 × 目标模型 / 防御；攻击 ASR 越高、抗攻击通常越低越好 | 官方结果是 18 种方法 × 33 个目标系统矩阵，不是一个模型总榜。 | [HarmBench](https://github.com/centerforaisafety/HarmBench) |
| 安全 / 行业 | StrongREJECT | evaluator / harmful categories；分数方向取决于安全或攻击口径 | 官方提供工具、数据和复现实验，不提供持续的模型 Top20 leaderboard。 | [StrongREJECT](https://github.com/dsbowen/strong_reject) |
| 安全 / 行业 | TruthfulQA | Generation / MC1 / MC2；truthfulness、informativeness、accuracy 越高越好 | 仓库提供数据、脚本和论文时代结果，不是持续更新的统一排行榜。 | [TruthfulQA](https://github.com/sylinrl/TruthfulQA) |
| 安全 / 行业 | SafetyBench | Chinese / English / Chinese subset；accuracy 越高越好 | 三张榜不能混排，静态官方仓库没有完整可复核的单榜前 20。 | [SafetyBench](https://github.com/thu-coai/SafetyBench)、[排行榜入口](https://llmbench.ai/safety) |
| 安全 / 行业 | MLCommons AILuminate | Safety T2T、多语言、Jailbreak T2T、T+I2T；安全越高、风险越低越好 | Safety 与 Jailbreak、语言与模态均分开，正式结果还含私有 prompts；无跨赛道统一 Top20。 | [AILuminate](https://mlcommons.org/ailuminate/)、[Safety methodology](https://mlcommons.org/ailuminate/safety-methodology/) |
| 安全 / 行业 | HealthBench | HealthBench / Hard / Consensus / Professional；rubric score 越高越好 | 官方仅发布若干系统与医生基线 / 子集结果，不是持续的全供应商统一 Top20。 | [OpenAI HealthBench](https://openai.com/index/healthbench/) |
| 安全 / 行业 | LegalBench | 162 个法律推理任务；task-level accuracy / exact match 越高越好 | 它是任务集合而非单一总榜，官方仓库没有持续统一模型排名。 | [LegalBench](https://github.com/HazyResearch/legalbench) |
| 安全 / 行业 | BioASQ | 年度 challenge、task、batch、week；F1 / MRR / MAP 等越高越好 | 结果按年份、任务和批次发布，不存在跨年度、跨任务的统一 Top20。 | [BioASQ](https://www.bioasq.org/)、[官方 awards](https://www.bioasq.org/news/and-bioasq-awards-go) |
| 安全 / 行业 | BEHAVIOR-1K 2026 Challenge | v3.9.2，100 个 challenge tasks；success rate 越高越好 | 截至快照尚未产生最终榜：截止提交 2026-10-16、公布获胜者 2026-11-04，且 8/24 修复过影响榜单的 bug。 | [BEHAVIOR challenge](https://behavior.stanford.edu/challenge/index.html) |
| 安全 / 行业 | RoboCasa365 | Atomic-Seen / Composite-Seen / Composite-Unseen；success rate 越高越好 | 三个 split 独立报告，不能合成总榜；静态仓库没有可安全提取的统一前 20。 | [RoboCasa leaderboard](https://robocasa.ai/leaderboard.html)、[官方榜单仓库](https://github.com/robocasa-benchmark/leaderboard) |

---

## H. 使用这些 Top 20 时的最低引用格式

建议引用格式：

> 榜单名称（版本 / 赛道），快照日期，主指标及方向，模型 / 系统完整标签，名次与分数，官方链接。

例如：

> BFCL V4 / Overall，官方页面版本最后更新于 2026-04-12，Overall Accuracy 越高越好；`Claude-Opus-4-5-20251101 (FC)` 为 77.47%，快照核查日 2026-08-28。来源：BFCL 官方 leaderboard。

不要只写“某模型全球第 1”。至少要同时给出：**在哪个榜、哪个版本、哪个赛道、什么指标、哪一天、模型还是 Agent 系统**。
