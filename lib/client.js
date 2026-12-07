window.__ModuleLoader__.load({
	id: "@chixiaoming/dsh-plugin-finder",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		// src/client/catalog.ts
		const EMBEDDED_CATALOG = [
			{
				"name": "billion-context",
				"titleZh": "Billion Context 上下文压缩",
				"titleEn": "Billion Context",
				"descZh": "压缩会话上下文，保留后续工作需要的历史信息。",
				"descEn": "Compress conversation context while retaining history for subsequent work.",
				"keywords": [
					"context",
					"compression",
					"proxy",
					"acp",
					"ai",
					"agent",
					"claude-code",
					"cursor"
				],
				"stars": 8850,
				"downloads": 547867,
				"publishedAt": 1795960362,
				"version": "0.1.218",
				"repo": "https://github.com/ranxianglei/billion-context",
				"homepage": "https://github.com/ranxianglei/billion-context#readme",
				"category": "memory",
				"spec": "billion-context@0.1.218"
			},
			{
				"name": "dsh-mobile-plugin",
				"titleZh": "AI-HUB 移动端插件",
				"titleEn": "AI-HUB Mobile Plugin",
				"descZh": "通过 AI-HUB 手机 App，以局域网配对或配置的中转连接 DSH 会话、文件与审批，包含永久清理已归档会话的工具。DSH Web 应保持回环监听；直接绑定私网时会信任同网直连",
				"descEn": "Access DSH sessions, files and approvals from the AI-HUB mobile app through paired LAN acc",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"deepseek-harness-plugin",
					"cordis-plugin",
					"plugin",
					"mobile",
					"remote-control"
				],
				"stars": 525,
				"downloads": 314648,
				"publishedAt": 1796120056,
				"version": "0.5.152",
				"repo": "https://github.com/WNLUO/dsh-mobile-plugin",
				"homepage": "https://dpharness.com/plugin/WNLUO/dsh-mobile-plugin",
				"category": "integrations",
				"spec": "dsh-mobile-plugin@0.5.152"
			},
			{
				"name": "dshmarket",
				"titleZh": "DSH Market",
				"titleEn": "DSH Market",
				"descZh": "在 DSH 内浏览社区插件，并通过可视化市场管理安装。",
				"descEn": "Browse community plugins and manage installations from a visual market inside DSH.",
				"keywords": [
					"deepseek",
					"harness",
					"dsh",
					"dsh-plugin",
					"marketplace",
					"market",
					"plugin-manager",
					"可视化插件市场"
				],
				"stars": 13955,
				"downloads": 245880,
				"publishedAt": 1796143922,
				"version": "1.85.2",
				"repo": "https://github.com/dsh-market/dsh-market",
				"homepage": "https://dshmarket.com",
				"category": "tools",
				"spec": "dshmarket@1.85.2"
			},
			{
				"name": "dsh-remote",
				"titleZh": "远程工作区",
				"titleEn": "Remote Workspace",
				"descZh": "连接 SSH 远程工作区，使用文件操作、镜像同步、部署与端口转发。",
				"descEn": "Connect remote SSH workspaces with file operations, mirror sync, deployment and port forwa",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"sandbox",
					"terminal",
					"dsh-plugin",
					"remote",
					"ssh",
					"tunnel"
				],
				"stars": 379,
				"downloads": 148499,
				"publishedAt": 1796059488,
				"version": "1.6.5",
				"repo": "https://github.com/flymysql/dsh-remote",
				"homepage": "https://flymysql.github.io/dsh-remote/",
				"category": "tools",
				"spec": "dsh-remote@1.6.5"
			},
			{
				"name": "@michengai/dsh-codex-ui",
				"titleZh": "DSH Codex UI",
				"titleEn": "DSH Codex UI",
				"descZh": "为 DSH Web 提供 Codex 风格的侧栏、工作区会话树、全局搜索和轮次导航，支持浅色和深色主题。不要与 ds-bot 同时启用。",
				"descEn": "A Codex-style sidebar for DSH Web with a workspace session tree, global search and turn na",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"codex",
					"ui",
					"theme",
					"glass",
					"composer",
					"sidebar"
				],
				"stars": 320,
				"downloads": 125903,
				"publishedAt": 1796142140,
				"version": "2.4.14",
				"repo": "https://github.com/MichengAI/dsh-codex-ui",
				"homepage": "https://github.com/MichengAI/dsh-codex-ui#readme",
				"category": "interface",
				"spec": "@michengai/dsh-codex-ui@2.4.14"
			},
			{
				"name": "@michengai/dsh-archive-manager",
				"titleZh": "会话归档管理",
				"titleEn": "Archive Manager",
				"descZh": "归档、恢复、收藏和删除会话，并诊断损坏的会话日志。",
				"descEn": "Archive, restore, favorite and remove sessions, and diagnose damaged session logs.",
				"keywords": [
					"deepseek",
					"dsh",
					"dsh-plugin",
					"archive",
					"session-management",
					"diagnose",
					"favorites",
					"restore"
				],
				"stars": 414,
				"downloads": 118535,
				"publishedAt": 1795956101,
				"version": "1.5.1",
				"repo": "https://github.com/MichengAI/dsh-archive-manager",
				"homepage": "https://github.com/MichengAI/dsh-archive-manager#readme",
				"category": "interface",
				"spec": "@michengai/dsh-archive-manager@1.5.1"
			},
			{
				"name": "@tencentcloud/tmeet",
				"titleZh": "腾讯会议 CLI",
				"titleEn": "tencentmeeting-cli",
				"descZh": "腾讯会议命令行工具CLI，基于腾讯会议开放平台 OAuth2 授权，支持会议管理、录制管理、参会报告等功能。",
				"descEn": "腾讯会议命令行工具（CLI），基于腾讯会议开放平台 OAuth2 授权，支持会议管理、录制管理、参会报告等功能。",
				"keywords": [
					"腾讯会议 CLI",
					"TencentCloud",
					"tool",
					"codebuddy",
					"codebuddy-skill",
					"dsh-plugin",
					"workbuddy",
					"workbuddy-skill"
				],
				"stars": 260,
				"downloads": 111628,
				"publishedAt": 1795449785,
				"version": "1.1.1",
				"repo": "https://github.com/TencentCloud/tencentmeeting-cli",
				"homepage": "https://dpharness.com/plugin/TencentCloud/tencentmeeting-cli",
				"category": "tool",
				"spec": "@tencentcloud/tmeet@1.1.1"
			},
			{
				"name": "dsh-context",
				"titleZh": "上下文面板",
				"titleEn": "Context Dashboard",
				"descZh": "通过面板和命令查看上下文组成、变化与压缩情况。",
				"descEn": "Inspect context composition, changes and compression from a dashboard and command.",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"cordis",
					"plugin",
					"context",
					"token",
					"ui",
					"上下文透视面板"
				],
				"stars": 5648,
				"downloads": 106193,
				"publishedAt": 1796087439,
				"version": "0.90.0",
				"repo": "https://github.com/bowenliang123/dsh-context",
				"homepage": "https://github.com/bowenliang123/dsh-context",
				"category": "usage",
				"spec": "dsh-context@0.90.0"
			},
			{
				"name": "@tt-a1i/archify-dsh",
				"titleZh": "Archify 架构图",
				"titleEn": "Archify",
				"descZh": "用内置技能把方案与代码库整理为可交互的架构图。",
				"descEn": "Turn plans and codebases into interactive architecture diagrams through a bundled skill.",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"agent-skill",
					"architecture-diagram"
				],
				"stars": 102137,
				"downloads": 0,
				"publishedAt": 1795400050,
				"version": "1.2.0",
				"repo": "https://github.com/tt-a1i/archify",
				"homepage": "https://github.com/tt-a1i/archify/tree/main/integrations/deepseek-harness",
				"category": "knowledge",
				"spec": "@tt-a1i/archify-dsh@1.2.0"
			},
			{
				"name": "@michengai/dsh-agency-agents",
				"titleZh": "DSH Agency Agents",
				"titleEn": "DSH Agency Agents",
				"descZh": "在 DSH 中召唤 331 位专业智能体或 5 个内置专家团，协助代码审查、设计、运营和研究，由主会话汇总结果。",
				"descEn": "Summon any of 331 domain experts or five built-in expert teams in DSH for reviews, design,",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"agency-agents",
					"subagents",
					"experts",
					"teams",
					"multi-agent",
					"ai-agents"
				],
				"stars": 297,
				"downloads": 96481,
				"publishedAt": 1796145437,
				"version": "1.4.2",
				"repo": "https://github.com/MichengAI/dsh-agency-agents",
				"homepage": "https://github.com/MichengAI/dsh-agency-agents#readme",
				"category": "skills",
				"spec": "@michengai/dsh-agency-agents@1.4.2"
			},
			{
				"name": "@michengai/dsh-skills-manager",
				"titleZh": "技能管理器",
				"titleEn": "Skills Manager",
				"descZh": "管理本机与项目技能，支持仓库安装、更新预览及备份恢复。",
				"descEn": "Manage local and project skills with repository installs, update previews, backups, and re",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"skill",
					"skills",
					"agent",
					"agent-skills",
					"ai-agent"
				],
				"stars": 640,
				"downloads": 92748,
				"publishedAt": 1796130985,
				"version": "1.5.7",
				"repo": "https://github.com/MichengAI/dsh-skills-manager",
				"homepage": "https://github.com/MichengAI/dsh-skills-manager#readme",
				"category": "skills",
				"spec": "@michengai/dsh-skills-manager@1.5.7"
			},
			{
				"name": "@michengai/dsh-im-connect",
				"titleZh": "DSH IM Connect",
				"titleEn": "DSH IM Connect",
				"descZh": "通过飞书、Lark、钉钉、企业微信、微信、QQ、Telegram、Discord 或 Slack 把任务交给本机 DSH，并在同一聊天里接收回复、回答问题和审批工具。",
				"descEn": "Hand tasks to your local DSH from Feishu, Lark, DingTalk, WeCom, WeChat, QQ, Telegram, Dis",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"im",
					"messaging",
					"telegram",
					"dingtalk",
					"feishu",
					"lark"
				],
				"stars": 150,
				"downloads": 93042,
				"publishedAt": 1795954695,
				"version": "1.0.58",
				"repo": "https://github.com/MichengAI/dsh-im-connect",
				"homepage": "https://github.com/MichengAI/dsh-im-connect#readme",
				"category": "integrations",
				"spec": "@michengai/dsh-im-connect@1.0.58"
			},
			{
				"name": "@michengai/dsh-automation",
				"titleZh": "DSH Automation",
				"titleEn": "DSH Automation",
				"descZh": "按计划在独立的 DSH 会话中执行一次性或周期性编码任务，可设置工作目录、模型、技能和权限，并回看每次运行的结果。",
				"descEn": "Schedule one-off or recurring coding tasks that run in their own DSH sessions with a chose",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"automation",
					"scheduled-task",
					"coding-agent",
					"cordis",
					"定时任务",
					"MichengAI"
				],
				"stars": 44,
				"downloads": 88253,
				"publishedAt": 1795949922,
				"version": "1.1.4",
				"repo": "https://github.com/MichengAI/dsh-automation",
				"homepage": "https://github.com/MichengAI/dsh-automation#readme",
				"category": "workflow",
				"spec": "@michengai/dsh-automation@1.1.4"
			},
			{
				"name": "dsh-mole",
				"titleZh": "Mole 磁盘清理",
				"titleEn": "Mole",
				"descZh": "通过另行安装的 Mole CLI 查看 macOS 或 Windows 的磁盘占用和系统状态，预览清理并删除用户同意的项目。安装及破坏性清理均需用户授权。",
				"descEn": "Use the separately installed Mole CLI on macOS or Windows to inspect disk use and system h",
				"keywords": [
					"dsh-plugin",
					"dsh",
					"deepseek-harness",
					"mole",
					"disk-cleanup",
					"disk",
					"clean",
					"cleanup"
				],
				"stars": 76820,
				"downloads": 3272,
				"publishedAt": 1795827257,
				"version": "0.1.7",
				"repo": "https://github.com/tw93/Mole",
				"homepage": "https://mole.fit",
				"category": "tools",
				"spec": "dsh-mole@0.1.7"
			},
			{
				"name": "dsh-better-sidebar",
				"titleZh": "Better Sidebar",
				"titleEn": "Better Sidebar",
				"descZh": "在每个会话的侧栏中查看文件、编辑器、变更、任务与旁聊。",
				"descEn": "Keep files, an editor, changes, tasks and side chat together in a per-conversation sidebar",
				"keywords": [
					"可扩展侧边栏工作台",
					"omdsh-dev",
					"browser",
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-better-sidebar",
					"dsh-plugin"
				],
				"stars": 5403,
				"downloads": 70165,
				"publishedAt": 1795508546,
				"version": "0.33.0",
				"repo": "https://github.com/omdsh-dev/DSH-better-sidebar",
				"homepage": "https://dpharness.com/plugin/omdsh-dev/DSH-better-sidebar",
				"category": "interface",
				"spec": "dsh-better-sidebar@0.33.0"
			},
			{
				"name": "dsh-prime-memory",
				"titleZh": "Prime Memory（分层记忆）",
				"titleEn": "Prime Memory",
				"descZh": "分层蒸馏记忆：自动记录对话、抽取原子记忆、整合场景并提炼画像，在每次模型调用前召回相关内容。管线设计移植自 TencentDB Agent Memory。",
				"descEn": "Layered memory that captures conversations, extracts facts, consolidates scenes and distil",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"memory",
					"agent-memory",
					"cordis-plugin",
					"分层记忆蒸馏",
					"drscrewdriver",
					"chat"
				],
				"stars": 48,
				"downloads": 71869,
				"publishedAt": 1796154436,
				"version": "0.29.9",
				"repo": "https://github.com/drscrewdriver/dsh-prime-memory",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-prime-memory",
				"category": "memory",
				"spec": "dsh-prime-memory@0.29.9"
			},
			{
				"name": "@michengai/dsh-btw",
				"titleZh": "BTW",
				"titleEn": "BTW",
				"descZh": "根据当前上下文在独立气泡中回答旁支问题，不调用工具。",
				"descEn": "Answers from the current context in an independent bubble, without running tools.",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"btw",
					"side-ask",
					"quote",
					"context-ask",
					"assistant",
					"旁问气泡"
				],
				"stars": 71,
				"downloads": 69531,
				"publishedAt": 1795944458,
				"version": "1.4.4",
				"repo": "https://github.com/MichengAI/dsh-btw",
				"homepage": "https://github.com/MichengAI/dsh-btw#readme",
				"category": "interface",
				"spec": "@michengai/dsh-btw@1.4.4"
			},
			{
				"name": "dsh-browser-cdp",
				"titleZh": "浏览器 CDP 接入",
				"titleEn": "dsh-browser-cdp",
				"descZh": "dsh-browser-cdp — 看得见的智能体浏览器CDP 接入",
				"descEn": "多环境支持DSH 浏览器插件：让 Agent 通过 CDP 接入真实 Chrome edge ego-lite browser tabbit —— 远程目标序列与激活、实时视频/截",
				"keywords": [
					"浏览器 CDP 接入",
					"drscrewdriver",
					"browser",
					"agent-browser",
					"ai-agent",
					"browser-automation",
					"cdp",
					"chrome-devtools-protocol"
				],
				"stars": 55,
				"downloads": 63090,
				"publishedAt": 1796120603,
				"version": "1.21.4",
				"repo": "https://github.com/drscrewdriver/dsh-browser-cdp",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-browser-cdp",
				"category": "browser",
				"spec": "dsh-browser-cdp@1.21.4"
			},
			{
				"name": "@michengai/dsh-simplify",
				"titleZh": "DSH Simplify",
				"titleEn": "DSH Simplify",
				"descZh": "输入 /simplify，让 Agent 在当前 Git 改动、暂存区、指定提交或路径范围内整理代码，保持原有功能。提示词为简体中文。",
				"descEn": "Run /simplify to have the agent tidy code within the current Git changes, the staged files",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"simplify",
					"git",
					"code-review",
					"refactoring",
					"代码简化",
					"MichengAI"
				],
				"stars": 12,
				"downloads": 62551,
				"publishedAt": 1795943022,
				"version": "1.0.14",
				"repo": "https://github.com/MichengAI/dsh-simplify",
				"homepage": "https://github.com/MichengAI/dsh-simplify#readme",
				"category": "development",
				"spec": "@michengai/dsh-simplify@1.0.14"
			},
			{
				"name": "@ccch1mneyyy/dsh-media",
				"titleZh": "掌上终端",
				"titleEn": "dsh-Go",
				"descZh": "dsh-go — DeepSeek Harness 装进口袋：手机本机运行，也能遥控你的电脑。",
				"descEn": "dsh-go — DeepSeek Harness 装进口袋：手机本机运行，也能遥控你的电脑。",
				"keywords": [
					"掌上终端",
					"ccch1mneyyy",
					"ui",
					"ai-agent",
					"android",
					"android-app",
					"coding-agent",
					"deepseek"
				],
				"stars": 36126,
				"downloads": 23696,
				"publishedAt": 1794076410,
				"version": "0.3.1",
				"repo": "https://github.com/ccch1mneyyy/dsh-Go",
				"homepage": "https://dpharness.com/plugin/ccch1mneyyy/dsh-Go",
				"category": "ui",
				"spec": "@ccch1mneyyy/dsh-media@0.3.1"
			},
			{
				"name": "dsh-thinking-levels",
				"titleZh": "Thinking Levels（思考强度）",
				"titleEn": "Thinking Levels",
				"descZh": "按每轮工具调用自动调整推理强度，也可以手动锁定档位，并记录各工具的耗时。",
				"descEn": "Adjust reasoning effort automatically for each tool round, with an optional manual lock an",
				"keywords": [
					"思考档位",
					"drscrewdriver",
					"market",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"dsh-plugin-market"
				],
				"stars": 30,
				"downloads": 56268,
				"publishedAt": 1796153532,
				"version": "4.13.4",
				"repo": "https://github.com/drscrewdriver/dsh-thinking-levels",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-thinking-levels",
				"category": "providers",
				"spec": "dsh-thinking-levels@4.13.4"
			},
			{
				"name": "@michengai/dsh-codex-pet",
				"titleZh": "Codex 宠物",
				"titleEn": "dsh-codex-pet",
				"descZh": "让宠物陪你处理 DeepSeek Harness 任务",
				"descEn": "DSH Codex Pet — 为 DeepSeek Harness 提供宠物陪伴、多任务提醒与交互，以及 Skill 自定义宠物 · A pet companion with m",
				"keywords": [
					"Codex 宠物",
					"MichengAI",
					"ui",
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"dsh-plugins"
				],
				"stars": 12,
				"downloads": 53547,
				"publishedAt": 1795943388,
				"version": "1.1.3",
				"repo": "https://github.com/MichengAI/dsh-codex-pet",
				"homepage": "https://dpharness.com/plugin/MichengAI/dsh-codex-pet",
				"category": "ui",
				"spec": "@michengai/dsh-codex-pet@1.1.3"
			},
			{
				"name": "@liustack/modlens",
				"titleZh": "ModLens 视觉接入",
				"titleEn": "ModLens",
				"descZh": "通过独立视觉供应商为纯文本模型提供图片理解。",
				"descEn": "Add image understanding for text-only models through a separate vision provider.",
				"keywords": [
					"cli",
					"vision",
					"ocr",
					"antigravity",
					"agent-skill",
					"claude-code",
					"skill",
					"image-to-text"
				],
				"stars": 5124,
				"downloads": 46947,
				"publishedAt": 1795548207,
				"version": "3.27.6",
				"repo": "https://github.com/liustack/modlens",
				"homepage": "https://github.com/liustack/modlens#readme",
				"category": "tools",
				"spec": "@liustack/modlens@3.27.6"
			},
			{
				"name": "dsh-pet",
				"titleZh": "宠物",
				"titleEn": "Pet",
				"descZh": "在 DSH 中添加蓝色鱼形桌宠，会玩魔方、吃零食、打盹和聊天，并显示账户余额。",
				"descEn": "A lazy blue fish living in DeepSeek Harness: plays with a Rubik's cube, snacks, naps, roam",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"desktop-pet",
					"pet",
					"floating-widget",
					"web-ui",
					"cordis"
				],
				"stars": 6924,
				"downloads": 45140,
				"publishedAt": 1794659475,
				"version": "0.4.3",
				"repo": "https://github.com/PC2005-cloud/dsh-pet",
				"homepage": "https://github.com/PC2005-cloud/dsh-pet#readme",
				"category": "appearance",
				"spec": "dsh-pet@0.4.3"
			},
			{
				"name": "cc-safety-net",
				"titleZh": "CC Safety Net",
				"titleEn": "CC Safety Net",
				"descZh": "在工具执行前检查破坏性命令及对密钥等敏感文件的访问。",
				"descEn": "Check destructive commands and access to sensitive files before tool execution.",
				"keywords": [
					"amp",
					"claude-code",
					"cursor",
					"deepseek-harness",
					"devin",
					"devin-cli",
					"droid",
					"factory-droid"
				],
				"stars": 2147,
				"downloads": 44087,
				"publishedAt": 1795862995,
				"version": "2.9.0",
				"repo": "https://github.com/kenryu42/cc-safety-net",
				"homepage": "https://ccsafetynet.com",
				"category": "development",
				"spec": "cc-safety-net@2.9.0"
			},
			{
				"name": "@michengai/dsh-code-review",
				"titleZh": "代码审查",
				"titleEn": "dsh-code-review",
				"descZh": "在当前会话发起审查，让独立 Agent 检查代码并带回报告",
				"descEn": "DSH Code Review — 为 DeepSeek Harness 提供 Codex 风格代码审查、原生独立子 Agent、灵活范围选择和中英文报告 · Codex-styl",
				"keywords": [
					"代码审查",
					"MichengAI",
					"market",
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"dsh-plugins"
				],
				"stars": 19,
				"downloads": 44222,
				"publishedAt": 1795519848,
				"version": "1.0.15",
				"repo": "https://github.com/MichengAI/dsh-code-review",
				"homepage": "https://dpharness.com/plugin/MichengAI/dsh-code-review",
				"category": "market",
				"spec": "@michengai/dsh-code-review@1.0.15"
			},
			{
				"name": "@openviking/dsh-memory-plugin",
				"titleZh": "OpenViking 记忆",
				"titleEn": "OpenViking Memory",
				"descZh": "为 DSH 接入 OpenViking 记忆与上下文服务。",
				"descEn": "Connect OpenViking memory and context services to DSH.",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"openviking",
					"memory",
					"context",
					"auto-recall",
					"auto-capture"
				],
				"stars": 43103,
				"downloads": 0,
				"publishedAt": 1795691273,
				"version": "0.5.44",
				"repo": "https://github.com/volcengine/OpenViking",
				"homepage": "",
				"category": "memory",
				"spec": "@openviking/dsh-memory-plugin@0.5.44"
			},
			{
				"name": "@agentmemory/agentmemory",
				"titleZh": "持久记忆库",
				"titleEn": "agentmemory",
				"descZh": "跨编码会话与智能体的持久记忆。",
				"descEn": "#1 Persistent memory for AI coding agents based on real-world benchmarks",
				"keywords": [
					"持久记忆库",
					"rohitg00",
					"chat",
					"agentmemory",
					"agents",
					"ai",
					"claude",
					"claudecode"
				],
				"stars": 30694,
				"downloads": 12303,
				"publishedAt": 1794226895,
				"version": "0.9.33",
				"repo": "https://github.com/rohitg00/agentmemory",
				"homepage": "https://dpharness.com/plugin/rohitg00/agentmemory",
				"category": "chat",
				"spec": "@agentmemory/agentmemory@0.9.33"
			},
			{
				"name": "dsh-cost-meter",
				"titleZh": "费用统计",
				"titleEn": "Cost Meter",
				"descZh": "统计会话与每日模型费用，显示账户余额、预算和订阅套餐用量。",
				"descEn": "Track session and daily model costs alongside account balances, budgets, and subscription ",
				"keywords": [
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"client-plugin",
					"cost",
					"usage",
					"billing"
				],
				"stars": 778,
				"downloads": 41239,
				"publishedAt": 1796011587,
				"version": "1.9.100",
				"repo": "https://github.com/Han-1413141/dsh-cost-meter",
				"homepage": "https://github.com/Han-1413141/dsh-cost-meter#readme",
				"category": "usage",
				"spec": "dsh-cost-meter@1.9.100"
			},
			{
				"name": "dsh-context-compression-improved",
				"titleZh": "上下文压缩增强",
				"titleEn": "dsh-context-compression-improved",
				"descZh": "省 token 优先——每一轮的工具结果都更少 token，且全程可审计。…",
				"descEn": "Improved fork of dsh-context-compression-selector with an orthogonal code-skeleton compres",
				"keywords": [
					"上下文压缩增强",
					"drscrewdriver",
					"security",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"typescript"
				],
				"stars": 13,
				"downloads": 41839,
				"publishedAt": 1796125091,
				"version": "0.17.1",
				"repo": "https://github.com/drscrewdriver/dsh-context-compression-improved",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-context-compression-improved",
				"category": "security",
				"spec": "dsh-context-compression-improved@0.17.1"
			},
			{
				"name": "dsh-connect-workbuddy",
				"titleZh": "WorkBuddy 账号模型",
				"titleEn": "WorkBuddy Accounts",
				"descZh": "接入本机已登录的 WorkBuddy 模型，并查看账户积分。",
				"descEn": "Connect locally signed-in WorkBuddy models and view account credits.",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"workbuddy",
					"codebuddy",
					"model-provider",
					"credits",
					"WorkBuddy 接入",
					"dingminhua"
				],
				"stars": 2177,
				"downloads": 38793,
				"publishedAt": 1796116629,
				"version": "5.35.2",
				"repo": "https://github.com/dingminhua/dsh-connect-workbuddy",
				"homepage": "https://github.com/dingminhua/dsh-connect-workbuddy#readme",
				"category": "providers",
				"spec": "dsh-connect-workbuddy@5.35.2"
			},
			{
				"name": "@wxg-prc-cpg/dsh-weknora",
				"titleZh": "LLM 知识平台",
				"titleEn": "WeKnora",
				"descZh": "Overview · Quick Start · What's New · Features · Clients ·…",
				"descEn": "Open-source LLM knowledge platform: turn raw documents into a queryable RAG, an autonomous",
				"keywords": [
					"LLM 知识平台",
					"Tencent",
					"search",
					"agent",
					"agentic",
					"ai",
					"chatbot",
					"dsh-plugin"
				],
				"stars": 38590,
				"downloads": 1606,
				"publishedAt": 1787288542,
				"version": "0.1.0",
				"repo": "https://github.com/Tencent/WeKnora",
				"homepage": "https://dpharness.com/plugin/Tencent/WeKnora",
				"category": "search",
				"spec": "@wxg-prc-cpg/dsh-weknora@0.1.0"
			},
			{
				"name": "dsh-free-search",
				"titleZh": "多引擎网页搜索",
				"titleEn": "Free Search",
				"descZh": "使用多个引擎搜索和抓取网页，自定义路由、筛选与失败切换。",
				"descEn": "Search and fetch pages through multiple engines with configurable routing, filters and fal",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"web-search",
					"duckduckgo",
					"bing",
					"tavily",
					"exa"
				],
				"stars": 1853,
				"downloads": 37923,
				"publishedAt": 1796130540,
				"version": "0.9.95",
				"repo": "https://github.com/DDDMUC/dsh-free-search",
				"homepage": "https://dpharness.com/plugin/DDDMUC/dsh-free-search",
				"category": "tools",
				"spec": "dsh-free-search@0.9.95"
			},
			{
				"name": "dsh-whale-widget",
				"titleZh": "余额小鲸鱼挂件",
				"titleEn": "Balance Whale Widget",
				"descZh": "用可自定义的鲸鱼挂件显示账户余额与每轮用量。",
				"descEn": "Show account balance and per-turn usage in a customizable animated whale widget.",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"balance",
					"widget",
					"余额鲸鱼挂件",
					"MeteorNOX",
					"platform"
				],
				"stars": 7519,
				"downloads": 32002,
				"publishedAt": 1791721632,
				"version": "0.4.2",
				"repo": "https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget",
				"homepage": "https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget#readme",
				"category": "interface",
				"spec": "dsh-whale-widget@0.4.2"
			},
			{
				"name": "ds-harness-remote",
				"titleZh": "DeepSeek Harness Remote",
				"titleEn": "DeepSeek Harness Remote",
				"descZh": "通过端到端加密连接，在另一台电脑、网页或 Android 上继续使用 DSH 会话，另有 Codex、Cursor 和 Antigravity 工作区的实验支持。",
				"descEn": "Continue DSH sessions from another computer, the web or Android over an end-to-end encrypt",
				"keywords": [
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"codex",
					"remote-development",
					"end-to-end-encryption",
					"webrtc"
				],
				"stars": 4101,
				"downloads": 35153,
				"publishedAt": 1796117796,
				"version": "0.6.9",
				"repo": "https://github.com/liguobao/ds-harness-remote",
				"homepage": "https://github.com/liguobao/ds-harness-remote#readme",
				"category": "integrations",
				"spec": "ds-harness-remote@0.6.9"
			},
			{
				"name": "dsh-ops",
				"titleZh": "DSH 命令工具",
				"titleEn": "DSH Ops",
				"descZh": "为 Windows 上的 DSH 提供 Bash、PowerShell 7 和 Rust 命令工具。",
				"descEn": "Provide Bash, PowerShell 7 and Rust-based command tools for DSH on Windows.",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"repository-tools",
					"Windows 终端工具集",
					"T-Auto",
					"market",
					"dsh-plugins"
				],
				"stars": 6104,
				"downloads": 33117,
				"publishedAt": 1794657378,
				"version": "0.4.4",
				"repo": "https://github.com/T-Auto/dsh-ops",
				"homepage": "https://github.com/T-Auto/dsh-ops#readme",
				"category": "development",
				"spec": "dsh-ops@0.4.4"
			},
			{
				"name": "@next-ai-drawio/dsh",
				"titleZh": "Next AI Draw.io",
				"titleEn": "Next AI Draw.io",
				"descZh": "在侧栏绘制和编辑 draw.io 图。需 Node.js 18+，首次使用会通过 npx 下载并启动外部 MCP 服务。",
				"descEn": "Draw and edit draw.io diagrams in the sidebar. Requires Node.js 18+; downloads and starts ",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"mcp",
					"drawio",
					"draw.io",
					"diagram",
					"architecture-diagram"
				],
				"stars": 37285,
				"downloads": 0,
				"publishedAt": 1795878842,
				"version": "0.1.1",
				"repo": "https://github.com/DayuanJiang/next-ai-draw-io",
				"homepage": "https://next-ai-drawio.jiang.jp/en/mcp",
				"category": "tools",
				"spec": "@next-ai-drawio/dsh@0.1.1"
			},
			{
				"name": "dsh-mnemon",
				"titleZh": "Mnemon 长期记忆",
				"titleEn": "Mnemon",
				"descZh": "为 DeepSeek Harness 提供可组合记忆、可插拔来源与记忆策略。",
				"descEn": "Composable memory with pluggable sources and strategies for DeepSeek Harness.",
				"keywords": [
					"deepseek-harness",
					"deepseek-harness-plugin",
					"dsh-plugin",
					"agent-memory",
					"llm-memory",
					"persistent-memory",
					"long-term-memory",
					"runtime-memory"
				],
				"stars": 1184,
				"downloads": 35124,
				"publishedAt": 1796150233,
				"version": "0.5.59",
				"repo": "https://github.com/omdsh-dev/dsh-mnemon",
				"homepage": "https://github.com/omdsh-dev/dsh-mnemon#readme",
				"category": "memory",
				"spec": "dsh-mnemon@0.5.59"
			},
			{
				"name": "dsh-search-index",
				"titleZh": "会话检索索引",
				"titleEn": "dsh-search-index",
				"descZh": "给 DeepSeek Harness 侧边栏加一个会话内容检索——标题/内容一键切换，还能按用户/回复/工具筛选",
				"descEn": "给 DeepSeek Harness 侧边栏加一个会话内容检索——标题/内容一键切换，还能按用户/回复/工具筛选",
				"keywords": [
					"会话检索索引",
					"drscrewdriver",
					"market",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"dsh-plugin-market"
				],
				"stars": 12,
				"downloads": 29228,
				"publishedAt": 1795714836,
				"version": "0.8.5",
				"repo": "https://github.com/drscrewdriver/dsh-search-index",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-search-index",
				"category": "market",
				"spec": "dsh-search-index@0.8.5"
			},
			{
				"name": "ds-bot",
				"titleZh": "DS Bot",
				"titleEn": "DS Bot",
				"descZh": "创建带记忆的长期 Bot，通过私聊和群聊交流，并让多个 Bot 分工协作。",
				"descEn": "Create long-lived bots with memory, direct messages and group chats for multi-bot collabor",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"dsh",
					"deepseek",
					"bot",
					"multi-agent",
					"agents",
					"长效机器人团队"
				],
				"stars": 9560,
				"downloads": 18864,
				"publishedAt": 1796146067,
				"version": "0.4.5",
				"repo": "https://github.com/Fei-Craft/DS-Bot",
				"homepage": "https://github.com/Fei-Craft/DS-Bot#readme",
				"category": "workflow",
				"spec": "ds-bot@0.4.5"
			},
			{
				"name": "dsh-plugin-wallpaper-engine",
				"titleZh": "Wallpaper Engine 壁纸",
				"titleEn": "Wallpaper Engine",
				"descZh": "在 DSH 界面使用本机 Wallpaper Engine 场景、网页与视频壁纸。",
				"descEn": "Use local Wallpaper Engine scenes, web wallpapers and videos behind the DSH interface.",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"wallpaper",
					"wallpaper-engine",
					"theme",
					"background",
					"壁纸引擎背景"
				],
				"stars": 8555,
				"downloads": 19552,
				"publishedAt": 1795020990,
				"version": "1.4.3",
				"repo": "https://github.com/elysia395/dsh-wallpaper-engine",
				"homepage": "https://dpharness.com/plugin/elysia395/dsh-wallpaper-engine",
				"category": "appearance",
				"spec": "dsh-plugin-wallpaper-engine@1.4.3"
			},
			{
				"name": "dsh-session-guard",
				"titleZh": "会话高峰守卫",
				"titleEn": "dsh-session-guard",
				"descZh": "高峰自动会话门：周末模式 + 高峰自动暂停 + 官方源二维判定 + 会话级冻结 + 后端自动重试",
				"descEn": "高峰自动会话门：周末模式 + 高峰自动暂停 + 官方源二维判定 + 会话级冻结 + 后端自动重试",
				"keywords": [
					"会话高峰守卫",
					"drscrewdriver",
					"market",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"dsh-plugin-market"
				],
				"stars": 10,
				"downloads": 25694,
				"publishedAt": 1795865067,
				"version": "4.7.0",
				"repo": "https://github.com/drscrewdriver/dsh-session-guard",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-session-guard",
				"category": "market",
				"spec": "dsh-session-guard@4.7.0"
			},
			{
				"name": "@deepseek-harness-tui/dsh-tui",
				"titleZh": "Harness 终端界面",
				"titleEn": "Harness TUI",
				"descZh": "通过交互终端界面管理 Agent、会话和工具。",
				"descEn": "Manage agents, sessions and tools through an interactive terminal interface.",
				"keywords": [
					"dsh",
					"dsh-tui",
					"dsh-plugin",
					"deepseek",
					"deepseek-harness",
					"cordis",
					"tui",
					"terminal"
				],
				"stars": 8546,
				"downloads": 15110,
				"publishedAt": 1795062733,
				"version": "0.20.2",
				"repo": "https://github.com/ccch1mneyyy/dsh-TUI",
				"homepage": "https://github.com/ccch1mneyyy/dsh-TUI#readme",
				"category": "interface",
				"spec": "@deepseek-harness-tui/dsh-tui@0.20.2"
			},
			{
				"name": "dsh-input-traffic",
				"titleZh": "输入队列管制",
				"titleEn": "dsh-input-traffic",
				"descZh": "给 DeepSeek Harness Web GUI 加一套三档输入交通管制",
				"descEn": "Busy-time input queue for the DeepSeek Harness web GUI: three-tier (now/next/later) planni",
				"keywords": [
					"输入队列管制",
					"drscrewdriver",
					"market",
					"cordis",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin"
				],
				"stars": 7,
				"downloads": 23443,
				"publishedAt": 1793977709,
				"version": "0.7.13",
				"repo": "https://github.com/drscrewdriver/dsh-input-traffic",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-input-traffic",
				"category": "market",
				"spec": "dsh-input-traffic@0.7.13"
			},
			{
				"name": "dsh-image-gen",
				"titleZh": "图片生成",
				"titleEn": "Image Generation",
				"descZh": "在会话中接入多家图片生成供应商与本地 ComfyUI。",
				"descEn": "Connect image-generation providers and local ComfyUI to the conversation.",
				"keywords": [
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"ai-agent",
					"image-generation",
					"ai-image-generation",
					"multimodal"
				],
				"stars": 1928,
				"downloads": 21506,
				"publishedAt": 1795996506,
				"version": "0.12.4",
				"repo": "https://github.com/shanliuling/dsh-image-gen",
				"homepage": "https://github.com/shanliuling/dsh-image-gen#readme",
				"category": "workflow",
				"spec": "dsh-image-gen@0.12.4"
			},
			{
				"name": "dsh-tidy-display",
				"titleZh": "整洁显示",
				"titleEn": "dsh-tidy-display",
				"descZh": "整洁显示 —— DeepSeek HarnessDSH0.1.0–0.2.0…",
				"descEn": "整洁显示 Tidy Display — reading view + message rail for DeepSeek Harness 0.1.7, merged from ds",
				"keywords": [
					"整洁显示",
					"drscrewdriver",
					"ui",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"dsh-plugins"
				],
				"stars": 5,
				"downloads": 22518,
				"publishedAt": 1791617076,
				"version": "0.3.1",
				"repo": "https://github.com/drscrewdriver/dsh-tidy-display",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-tidy-display",
				"category": "ui",
				"spec": "dsh-tidy-display@0.3.1"
			},
			{
				"name": "dsh-windows-mcp",
				"titleZh": "Windows 桌面自动化",
				"titleEn": "dsh-windows-mcp",
				"descZh": "给 DeepSeek Harness 接上 Windows 桌面自动化 —— 让 DSH 的 agent…",
				"descEn": "Windows desktop automation for DeepSeek Harness: the in-box MCP client bridge mounted agai",
				"keywords": [
					"Windows 桌面自动化",
					"helloHub1212",
					"market",
					"computer-use",
					"deepseek-harness",
					"desktop-automation",
					"dsh",
					"dsh-plugin"
				],
				"stars": 2997,
				"downloads": 18092,
				"publishedAt": 1795437345,
				"version": "0.2.12",
				"repo": "https://github.com/helloHub1212/dsh-windows-mcp",
				"homepage": "https://dpharness.com/plugin/helloHub1212/dsh-windows-mcp",
				"category": "market",
				"spec": "dsh-windows-mcp@0.2.12"
			},
			{
				"name": "dsh-brief-sidebar",
				"titleZh": "会话简报侧栏",
				"titleEn": "dsh-brief-sidebar",
				"descZh": "DSH web 插件dsh-better-sidebar 消费方，仓库/包名…",
				"descEn": "DSH web 插件dsh-better-sidebar 消费方，仓库/包名…",
				"keywords": [
					"会话简报侧栏",
					"drscrewdriver",
					"browser",
					"deepseek-harness",
					"dsh",
					"dsh-better-sidebar",
					"dsh-bundle",
					"dsh-plugin"
				],
				"stars": 5,
				"downloads": 20634,
				"publishedAt": 1793977602,
				"version": "0.9.20",
				"repo": "https://github.com/drscrewdriver/dsh-brief-sidebar",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-brief-sidebar",
				"category": "browser",
				"spec": "dsh-brief-sidebar@0.9.20"
			},
			{
				"name": "dsh-univer-office",
				"titleZh": "Univer Office 编辑器",
				"titleEn": "Univer Office",
				"descZh": "在 DSH 内创建、编辑和审阅表格、文档与演示稿，支持 Office 导入导出。",
				"descEn": "Create, edit and review spreadsheets, documents and slides in DSH, with Office import and ",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"univer",
					"spreadsheet",
					"preview",
					"worktree",
					"Univer 办公套件"
				],
				"stars": 769,
				"downloads": 19660,
				"publishedAt": 1795535343,
				"version": "0.3.7",
				"repo": "https://github.com/dream-num/dsh-univer-office",
				"homepage": "https://github.com/dream-num/dsh-univer-office",
				"category": "tools",
				"spec": "dsh-univer-office@0.3.7"
			},
			{
				"name": "dsh-union-search",
				"titleZh": "联合搜索",
				"titleEn": "dsh-union-search",
				"descZh": "DeepSeek Harness 联合搜索插件原 dsh-free-search—— 免费搜索与多种专业付费搜索…",
				"descEn": "Union web search plugin for DeepSeek Harness: free keyless engines + paid search APIs, sma",
				"keywords": [
					"联合搜索",
					"drscrewdriver",
					"search",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"javascript"
				],
				"stars": 13,
				"downloads": 20073,
				"publishedAt": 1795878542,
				"version": "0.19.1",
				"repo": "https://github.com/drscrewdriver/dsh-union-search",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-union-search",
				"category": "search",
				"spec": "dsh-union-search@0.19.1"
			},
			{
				"name": "@memtensor/memos-local-plugin",
				"titleZh": "智能体记忆系统",
				"titleEn": "MemOS",
				"descZh": "MemOS 2.0 Stardust星尘",
				"descEn": "Self-evolving memory OS for LLM & AI Agents: ultra-persistent memory, hybrid-retrieval, an",
				"keywords": [
					"智能体记忆系统",
					"MemTensor",
					"search",
					"agent",
					"agentic-ai",
					"ai",
					"ai-agents",
					"chatgpt"
				],
				"stars": 12553,
				"downloads": 7398,
				"publishedAt": 1793265259,
				"version": "2.0.21",
				"repo": "https://github.com/MemTensor/MemOS",
				"homepage": "https://dpharness.com/plugin/MemTensor/MemOS",
				"category": "search",
				"spec": "@memtensor/memos-local-plugin@2.0.21"
			},
			{
				"name": "dsh-bottom-info-bar",
				"titleZh": "底部信息栏",
				"titleEn": "Bottom Info Bar",
				"descZh": "在输入框下方显示模型、余额或订阅额度，以及会话与历史费用。",
				"descEn": "Show the current model, account balance or subscription quota, and session or historical s",
				"keywords": [
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-bottom-info-bar",
					"balance",
					"usage",
					"plugin",
					"底部信息栏"
				],
				"stars": 65,
				"downloads": 19641,
				"publishedAt": 1796054288,
				"version": "1.30.4",
				"repo": "https://github.com/songoao25/dsh-bottom-info-bar",
				"homepage": "https://github.com/songoao25/dsh-bottom-info-bar",
				"category": "usage",
				"spec": "dsh-bottom-info-bar@1.30.4"
			},
			{
				"name": "@liustack/modsearch",
				"titleZh": "ModSearch 网页搜索",
				"titleEn": "ModSearch",
				"descZh": "搜索网页和 X 内容、抓取正文，并在请求失败时切换搜索引擎。",
				"descEn": "Search the web and X, fetch page content, and switch between search engines when a request",
				"keywords": [
					"search",
					"web-fetch",
					"cli",
					"llm",
					"agent",
					"agent-skill",
					"antigravity",
					"modsearch"
				],
				"stars": 1061,
				"downloads": 17967,
				"publishedAt": 1795632626,
				"version": "5.10.17",
				"repo": "https://github.com/liustack/modsearch",
				"homepage": "https://github.com/liustack/modsearch#readme",
				"category": "tools",
				"spec": "@liustack/modsearch@5.10.17"
			},
			{
				"name": "dsh-mcp-registry",
				"titleZh": "MCP 注册表",
				"titleEn": "dsh-mcp-registry",
				"descZh": "DeepSeek Harness 插件：MCP 连接器受治理注册表stdio /…",
				"descEn": "DeepSeek Harness 插件：MCP 连接器受治理注册表（stdio / streamable-http）——四级 fail-closed 授权、mcpServers 导",
				"keywords": [
					"MCP 注册表",
					"drscrewdriver",
					"market",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"dsh-plugin-market"
				],
				"stars": 11,
				"downloads": 18219,
				"publishedAt": 1796149641,
				"version": "0.3.28",
				"repo": "https://github.com/drscrewdriver/dsh-mcp-registry",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-mcp-registry",
				"category": "market",
				"spec": "dsh-mcp-registry@0.3.28"
			},
			{
				"name": "dsh-windows-parallel-mcp",
				"titleZh": "窗口静默操控",
				"titleEn": "dsh-windows-parallel-mcp",
				"descZh": "English · 中文 · 日本語 · 한국어 · Français · Deutsch · Italiano ·…",
				"descEn": "Drive your own Windows windows without moving the cursor: one tool, eleven actions, and a ",
				"keywords": [
					"窗口静默操控",
					"drscrewdriver",
					"desktop",
					"computer-use",
					"deepseek-harness",
					"desktop-automation",
					"dsh",
					"dsh-plugin"
				],
				"stars": 2,
				"downloads": 16226,
				"publishedAt": 1795496342,
				"version": "0.8.2",
				"repo": "https://github.com/drscrewdriver/dsh-windows-parallel-mcp",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-windows-parallel-mcp",
				"category": "desktop",
				"spec": "dsh-windows-parallel-mcp@0.8.2"
			},
			{
				"name": "@changfenhuang/dsh-genui",
				"titleZh": "GenUI",
				"titleEn": "GenUI",
				"descZh": "在助手回复中呈现交互图表、表单、流程图等界面。",
				"descEn": "Render interactive charts, forms, diagrams and other UI inside assistant replies.",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"generative-ui",
					"plugin",
					"ui",
					"内联交互界面",
					"omdsh-dev",
					"market"
				],
				"stars": 1088,
				"downloads": 13557,
				"publishedAt": 1795320758,
				"version": "0.17.0",
				"repo": "https://github.com/omdsh-dev/dsh-genui",
				"homepage": "https://github.com/omdsh-dev/dsh-genui",
				"category": "interface",
				"spec": "@changfenhuang/dsh-genui@0.17.0"
			},
			{
				"name": "dsh-patch-edit-plus",
				"titleZh": "补丁式文件编辑",
				"titleEn": "dsh-patch-edit-plus",
				"descZh": "面向 DeepSeek HarnessDSH 的补丁风格文件编辑插件：只提供 1 个模型可见工具…",
				"descEn": "Patch-style file editing for DeepSeek Harness: one apply_patch tool for git/unified diff (",
				"keywords": [
					"补丁式文件编辑",
					"drscrewdriver",
					"security",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"typescript"
				],
				"stars": 4,
				"downloads": 14447,
				"publishedAt": 1795635509,
				"version": "0.4.13",
				"repo": "https://github.com/drscrewdriver/dsh-patch-edit-plus",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-patch-edit-plus",
				"category": "security",
				"spec": "dsh-patch-edit-plus@0.4.13"
			},
			{
				"name": "@nanmicoder/dsh-agent-teams",
				"titleZh": "Agent 团队协作",
				"titleEn": "Agent Teams",
				"descZh": "通过任务依赖、直接消息与网页监视器协调 Agent 团队。",
				"descEn": "Coordinate agent teams with task dependencies, direct messaging and a web monitor.",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"agent-teams",
					"multi-agent",
					"subagent",
					"ai-agent",
					"llm"
				],
				"stars": 3163,
				"downloads": 11252,
				"publishedAt": 1796118216,
				"version": "0.1.32",
				"repo": "https://github.com/NanmiCoder/dsh-agent-teams",
				"homepage": "https://github.com/NanmiCoder/dsh-agent-teams#readme",
				"category": "workflow",
				"spec": "@nanmicoder/dsh-agent-teams@0.1.32"
			},
			{
				"name": "dsh-claude-style",
				"titleZh": "Claude Code 风格",
				"titleEn": "Claude Code Style",
				"descZh": "为 DSH 网页应用 Claude Code Desktop 风格，提供明暗配色、模型选择器与账户面板。",
				"descEn": "Claude Code Desktop theme for the DeepSeek Harness web GUI — ivory and warm-black canvases",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"dsh-plugin",
					"cordis",
					"web-ui",
					"theme",
					"claude",
					"claude-code"
				],
				"stars": 754,
				"downloads": 13189,
				"publishedAt": 1796032265,
				"version": "0.22.6",
				"repo": "https://github.com/Nwflower/dsh-claude-style",
				"homepage": "https://github.com/Nwflower/dsh-claude-style#readme",
				"category": "appearance",
				"spec": "dsh-claude-style@0.22.6"
			},
			{
				"name": "@zilliz/memsearch-dsh",
				"titleZh": "Memsearch 共享记忆",
				"titleEn": "Memsearch",
				"descZh": "在多个编程 Agent 间共享 Markdown 记忆，支持自动记录、检索和技能候选审阅。",
				"descEn": "Share Markdown memory across coding agents, with automatic capture, retrieval and review o",
				"keywords": [
					"memsearch",
					"memory",
					"deepseek-harness",
					"cordis",
					"plugin",
					"跨代理记忆库",
					"zilliztech",
					"search"
				],
				"stars": 2974,
				"downloads": 10523,
				"publishedAt": 1796024351,
				"version": "0.1.12",
				"repo": "https://github.com/zilliztech/memsearch",
				"homepage": "https://dpharness.com/plugin/zilliztech/memsearch",
				"category": "memory",
				"spec": "@zilliz/memsearch-dsh@0.1.12"
			},
			{
				"name": "dsh-rewind-plugin",
				"titleZh": "DSH Rewind（对话回退）",
				"titleEn": "DSH Rewind",
				"descZh": "在原窗口内把对话回退到任意更早的用户消息，可同时还原 Agent 改过的文件，不新建分支。",
				"descEn": "Rewind a conversation in place to any earlier user message and optionally restore the file",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"cordis",
					"plugin",
					"rewind",
					"session",
					"ui",
					"对话回退"
				],
				"stars": 317,
				"downloads": 12874,
				"publishedAt": 1796104085,
				"version": "0.26.0",
				"repo": "https://github.com/SiriLee/dsh-rewind",
				"homepage": "https://github.com/SiriLee/dsh-rewind#readme",
				"category": "interface",
				"spec": "dsh-rewind-plugin@0.26.0"
			},
			{
				"name": "dsh-synapse",
				"titleZh": "Synapse（会话地图）",
				"titleEn": "Synapse",
				"descZh": "把同一工作区的会话、追问和分支排成可拖拽、可缩放的地图，DSH 原生会话仍是唯一的数据来源。",
				"descEn": "Lay out the sessions, follow-ups and forks of a workspace as a draggable, zoomable map, ke",
				"keywords": [
					"会话地图",
					"liangmianya",
					"market",
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"dsh-plugin-market"
				],
				"stars": 956,
				"downloads": 11535,
				"publishedAt": 1795513520,
				"version": "0.5.4",
				"repo": "https://github.com/liangmianya/dsh-synapse",
				"homepage": "https://dpharness.com/plugin/liangmianya/dsh-synapse",
				"category": "interface",
				"spec": "dsh-synapse@0.5.4"
			},
			{
				"name": "dsh-mcp-connector",
				"titleZh": "MCP 连接器",
				"titleEn": "dsh-mcp-connector",
				"descZh": "连接 MCP 服务器，跨连接查找工具，并排查工具未被识别等问题。",
				"descEn": "DeepSeek Harness MCP Connector: connect servers, search tools across active connections, a",
				"keywords": [
					"deepseek-harness",
					"deepseek",
					"harness",
					"dsh",
					"dsh-plugin",
					"cordis",
					"mcp",
					"mcp-client"
				],
				"stars": 153,
				"downloads": 12305,
				"publishedAt": 1795937012,
				"version": "0.2.124",
				"repo": "https://github.com/duhu2000/dsh-mcp-connector",
				"homepage": "https://github.com/duhu2000/dsh-mcp-connector#readme",
				"category": "tools",
				"spec": "dsh-mcp-connector@0.2.124"
			},
			{
				"name": "dsh-computer-use-win",
				"titleZh": "Windows 电脑操作",
				"titleEn": "dsh-computer-use-win",
				"descZh": "通过 UI Automation、截图、OCR 与 PowerShell 操作 Windows 应用。",
				"descEn": "Windows computer use for DeepSeek Harness: an MCP stdio server + PowerShell UIA backend, b",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"mcp",
					"computer-use",
					"windows",
					"uia",
					"desktop-automation"
				],
				"stars": 985,
				"downloads": 11270,
				"publishedAt": 1796163221,
				"version": "0.6.7",
				"repo": "https://github.com/Yu-tao-Li/dsh-computer-use-win",
				"homepage": "https://github.com/Yu-tao-Li/dsh-computer-use-win#readme",
				"category": "tools",
				"spec": "dsh-computer-use-win@0.6.7"
			},
			{
				"name": "dsh-codex-subscription",
				"titleZh": "Codex 订阅接入",
				"titleEn": "Codex Subscription",
				"descZh": "通过 OAuth 接入 ChatGPT 与 Codex 订阅模型，并查看账户额度。",
				"descEn": "Connect eligible ChatGPT and Codex subscriptions through OAuth and view account quotas in ",
				"keywords": [
					"dsh-plugin",
					"deepseek",
					"deepseek-harness",
					"dsh",
					"openai-codex",
					"chatgpt-oauth",
					"chatgpt",
					"chatgpt-plus"
				],
				"stars": 557,
				"downloads": 11039,
				"publishedAt": 1796142633,
				"version": "3.2.37",
				"repo": "https://github.com/WSL043/dsh-codex-subscription",
				"homepage": "https://github.com/WSL043/dsh-codex-subscription",
				"category": "providers",
				"spec": "dsh-codex-subscription@3.2.37"
			},
			{
				"name": "dsh-cookie-cleaner",
				"titleZh": "登录凭据清理",
				"titleEn": "dsh-cookie-cleaner",
				"descZh": "清理 DSHDeepSeek Harness桌面客户端 cookie 库里堆积的本地登录凭据…",
				"descEn": "DSH plugin: reports the local dsh-auth-* entries left in the desktop client cookie store a",
				"keywords": [
					"登录凭据清理",
					"drscrewdriver",
					"market",
					"dsh",
					"dsh-plugin"
				],
				"stars": 13,
				"downloads": 11525,
				"publishedAt": 1796151641,
				"version": "0.8.1",
				"repo": "https://github.com/drscrewdriver/dsh-cookie-cleaner",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-cookie-cleaner",
				"category": "market",
				"spec": "dsh-cookie-cleaner@0.8.1"
			},
			{
				"name": "dsh-ego-browser",
				"titleZh": "Ego 浏览器工具",
				"titleEn": "Ego Browser",
				"descZh": "调用浏览器自动化工具，并查看或操作实时浏览器画面。",
				"descEn": "Drive browser automation tools and watch or interact with the live browser view.",
				"keywords": [
					"可视 Agent 浏览器",
					"omdsh-dev",
					"browser",
					"agent-browser",
					"browser-automation",
					"cordis",
					"deepseek-harness",
					"dsh"
				],
				"stars": 595,
				"downloads": 10635,
				"publishedAt": 1795783690,
				"version": "0.15.3",
				"repo": "https://github.com/omdsh-dev/dsh-ego-browser",
				"homepage": "https://dpharness.com/plugin/omdsh-dev/dsh-ego-browser",
				"category": "workflow",
				"spec": "dsh-ego-browser@0.15.3"
			},
			{
				"name": "@wxg-prc-cpg/browser-skill-dsh-plugin",
				"titleZh": "BrowserSkill",
				"titleEn": "BrowserSkill",
				"descZh": "通过腾讯 BrowserSkill，让 Agent 在你已登录的 Chrome 或 Edge 中浏览网页、填写表单和截图，并在 DSH Web 里实时查看。需要安装 bsk 命令行",
				"descEn": "Let the agent browse websites, fill forms and take screenshots in your real, signed-in Chr",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"browserskill",
					"browser-automation"
				],
				"stars": 10860,
				"downloads": 0,
				"publishedAt": 1796022105,
				"version": "0.6.0",
				"repo": "https://github.com/Tencent/BrowserSkill",
				"homepage": "https://github.com/Tencent/BrowserSkill/tree/main/packages/dsh-plugin-browserskill#readme",
				"category": "tools",
				"spec": "@wxg-prc-cpg/browser-skill-dsh-plugin@0.6.0"
			},
			{
				"name": "@linxin666/dsh-liangshen",
				"titleZh": "梁神",
				"titleEn": "LiangShen",
				"descZh": "提供梁神 Agent 预设及输入框切换入口，可在新会话中选用。",
				"descEn": "LiangShen (梁神) agent preset and its composer lever for the dsh web GUI. The host declares ",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511730,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "workflow",
				"spec": "@linxin666/dsh-liangshen@0.4.22"
			},
			{
				"name": "@linxin666/dsh-client-ui-skill-explorer",
				"titleZh": "技能浏览器",
				"titleEn": "Skill Explorer",
				"descZh": "按来源浏览、开关、创建和删除技能。",
				"descEn": "Browse, enable, create and remove skills grouped by their source.",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511653,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "skills",
				"spec": "@linxin666/dsh-client-ui-skill-explorer@0.4.22"
			},
			{
				"name": "@linxin666/dsh-client-ui-task-board",
				"titleZh": "网页任务看板",
				"titleEn": "Web Task Board",
				"descZh": "在网页界面管理 Agent 任务、定时执行和运行状态。",
				"descEn": "Manage agent tasks, scheduled runs and execution state from the web interface.",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511929,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "interface",
				"spec": "@linxin666/dsh-client-ui-task-board@0.4.22"
			},
			{
				"name": "@linxin666/dsh-ssh",
				"titleZh": "SSH 工作区",
				"titleEn": "SSH Workspace",
				"descZh": "连接 SSH 主机，使用远程命令、终端、SFTP 与端口转发。",
				"descEn": "Connect SSH hosts with remote commands, terminals, SFTP and port forwarding.",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511684,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "integrations",
				"spec": "@linxin666/dsh-ssh@0.4.22"
			},
			{
				"name": "@linxin666/dsh-client-ui-market",
				"titleZh": "社区工坊",
				"titleEn": "Community Workshop",
				"descZh": "在网页界面浏览并安装社区插件、皮肤和宠物。",
				"descEn": "Browse and install community plugins, skins and pets from the web interface.",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511703,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "integrations",
				"spec": "@linxin666/dsh-client-ui-market@0.4.22"
			},
			{
				"name": "@linxin666/dsh-web-all",
				"titleZh": "网页功能组合包",
				"titleEn": "Web UI Bundle",
				"descZh": "组合安装任务、Git、远程访问和界面外观扩展。",
				"descEn": "Install a collection of task, Git, remote-access and appearance extensions for the web int",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511670,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "interface",
				"spec": "@linxin666/dsh-web-all@0.4.22"
			},
			{
				"name": "@linxin666/dsh-usage",
				"titleZh": "Usage",
				"titleEn": "Usage",
				"descZh": "查看各供应商余额与套餐额度，通过实时用量账本和价格卡片了解费用。",
				"descEn": "Usage statistics plugin for the dsh web GUI: per-provider balance and coding-plan quota de",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511817,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "usage",
				"spec": "@linxin666/dsh-usage@0.4.22"
			},
			{
				"name": "@linxin666/dsh-client-ui-web-ui-settings",
				"titleZh": "DSH Web 设置",
				"titleEn": "DSH Web Settings",
				"descZh": "把 dsh-web 系列插件的开关和配置表单集中到 DSH 设置页的一个分区里。",
				"descEn": "Gather the switches and settings of the dsh-web plugin family into one section of the DSH ",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511999,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "interface",
				"spec": "@linxin666/dsh-client-ui-web-ui-settings@0.4.22"
			},
			{
				"name": "@linxin666/dsh-client-ui-task-board-github",
				"titleZh": "GitHub 任务看板",
				"titleEn": "GitHub Task Board",
				"descZh": "把 GitHub Issues 同步到 DSH 网页任务看板。",
				"descEn": "Synchronize GitHub Issues with a task board in the DSH web interface.",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511809,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "integrations",
				"spec": "@linxin666/dsh-client-ui-task-board-github@0.4.22"
			},
			{
				"name": "@linxin666/dsh-client-ui-git-graph",
				"titleZh": "Git 分支图",
				"titleEn": "Git Graph",
				"descZh": "在网页界面查看分支历史，并操作工作区 Git 仓库。",
				"descEn": "Browse branch history and run workspace Git operations from the web interface.",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1793612651,
				"version": "0.4.14",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "development",
				"spec": "@linxin666/dsh-client-ui-git-graph@0.4.14"
			},
			{
				"name": "@linxin666/dsh-remote-web-ui",
				"titleZh": "扫码远程访问",
				"titleEn": "Remote Web UI",
				"descZh": "通过局域网或 Cloudflare 隧道扫码配对手机与电脑，访问同一网页界面。",
				"descEn": "Pair phones and computers with the web interface over LAN or an optional Cloudflare tunnel",
				"keywords": [],
				"stars": 10701,
				"downloads": 0,
				"publishedAt": 1795511859,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-web",
				"homepage": "",
				"category": "integrations",
				"spec": "@linxin666/dsh-remote-web-ui@0.4.22"
			},
			{
				"name": "@linxin666/dsh-client-ui-preset-center",
				"titleZh": "预设中心",
				"titleEn": "Preset Center",
				"descZh": "在工坊中下载、注册、停用和卸载社区 Agent 预设。",
				"descEn": "Download, register, disable and uninstall community agent presets from the Workshop.",
				"keywords": [
					"预设工坊",
					"zhu1090093659",
					"market",
					"deepseek-harness",
					"dsh",
					"dsh-web",
					"plugin",
					"preset"
				],
				"stars": 3,
				"downloads": 10251,
				"publishedAt": 1795510460,
				"version": "0.4.22",
				"repo": "https://github.com/zhu1090093659/dsh-presets",
				"homepage": "https://dpharness.com/plugin/zhu1090093659/dsh-presets",
				"category": "workflow",
				"spec": "@linxin666/dsh-client-ui-preset-center@0.4.22"
			},
			{
				"name": "dsh-notify-me",
				"titleZh": "任务通知",
				"titleEn": "Task Notifications",
				"descZh": "为任务完成、提问和审批发送桌面或 Webhook 通知。",
				"descEn": "Show desktop or webhook notifications for task completion, questions and approvals.",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"dsh-web",
					"notification",
					"desktop-notification",
					"notify",
					"notifications"
				],
				"stars": 172,
				"downloads": 9991,
				"publishedAt": 1796135039,
				"version": "1.28.7",
				"repo": "https://github.com/chromoany/dsh-notify-me",
				"homepage": "https://github.com/chromoany/dsh-notify-me#readme",
				"category": "integrations",
				"spec": "dsh-notify-me@1.28.7"
			},
			{
				"name": "dsh-purge",
				"titleZh": "破甲评测",
				"titleEn": "dsh-purge",
				"descZh": "在本机分离宿主拦截与模型拒绝，做受控红队评测",
				"descEn": "DeepSeek Harness 破甲 (mirror of mmparko/dsh-purge) — 全量镜像：全部分支/100 个 tag/完整提交历史。原作者署名见 READ",
				"keywords": [
					"破甲评测",
					"WoYun520",
					"other"
				],
				"stars": 199,
				"downloads": 9843,
				"publishedAt": 1793722595,
				"version": "0.0.0-stage",
				"repo": "https://github.com/WoYun520/dsh-purge",
				"homepage": "https://dpharness.com/plugin/WoYun520/dsh-purge",
				"category": "other",
				"spec": "dsh-purge@0.0.0-stage"
			},
			{
				"name": "dsh-sidebar-fold",
				"titleZh": "侧栏折叠",
				"titleEn": "dsh-sidebar-fold",
				"descZh": "把 DSH 左侧栏的「加项入口」收进宿主的 「更多」行。",
				"descEn": "DSH plugin: fold the sidebar add-on rows under the shipped More row; kept-visible rows and",
				"keywords": [
					"侧栏折叠",
					"drscrewdriver",
					"browser",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 5,
				"downloads": 9935,
				"publishedAt": 1794633557,
				"version": "0.1.6",
				"repo": "https://github.com/drscrewdriver/dsh-sidebar-fold",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-sidebar-fold",
				"category": "browser",
				"spec": "dsh-sidebar-fold@0.1.6"
			},
			{
				"name": "dsh-mobile",
				"titleZh": "DSH Mobile",
				"titleEn": "DSH Mobile",
				"descZh": "通过局域网或可选的远程通道（Tailscale、cpolar、cloudflared、FRP），用手机浏览器或 Android App 安全地使用电脑上的 DSH，支持 HTTPS",
				"descEn": "Use DSH on your computer from a phone browser or the Android app over LAN or optional remo",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"plugin",
					"android",
					"lan",
					"remote-access",
					"tailscale"
				],
				"stars": 1031,
				"downloads": 8495,
				"publishedAt": 1795632885,
				"version": "0.6.18",
				"repo": "https://github.com/saya-ch/dsh-mobile",
				"homepage": "https://github.com/saya-ch/dsh-mobile#readme",
				"category": "integrations",
				"spec": "dsh-mobile@0.6.18"
			},
			{
				"name": "dsh-canvas-tsx-sidebar",
				"titleZh": "Canvas 报告侧栏",
				"titleEn": "dsh-canvas-tsx-sidebar",
				"descZh": "DSHDeepSeek HarnessWeb 插件 —— dsh-better-sidebar 消费插件。",
				"descEn": "DSH 侧边栏插件：把 Qoder Canvas `*.canvas.tsx` 静态解析为结构化报告页，在 dsh-better-sidebar 右侧栏渲染（文件查看器接管 + 页",
				"keywords": [
					"Canvas 报告侧栏",
					"drscrewdriver",
					"browser",
					"deepseek-harness",
					"dsh",
					"dsh-better-sidebar",
					"dsh-bundle",
					"dsh-plugin"
				],
				"stars": 9,
				"downloads": 9489,
				"publishedAt": 1795961989,
				"version": "0.7.11",
				"repo": "https://github.com/drscrewdriver/dsh-canvas-tsx-sidebar",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-canvas-tsx-sidebar",
				"category": "browser",
				"spec": "dsh-canvas-tsx-sidebar@0.7.11"
			},
			{
				"name": "dsh-meme",
				"titleZh": "表情包",
				"titleEn": "Memes",
				"descZh": "在输入框挑选表情包，按情绪或关键词搜索，支持图库安装、导入导出和图片学习。",
				"descEn": "One-click meme picker in the composer, plus a searchable multi-pack library: install packs",
				"keywords": [
					"dsh-plugin",
					"dsh-meme",
					"deepseek-harness",
					"meme",
					"emoticon",
					"sticker",
					"表情包斗图",
					"yyh-001"
				],
				"stars": 614,
				"downloads": 8767,
				"publishedAt": 1795400564,
				"version": "0.1.86",
				"repo": "https://github.com/yyh-001/dsh-meme",
				"homepage": "https://yyh-001.github.io/dsh-meme/",
				"category": "appearance",
				"spec": "dsh-meme@0.1.86"
			},
			{
				"name": "dsh-trust-check",
				"titleZh": "插件能力检查",
				"titleEn": "Trust Check",
				"descZh": "列出已装插件的能力、提示词注入和安装脚本，并提供源码位置。",
				"descEn": "List installed plugins' capabilities, prompt injections and install scripts with source lo",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"audit",
					"capability-disclosure",
					"trust",
					"supply-chain",
					"插件体检"
				],
				"stars": 3,
				"downloads": 8931,
				"publishedAt": 1795792300,
				"version": "0.2.8",
				"repo": "https://github.com/liuwenji007/dsh-trust-check",
				"homepage": "https://github.com/liuwenji007/dsh-trust-check#readme",
				"category": "development",
				"spec": "dsh-trust-check@0.2.8"
			},
			{
				"name": "dsh-boot-suite",
				"titleZh": "开机套件",
				"titleEn": "dsh-boot-suite",
				"descZh": "DeepSeek Harness 开机动画 + 聊天壁纸，一个插件：六幕冷启动动画真声台词/可交互+…",
				"descEn": "DeepSeek Harness 开机动画 + 聊天壁纸，一个插件：六幕冷启动动画（真声台词/可交互）+ 开场视频/底图/大字横幅。双击 安装.cmd 即可，出问题双击 卸载.cm",
				"keywords": [
					"开机套件",
					"LeeRolling",
					"ui",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"plugin",
					"startup-animation"
				],
				"stars": 195,
				"downloads": 8507,
				"publishedAt": 1796049811,
				"version": "2.16.18",
				"repo": "https://github.com/LeeRolling/dsh-boot-suite",
				"homepage": "https://dpharness.com/plugin/LeeRolling/dsh-boot-suite",
				"category": "ui",
				"spec": "dsh-boot-suite@2.16.18"
			},
			{
				"name": "dsh-genui",
				"titleZh": "GenUI",
				"titleEn": "GenUI",
				"descZh": "在回复中渲染图表、表单、计算器与小应用，并将操作反馈给模型。",
				"descEn": "GenUI for DeepSeek Harness: interactive charts, forms, calculators, dashboards, and mini a",
				"keywords": [
					"dsh-plugin",
					"dsh",
					"deepseek-harness",
					"deepseek",
					"harness",
					"genui",
					"generative-ui",
					"chat"
				],
				"stars": 74,
				"downloads": 8485,
				"publishedAt": 1795139479,
				"version": "0.3.4",
				"repo": "https://github.com/lhuans/dsh-genui",
				"homepage": "https://lhuans.github.io/dsh-genui/",
				"category": "interface",
				"spec": "dsh-genui@0.3.4"
			},
			{
				"name": "dsh-auto-memory",
				"titleZh": "文件自动记忆",
				"titleEn": "dsh-auto-memory",
				"descZh": "自动注入 MEMORY.md 索引，管理分类的跨会话记忆文件。",
				"descEn": "Claude Code style auto-memory plugin for DeepSeek Harness: typed memory files + MEMORY.md ",
				"keywords": [
					"deepseek-harness",
					"dsh-plugin",
					"memory",
					"agent",
					"claude-code",
					"持久记忆",
					"AskTheWay",
					"chat"
				],
				"stars": 141,
				"downloads": 7955,
				"publishedAt": 1795981246,
				"version": "1.12.0",
				"repo": "https://github.com/AskTheWay/dsh-auto-memory",
				"homepage": "https://dpharness.com/plugin/AskTheWay/dsh-auto-memory",
				"category": "memory",
				"spec": "dsh-auto-memory@1.12.0"
			},
			{
				"name": "dsh-see-now",
				"titleZh": "实时看屏",
				"titleEn": "See Now",
				"descZh": "让 DSH 实时看屏幕、摄像头或视频文件：按画面变化量给帧打分，只把有变化的几帧拼进一张图。运行时会截取你的屏幕；语音识别使用你自己配置的服务。设置接口会检查宿主认证。",
				"descEn": "Let DSH watch a live screen, camera or video file: frames are scored by how much the pictu",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek",
					"screen-capture",
					"vision",
					"llm",
					"ffmpeg",
					"realtime"
				],
				"stars": 810,
				"downloads": 7145,
				"publishedAt": 1795583754,
				"version": "0.2.9",
				"repo": "https://github.com/SAOS-3624/dsh-see-now",
				"homepage": "https://github.com/SAOS-3624/dsh-see-now#readme",
				"category": "tools",
				"spec": "dsh-see-now@0.2.9"
			},
			{
				"name": "dsh-media-lens",
				"titleZh": "媒体证据透镜",
				"titleEn": "dsh-media-lens",
				"descZh": "媒体感知插件：把本地 video / audio / image 变成结构化证据时间线 / 转写 /…",
				"descEn": "Media evidence lens + provider router for DeepSeek Harness (media_read_video/audio/image; ",
				"keywords": [
					"媒体证据透镜",
					"drscrewdriver",
					"vision"
				],
				"stars": 4,
				"downloads": 7776,
				"publishedAt": 1794676965,
				"version": "0.3.3",
				"repo": "https://github.com/drscrewdriver/dsh-media-lens",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-media-lens",
				"category": "vision",
				"spec": "dsh-media-lens@0.3.3"
			},
			{
				"name": "@tencent-connect/dsh-qqbot",
				"titleZh": "QQ Bot 连接",
				"titleEn": "@tencent-connect/dsh-qqbot",
				"descZh": "通过 QQ Bot 连接 DSH 消息与会话。",
				"descEn": "QQ Bot IM channel plugin for deepseek-harness (dsh)",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"qqbot",
					"qq",
					"cordis",
					"plugin",
					"chatbot"
				],
				"stars": 640,
				"downloads": 7023,
				"publishedAt": 1793375955,
				"version": "0.5.5",
				"repo": "https://github.com/tencent-connect/dsh-qqbot",
				"homepage": "https://github.com/tencent-connect/dsh-qqbot#readme",
				"category": "integrations",
				"spec": "@tencent-connect/dsh-qqbot@0.5.5"
			},
			{
				"name": "dsh-bili-scroll",
				"titleZh": "B 站阅读日报",
				"titleEn": "dsh-bili-scroll",
				"descZh": "读取视频字幕并筛选内容，生成日报与消息提醒。",
				"descEn": "Read video subtitles, select relevant material and produce daily digests and notifications",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"bilibili",
					"mcp",
					"duty",
					"B站日报",
					"c1overzz"
				],
				"stars": 1489,
				"downloads": 6172,
				"publishedAt": 1796098562,
				"version": "2.5.4",
				"repo": "https://github.com/c1overzz/dsh-bili-scroll",
				"homepage": "https://github.com/c1overzz/dsh-bili-scroll#readme",
				"category": "integrations",
				"spec": "dsh-bili-scroll@2.5.4"
			},
			{
				"name": "dsh-m",
				"titleZh": "插件市场",
				"titleEn": "dsh-m",
				"descZh": "DSH 插件市场：Marketplace for DeepSeek Harness plugins · dsh-m",
				"descEn": "DSH 插件市场：Marketplace for DeepSeek Harness plugins · dsh-m",
				"keywords": [
					"插件市场",
					"iasiv5",
					"market",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"marketplace"
				],
				"stars": 36,
				"downloads": 7555,
				"publishedAt": 1795829539,
				"version": "0.12.27",
				"repo": "https://github.com/iasiv5/dsh-m",
				"homepage": "https://dpharness.com/plugin/iasiv5/dsh-m",
				"category": "market",
				"spec": "dsh-m@0.12.27"
			},
			{
				"name": "dsh-date-wrapper",
				"titleZh": "精简日期注入",
				"titleEn": "dsh-date-wrapper",
				"descZh": "Français README",
				"descEn": "Minimal date line for the DeepSeek Harness runtime-context snapshot: 'Current date: 2026-0",
				"keywords": [
					"精简日期注入",
					"drscrewdriver",
					"other",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin",
					"typescript"
				],
				"stars": 4,
				"downloads": 7502,
				"publishedAt": 1791120093,
				"version": "0.4.0",
				"repo": "https://github.com/drscrewdriver/dsh-date-wrapper",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-date-wrapper",
				"category": "other",
				"spec": "dsh-date-wrapper@0.4.0"
			},
			{
				"name": "dsh-xdpool",
				"titleZh": "DSH XD Pool",
				"titleEn": "DSH XD Pool",
				"descZh": "汇总多个账号和供应商的模型，查看用量、设置路由，并提供本机模型网关。",
				"descEn": "Aggregate accounts and provider models, inspect usage, and configure routing and a local g",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"workbuddy",
					"codebuddy",
					"model-provider",
					"multi-account",
					"failover",
					"WorkBuddy 账号池"
				],
				"stars": 648,
				"downloads": 6836,
				"publishedAt": 1795520002,
				"version": "3.0.7",
				"repo": "https://github.com/XDTrees/dsh-xdpool",
				"homepage": "https://github.com/XDTrees/dsh-xdpool#readme",
				"category": "providers",
				"spec": "dsh-xdpool@3.0.7"
			},
			{
				"name": "dsh-unlag",
				"titleZh": "解除卡顿",
				"titleEn": "Unlag",
				"descZh": "热重载已安装插件并刷新界面，依赖 Host 内部接口。管理路由缺少宿主身份认证，仅用于受信本机。",
				"descEn": "Reload installed plugins and refresh the interface using Host internals. Management routes",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"cordis",
					"hot-reload",
					"hmr",
					"解除卡顿",
					"regrevia",
					"tool"
				],
				"stars": 162,
				"downloads": 7316,
				"publishedAt": 1796157621,
				"version": "1.17.14",
				"repo": "https://github.com/regrevia/dsh-unlag",
				"homepage": "https://github.com/regrevia/dsh-unlag#readme",
				"category": "development",
				"spec": "dsh-unlag@1.17.14"
			},
			{
				"name": "dsh-video-storyboard",
				"titleZh": "视频分镜",
				"titleEn": "Video Storyboard",
				"descZh": "将本地或在线视频整理为带时间码的分镜图，支持镜头切分、字幕、OCR 及可选语音转写。需准备 FFmpeg/ffprobe；站点下载可能需要 yt-dlp，OCR 和转写需另配运行环",
				"descEn": "Turn local or online video into timestamped storyboard sheets, with scene cuts, subtitles,",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"video",
					"storyboard",
					"contact-sheet",
					"shot-detection",
					"scene-detection"
				],
				"stars": 620,
				"downloads": 6794,
				"publishedAt": 1795583696,
				"version": "0.8.1",
				"repo": "https://github.com/SAOS-3624/dsh-video-storyboard",
				"homepage": "https://github.com/SAOS-3624/dsh-video-storyboard#readme",
				"category": "tools",
				"spec": "dsh-video-storyboard@0.8.1"
			},
			{
				"name": "@zseven-w/dsh-openpencil",
				"titleZh": "OpenPencil 设计工具",
				"titleEn": "@zseven-w/dsh-openpencil",
				"descZh": "在会话中预览、检查与编辑 OpenPencil 设计文档。",
				"descEn": "Preview, inspect, and edit real .op OpenPencil design documents inside DSH conversations —",
				"keywords": [
					"dsh",
					"openpencil",
					"plugin",
					"design"
				],
				"stars": 7411,
				"downloads": 0,
				"publishedAt": 1795394922,
				"version": "0.1.0-rc.16",
				"repo": "https://github.com/ZSeven-W/openpencil",
				"homepage": "",
				"category": "interface",
				"spec": "@zseven-w/dsh-openpencil@0.1.0-rc.16"
			},
			{
				"name": "dsh-fish-soul",
				"titleZh": "鱼魂",
				"titleEn": "dsh-fish-soul",
				"descZh": "让一个 QQ 小号背后有\"同一个人\"：固定人格、按人记记忆、有自己的生活节奏、会主动开口；同一个\"她\"同时出现在…",
				"descEn": "鱼 · 单角色人格与按人记忆：可纠正、有印象、能导入旧聊天记录，日程自走与主动开口；直连 SnowLuma 收发 QQ（群默认拒绝，要列白名单或开「所有群」才回；没发出去的回复排队",
				"keywords": [
					"鱼魂",
					"Britneycode",
					"platform",
					"bilibili",
					"chatbot",
					"douyin",
					"dsh",
					"dsh-plugin"
				],
				"stars": 60,
				"downloads": 7286,
				"publishedAt": 1796062136,
				"version": "0.19.17",
				"repo": "https://github.com/Britneycode/dsh-fish-soul",
				"homepage": "https://dpharness.com/plugin/Britneycode/dsh-fish-soul",
				"category": "platform",
				"spec": "dsh-fish-soul@0.19.17"
			},
			{
				"name": "@eddyskywalker/dsh-chatgpt-subscription",
				"titleZh": "ChatGPT 订阅",
				"titleEn": "ChatGPT Subscription",
				"descZh": "通过 ChatGPT 订阅在 DSH 中使用 Codex 模型。",
				"descEn": "DSH provider plugin for Codex access through a ChatGPT subscription.",
				"keywords": [
					"dsh-plugin",
					"dsh",
					"deepseek-harness",
					"chatgpt",
					"codex",
					"openai",
					"provider",
					"ChatGPT 订阅接入"
				],
				"stars": 108,
				"downloads": 7228,
				"publishedAt": 1796150241,
				"version": "1.0.1",
				"repo": "https://github.com/Aa728848/dsh-chatgpt-subscription",
				"homepage": "https://github.com/Aa728848/dsh-chatgpt-subscription#readme",
				"category": "providers",
				"spec": "@eddyskywalker/dsh-chatgpt-subscription@1.0.1"
			},
			{
				"name": "dsh-connect-trae",
				"titleZh": "Trae 模型接入",
				"titleEn": "Trae Connect",
				"descZh": "接入本机已登录的 Trae 模型，分别管理国内与国际供应商。",
				"descEn": "Connect locally signed-in Trae models with separate domestic and international providers.",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"trae",
					"model-provider",
					"usage",
					"credits",
					"Trae 模型接入",
					"dingminhua"
				],
				"stars": 302,
				"downloads": 7017,
				"publishedAt": 1796061349,
				"version": "4.19.6",
				"repo": "https://github.com/dingminhua/dsh-connect-trae",
				"homepage": "https://github.com/dingminhua/dsh-connect-trae#readme",
				"category": "providers",
				"spec": "dsh-connect-trae@4.19.6"
			},
			{
				"name": "dsh-fish-memory",
				"titleZh": "鱼的记忆",
				"titleEn": "Fish Memory",
				"descZh": "为会话提供带时间和遗忘机制的长期记忆，支持检索、长期事实及会话或工作区记忆库。提炼与扩词使用已配置模型；作者 Yuuyuko-uu，采用包内自定义许可。",
				"descEn": "Long-term conversation memory with decay, retrieval and session or workspace libraries. Ex",
				"keywords": [
					"deepseek-harness",
					"dsh-plugin",
					"memory",
					"long-term-memory",
					"ai-companion",
					"鱼的记忆",
					"Yuuyuko-uu",
					"chat"
				],
				"stars": 559,
				"downloads": 6672,
				"publishedAt": 1795609356,
				"version": "1.6.7",
				"repo": "https://github.com/Yuuyuko-uu/dsh-fish-memory",
				"homepage": "https://dpharness.com/plugin/Yuuyuko-uu/dsh-fish-memory",
				"category": "memory",
				"spec": "dsh-fish-memory@1.6.7"
			},
			{
				"name": "dsh-plugin-subscriptions",
				"titleZh": "dsh-plugin-subscriptions",
				"titleEn": "dsh-plugin-subscriptions",
				"descZh": "将 ChatGPT Codex、Claude、Grok、GitHub Copilot 和 Google Antigravity 账号接入 DSH，支持登录、多账号及用量管理。令牌保",
				"descEn": "Use ChatGPT Codex, Claude, Grok, GitHub Copilot and Google Antigravity accounts as DSH mod",
				"keywords": [
					"deepseek-harness",
					"dsh-plugin",
					"llm",
					"oauth",
					"chatgpt",
					"codex",
					"claude",
					"grok"
				],
				"stars": 651,
				"downloads": 6542,
				"publishedAt": 1796011036,
				"version": "0.9.16",
				"repo": "https://github.com/V1ki/dsh-plugin-subscriptions",
				"homepage": "https://dpharness.com/plugin/V1ki/dsh-plugin-subscriptions",
				"category": "providers",
				"spec": "dsh-plugin-subscriptions@0.9.16"
			},
			{
				"name": "dsh-cite",
				"titleZh": "文献引用助手",
				"titleEn": "dsh-cite",
				"descZh": "在「文献引力星图」中拖拽编排文献、核查 DOI、1 键消解 Crossref 差异并直接复制或导出投稿级引文。",
				"descEn": "DeepSeek Harness 学术引文工作台与 6 个 AI 工具：文献引力星图（拖拽/滚轮缩放/500 篇流畅）+ 悬浮 Zettelkasten 索引卡（1 键切排序列表）",
				"keywords": [
					"文献引用助手",
					"STARDUSTLC666",
					"market",
					"academic",
					"agent-tools",
					"ai-agent",
					"apa",
					"bibliography"
				],
				"stars": 5,
				"downloads": 7070,
				"publishedAt": 1793089715,
				"version": "0.7.3",
				"repo": "https://github.com/STARDUSTLC666/dsh-cite",
				"homepage": "https://dpharness.com/plugin/STARDUSTLC666/dsh-cite",
				"category": "market",
				"spec": "dsh-cite@0.7.3"
			},
			{
				"name": "tokentracker-cli",
				"titleZh": "Token 用量追踪",
				"titleEn": "TokenTracker",
				"descZh": "跨所有 CLI，看清你到底在 AI 上花了多少钱",
				"descEn": "Local-first AI token usage & cost tracker for 31 coding tools incl. Claude Code, Codex, Cu",
				"keywords": [
					"Token 用量追踪",
					"xiufengsun",
					"ui",
					"ai-coding-tools",
					"ai-tools",
					"antigravity",
					"claude-code",
					"cli"
				],
				"stars": 2195,
				"downloads": 4432,
				"publishedAt": 1795509659,
				"version": "1.5.27",
				"repo": "https://github.com/xiufengsun/TokenTracker",
				"homepage": "https://dpharness.com/plugin/xiufengsun/TokenTracker",
				"category": "ui",
				"spec": "tokentracker-cli@1.5.27"
			},
			{
				"name": "dsh-drawai",
				"titleZh": "dsh-drawai",
				"titleEn": "dsh-drawai",
				"descZh": "在侧栏编辑画布，并通过语义绘图工具读写 .drawio 文件。",
				"descEn": "Edit a sidebar canvas and read or update .drawio files through diagram tools.",
				"keywords": [
					"deepseek",
					"harness",
					"dsh",
					"dsh-plugin",
					"diagram",
					"drawio",
					"mxfile",
					"canvas"
				],
				"stars": 946,
				"downloads": 5324,
				"publishedAt": 1795452573,
				"version": "0.4.10",
				"repo": "https://github.com/fourzkw/dsh-drawai",
				"homepage": "https://dpharness.com/plugin/fourzkw/dsh-drawai",
				"category": "tools",
				"spec": "dsh-drawai@0.4.10"
			},
			{
				"name": "dsh-go-exam-helper",
				"titleZh": "答题助手",
				"titleEn": "dsh-go-exam-helper",
				"descZh": "DSH Go 答题助手：盯住考试页面，把答案弹成顶部通知。题库可选，非 DSH Go 宿主安装后无动作。",
				"descEn": "DSH Go 答题助手：盯住考试页面，把答案弹成顶部通知。题库可选，非 DSH Go 宿主安装后无动作。",
				"keywords": [
					"答题助手",
					"aishenkiki",
					"other",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"exam"
				],
				"stars": 15,
				"downloads": 6148,
				"publishedAt": 1795741794,
				"version": "1.7.13",
				"repo": "https://github.com/aishenkiki/dsh-go-exam-helper",
				"homepage": "https://dpharness.com/plugin/aishenkiki/dsh-go-exam-helper",
				"category": "other",
				"spec": "dsh-go-exam-helper@1.7.13"
			},
			{
				"name": "dsh-guizang-design",
				"titleZh": "歸藏设计",
				"titleEn": "dsh-guizang-design",
				"descZh": "歸藏设计 · DeepSeek Harness 插件：网页 PPT、图文卡片、网页排版、去 AI 味四个…",
				"descEn": "歸藏设计 · DeepSeek Harness 插件：网页 PPT、图文卡片、网页排版、去 AI 味四个 skill，一套设计系统；作品库、内容生产工作流、语气档案",
				"keywords": [
					"歸藏设计",
					"op7418",
					"other",
					"deepseek-harness",
					"design-system",
					"dsh-plugin",
					"skills"
				],
				"stars": 1150,
				"downloads": 4881,
				"publishedAt": 1793866001,
				"version": "0.1.4",
				"repo": "https://github.com/op7418/dsh-guizang-design",
				"homepage": "https://dpharness.com/plugin/op7418/dsh-guizang-design",
				"category": "other",
				"spec": "dsh-guizang-design@0.1.4"
			},
			{
				"name": "dsh-market-pro",
				"titleZh": "安全插件市场",
				"titleEn": "dsh-market-pro",
				"descZh": "面向智能体的 DSH 插件、技能与 MCP 市场：30,000+ 已核实插件、100 个精选技能与 200 个精选…",
				"descEn": "DSH（DeepSeek Harness）AI 原生插件·技能·MCP 市场：30,000+ 核实插件、100 精选技能与 MCP，内置 /market-pro AI 选型、一键批",
				"keywords": [
					"安全插件市场",
					"bruc3van",
					"market",
					"agent-skills",
					"ai-agent",
					"deepseek",
					"deepseek-harness",
					"dsh"
				],
				"stars": 28,
				"downloads": 5982,
				"publishedAt": 1795799941,
				"version": "1.20.0",
				"repo": "https://github.com/bruc3van/dsh-market-pro",
				"homepage": "https://dpharness.com/plugin/bruc3van/dsh-market-pro",
				"category": "market",
				"spec": "dsh-market-pro@1.20.0"
			},
			{
				"name": "dsh-music-panel",
				"titleZh": "音乐播放面板",
				"titleEn": "dsh-music-panel",
				"descZh": "在 DeepSeek Harness 里，把本地曲库、在线音乐和自建服务器装进一台播放器。",
				"descEn": "Local music panel for DeepSeek Harness: scan a folder, browse tracks with covers and tags,",
				"keywords": [
					"音乐播放面板",
					"Aliboder",
					"browser",
					"deepseek-harness",
					"dsh-plugin",
					"lyrics",
					"music-player"
				],
				"stars": 48,
				"downloads": 5946,
				"publishedAt": 1796133818,
				"version": "0.50.0",
				"repo": "https://github.com/Aliboder/dsh-music-panel",
				"homepage": "https://dpharness.com/plugin/Aliboder/dsh-music-panel",
				"category": "browser",
				"spec": "dsh-music-panel@0.50.0"
			},
			{
				"name": "@240xu/dsh-websearch",
				"titleZh": "聚合网页搜索",
				"titleEn": "dsh-websearch",
				"descZh": "@240xu/dsh-websearch",
				"descEn": "Unified web search provider for DSH",
				"keywords": [
					"聚合网页搜索",
					"240xu",
					"model",
					"deepseek-harness",
					"dsh-plugin",
					"search-engine",
					"web-search"
				],
				"stars": 10,
				"downloads": 5747,
				"publishedAt": 1795938113,
				"version": "2.16.1",
				"repo": "https://github.com/240xu/dsh-websearch",
				"homepage": "https://dpharness.com/plugin/240xu/dsh-websearch",
				"category": "model",
				"spec": "@240xu/dsh-websearch@2.16.1"
			},
			{
				"name": "dsh-chatgpt-sub",
				"titleZh": "ChatGPT 订阅接入",
				"titleEn": "dsh-chatgpt-sub",
				"descZh": "一个 DeepSeek Harness 插件：通过 OpenAI 官方的 Sign in with…",
				"descEn": "ChatGPT Subscription - a DeepSeek Harness plugin: bind your ChatGPT account via official O",
				"keywords": [
					"ChatGPT 订阅接入",
					"songoao25",
					"model",
					"ai-agents",
					"awesome-dsh-plugin",
					"chatgpt",
					"codex",
					"deepseek-harness"
				],
				"stars": 53,
				"downloads": 5633,
				"publishedAt": 1795510481,
				"version": "0.11.0",
				"repo": "https://github.com/songoao25/dsh-chatgpt-sub",
				"homepage": "https://dpharness.com/plugin/songoao25/dsh-chatgpt-sub",
				"category": "model",
				"spec": "dsh-chatgpt-sub@0.11.0"
			},
			{
				"name": "dsh-remotion",
				"titleZh": "React 视频工坊",
				"titleEn": "dsh-remotion",
				"descZh": "在 DeepSeek Harness 中用 React 创作、预演并导出高清 MP4 视频。",
				"descEn": "DeepSeek Harness React 视频创作工作台：默认 OP-DSH 硬件多轨导演台（实时监看屏 / 24-LED 矩阵 / 可擦洗多轨时间轴，1 键切表单），内置官方",
				"keywords": [
					"React 视频工坊",
					"STARDUSTLC666",
					"tool",
					"agent-tools",
					"ai-agent",
					"deepseek",
					"deepseek-harness",
					"dsh"
				],
				"stars": 45,
				"downloads": 5602,
				"publishedAt": 1795581477,
				"version": "0.13.4",
				"repo": "https://github.com/STARDUSTLC666/dsh-remotion",
				"homepage": "https://dpharness.com/plugin/STARDUSTLC666/dsh-remotion",
				"category": "tool",
				"spec": "dsh-remotion@0.13.4"
			},
			{
				"name": "dsh-plugin-memory",
				"titleZh": "长期记忆库",
				"titleEn": "dsh-plugin-memory",
				"descZh": "给 DeepSeek Harness 的长期记忆 —— 一个可迁移的 markdown…",
				"descEn": "给 DeepSeek Harness 的长期记忆 —— 一个可迁移的 markdown…",
				"keywords": [
					"长期记忆库",
					"LittleBlackTong",
					"chat",
					"dsh-plugin"
				],
				"stars": 48,
				"downloads": 5587,
				"publishedAt": 1795487428,
				"version": "0.21.0",
				"repo": "https://github.com/LittleBlackTong/dsh-plugin-memory",
				"homepage": "https://dpharness.com/plugin/LittleBlackTong/dsh-plugin-memory",
				"category": "chat",
				"spec": "dsh-plugin-memory@0.21.0"
			},
			{
				"name": "@zaofan/dsh-qqbot",
				"titleZh": "QQ Bot 消息通道",
				"titleEn": "@zaofan/dsh-qqbot",
				"descZh": "通过 QQ Bot 为 DSH 提供即时消息通道。",
				"descEn": "QQ Bot IM channel plugin for deepseek-harness (dsh)",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"qqbot",
					"qq-bot",
					"chatbot",
					"ai-agent",
					"cordis"
				],
				"stars": 289,
				"downloads": 5330,
				"publishedAt": 1796140448,
				"version": "1.13.45",
				"repo": "https://github.com/zaofan-make/dsh-qqbot",
				"homepage": "https://github.com/zaofan-make/dsh-qqbot#readme",
				"category": "integrations",
				"spec": "@zaofan/dsh-qqbot@1.13.45"
			},
			{
				"name": "dsh-media-desk",
				"titleZh": "自媒体工作台",
				"titleEn": "Media Desk",
				"descZh": "记一句灵感，一键做出口播脚本、标题、视频封面、配图和黑白线稿分镜。文字与图片模型使用你自己配置的密钥；可选的账号导入通过 monid 命令行。所有接口都需要 DSH 宿主认证。",
				"descEn": "Jot down an idea and get a voice-over script, titles, video covers, illustrations and blac",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"dsh-plugin",
					"自媒体工作台",
					"woniuniuniu",
					"market",
					"content-creation",
					"deepseek"
				],
				"stars": 1805,
				"downloads": 3639,
				"publishedAt": 1794762732,
				"version": "2.7.2",
				"repo": "https://github.com/woniuniuniu/dsh-media-desk",
				"homepage": "https://github.com/woniuniuniu/dsh-media-desk#readme",
				"category": "workflow",
				"spec": "dsh-media-desk@2.7.2"
			},
			{
				"name": "dsh-hyperframes",
				"titleZh": "HTML 视频工坊",
				"titleEn": "dsh-hyperframes",
				"descZh": "在 DeepSeek Harness 中用 HTML / GSAP 创作、预演并导出高清 MP4 视频。",
				"descEn": "DeepSeek Harness HTML 视频创作工作台：默认 OP-DSH 硬件多轨导演台（实时监看屏 / 24-LED 矩阵 / 可擦洗多轨时间轴，1 键切表单），内置官方 ",
				"keywords": [
					"HTML 视频工坊",
					"STARDUSTLC666",
					"tool",
					"agent-tools",
					"ai-agent",
					"animation",
					"deepseek",
					"deepseek-harness"
				],
				"stars": 40,
				"downloads": 5368,
				"publishedAt": 1795581483,
				"version": "0.14.4",
				"repo": "https://github.com/STARDUSTLC666/dsh-hyperframes",
				"homepage": "https://dpharness.com/plugin/STARDUSTLC666/dsh-hyperframes",
				"category": "tool",
				"spec": "dsh-hyperframes@0.14.4"
			},
			{
				"name": "@model-arena/dsh-better-sidebar",
				"titleZh": "增强侧边栏",
				"titleEn": "Better Sidebar",
				"descZh": "在同一侧栏查看文件、编辑器、变更、任务和旁聊，各会话分别保存状态，也可供其他插件扩展。",
				"descEn": "Better Sidebar for DSH: file tree, editor, changes, tasks and side chat in one column, kep",
				"keywords": [],
				"stars": 5403,
				"downloads": 0,
				"publishedAt": 1791412296,
				"version": "0.24.3",
				"repo": "https://github.com/omdsh-dev/DSH-better-sidebar",
				"homepage": "",
				"category": "providers",
				"spec": "@model-arena/dsh-better-sidebar@0.24.3"
			},
			{
				"name": "dsh-opencode-go",
				"titleZh": "OpenCode Go 接入",
				"titleEn": "OpenCode Go",
				"descZh": "在 DSH 中管理 OpenCode Go 模型与多个账号，并显示订阅额度。",
				"descEn": "Manage OpenCode Go models and multiple accounts with subscription quota displays in DSH.",
				"keywords": [
					"deepseek-harness",
					"dsh-plugin",
					"dsh",
					"opencode",
					"opencode-go",
					"llm",
					"cordis",
					"OpenCode Go 接入"
				],
				"stars": 388,
				"downloads": 5013,
				"publishedAt": 1796045666,
				"version": "0.5.3",
				"repo": "https://github.com/Duskriver/dsh-opencode-go",
				"homepage": "https://github.com/Duskriver/dsh-opencode-go#readme",
				"category": "providers",
				"spec": "dsh-opencode-go@0.5.3"
			},
			{
				"name": "dsh-console-hm",
				"titleZh": "手机控制台",
				"titleEn": "dsh-console-hm",
				"descZh": "DSH控制台面板dsh-console",
				"descEn": "DSH console panel: scan a QR code and control your DSH desktop from your phone",
				"keywords": [
					"手机控制台",
					"ChenJun25",
					"desktop",
					"deepseek-harness",
					"dsh-plugin",
					"mobile",
					"qr-code",
					"remote-control"
				],
				"stars": 29,
				"downloads": 5290,
				"publishedAt": 1796117806,
				"version": "0.7.2",
				"repo": "https://github.com/ChenJun25/dsh-console-hm",
				"homepage": "https://dpharness.com/plugin/ChenJun25/dsh-console-hm",
				"category": "desktop",
				"spec": "dsh-console-hm@0.7.2"
			},
			{
				"name": "dsh-world",
				"titleZh": "鲸鲸世界",
				"titleEn": "dsh-world",
				"descZh": "给鲸鲸一个完整的世界自唤醒的主动世界线，记忆架构，配套的压缩策略，人设卡，微信QQ渠道，自进化的电脑操作，多世界实例运转…",
				"descEn": "给鲸鲸一个完整的世界(自唤醒的主动世界线，记忆架构，配套的压缩策略，人设卡，微信QQ渠道，自进化的电脑操作，多世界实例运转等多项能力)",
				"keywords": [
					"鲸鲸世界",
					"chenkezhen480",
					"market",
					"dsh",
					"dsh-plugin"
				],
				"stars": 487,
				"downloads": 4820,
				"publishedAt": 1795578282,
				"version": "0.8.5",
				"repo": "https://github.com/chenkezhen480/dsh-world",
				"homepage": "https://dpharness.com/plugin/chenkezhen480/dsh-world",
				"category": "market",
				"spec": "dsh-world@0.8.5"
			},
			{
				"name": "@furongjun1999/dsh-memory",
				"titleZh": "灵枢记忆",
				"titleEn": "Lingshu Memory",
				"descZh": "将会话知识保存到 Markdown 认知图，提供召回与反思工具。",
				"descEn": "Store conversation knowledge in Markdown cognitive graphs with recall and reflection tools",
				"keywords": [
					"deepseek",
					"dsh",
					"dsh-plugin",
					"cordis",
					"memory",
					"agent",
					"aeis",
					"lingshu"
				],
				"stars": 768,
				"downloads": 4482,
				"publishedAt": 1796006153,
				"version": "0.11.2",
				"repo": "https://github.com/FuRongJun-1999/dsh-memory",
				"homepage": "https://dpharness.com/plugin/FuRongJun-1999/dsh-memory",
				"category": "workflow",
				"spec": "@furongjun1999/dsh-memory@0.11.2"
			},
			{
				"name": "dsh-design-studio",
				"titleZh": "设计工作台",
				"titleEn": "dsh-design-studio",
				"descZh": "设计工作台：一句话做出三个方向，挑一个做全套，点一下就改",
				"descEn": "DSH 设计工作台：模型画的界面摆上画布，点一下就改，还有设计市场。 · Design canvas for DeepSeek Harness (DSH): web, app, m",
				"keywords": [
					"设计工作台",
					"OrderG-X",
					"market",
					"ai-agent",
					"canvas",
					"deepseek",
					"deepseek-harness",
					"design-canvas"
				],
				"stars": 172,
				"downloads": 5046,
				"publishedAt": 1796149283,
				"version": "2.2.1",
				"repo": "https://github.com/OrderG-X/dsh-design-studio",
				"homepage": "https://dpharness.com/plugin/OrderG-X/dsh-design-studio",
				"category": "market",
				"spec": "dsh-design-studio@2.2.1"
			},
			{
				"name": "dsh-at-file",
				"titleZh": "工作区路径引用",
				"titleEn": "dsh-at-file",
				"descZh": "最新版官方 DeepSeek Harness 已经内置 @file 和 @session…",
				"descEn": "Codex-style @file mentions for DeepSeek Harness: search workspace files in the composer an",
				"keywords": [
					"工作区路径引用",
					"FSMargoo",
					"market",
					"dsh",
					"dsh-plugin"
				],
				"stars": 547,
				"downloads": 4616,
				"publishedAt": 1787153426,
				"version": "0.6.3",
				"repo": "https://github.com/FSMargoo/dsh-at-file",
				"homepage": "https://dpharness.com/plugin/FSMargoo/dsh-at-file",
				"category": "market",
				"spec": "dsh-at-file@0.6.3"
			},
			{
				"name": "dsh-roost",
				"titleZh": "QQ 桥接",
				"titleEn": "dsh-roost",
				"descZh": "DSH 插件：让 AI 通过 Roost 住进 QQ —— 官方接口，不用 hook 客户端",
				"descEn": "DSH 插件：让 AI 通过 Roost 住进 QQ —— 官方接口，不用 hook 客户端",
				"keywords": [
					"QQ 桥接",
					"roost-qq",
					"platform",
					"agent",
					"ai-companion",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 56,
				"downloads": 4989,
				"publishedAt": 1795682538,
				"version": "1.4.6",
				"repo": "https://github.com/roost-qq/dsh-roost",
				"homepage": "https://dpharness.com/plugin/roost-qq/dsh-roost",
				"category": "platform",
				"spec": "dsh-roost@1.4.6"
			},
			{
				"name": "meow-memory",
				"titleZh": "Meow 跨会话记忆",
				"titleEn": "meow-memory",
				"descZh": "通过 SQLite 分层记忆、检索工具与自动反思保存项目知识。",
				"descEn": "Cross-session project memory for DeepSeek Harness: seven-layer SQLite memory, first-turn s",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"memory",
					"agent-memory",
					"project-memory",
					"七层记忆库",
					"Phant0Meow"
				],
				"stars": 414,
				"downloads": 4557,
				"publishedAt": 1795966173,
				"version": "0.33.4",
				"repo": "https://github.com/Phant0Meow/dsh-meow-memory",
				"homepage": "https://dpharness.com/plugin/Phant0Meow/dsh-meow-memory",
				"category": "memory",
				"spec": "meow-memory@0.33.4"
			},
			{
				"name": "dsh-onebot-qq",
				"titleZh": "QQ 通道",
				"titleEn": "dsh-onebot",
				"descZh": "给 DeepSeek Harness 加上 QQ 通道的 OneBot 11 插件。一个 OneBot 11 插件，为…",
				"descEn": "给 DeepSeek Harness 加上 QQ 通道的 OneBot 11 插件。一个 OneBot 11 插件，为…",
				"keywords": [
					"QQ 通道",
					"mario841859784",
					"tool",
					"dsh-plugin"
				],
				"stars": 24,
				"downloads": 4929,
				"publishedAt": 1795608335,
				"version": "0.11.1",
				"repo": "https://github.com/mario841859784/dsh-onebot",
				"homepage": "https://dpharness.com/plugin/mario841859784/dsh-onebot",
				"category": "tool",
				"spec": "dsh-onebot-qq@0.11.1"
			},
			{
				"name": "dsh-prompt-rewriter",
				"titleZh": "提示词改写",
				"titleEn": "Prompt Rewriter",
				"descZh": "使用当前或指定模型，在发送前原地改写输入框草稿，可参考近期上下文并按需带入图片。会消耗模型额度，改写后由你编辑和发送。",
				"descEn": "Rewrite a composer draft before sending with the current or a chosen model. Can include re",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"cordis",
					"plugin",
					"prompt",
					"prompt-engineering",
					"提示词改写",
					"huaguoxingkong"
				],
				"stars": 324,
				"downloads": 4553,
				"publishedAt": 1795866895,
				"version": "1.10.2",
				"repo": "https://github.com/huaguoxingkong/dsh-prompt-rewriter",
				"homepage": "https://github.com/huaguoxingkong/dsh-prompt-rewriter#readme",
				"category": "tools",
				"spec": "dsh-prompt-rewriter@1.10.2"
			},
			{
				"name": "dsh-chat-import",
				"titleZh": "聊天记录导入",
				"titleEn": "Chat Import",
				"descZh": "将 AI 编程助手聊天记录导入为可继续对话的 DeepSeek Harness 会话。",
				"descEn": "Import AI coding agent conversations as resumable DeepSeek Harness sessions.",
				"keywords": [
					"deepseek-harness",
					"dsh-plugin",
					"dsh",
					"claude-code",
					"codex",
					"chatgpt",
					"cursor",
					"gemini"
				],
				"stars": 336,
				"downloads": 4540,
				"publishedAt": 1795437373,
				"version": "0.26.9",
				"repo": "https://github.com/Nwflower/dsh-chat-import",
				"homepage": "https://github.com/Nwflower/dsh-chat-import",
				"category": "tools",
				"spec": "dsh-chat-import@0.26.9"
			},
			{
				"name": "dsh-config-manager",
				"titleZh": "配置管理器",
				"titleEn": "Config Manager",
				"descZh": "备份、恢复、导入导出和同步 DSH 设置、插件、MCP、技能、预设与工作区，方便迁移到新机器。",
				"descEn": "Back up, restore, export, import, migrate and sync your complete DSH configuration: settin",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"dsh-plugin",
					"cordis",
					"plugin",
					"backup",
					"restore",
					"export"
				],
				"stars": 409,
				"downloads": 4408,
				"publishedAt": 1795977459,
				"version": "0.13.0",
				"repo": "https://github.com/xiajiajun516/dsh-config-manager",
				"homepage": "https://dpharness.com/plugin/xiajiajun516/dsh-config-manager",
				"category": "tools",
				"spec": "dsh-config-manager@0.13.0"
			},
			{
				"name": "@bananasoldier01/dsh-tidychat",
				"titleZh": "会话时间线整理",
				"titleEn": "dsh-tidychat",
				"descZh": "DSH Web 会话时间线整理：轮次自动折叠只留结论+ 过程/结论分隔线 + 边缘导航消息轨左右贴边 / 横线·圆点+…",
				"descEn": "DSH Web 会话时间线整理：轮次自动折叠（只留结论）+ 过程/结论分隔线 + 边缘导航消息轨（左右贴边 / 横线·圆点）+ 智能加载更早历史；可接管 DSH 0.1.2+ 官方",
				"keywords": [
					"会话时间线整理",
					"BananaSoldier01",
					"ui",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"dsh-plugins",
					"dsh-web"
				],
				"stars": 10,
				"downloads": 4761,
				"publishedAt": 1790755404,
				"version": "0.4.0",
				"repo": "https://github.com/BananaSoldier01/dsh-tidychat",
				"homepage": "https://dpharness.com/plugin/BananaSoldier01/dsh-tidychat",
				"category": "ui",
				"spec": "@bananasoldier01/dsh-tidychat@0.4.0"
			},
			{
				"name": "@senguoyun/dsh-arkme",
				"titleZh": "方舟社区套件",
				"titleEn": "arkme-dsh-plugin",
				"descZh": "Arkme DSH 插件",
				"descEn": "Arkme account, records, chat and interwoven-moments integration for DeepSeek Harness",
				"keywords": [
					"方舟社区套件",
					"arkme-senx",
					"market"
				],
				"stars": 4,
				"downloads": 4761,
				"publishedAt": 1795884626,
				"version": "3.0.89",
				"repo": "https://github.com/arkme-senx/arkme-dsh-plugin",
				"homepage": "https://dpharness.com/plugin/arkme-senx/arkme-dsh-plugin",
				"category": "market",
				"spec": "@senguoyun/dsh-arkme@3.0.89"
			},
			{
				"name": "@agentscope-ai/reme-dsh-plugin",
				"titleZh": "ReMe 长期记忆",
				"titleEn": "ReMe Memory",
				"descZh": "将完成的对话保存为 Markdown 记忆，提供检索和长期记忆整理。",
				"descEn": "Save completed conversations as Markdown memories and provide retrieval and long-term memo",
				"keywords": [
					"reme",
					"memory",
					"deepseek-harness",
					"dsh",
					"plugin",
					"智能体记忆库",
					"agentscope-ai",
					"chat"
				],
				"stars": 3880,
				"downloads": 837,
				"publishedAt": 1793934837,
				"version": "0.1.3",
				"repo": "https://github.com/agentscope-ai/ReMe",
				"homepage": "https://dpharness.com/plugin/agentscope-ai/ReMe",
				"category": "memory",
				"spec": "@agentscope-ai/reme-dsh-plugin@0.1.3"
			},
			{
				"name": "@anysearch/anysearch-dsh",
				"titleZh": "AnySearch 搜索",
				"titleEn": "AnySearch",
				"descZh": "为 DSH 接入 AnySearch 网页搜索、正文抓取与高级检索工具。",
				"descEn": "Connect AnySearch web search, page fetching and advanced search tools to DSH.",
				"keywords": [
					"anysearch",
					"deepseek-harness",
					"dsh-plugin",
					"web-search",
					"web-fetch",
					"AnySearch 搜索插件",
					"anysearch-team",
					"search"
				],
				"stars": 712,
				"downloads": 3835,
				"publishedAt": 1791622568,
				"version": "0.1.8",
				"repo": "https://github.com/anysearch-team/anysearch-dsh",
				"homepage": "https://github.com/anysearch-team/anysearch-dsh#readme",
				"category": "tools",
				"spec": "@anysearch/anysearch-dsh@0.1.8"
			},
			{
				"name": "@ssamurias/dsh-fish",
				"titleZh": "大肥鱼养成",
				"titleEn": "dsh-fish",
				"descZh": "DSH插件：养一个会自己刷b站会成长的agent：不通过面板配置，通过学习诞生人格。",
				"descEn": "DSH插件：养一个会自己刷b站会成长的agent：不通过面板配置，通过学习诞生人格。",
				"keywords": [
					"大肥鱼养成",
					"mochi-fish",
					"other",
					"agent",
					"deepseek-harness",
					"dsh-plugin",
					"pet",
					"typescript"
				],
				"stars": 198,
				"downloads": 4338,
				"publishedAt": 1795605527,
				"version": "1.1.1",
				"repo": "https://github.com/mochi-fish/dsh-fish",
				"homepage": "https://dpharness.com/plugin/mochi-fish/dsh-fish",
				"category": "other",
				"spec": "@ssamurias/dsh-fish@1.1.1"
			},
			{
				"name": "stratagate-dsh",
				"titleZh": "分层证据记忆",
				"titleEn": "StrataGate-AgentMemory",
				"descZh": "Recent memories stay detailed. Older ones grow concise.…",
				"descEn": "Recent memories stay detailed. Older ones grow concise. Important ones live on.近期记忆保持详细，旧记",
				"keywords": [
					"分层证据记忆",
					"diqierjia",
					"chat",
					"agent-memory",
					"ai-agents",
					"cross-session-memory",
					"deepseek-harness",
					"dsh"
				],
				"stars": 124,
				"downloads": 4259,
				"publishedAt": 1795598602,
				"version": "0.3.69",
				"repo": "https://github.com/diqierjia/StrataGate-AgentMemory",
				"homepage": "https://dpharness.com/plugin/diqierjia/StrataGate-AgentMemory",
				"category": "chat",
				"spec": "stratagate-dsh@0.3.69"
			},
			{
				"name": "dsh-video-skin",
				"titleZh": "视频皮肤",
				"titleEn": "Video Skin",
				"descZh": "循环视频背景与可跳过的开机短片，支持本地上传和透明度调节。开机声音默认开启，切换深色主题默认先询问。 媒体和外观接口尚无宿主认证，仅用于受信本机。",
				"descEn": "Looping video background and a skippable startup clip, with local media upload and opacity",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"cordis",
					"video",
					"background",
					"wallpaper",
					"boot-animation"
				],
				"stars": 146,
				"downloads": 4167,
				"publishedAt": 1793717176,
				"version": "0.1.6",
				"repo": "https://github.com/Something11235/dsh-video-skin",
				"homepage": "https://github.com/Something11235/dsh-video-skin#readme",
				"category": "appearance",
				"spec": "dsh-video-skin@0.1.6"
			},
			{
				"name": "dsh-vscode-mode",
				"titleZh": "VS Code 编码模式",
				"titleEn": "VS Code Mode",
				"descZh": "提供 Monaco 文件编辑器，逐处审查、采纳或拒绝 Agent 修改，并支持回滚。",
				"descEn": "Add a Monaco editor and review agent edits with per-change acceptance, rejection and rollb",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek",
					"deepseek-harness",
					"plugin",
					"vscode",
					"editor",
					"monaco"
				],
				"stars": 37,
				"downloads": 4252,
				"publishedAt": 1796035188,
				"version": "0.51.0",
				"repo": "https://github.com/Lenonss/DSH_VsCodeMode",
				"homepage": "https://github.com/Lenonss/DSH_VsCodeMode",
				"category": "development",
				"spec": "dsh-vscode-mode@0.51.0"
			},
			{
				"name": "@ljwei-stak/dsh-model-route-bot",
				"titleZh": "模型路由工作台",
				"titleEn": "dsh-model-router",
				"descZh": "DSH Bot · 模型路由",
				"descEn": "Model Router and Bot plugin for DeepSeek Harness",
				"keywords": [
					"模型路由工作台",
					"Alice-Marx",
					"market",
					"dsh-plugin"
				],
				"stars": 1029,
				"downloads": 3208,
				"publishedAt": 1795778118,
				"version": "0.82.6",
				"repo": "https://github.com/Alice-Marx/dsh-model-router",
				"homepage": "https://dpharness.com/plugin/Alice-Marx/dsh-model-router",
				"category": "market",
				"spec": "@ljwei-stak/dsh-model-route-bot@0.82.6"
			},
			{
				"name": "dsh-bundle-antigravity-acp",
				"titleZh": "Antigravity 接入",
				"titleEn": "dsh-antigravity-acp",
				"descZh": "Antigravity ACP for DSH 的二次开源分支：识别 xhigh 档位但不暴露、补齐上下文用量锚点基于…",
				"descEn": "Antigravity ACP for DSH 的二次开源分支：识别 xhigh 档位但不暴露、补齐上下文用量锚点（基于 KouzakiUmi/dsh-antigravity-ac",
				"keywords": [
					"Antigravity 接入",
					"AlaIchhe",
					"other",
					"antigravity",
					"deepseek-harness",
					"dsh-plugin"
				],
				"stars": 6,
				"downloads": 4228,
				"publishedAt": 1796032844,
				"version": "1.2.3",
				"repo": "https://github.com/AlaIchhe/dsh-antigravity-acp",
				"homepage": "https://dpharness.com/plugin/AlaIchhe/dsh-antigravity-acp",
				"category": "other",
				"spec": "dsh-bundle-antigravity-acp@1.2.3"
			},
			{
				"name": "dsh-llm-openai-completions",
				"titleZh": "OpenAI 网关适配器",
				"titleEn": "dsh-llm-openai-completions",
				"descZh": "✅ 0.3.0 复活2026-10-05。 传输接管回归，带着 pi-ai…",
				"descEn": "dsh-llm-openai-completions",
				"keywords": [
					"OpenAI 网关适配器",
					"drscrewdriver",
					"market",
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-bundle",
					"dsh-plugin"
				],
				"stars": 9,
				"downloads": 4211,
				"publishedAt": 1791325251,
				"version": "0.4.0",
				"repo": "https://github.com/drscrewdriver/dsh-llm-openai-completions",
				"homepage": "https://dpharness.com/plugin/drscrewdriver/dsh-llm-openai-completions",
				"category": "market",
				"spec": "dsh-llm-openai-completions@0.4.0"
			},
			{
				"name": "@dickpy/dsh-imagegen",
				"titleZh": "多供应商生图",
				"titleEn": "Provider Image Generation",
				"descZh": "在网页界面配置供应商通道，生成或编辑图片。",
				"descEn": "Generate and edit images through configurable provider channels in the web interface.",
				"keywords": [
					"AI 生图工作台",
					"dickpy",
					"vision",
					"dsh-plugin"
				],
				"stars": 217,
				"downloads": 3958,
				"publishedAt": 1795965700,
				"version": "1.25.0",
				"repo": "https://github.com/dickpy/dsh-imagegen",
				"homepage": "https://dpharness.com/plugin/dickpy/dsh-imagegen",
				"category": "tools",
				"spec": "@dickpy/dsh-imagegen@1.25.0"
			},
			{
				"name": "dsh-speak-up",
				"titleZh": "主动搭话",
				"titleEn": "dsh-speak-up",
				"descZh": "DSH 插件：让她在没人跟她说话的时候主动搭话本地掷骰子，掷中就走 DSH 自己的一轮",
				"descEn": "DSH 插件：让她在没人跟她说话的时候主动搭话（本地掷骰子，掷中就走 DSH 自己的一轮）",
				"keywords": [
					"主动搭话",
					"Yuuyuko-uu",
					"other",
					"deepseek-harness",
					"dsh-plugin"
				],
				"stars": 238,
				"downloads": 3906,
				"publishedAt": 1795412101,
				"version": "0.3.4",
				"repo": "https://github.com/Yuuyuko-uu/dsh-speak-up",
				"homepage": "https://dpharness.com/plugin/Yuuyuko-uu/dsh-speak-up",
				"category": "other",
				"spec": "dsh-speak-up@0.3.4"
			},
			{
				"name": "dsh-island-go",
				"titleZh": "灵动岛状态条",
				"titleEn": "dsh-island-go",
				"descZh": "DeepSeek Harness 灵动岛DSH Go 版：输入框状态条、用量面板、每轮费用估计——原生插件，零依赖",
				"descEn": "DeepSeek Harness 灵动岛（DSH Go 版）：输入框状态条、用量面板、每轮费用估计——原生插件，零依赖",
				"keywords": [
					"灵动岛状态条",
					"a961282799-crypto",
					"other",
					"deepseek-harness",
					"dsh-bundle",
					"dsh-go",
					"dsh-plugin"
				],
				"stars": 2,
				"downloads": 4142,
				"publishedAt": 1795005265,
				"version": "0.1.0",
				"repo": "https://github.com/a961282799-crypto/dsh-island-go",
				"homepage": "https://dpharness.com/plugin/a961282799-crypto/dsh-island-go",
				"category": "other",
				"spec": "dsh-island-go@0.1.0"
			},
			{
				"name": "dsh-mcp-panel",
				"titleZh": "MCP 管理面板",
				"titleEn": "MCP Panel",
				"descZh": "通过界面或命令管理 MCP 服务器、检查状态并试运行工具管道。",
				"descEn": "Manage MCP servers, inspect health and try tool pipelines from the interface or command.",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"deepseek",
					"cordis",
					"mcp",
					"mcp-client",
					"mcp-console"
				],
				"stars": 101,
				"downloads": 4039,
				"publishedAt": 1795519479,
				"version": "0.6.36",
				"repo": "https://github.com/PerryLink/dsh-mcp-panel",
				"homepage": "https://github.com/PerryLink/dsh-mcp-panel#readme",
				"category": "development",
				"spec": "dsh-mcp-panel@0.6.36"
			},
			{
				"name": "dsh-soul-md",
				"titleZh": "人设卡与长期记忆",
				"titleEn": "dsh-soul-md",
				"descZh": "Soul.md persona for DeepSeek Harness | DeepSeek Harness…",
				"descEn": "Soul.md persona for DeepSeek Harness | DeepSeek Harness 人设卡插件",
				"keywords": [
					"人设卡与长期记忆",
					"Scorp1o117",
					"skill",
					"deepseek-harness",
					"dsh-plugin"
				],
				"stars": 47,
				"downloads": 4092,
				"publishedAt": 1795705739,
				"version": "0.12.6",
				"repo": "https://github.com/Scorp1o117/dsh-soul-md",
				"homepage": "https://dpharness.com/plugin/Scorp1o117/dsh-soul-md",
				"category": "skill",
				"spec": "dsh-soul-md@0.12.6"
			},
			{
				"name": "balance-dsh",
				"titleZh": "余额与用量监控",
				"titleEn": "balance-dsh",
				"descZh": "DSH 插件：显示 DeepSeek 账户余额 + 会话 token/费用，含高峰/空闲计费",
				"descEn": "DSH 插件：显示 DeepSeek 账户余额 + 会话 token/费用，含高峰/空闲计费",
				"keywords": [
					"余额与用量监控",
					"Rannist",
					"market",
					"deepseek",
					"deepseek-harness",
					"deepseek-harness-desktop",
					"deepseek-harness-plugin",
					"deepseek-harness-plugins"
				],
				"stars": 5,
				"downloads": 4072,
				"publishedAt": 1791059381,
				"version": "1.3.0",
				"repo": "https://github.com/Rannist/balance-dsh",
				"homepage": "https://dpharness.com/plugin/Rannist/balance-dsh",
				"category": "market",
				"spec": "balance-dsh@1.3.0"
			},
			{
				"name": "@michengai/dsh-pua",
				"titleZh": "DSH PUA",
				"titleEn": "DSH PUA",
				"descZh": "把 PUA 带到 DSH：在 Agent 反复失败、过早放弃或草率宣告完成时，引导它换方法、拿证据，提供多种风格、验收循环和状态卡片。效果取决于所用模型。",
				"descEn": "Bring PUA to DSH: push the agent to change approach and verify results instead of giving u",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"pua",
					"persona",
					"verification",
					"task",
					"status-card",
					"任务推进器"
				],
				"stars": 83,
				"downloads": 3954,
				"publishedAt": 1795944107,
				"version": "1.0.16",
				"repo": "https://github.com/MichengAI/dsh-pua",
				"homepage": "https://github.com/MichengAI/dsh-pua#readme",
				"category": "workflow",
				"spec": "@michengai/dsh-pua@1.0.16"
			},
			{
				"name": "dsh-ffmpeg",
				"titleZh": "视频处理工具箱",
				"titleEn": "dsh-ffmpeg",
				"descZh": "DeepSeek Harness 音视频处理插件：本机 FFmpeg 探测、剪辑转码、字幕烧录、抽帧与 GIF…",
				"descEn": "DeepSeek Harness 音视频处理插件：本机 FFmpeg 探测、剪辑转码、字幕烧录、抽帧与 GIF 导出。欢迎提交 issues 和 PR。",
				"keywords": [
					"视频处理工具箱",
					"STARDUSTLC666",
					"tool",
					"agent-tools",
					"ai-agent",
					"audio-processing",
					"deepseek",
					"deepseek-harness"
				],
				"stars": 20,
				"downloads": 3978,
				"publishedAt": 1795428746,
				"version": "0.7.21",
				"repo": "https://github.com/STARDUSTLC666/dsh-ffmpeg",
				"homepage": "https://dpharness.com/plugin/STARDUSTLC666/dsh-ffmpeg",
				"category": "tool",
				"spec": "dsh-ffmpeg@0.7.21"
			},
			{
				"name": "@memef1f1y/dsh-plugin-tts",
				"titleZh": "多引擎语音朗读",
				"titleEn": "@memef1f1y/dsh-plugin-tts",
				"descZh": "配置 Edge TTS 等语音引擎，手动或自动朗读消息。",
				"descEn": "Configure speech engines such as Edge TTS and read messages manually or automatically.",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"tts",
					"text-to-speech",
					"edge-tts",
					"rvc",
					"index-tts2",
					"breeze-tts2"
				],
				"stars": 66,
				"downloads": 3925,
				"publishedAt": 1795871902,
				"version": "0.11.0",
				"repo": "https://github.com/1624318455/dsh-plugin-tts",
				"homepage": "https://dpharness.com/plugin/1624318455/dsh-plugin-tts",
				"category": "integrations",
				"spec": "@memef1f1y/dsh-plugin-tts@0.11.0"
			},
			{
				"name": "dsh-genui-a2ui",
				"titleZh": "交互界面生成",
				"titleEn": "dsh-genui-a2ui",
				"descZh": "基于 Google A2UI 1.0 标准的 DeepSeek Harness 生成式交互界面插件 ——…",
				"descEn": "基于 Google A2UI 1.0 标准的 DeepSeek Harness 生成式交互界面插件 —— 对话内原生流式渲染 64 种交互组件、26 类动态图表、Mermaid 架",
				"keywords": [
					"交互界面生成",
					"Geekhyt",
					"vision",
					"a2ui",
					"agent-ui",
					"agentic-ai",
					"ai-agents",
					"cordis"
				],
				"stars": 4,
				"downloads": 3957,
				"publishedAt": 1795744765,
				"version": "0.5.13",
				"repo": "https://github.com/Geekhyt/dsh-genui-a2ui",
				"homepage": "https://dpharness.com/plugin/Geekhyt/dsh-genui-a2ui",
				"category": "vision",
				"spec": "dsh-genui-a2ui@0.5.13"
			},
			{
				"name": "@noob-stupid/dsh-plugin-console",
				"titleZh": "插件与升级控制台",
				"titleEn": "Plugin Console",
				"descZh": "管理插件来源与框架升级，支持回滚和兼容性检查。",
				"descEn": "Manage plugin sources and framework upgrades with rollback and compatibility gates.",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"plugin-manager",
					"dsh",
					"dsh-plugins",
					"plugin-market",
					"plugin-console",
					"marketplace"
				],
				"stars": 136,
				"downloads": 3797,
				"publishedAt": 1795619641,
				"version": "0.5.116",
				"repo": "https://github.com/Noob-stupid/dsh-plugin-gating-hub",
				"homepage": "https://dpharness.com/plugin/Noob-stupid/dsh-plugin-gating-hub",
				"category": "tools",
				"spec": "@noob-stupid/dsh-plugin-console@0.5.116"
			},
			{
				"name": "@xmanrui/dsh-im",
				"titleZh": "即时通讯",
				"titleEn": "Im",
				"descZh": "将微信、飞书、企微、钉钉、QQ、Telegram、WhatsApp、Slack、Discord、Matrix 接入 DSH。",
				"descEn": "Connects WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, and Matr",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"ai-agent",
					"im",
					"instant-messaging",
					"chatbot",
					"feishu"
				],
				"stars": 3911,
				"downloads": 0,
				"publishedAt": 1793724813,
				"version": "5.10.0",
				"repo": "https://github.com/xmanrui/dsh-im",
				"homepage": "https://github.com/xmanrui/dsh-im#readme",
				"category": "integrations",
				"spec": "@xmanrui/dsh-im@5.10.0"
			},
			{
				"name": "dsh-xingxi",
				"titleZh": "星汐记忆星图",
				"titleEn": "dsh-xingxi",
				"descZh": "星汐：把整理好的记忆档案连成一张看得见的星图",
				"descEn": "星汐：把整理好的记忆档案连成一张看得见的星图",
				"keywords": [
					"星汐记忆星图",
					"Yuuyuko-uu",
					"other",
					"dsh-plugin"
				],
				"stars": 58,
				"downloads": 3789,
				"publishedAt": 1795618856,
				"version": "0.4.8",
				"repo": "https://github.com/Yuuyuko-uu/dsh-xingxi",
				"homepage": "https://dpharness.com/plugin/Yuuyuko-uu/dsh-xingxi",
				"category": "other",
				"spec": "dsh-xingxi@0.4.8"
			},
			{
				"name": "dsh-composer-plus",
				"titleZh": "输入框增强",
				"titleEn": "Composer Plus",
				"descZh": "Composer Plus 提供 Git 变更面板、可选恢复文件的回合回退、一键继续和项目记忆，也支持消息搜索、拖动调整队列、通过 Tether 在 iPhone 上访问，以及 1",
				"descEn": "Composer Plus adds a Git changes panel, turn rollback with optional file restore, one-clic",
				"keywords": [
					"auto-review",
					"auto-update",
					"changes",
					"claude-code",
					"codex",
					"collapse-all",
					"composer-plus",
					"continue"
				],
				"stars": 10,
				"downloads": 3810,
				"publishedAt": 1795865830,
				"version": "1.34.0",
				"repo": "https://github.com/furkancak1r/dsh-composer-plus",
				"homepage": "https://github.com/furkancak1r/dsh-composer-plus#readme",
				"category": "development",
				"spec": "dsh-composer-plus@1.34.0"
			},
			{
				"name": "dsh-workflow-canvas",
				"titleZh": "工作流画布",
				"titleEn": "dsh-workflow-canvas",
				"descZh": "DSH Workflow Canvas可视化工作流画布",
				"descEn": "Sidebar multi-agent workflow canvas for DeepSeek Harness: parallel subagents, branching, r",
				"keywords": [
					"工作流画布",
					"Wasabi2575",
					"browser",
					"agent-orchestration",
					"ai-agents",
					"canvas",
					"deepseek",
					"deepseek-harness"
				],
				"stars": 40,
				"downloads": 3756,
				"publishedAt": 1796120009,
				"version": "1.7.4",
				"repo": "https://github.com/Wasabi2575/dsh-workflow-canvas",
				"homepage": "https://dpharness.com/plugin/Wasabi2575/dsh-workflow-canvas",
				"category": "browser",
				"spec": "dsh-workflow-canvas@1.7.4"
			},
			{
				"name": "dsh-codearts",
				"titleZh": "华为云 CodeArts 接入",
				"titleEn": "dsh-codearts",
				"descZh": "dsh-plugin, 在DSH中使用华为codearts的积分，token,",
				"descEn": "dsh-plugin, 在DSH中使用华为codearts的积分，token,",
				"keywords": [
					"华为云 CodeArts 接入",
					"elegant01",
					"security",
					"codearts",
					"deepseek-harness",
					"deepseek-harness-plugin",
					"deepseek-harness-plugins",
					"dsh-codearts"
				],
				"stars": 29,
				"downloads": 3738,
				"publishedAt": 1796087794,
				"version": "1.4.17",
				"repo": "https://github.com/elegant01/dsh-codearts",
				"homepage": "https://dpharness.com/plugin/elegant01/dsh-codearts",
				"category": "security",
				"spec": "dsh-codearts@1.4.17"
			},
			{
				"name": "dsh-providers-hub",
				"titleZh": "多账号服务中枢",
				"titleEn": "dsh-providers-hub",
				"descZh": "本包原名 dsh-codearts-auth0.2.0-rc.11 起改名。老用户的 DSH 配置档里",
				"descEn": "deepseek-harness plugin: sign in and manage accounts across multiple AI coding providers, ",
				"keywords": [
					"多账号服务中枢",
					"iJetLi",
					"market",
					"dsh-plugin"
				],
				"stars": 201,
				"downloads": 3542,
				"publishedAt": 1795851562,
				"version": "2.39.261128",
				"repo": "https://github.com/iJetLi/dsh-providers-hub",
				"homepage": "https://dpharness.com/plugin/iJetLi/dsh-providers-hub",
				"category": "market",
				"spec": "dsh-providers-hub@2.39.261128"
			},
			{
				"name": "@ggboy123/dsh-paper-reader",
				"titleZh": "论文伴读",
				"titleEn": "@ggboy123/dsh-paper-reader",
				"descZh": "提取和检索 PDF 内容，通过内置阅读器配合会话阅读论文。",
				"descEn": "Transcribe and search PDFs, then read papers with a built-in viewer and conversation tools",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"deepseek",
					"pdf",
					"pdf-reader",
					"paper",
					"paper-reading",
					"research-paper"
				],
				"stars": 67,
				"downloads": 3620,
				"publishedAt": 1795745106,
				"version": "1.16.2",
				"repo": "https://github.com/GGboya/dsh-paper-reader",
				"homepage": "https://github.com/GGboya/dsh-paper-reader#readme",
				"category": "knowledge",
				"spec": "@ggboy123/dsh-paper-reader@1.16.2"
			},
			{
				"name": "dsh-wechat",
				"titleZh": "微信消息桥接",
				"titleEn": "dsh-wechat",
				"descZh": "通过微信 iLink Bot 连接 DSH 会话。",
				"descEn": "Bridge WeChat (iLink bot) to DeepSeek Harness (DSH)",
				"keywords": [
					"wechat",
					"dsh",
					"deepseek-harness",
					"cordis",
					"bridge",
					"agent",
					"微信桥接",
					"pan17"
				],
				"stars": 70,
				"downloads": 3564,
				"publishedAt": 1795586035,
				"version": "0.17.1",
				"repo": "https://github.com/pan17/dsh-wechat",
				"homepage": "https://dpharness.com/plugin/pan17/dsh-wechat",
				"category": "integrations",
				"spec": "dsh-wechat@0.17.1"
			},
			{
				"name": "sage-mem",
				"titleZh": "Sage 文件记忆",
				"titleEn": "Sage Memory",
				"descZh": "将跨会话记忆保存为本地 Markdown 文件，按问题检索并注入相关内容。",
				"descEn": "Keep cross-session memories in local Markdown files and retrieve relevant content for cont",
				"keywords": [
					"memory",
					"ai-memory",
					"agent-memory",
					"long-term-memory",
					"cross-session-memory",
					"context-management",
					"knowledge-management",
					"markdown"
				],
				"stars": 34,
				"downloads": 3594,
				"publishedAt": 1796128782,
				"version": "2.27.1",
				"repo": "https://github.com/gezi-wen/sage-mem",
				"homepage": "https://github.com/gezi-wen/sage-mem#readme",
				"category": "memory",
				"spec": "sage-mem@2.27.1"
			},
			{
				"name": "dsh-bloom-theme",
				"titleZh": "Bloom 主题",
				"titleEn": "dsh-bloom-theme",
				"descZh": "应用可自适应深浅模式的配色与磨砂玻璃界面。",
				"descEn": "Apply light-adaptive color schemes and frosted-glass interface styling.",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"dsh-theme",
					"deepseek-harness",
					"deepseek",
					"harness",
					"theme",
					"skin"
				],
				"stars": 331,
				"downloads": 3254,
				"publishedAt": 1796119154,
				"version": "0.30.4",
				"repo": "https://github.com/webkubor/dsh-bloom-theme",
				"homepage": "https://github.com/webkubor/dsh-bloom-theme#readme",
				"category": "appearance",
				"spec": "dsh-bloom-theme@0.30.4"
			},
			{
				"name": "dsh-connect-doubao",
				"titleZh": "豆包连接器",
				"titleEn": "dsh-connect-doubao",
				"descZh": "复用本机豆包桌面客户端的已登录态接入 DeepSeek Harness：对话、生图、额度看板5 小时 / 周 /…",
				"descEn": "复用本机豆包桌面客户端的已登录态接入 DeepSeek Harness：对话、生图、额度看板（5 小时 / 周 / 活动赠送，实时显示还剩多少）。仅 Windows x64。",
				"keywords": [
					"豆包连接器",
					"Wahwayhale",
					"tool",
					"bytedance-seed",
					"deepseek-harness",
					"doubao",
					"dsh",
					"dsh-plugin"
				],
				"stars": 52,
				"downloads": 3440,
				"publishedAt": 1795674451,
				"version": "0.8.3",
				"repo": "https://github.com/Wahwayhale/dsh-connect-doubao",
				"homepage": "https://dpharness.com/plugin/Wahwayhale/dsh-connect-doubao",
				"category": "tool",
				"spec": "dsh-connect-doubao@0.8.3"
			},
			{
				"name": "dsh-novel-forge",
				"titleZh": "小说锻炉",
				"titleEn": "Novel Forge",
				"descZh": "管理章节写作、设定约束、重复检查、批量起草与全书复核。",
				"descEn": "Manage chapter drafting, setting constraints, repetition checks and whole-book reviews.",
				"keywords": [
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"novel-writing",
					"ai-writing",
					"creative-writing",
					"小说"
				],
				"stars": 54,
				"downloads": 3433,
				"publishedAt": 1795777763,
				"version": "1.11.1",
				"repo": "https://github.com/huangziyuan-general/dsh-novel-forge",
				"homepage": "https://dpharness.com/plugin/huangziyuan-general/dsh-novel-forge",
				"category": "workflow",
				"spec": "dsh-novel-forge@1.11.1"
			},
			{
				"name": "dsh-dream-skin",
				"titleZh": "Dream Skin 主题",
				"titleEn": "Dream Skin",
				"descZh": "切换可分享的主题，调整壁纸、强调色与半透明界面。",
				"descEn": "Switch between shareable themes with wallpapers, accent colors and translucent surfaces.",
				"keywords": [
					"deepseek",
					"deepseek-harness",
					"dsh",
					"dsh-desktop",
					"dsh-plugin",
					"plugin",
					"theme",
					"skin"
				],
				"stars": 301,
				"downloads": 3156,
				"publishedAt": 1795940955,
				"version": "11.29.0",
				"repo": "https://gitcode.com/LLLAAAAA/dsh-dream-skin",
				"homepage": "https://gitcode.com/LLLAAAAA/dsh-dream-skin#readme",
				"category": "appearance",
				"spec": "dsh-dream-skin@11.29.0"
			},
			{
				"name": "@goodandready/dsh-russian-lang",
				"titleZh": "俄语本地化",
				"titleEn": "@goodandready/dsh-russian-lang",
				"descZh": "为 DSH 核心与生态插件提供可切换的俄语界面。",
				"descEn": "Provide switchable Russian localization for DSH and ecosystem plugins.",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"i18n",
					"locale",
					"russian",
					"俄语本地化",
					"GooDAnDReaDY"
				],
				"stars": 80,
				"downloads": 3370,
				"publishedAt": 1796049542,
				"version": "0.4.44",
				"repo": "https://github.com/GooDAnDReaDY/dsh-russian-lang",
				"homepage": "https://github.com/GooDAnDReaDY/dsh-russian-lang#readme",
				"category": "interface",
				"spec": "@goodandready/dsh-russian-lang@0.4.44"
			},
			{
				"name": "huaweicloud-devkit",
				"titleZh": "华为云开发工具",
				"titleEn": "huaweicloud-devkit",
				"descZh": "在编程会话中使用华为云技能、KooCLI、API 与 SDK。",
				"descEn": "Agent toolkit that helps coding agents use Huawei Cloud Skills, KooCLI, APIs, SDKs, and fu",
				"keywords": [
					"huaweicloud",
					"huawei-cloud",
					"agent",
					"codex",
					"opencode",
					"codearts",
					"codearts-work",
					"officeace"
				],
				"stars": 71,
				"downloads": 3374,
				"publishedAt": 1796036763,
				"version": "1.1.18",
				"repo": "https://github.com/huaweicloud/huaweicloud-devkit",
				"homepage": "https://dpharness.com/plugin/huaweicloud/huaweicloud-devkit",
				"category": "development",
				"spec": "huaweicloud-devkit@1.1.18"
			},
			{
				"name": "dsh-douyin-browser-local",
				"titleZh": "抖音自主观看",
				"titleEn": "dsh-douyin-agent",
				"descZh": "DSH 原生抖音助手：有限自主观看、共享人格与兴趣记忆、原生设置和观看日报。",
				"descEn": "DSH 原生抖音助手：有限自主观看、共享人格与兴趣记忆、原生设置和观看日报。",
				"keywords": [
					"抖音自主观看",
					"LockyBee",
					"other",
					"deepseek-harness",
					"douyin",
					"dsh-plugin"
				],
				"stars": 109,
				"downloads": 3303,
				"publishedAt": 1794494431,
				"version": "1.4.7",
				"repo": "https://github.com/LockyBee/dsh-douyin-agent",
				"homepage": "https://dpharness.com/plugin/LockyBee/dsh-douyin-agent",
				"category": "other",
				"spec": "dsh-douyin-browser-local@1.4.7"
			},
			{
				"name": "dsh-voice",
				"titleZh": "语音双件套",
				"titleEn": "dsh-voice",
				"descZh": "一句话许愿，把文字变成自然人声，把音视频变成干净文字。",
				"descEn": "DeepSeek Harness 许愿式语音插件 + 5 主题 Voice Studio：6 大场景预设、自然语言模糊选声、目标时长校准、HTML5 交互播放器、零密钥 Edge ",
				"keywords": [
					"语音双件套",
					"STARDUSTLC666",
					"tool",
					"agent-tools",
					"ai-agent",
					"deepseek",
					"deepseek-harness",
					"dsh"
				],
				"stars": 6,
				"downloads": 3405,
				"publishedAt": 1792476480,
				"version": "0.3.7",
				"repo": "https://github.com/STARDUSTLC666/dsh-voice",
				"homepage": "https://dpharness.com/plugin/STARDUSTLC666/dsh-voice",
				"category": "tool",
				"spec": "dsh-voice@0.3.7"
			},
			{
				"name": "@nagi-ovo/dsh-visualize",
				"titleZh": "会话内可视化",
				"titleEn": "Inline Visualizations",
				"descZh": "在会话回复中将交互 HTML 片段渲染为沙箱卡片。",
				"descEn": "Render interactive HTML fragments as sandboxed cards inside conversation replies.",
				"keywords": [
					"对话内可视化卡片",
					"Nagi-ovo",
					"vision",
					"data-visualization",
					"deepseek-harness",
					"dsh-plugin",
					"interactive-visualization"
				],
				"stars": 352,
				"downloads": 3052,
				"publishedAt": 1794784220,
				"version": "0.1.10",
				"repo": "https://github.com/Nagi-ovo/dsh-visualize",
				"homepage": "https://github.com/Nagi-ovo/dsh-visualize#readme",
				"category": "interface",
				"spec": "@nagi-ovo/dsh-visualize@0.1.10"
			},
			{
				"name": "@twinsearth/w2m-dsh-plugin",
				"titleZh": "Windows2MacOS",
				"titleEn": "Windows2MacOS",
				"descZh": "用同一个 DeepSeek 账号在你自己的 Windows 和 macOS 机器上运行同一个项目，支持复制、拆分、广播和流水线四种协同方式。",
				"descEn": "Run one project across your own Windows and macOS machines from a single DeepSeek account,",
				"keywords": [
					"dsh-bundle",
					"dsh-plugin",
					"deepseek-harness",
					"deepseek",
					"windows2macos",
					"w2m",
					"cross-platform",
					"multi-machine"
				],
				"stars": 3,
				"downloads": 3394,
				"publishedAt": 1796105054,
				"version": "3.8.7",
				"repo": "https://github.com/TwinsEarth/dsh-windows2macos",
				"homepage": "https://github.com/TwinsEarth/dsh-windows2macos",
				"category": "development",
				"spec": "@twinsearth/w2m-dsh-plugin@3.8.7"
			},
			{
				"name": "@kadaliao/dsh-bots",
				"titleZh": "机器人团队",
				"titleEn": "dsh-bots",
				"descZh": "已移到 README.md",
				"descEn": "Bots for DeepSeek Harness: Grok-style bot teams, each bot with its own persona, model, ski",
				"keywords": [
					"机器人团队",
					"kadaliao",
					"skill",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 75,
				"downloads": 3319,
				"publishedAt": 1795927892,
				"version": "0.21.0",
				"repo": "https://github.com/kadaliao/dsh-bots",
				"homepage": "https://dpharness.com/plugin/kadaliao/dsh-bots",
				"category": "skill",
				"spec": "@kadaliao/dsh-bots@0.21.0"
			},
			{
				"name": "@changfenhuang/dsh-annotation",
				"titleZh": "选区批注",
				"titleEn": "@changfenhuang/dsh-annotation",
				"descZh": "选择助手回复中的文字并添加批注，让模型按编号逐条回应。",
				"descEn": "DSH Web selection-annotation plugin: select assistant text, annotate (optional), and press",
				"keywords": [
					"选中批注",
					"omdsh-dev",
					"tool",
					"dsh",
					"dsh-plugin"
				],
				"stars": 174,
				"downloads": 3164,
				"publishedAt": 1790841213,
				"version": "1.4.11",
				"repo": "https://github.com/omdsh-dev/dsh-annotation",
				"homepage": "https://dpharness.com/plugin/omdsh-dev/dsh-annotation",
				"category": "interface",
				"spec": "@changfenhuang/dsh-annotation@1.4.11"
			},
			{
				"name": "@goodandready/dsh-key-rotation",
				"titleZh": "密钥轮换池",
				"titleEn": "dsh-key-rotation",
				"descZh": "📦 @goodandready/dsh-key-rotation",
				"descEn": "Per-provider API key rotation for DeepSeek Harness: key pools, automatic 429 rate-limit fa",
				"keywords": [
					"密钥轮换池",
					"GooDAnDReaDY",
					"ui",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 13,
				"downloads": 3314,
				"publishedAt": 1795805952,
				"version": "0.8.97",
				"repo": "https://github.com/GooDAnDReaDY/dsh-key-rotation",
				"homepage": "https://dpharness.com/plugin/GooDAnDReaDY/dsh-key-rotation",
				"category": "ui",
				"spec": "@goodandready/dsh-key-rotation@0.8.97"
			},
			{
				"name": "dsh-bili-watch",
				"titleZh": "B站视频解读",
				"titleEn": "dsh-bili-watch",
				"descZh": "DSH 插件 / CLI 工具：把 B 站视频解析成模型可消费的结构化内容元数据、评论、弹幕、AI 字幕、本地 ASR…",
				"descEn": "DSH 插件 / CLI 工具：把 B 站视频解析成模型可消费的结构化内容（元数据、评论、弹幕、AI 字幕、本地 ASR 转写、抽帧 OCR）",
				"keywords": [
					"B站视频解读",
					"Sacredbluedragon",
					"platform",
					"asr",
					"bilibili",
					"dsh-plugin",
					"ocr",
					"video"
				],
				"stars": 22,
				"downloads": 3287,
				"publishedAt": 1795711674,
				"version": "0.4.18",
				"repo": "https://github.com/Sacredbluedragon/dsh-bili-watch",
				"homepage": "https://dpharness.com/plugin/Sacredbluedragon/dsh-bili-watch",
				"category": "platform",
				"spec": "dsh-bili-watch@0.4.18"
			},
			{
				"name": "@anionex/dsh-vision-toolkit",
				"titleZh": "视觉工具箱",
				"titleEn": "Vision Toolkit",
				"descZh": "提供图片问答、文字识别、目标定位、界面还原和像素比较工具。",
				"descEn": "Use image questions, OCR, grounding, UI reconstruction and pixel comparisons in DSH.",
				"keywords": [
					"deepseek",
					"deepseek-harness",
					"agent-vision-toolkit",
					"agent-skills",
					"text-only-llm",
					"vision-language-model",
					"vision-tools",
					"vision-skills"
				],
				"stars": 957,
				"downloads": 2344,
				"publishedAt": 1795933831,
				"version": "0.1.54",
				"repo": "https://github.com/Anionex/dsh-vision-toolkit",
				"homepage": "https://agent-vision.anionex.me",
				"category": "tools",
				"spec": "@anionex/dsh-vision-toolkit@0.1.54"
			},
			{
				"name": "dsh-plugin-image-workbench",
				"titleZh": "手绘生图工作台",
				"titleEn": "dsh-plugin-image-workbench",
				"descZh": "Bluxe 手绘工坊 · 生图工作台：装在 DSH 侧栏的 AI…",
				"descEn": "Bluxe 手绘工坊 · 生图工作台：装在 DSH 侧栏的 AI 生图工作台插件，内置账号池装好即用，输入提示词一键生成图文 / 摄影配图，也能接你自己的 OpenAI 兼容接口。",
				"keywords": [
					"手绘生图工作台",
					"guohwa",
					"vision",
					"dsh-plugin"
				],
				"stars": 41,
				"downloads": 3257,
				"publishedAt": 1795846915,
				"version": "1.1.125",
				"repo": "https://github.com/guohwa/dsh-plugin-image-workbench",
				"homepage": "https://dpharness.com/plugin/guohwa/dsh-plugin-image-workbench",
				"category": "vision",
				"spec": "dsh-plugin-image-workbench@1.1.125"
			},
			{
				"name": "agent-purge",
				"titleZh": "人设统管",
				"titleEn": "agent-purge",
				"descZh": "一份人设，统一接管本机多个 coding agent。",
				"descEn": "One persona, many coding agents. Replace or inject system prompts across codex, claude, op",
				"keywords": [
					"人设统管",
					"ZiChuanLan",
					"skill",
					"claude-code",
					"codex",
					"coding-agent",
					"deepseek-harness",
					"dsh"
				],
				"stars": 2083,
				"downloads": 1201,
				"publishedAt": 1795344426,
				"version": "0.2.39",
				"repo": "https://github.com/ZiChuanLan/agent-purge",
				"homepage": "https://dpharness.com/plugin/ZiChuanLan/agent-purge",
				"category": "skill",
				"spec": "agent-purge@0.2.39"
			},
			{
				"name": "dsh-workspace-api-key",
				"titleZh": "工作区密钥分配",
				"titleEn": "dsh-workspace-api-key",
				"descZh": "一个Deepseek Harness插件，可以为每一个工作区配置独立的Api Key",
				"descEn": "一个Deepseek Harness插件，可以为每一个工作区配置独立的Api Key",
				"keywords": [
					"工作区密钥分配",
					"COH2357",
					"model",
					"deepseek-harness",
					"deepseek-harness-plugin",
					"dsh",
					"dsh-plugin"
				],
				"stars": 3,
				"downloads": 3257,
				"publishedAt": 1791470109,
				"version": "0.2.6",
				"repo": "https://github.com/COH2357/dsh-workspace-api-key",
				"homepage": "https://dpharness.com/plugin/COH2357/dsh-workspace-api-key",
				"category": "model",
				"spec": "dsh-workspace-api-key@0.2.6"
			},
			{
				"name": "dsh-client-auto-continue",
				"titleZh": "中断后继续请求",
				"titleEn": "dsh-client-auto-continue",
				"descZh": "在网络错误等非人工中断后自动发送继续提示。",
				"descEn": "DSH Web UI plugin: automatically sends a localized continue prompt when a request is inter",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"plugin",
					"web-ui",
					"auto-continue",
					"断线自动续跑",
					"HsiangNianian"
				],
				"stars": 215,
				"downloads": 3042,
				"publishedAt": 1796101393,
				"version": "0.22.0",
				"repo": "https://github.com/HsiangNianian/dsh-auto-continue",
				"homepage": "https://github.com/HsiangNianian/dsh-auto-continue",
				"category": "interface",
				"spec": "dsh-client-auto-continue@0.22.0"
			},
			{
				"name": "dsh-feiyu-mood",
				"titleZh": "鱼的心情",
				"titleEn": "dsh-feiyu-mood",
				"descZh": "给 AI 伙伴一个会自己判断、你看得见的心情 —— 每轮聊完自动判断涨跌，右下角挂饰看数值、情绪和时间线",
				"descEn": "给 AI 伙伴一个会自己判断、你看得见的心情 —— 每轮聊完自动判断涨跌，右下角挂饰看数值、情绪和时间线",
				"keywords": [
					"鱼的心情",
					"Yuuyuko-uu",
					"other",
					"ai-companion",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"mood"
				],
				"stars": 268,
				"downloads": 2979,
				"publishedAt": 1794905378,
				"version": "0.9.6",
				"repo": "https://github.com/Yuuyuko-uu/dsh-feiyu-mood",
				"homepage": "https://dpharness.com/plugin/Yuuyuko-uu/dsh-feiyu-mood",
				"category": "other",
				"spec": "dsh-feiyu-mood@0.9.6"
			},
			{
				"name": "@v587d/capital-generation",
				"titleZh": "Capital Generation",
				"titleEn": "Capital Generation",
				"descZh": "查询 A 股行情、财务数据、公告和新闻，并整理分析与图表。",
				"descEn": "Query A-share prices, financials, announcements and news, then organize analysis and chart",
				"keywords": [
					"资本生成智能体",
					"v587d",
					"skill",
					"deepseek-harness",
					"dsh-automation",
					"dsh-desktop",
					"dsh-persona",
					"dsh-plugin"
				],
				"stars": 43,
				"downloads": 3186,
				"publishedAt": 1796113085,
				"version": "2.34.0",
				"repo": "https://github.com/v587d/capital-generation",
				"homepage": "https://github.com/v587d/capital-generation#readme",
				"category": "knowledge",
				"spec": "@v587d/capital-generation@2.34.0"
			},
			{
				"name": "dsh-pocket",
				"titleZh": "DSH Pocket",
				"titleEn": "DSH Pocket",
				"descZh": "通过局域网或公网将手机与电脑 DSH 配对，同步访问会话。",
				"descEn": "Pair a phone with desktop DSH over LAN or a public connection to follow the same session.",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"mobile",
					"remote",
					"qr",
					"tunnel"
				],
				"stars": 3227,
				"downloads": 0,
				"publishedAt": 1795318348,
				"version": "2.13.2",
				"repo": "https://github.com/shaobeichen/dsh-pocket",
				"homepage": "https://github.com/shaobeichen/dsh-pocket",
				"category": "integrations",
				"spec": "dsh-pocket@2.13.2"
			},
			{
				"name": "dsh-sql",
				"titleZh": "数据库查询台",
				"titleEn": "dsh-sql",
				"descZh": "先摸清表结构，再用只读查询与参数审批安全处理数据库。",
				"descEn": "DeepSeek Harness 安全数据库插件：SQLite / MySQL / PostgreSQL 多连接管理、20 表并发结构探查、引擎级只读保护、敏感列脱敏（redact",
				"keywords": [
					"数据库查询台",
					"STARDUSTLC666",
					"tool",
					"agent-tools",
					"ai-agent",
					"data-analysis",
					"database",
					"deepseek"
				],
				"stars": 10,
				"downloads": 3216,
				"publishedAt": 1795608714,
				"version": "0.9.4",
				"repo": "https://github.com/STARDUSTLC666/dsh-sql",
				"homepage": "https://dpharness.com/plugin/STARDUSTLC666/dsh-sql",
				"category": "tool",
				"spec": "dsh-sql@0.9.4"
			},
			{
				"name": "@smalltailqwq/dsh-client-ui-skin-maid-atelier",
				"titleZh": "Maid Atelier（深海女仆工坊）",
				"titleEn": "Maid Atelier",
				"descZh": "为网页界面添加深蓝鲸鱼女仆主题与角色侧栏。",
				"descEn": "Apply a navy whale-maid theme and character sidebar to the web interface.",
				"keywords": [],
				"stars": 3165,
				"downloads": 0,
				"publishedAt": 1795793791,
				"version": "0.1.13",
				"repo": "https://github.com/Small-tailqwq/dsh-deep-whale",
				"homepage": "https://github.com/Small-tailqwq/dsh-deep-whale/tree/main/maid-atelier#readme",
				"category": "appearance",
				"spec": "@smalltailqwq/dsh-client-ui-skin-maid-atelier@0.1.13"
			},
			{
				"name": "@smalltailqwq/dsh-client-ui-skin-deep-whale-manager",
				"titleZh": "Deep Whale Skin Manager",
				"titleEn": "Deep Whale Skin Manager",
				"descZh": "在设置页切换已安装的皮肤，并调整各皮肤自带的选项。",
				"descEn": "Switch installed skins and edit each skin's options from Settings.",
				"keywords": [],
				"stars": 3165,
				"downloads": 0,
				"publishedAt": 1795423723,
				"version": "0.1.11",
				"repo": "https://github.com/Small-tailqwq/dsh-deep-whale",
				"homepage": "https://github.com/Small-tailqwq/dsh-deep-whale/tree/main/skin-manager#readme",
				"category": "appearance",
				"spec": "@smalltailqwq/dsh-client-ui-skin-deep-whale-manager@0.1.11"
			},
			{
				"name": "@smalltailqwq/dsh-client-ui-skin-orca-link",
				"titleZh": "Orca Link（虎鲸链路）",
				"titleEn": "Orca Link",
				"descZh": "提供黑鲸主题、直角界面、线条图标及明暗配色。",
				"descEn": "Apply a black-whale theme with square corners, straight-line icons and light and dark pale",
				"keywords": [],
				"stars": 3165,
				"downloads": 0,
				"publishedAt": 1795423673,
				"version": "0.1.12",
				"repo": "https://github.com/Small-tailqwq/dsh-deep-whale",
				"homepage": "https://github.com/Small-tailqwq/dsh-deep-whale/tree/main/orca-link#readme",
				"category": "appearance",
				"spec": "@smalltailqwq/dsh-client-ui-skin-orca-link@0.1.12"
			},
			{
				"name": "dsh-bundle-antigravity-host",
				"titleZh": "Antigravity 接入",
				"titleEn": "dsh-google-one",
				"descZh": "在 DSH 里使用 Google 的 Gemini 模型，工具调用仍由 DSH 负责。",
				"descEn": "Google Antigravity ACP, Gemini API (AI Studio), Vertex AI, and optional Colab tools for De",
				"keywords": [
					"Antigravity 接入",
					"KouzakiUmi",
					"security",
					"acp",
					"antigravity",
					"dsh-bundle",
					"dsh-plugin",
					"gemini"
				],
				"stars": 30,
				"downloads": 3111,
				"publishedAt": 1795894771,
				"version": "0.1.58",
				"repo": "https://github.com/KouzakiUmi/dsh-google-one",
				"homepage": "https://dpharness.com/plugin/KouzakiUmi/dsh-google-one",
				"category": "security",
				"spec": "dsh-bundle-antigravity-host@0.1.58"
			},
			{
				"name": "chatccc",
				"titleZh": "聊天控编程",
				"titleEn": "ChatCCC",
				"descZh": "飞书Lark或微信WeChat聊天控制 DeepSeek Harness / Claude Code / Cursor…",
				"descEn": "飞书（Lark）或微信（WeChat）聊天控制 DeepSeek Harness / Claude Code / Cursor / Codex / CCC Agent",
				"keywords": [
					"聊天控编程",
					"wzj998",
					"platform",
					"ai-assistant",
					"claude-code",
					"codex",
					"coding-agent",
					"cursor"
				],
				"stars": 21,
				"downloads": 3117,
				"publishedAt": 1795689218,
				"version": "0.2.321",
				"repo": "https://github.com/wzj998/ChatCCC",
				"homepage": "https://dpharness.com/plugin/wzj998/ChatCCC",
				"category": "platform",
				"spec": "chatccc@0.2.321"
			},
			{
				"name": "@momasiku/dsh-pilot",
				"titleZh": "桌面操控",
				"titleEn": "dsh-pilot",
				"descZh": "DeepSeek Harness 的桌面自动化：给整台 Windows…",
				"descEn": "DeepSeek Harness 的桌面自动化：给整台 Windows 机器装上眼睛和手。可以做人能做的任何事，包括且不仅限于CAD，WPS，浏览器操作，发微信。安全，快速，可靠，",
				"keywords": [
					"桌面操控",
					"momasiku",
					"vision",
					"ai-agent",
					"computer-use",
					"deepseek-harness",
					"desktop-automation",
					"dsh"
				],
				"stars": 223,
				"downloads": 2913,
				"publishedAt": 1795654053,
				"version": "0.7.7",
				"repo": "https://github.com/momasiku/dsh-pilot",
				"homepage": "https://dpharness.com/plugin/momasiku/dsh-pilot",
				"category": "vision",
				"spec": "@momasiku/dsh-pilot@0.7.7"
			},
			{
				"name": "@kenz1117/dsh-ui-usage-billing",
				"titleZh": "费用看板",
				"titleEn": "@kenz1117/dsh-ui-usage-billing",
				"descZh": "从会话日志汇总实际用量，显示多供应商价格与侧栏费用指标。",
				"descEn": "Usage billing dashboard for DeepSeek Harness: sidebar cost metrics plus a full dashboard m",
				"keywords": [
					"deepseek-harness",
					"deepseek",
					"dsh",
					"dsh-plugin",
					"billing",
					"cost-tracking",
					"token-usage",
					"usage-stats"
				],
				"stars": 110,
				"downloads": 3e3,
				"publishedAt": 1795913465,
				"version": "1.8.12",
				"repo": "https://github.com/kenz1117/dsh-ui-usage-billing",
				"homepage": "https://dpharness.com/plugin/kenz1117/dsh-ui-usage-billing",
				"category": "usage",
				"spec": "@kenz1117/dsh-ui-usage-billing@1.8.12"
			},
			{
				"name": "@dsh-teamwork/dsh-teamwork",
				"titleZh": "团队协作",
				"titleEn": "dsh-teamwork",
				"descZh": "手机上接着用你的 DSH。团队的模型、预设和插件，一次发布、全员同步。",
				"descEn": "Shared team models, agent presets, and approved plugins for DeepSeek Harness.",
				"keywords": [
					"团队协作",
					"dsh-teamwork",
					"market",
					"agent-presets",
					"collaboration",
					"deepseek-harness",
					"deepseek-harness-plugin",
					"dsh-plugin"
				],
				"stars": 2,
				"downloads": 3084,
				"publishedAt": 1795754560,
				"version": "0.24.1",
				"repo": "https://github.com/dsh-teamwork/dsh-teamwork",
				"homepage": "https://dpharness.com/plugin/dsh-teamwork/dsh-teamwork",
				"category": "market",
				"spec": "@dsh-teamwork/dsh-teamwork@0.24.1"
			},
			{
				"name": "@goodandready/dsh-model-sync",
				"titleZh": "模型目录同步",
				"titleEn": "dsh-model-sync",
				"descZh": "📦 @goodandready/dsh-model-sync",
				"descEn": "Dynamic LLM Model Catalog Synchronization & Automated Balance Monitoring for DeepSeek Harn",
				"keywords": [
					"模型目录同步",
					"GooDAnDReaDY",
					"model",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 8,
				"downloads": 3065,
				"publishedAt": 1795770695,
				"version": "0.5.34",
				"repo": "https://github.com/GooDAnDReaDY/dsh-model-sync",
				"homepage": "https://dpharness.com/plugin/GooDAnDReaDY/dsh-model-sync",
				"category": "model",
				"spec": "@goodandready/dsh-model-sync@0.5.34"
			},
			{
				"name": "dsh-ppt-maker",
				"titleZh": "PPT Maker",
				"titleEn": "PPT Maker",
				"descZh": "创建、编辑、检查和导出 PPT，也可解析已有演示文稿，复用其结构与设计模板。",
				"descEn": "Create, edit, inspect and export presentations, reverse existing decks and use bundled des",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"ppt",
					"pptx",
					"powerpoint",
					"slides",
					"presentation"
				],
				"stars": 33,
				"downloads": 3032,
				"publishedAt": 1795554466,
				"version": "2.1.0",
				"repo": "https://github.com/OMSociety/dsh-ppt-maker",
				"homepage": "https://github.com/OMSociety/dsh-ppt-maker#readme",
				"category": "tools",
				"spec": "dsh-ppt-maker@2.1.0"
			},
			{
				"name": "@kadaliao/dsh-images",
				"titleZh": "图片工坊",
				"titleEn": "dsh-images",
				"descZh": "已移到 README.md",
				"descEn": "Images for DeepSeek Harness: a generate_image tool backed by your provider's image model, ",
				"keywords": [
					"图片工坊",
					"kadaliao",
					"vision",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 9,
				"downloads": 3054,
				"publishedAt": 1795790226,
				"version": "0.9.1",
				"repo": "https://github.com/kadaliao/dsh-images",
				"homepage": "https://dpharness.com/plugin/kadaliao/dsh-images",
				"category": "vision",
				"spec": "@kadaliao/dsh-images@0.9.1"
			},
			{
				"name": "dsh-workbuddy-connect",
				"titleZh": "WorkBuddy 模型接入",
				"titleEn": "dsh-workbuddy-connect",
				"descZh": "2026 年 10 月 20 日起，WorkBuddy…",
				"descEn": "将 WorkBuddy 桌面 App 包含的模型自动接入 DeepSeek Harness，零配置使用。Bring the models in the WorkBuddy desk",
				"keywords": [
					"WorkBuddy 模型接入",
					"corrinehu",
					"security",
					"deepseek-harness",
					"dsh-plugin",
					"workbuddy"
				],
				"stars": 1604,
				"downloads": 1416,
				"publishedAt": 1791998623,
				"version": "0.7.5",
				"repo": "https://github.com/corrinehu/dsh-workbuddy-connect",
				"homepage": "https://dpharness.com/plugin/corrinehu/dsh-workbuddy-connect",
				"category": "security",
				"spec": "dsh-workbuddy-connect@0.7.5"
			},
			{
				"name": "@ethanyoq/dsh-ai-novel-writer",
				"titleZh": "小说项目管理",
				"titleEn": "AI Novel Writer",
				"descZh": "在侧边工作台管理本地小说项目、修订记录和创作预设。",
				"descEn": "Manage local novel projects, revision history and writing presets from a sidebar workbench",
				"keywords": [],
				"stars": 3014,
				"downloads": 0,
				"publishedAt": 1787334255,
				"version": "0.1.0",
				"repo": "https://github.com/EthanYoQ/AI-Novel-Writer",
				"homepage": "https://github.com/EthanYoQ/AI-Novel-Writer/tree/master/plugins/dsh-ai-novel-writer#readme",
				"category": "workflow",
				"spec": "@ethanyoq/dsh-ai-novel-writer@0.1.0"
			},
			{
				"name": "dsh-cheso-design",
				"titleZh": "Cheso 创意设计",
				"titleEn": "dsh-cheso-design",
				"descZh": "Cheso × DeepSeek Harness",
				"descEn": "AI Creative Companion for Stunning Presentations, Posters & Videos",
				"keywords": [
					"Cheso 创意设计",
					"cheso-ai-platform",
					"tool",
					"chesol",
					"deepseek-harness",
					"dsh-plugin"
				],
				"stars": 50,
				"downloads": 2942,
				"publishedAt": 1795586788,
				"version": "0.1.5",
				"repo": "https://github.com/cheso-ai-platform/dsh-cheso-design",
				"homepage": "https://dpharness.com/plugin/cheso-ai-platform/dsh-cheso-design",
				"category": "tool",
				"spec": "dsh-cheso-design@0.1.5"
			},
			{
				"name": "superpowers-dsh",
				"titleZh": "Superpowers 技能适配",
				"titleEn": "superpowers-dsh",
				"descZh": "为 DSH 接入测试驱动开发、调试、规划与协作技能。",
				"descEn": "Superpowers for the DeepSeek Harness: TDD, debugging, planning, and collaboration skills a",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"plugin",
					"skills",
					"superpowers",
					"超能力技能包",
					"LayneChai",
					"dev"
				],
				"stars": 175,
				"downloads": 2773,
				"publishedAt": 1794114971,
				"version": "0.5.0",
				"repo": "https://github.com/LayneChai/superpowers-dsh",
				"homepage": "https://github.com/LayneChai/superpowers-dsh#readme",
				"category": "skills",
				"spec": "superpowers-dsh@0.5.0"
			},
			{
				"name": "dsh-plugin-chatgpt",
				"titleZh": "ChatGPT 订阅接入",
				"titleEn": "dsh-plugin-chatgpt",
				"descZh": "为 DeepSeek Harness 增加一个 provider 路由 chatgpt，它用已登录的 ChatGPT…",
				"descEn": "Use your ChatGPT subscription as a model provider in DeepSeek Harness (dsh). Sign in with ",
				"keywords": [
					"ChatGPT 订阅接入",
					"ckanner",
					"model",
					"chatgpt",
					"cordis",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 27,
				"downloads": 2914,
				"publishedAt": 1795434812,
				"version": "0.1.24",
				"repo": "https://github.com/ckanner/dsh-plugin-chatgpt",
				"homepage": "https://dpharness.com/plugin/ckanner/dsh-plugin-chatgpt",
				"category": "model",
				"spec": "dsh-plugin-chatgpt@0.1.24"
			},
			{
				"name": "pocketagents",
				"titleZh": "手机遥控台",
				"titleEn": "deepseekharness-remotecontrol",
				"descZh": "你的 AI 编程工具，由你自己掌控 —— 不必依赖任何第三方厂商的固定中转服务。随时在手机上看 AI…",
				"descEn": "Remote control Antigravity IDE, Codex, DSH & Claude Code from your phone — self-hosted web",
				"keywords": [
					"手机遥控台",
					"oscarka",
					"platform",
					"ai-agents",
					"ai-coding",
					"antigravity",
					"antigravity-ide",
					"claude-code"
				],
				"stars": 3,
				"downloads": 2925,
				"publishedAt": 1795769014,
				"version": "0.9.47",
				"repo": "https://github.com/oscarka/deepseekharness-remotecontrol",
				"homepage": "https://dpharness.com/plugin/oscarka/deepseekharness-remotecontrol",
				"category": "platform",
				"spec": "pocketagents@0.9.47"
			},
			{
				"name": "dsh-supermesh",
				"titleZh": "多代理任务编排",
				"titleEn": "dsh-supermesh",
				"descZh": "把 issue 与 PR 变成任务，分派多代理改代码并验收",
				"descEn": "把 issue 与 PR 变成任务，分派多代理改代码并验收",
				"keywords": [
					"多代理任务编排",
					"omdsh-dev",
					"market"
				],
				"stars": 2,
				"downloads": 2885,
				"publishedAt": 1795525998,
				"version": "0.0.21",
				"repo": "https://github.com/omdsh-dev/dsh-supermesh",
				"homepage": "https://dpharness.com/plugin/omdsh-dev/dsh-supermesh",
				"category": "market",
				"spec": "dsh-supermesh@0.0.21"
			},
			{
				"name": "@stardustlc/dsh-dream",
				"titleZh": "梦境日记",
				"titleEn": "dsh-dream",
				"descZh": "让 DeepSeek Harness 把做过的任务，沉淀为经过你核验、下次直接用得上的经验。",
				"descEn": "DeepSeek Harness 原生任务经验记忆工作台：默认「叠卡」触感分拣台（左右拖拽 + Space 3D 翻面核验原文，1 键切列表），支持复盘候选整理、脱敏审阅采纳、AG",
				"keywords": [
					"梦境日记",
					"STARDUSTLC666",
					"skill",
					"agent-memory",
					"agent-tools",
					"ai-agent",
					"context-engineering",
					"deepseek"
				],
				"stars": 14,
				"downloads": 2844,
				"publishedAt": 1795869676,
				"version": "0.20.1",
				"repo": "https://github.com/STARDUSTLC666/dsh-dream",
				"homepage": "https://dpharness.com/plugin/STARDUSTLC666/dsh-dream",
				"category": "skill",
				"spec": "@stardustlc/dsh-dream@0.20.1"
			},
			{
				"name": "dsh-nekowhale-stickers",
				"titleZh": "大肥鱼表情包",
				"titleEn": "dsh-nekowhale-stickers",
				"descZh": "大肥鱼 / GPT娘 sticker knowledge kit for DeepSeek Harness dsh,…",
				"descEn": "大肥鱼 / GPT娘 sticker knowledge kit for DeepSeek Harness (dsh), MCP and any chat bot · 大肥鱼表情包",
				"keywords": [
					"大肥鱼表情包",
					"Loping151",
					"platform",
					"chatbot",
					"cordis",
					"deepseek",
					"deepseek-harness",
					"dsh"
				],
				"stars": 165,
				"downloads": 2671,
				"publishedAt": 1794149989,
				"version": "1.1.2",
				"repo": "https://github.com/Loping151/dsh-nekowhale-stickers",
				"homepage": "https://dpharness.com/plugin/Loping151/dsh-nekowhale-stickers",
				"category": "platform",
				"spec": "dsh-nekowhale-stickers@1.1.2"
			},
			{
				"name": "dsh-plugin-zotero",
				"titleZh": "Zotero 文献库",
				"titleEn": "dsh-plugin-zotero",
				"descZh": "DSH的zotero插件",
				"descEn": "DSH的zotero插件",
				"keywords": [
					"Zotero 文献库",
					"peijiping",
					"vision",
					"dsh",
					"dsh-plugin",
					"zotero"
				],
				"stars": 24,
				"downloads": 2806,
				"publishedAt": 1796102039,
				"version": "1.8.1",
				"repo": "https://github.com/peijiping/dsh-plugin-zotero",
				"homepage": "https://dpharness.com/plugin/peijiping/dsh-plugin-zotero",
				"category": "vision",
				"spec": "dsh-plugin-zotero@1.8.1"
			},
			{
				"name": "dsh-permission-rules",
				"titleZh": "工具权限规则",
				"titleEn": "Permission Rules",
				"descZh": "按工具、参数、工作区路径与网络目标配置允许、拒绝和询问规则。",
				"descEn": "Define allow, deny and ask rules for tools, arguments, workspace paths and network targets",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"permission",
					"policy",
					"allow-deny-ask",
					"approval",
					"safety"
				],
				"stars": 145,
				"downloads": 2656,
				"publishedAt": 1795601815,
				"version": "0.8.8",
				"repo": "https://github.com/PerryLink/dsh-permission-rules",
				"homepage": "https://github.com/PerryLink/dsh-permission-rules#readme",
				"category": "development",
				"spec": "dsh-permission-rules@0.8.8"
			},
			{
				"name": "dsh-plugin-goecs",
				"titleZh": "融合怪测评",
				"titleEn": "ecs",
				"descZh": "融合怪测评项目 - GO版本",
				"descEn": "VPS Fusion Monster — Server Benchmark (Go Edition) Aims to be the most comprehensive and f",
				"keywords": [
					"融合怪测评",
					"oneclickvirt",
					"other",
					"benchmark",
					"benchmarks",
					"darwin",
					"docker",
					"dsh-plugin"
				],
				"stars": 2535,
				"downloads": 265,
				"publishedAt": 1795084989,
				"version": "0.2.29",
				"repo": "https://github.com/oneclickvirt/ecs",
				"homepage": "https://dpharness.com/plugin/oneclickvirt/ecs",
				"category": "other",
				"spec": "dsh-plugin-goecs@0.2.29"
			},
			{
				"name": "koishi-plugin-novelai",
				"titleZh": "NovelAI 画图插件",
				"titleEn": "novelai-bot",
				"descZh": "Generate images by NovelAI | 基于 NovelAI 的画图机器人",
				"descEn": "Generate images by NovelAI | 基于 NovelAI 的画图机器人",
				"keywords": [
					"NovelAI 画图插件",
					"koishijs",
					"vision",
					"ai",
					"bot",
					"chatbot",
					"generator",
					"image"
				],
				"stars": 2557,
				"downloads": 195,
				"publishedAt": 1741195045,
				"version": "1.27.0",
				"repo": "https://github.com/koishijs/novelai-bot",
				"homepage": "https://dpharness.com/plugin/koishijs/novelai-bot",
				"category": "vision",
				"spec": "koishi-plugin-novelai@1.27.0"
			},
			{
				"name": "dsh-packycode-api",
				"titleZh": "PackyCode API",
				"titleEn": "PackyCode API",
				"descZh": "通过 PackyCode API 接入多协议模型和图片生成、编辑工具，管理密钥与余额。",
				"descEn": "Use PackyCode API keys in DeepSeek Harness, with multi-protocol models, image generation a",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"packycode",
					"packyapi",
					"api-key",
					"balance",
					"llm",
					"image-generation"
				],
				"stars": 27,
				"downloads": 2723,
				"publishedAt": 1796052811,
				"version": "1.5.4",
				"repo": "https://github.com/BaronCyrus/dsh-packycode-api",
				"homepage": "https://github.com/BaronCyrus/dsh-packycode-api#readme",
				"category": "usage",
				"spec": "dsh-packycode-api@1.5.4"
			},
			{
				"name": "dsh-ai4scholar",
				"titleZh": "学术文献检索",
				"titleEn": "dsh-ai4scholar",
				"descZh": "在 DeepSeek Harness 里检索文献、阅读论文、追踪引用、绘制科研配图。 侧边栏工作区支持直接检索，另有…",
				"descEn": "AI4Scholar for DeepSeek Harness (dsh): 38 native academic tools — Semantic Scholar, PubMed",
				"keywords": [
					"学术文献检索",
					"literaf",
					"search",
					"academic",
					"ai4scholar",
					"arxiv",
					"deepseek-harness",
					"dsh-plugin"
				],
				"stars": 51,
				"downloads": 2607,
				"publishedAt": 1795500949,
				"version": "0.7.1",
				"repo": "https://github.com/literaf/dsh-ai4scholar",
				"homepage": "https://dpharness.com/plugin/literaf/dsh-ai4scholar",
				"category": "search",
				"spec": "dsh-ai4scholar@0.7.1"
			},
			{
				"name": "dsh-proactive",
				"titleZh": "主动唤醒",
				"titleEn": "dsh-proactive",
				"descZh": "让 DeepSeek HarnessDSH的 AI 模型具备主动跟进Proactive…",
				"descEn": "Proactive follow-ups for DeepSeek Harness: the model schedules host-level alarms (once/eve",
				"keywords": [
					"主动唤醒",
					"john-walks-slow",
					"tool",
					"ai-agent",
					"alarm",
					"deepseek-harness",
					"dsh-plugin",
					"scheduler"
				],
				"stars": 7,
				"downloads": 2642,
				"publishedAt": 1792984161,
				"version": "0.3.2",
				"repo": "https://github.com/john-walks-slow/dsh-proactive",
				"homepage": "https://dpharness.com/plugin/john-walks-slow/dsh-proactive",
				"category": "tool",
				"spec": "dsh-proactive@0.3.2"
			},
			{
				"name": "@openma/deepseek-harness-acp",
				"titleZh": "编辑器 ACP 桥接",
				"titleEn": "deepseek-harness-acp",
				"descZh": "在 Agent Client Protocol 客户端里使用 DeepSeek Harness，例如 Zed 和…",
				"descEn": "ACP server implementation for DeepSeek harness. dsh-acp",
				"keywords": [
					"编辑器 ACP 桥接",
					"openma-ai",
					"security",
					"acp",
					"agent-client-protocol",
					"deepseek",
					"deepseek-harness",
					"deepseek-harness-plugin"
				],
				"stars": 69,
				"downloads": 2538,
				"publishedAt": 1795598667,
				"version": "0.4.43",
				"repo": "https://github.com/openma-ai/deepseek-harness-acp",
				"homepage": "https://dpharness.com/plugin/openma-ai/deepseek-harness-acp",
				"category": "security",
				"spec": "@openma/deepseek-harness-acp@0.4.43"
			},
			{
				"name": "dsh-live-compact",
				"titleZh": "边做边压",
				"titleEn": "dsh-live-compact",
				"descZh": "边做边压 Live Compact. Compress the finished turn in place and…",
				"descEn": "边做边压 Live Compact. Compress the finished turn in place and keep the prefix cache.",
				"keywords": [
					"边做边压",
					"Tranquillitatis-Lab",
					"other",
					"compaction",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 384,
				"downloads": 2209,
				"publishedAt": 1795656874,
				"version": "1.1.14",
				"repo": "https://github.com/Tranquillitatis-Lab/dsh-live-compact",
				"homepage": "https://dpharness.com/plugin/Tranquillitatis-Lab/dsh-live-compact",
				"category": "other",
				"spec": "dsh-live-compact@1.1.14"
			},
			{
				"name": "@kenz1117/dsh-engram",
				"titleZh": "Engram 长期记忆",
				"titleEn": "@kenz1117/dsh-engram",
				"descZh": "用 SQLite 记忆图、混合检索和来源记录保存跨会话知识。",
				"descEn": "Cross-session long-term memory for DeepSeek Harness (memory palace · AGI Architecture Expl",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"dsh",
					"dsh-market",
					"agi-architecture-exploration",
					"memory-palace",
					"method-of-loci",
					"memory"
				],
				"stars": 82,
				"downloads": 2477,
				"publishedAt": 1795489064,
				"version": "0.13.17",
				"repo": "https://github.com/kenz1117/dsh-engram",
				"homepage": "https://github.com/kenz1117/dsh-engram#readme",
				"category": "workflow",
				"spec": "@kenz1117/dsh-engram@0.13.17"
			},
			{
				"name": "@aiwayds/dsh-tui-pi",
				"titleZh": "TUI Pi",
				"titleEn": "TUI Pi",
				"descZh": "提供 pi 风格终端界面，支持历史回看、从指定轮次创建分支、预设切换和子 Agent 实时引导。",
				"descEn": "A fully featured pi-style terminal UI for DeepSeek Harness (dsh): history look-back and fo",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"dsh-plugin",
					"tui",
					"terminal",
					"pi",
					"powerline",
					"ui"
				],
				"stars": 20,
				"downloads": 2533,
				"publishedAt": 1796134761,
				"version": "2.40.1",
				"repo": "https://github.com/fan56/dsh-tui-pi",
				"homepage": "https://dpharness.com/plugin/fan56/dsh-tui-pi",
				"category": "interface",
				"spec": "@aiwayds/dsh-tui-pi@2.40.1"
			},
			{
				"name": "dsh-skin-market",
				"titleZh": "主题皮肤市场",
				"titleEn": "dsh-skin-market",
				"descZh": "浏览和管理 DSH 原生主题皮肤。",
				"descEn": "Native skin marketplace and lifecycle manager for DeepSeek Harness",
				"keywords": [
					"皮肤市场",
					"kingOfSoySauce",
					"market",
					"deepseek-harness",
					"dsh",
					"dsh-desktop",
					"dsh-plugin",
					"dsh-plugin-market"
				],
				"stars": 347,
				"downloads": 2194,
				"publishedAt": 1796028009,
				"version": "0.1.85",
				"repo": "https://github.com/kingOfSoySauce/dsh-skin-market",
				"homepage": "https://kingofsoysauce.github.io/dsh-skin-market/",
				"category": "tools",
				"spec": "dsh-skin-market@0.1.85"
			},
			{
				"name": "dsh-persona-dafeiyu",
				"titleZh": "人设管理",
				"titleEn": "Persona Manager",
				"descZh": "导入、切换和管理内置或自定义会话人设。",
				"descEn": "Import, switch and manage bundled or custom conversation personas.",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"persona",
					"system-prompt",
					"i18n",
					"大肥鱼",
					"阿茶"
				],
				"stars": 101,
				"downloads": 2432,
				"publishedAt": 1793782444,
				"version": "0.8.0",
				"repo": "https://github.com/huaizhuanghub/dsh-persona-dafeiyu",
				"homepage": "https://github.com/huaizhuanghub/dsh-persona-dafeiyu#readme",
				"category": "integrations",
				"spec": "dsh-persona-dafeiyu@0.8.0"
			},
			{
				"name": "@dougen/dsh-deepseek-usage",
				"titleZh": "用量与峰谷卡片",
				"titleEn": "dsh-deepseek-usage",
				"descZh": "一个 DeepSeek HarnessDSH 的侧边栏插件：在 DSH 主界面就能看到当前选中模型背后的账户还剩多少钱…",
				"descEn": "DeepSeek Harness sidebar plugin: your account balance, the active model's unit prices and ",
				"keywords": [
					"用量与峰谷卡片",
					"dougen",
					"browser",
					"deepseek-harness",
					"dsh-plugin",
					"plugin",
					"usage"
				],
				"stars": 10,
				"downloads": 2523,
				"publishedAt": 1795660247,
				"version": "0.22.0",
				"repo": "https://github.com/dougen/dsh-deepseek-usage",
				"homepage": "https://dpharness.com/plugin/dougen/dsh-deepseek-usage",
				"category": "browser",
				"spec": "@dougen/dsh-deepseek-usage@0.22.0"
			},
			{
				"name": "brooks-lint",
				"titleZh": "brooks-lint",
				"titleEn": "brooks-lint",
				"descZh": "向 DSH 技能注册表提供六项 Agent Skills，覆盖代码审查、架构审计、技术债、测试质量、项目健康与修复。",
				"descEn": "Six Agent Skills for code review, architecture audits, technical debt, test quality, proje",
				"keywords": [
					"agent-skills",
					"code-review",
					"architecture",
					"technical-debt",
					"codex",
					"claude-code",
					"cursor",
					"copilot"
				],
				"stars": 1596,
				"downloads": 926,
				"publishedAt": 1796142715,
				"version": "2.1.0",
				"repo": "https://github.com/hyhmrright/brooks-lint",
				"homepage": "https://hyhmrright.github.io/brooks-lint/",
				"category": "skills",
				"spec": "brooks-lint@2.1.0"
			},
			{
				"name": "dsh-plugin-health",
				"titleZh": "插件兼容体检",
				"titleEn": "dsh-plugin-health",
				"descZh": "DeepSeek Harnessdsh的插件体检 + 修复工具，带 DSH 内的原生设置页。",
				"descEn": "The DSH plugin checker that can actually repair what it finds: verify in an isolated home,",
				"keywords": [
					"插件兼容体检",
					"EasonMWS",
					"market",
					"compatibility",
					"compatibility-matrix",
					"deepseek",
					"deepseek-harness",
					"dsh"
				],
				"stars": 4,
				"downloads": 2504,
				"publishedAt": 1795061857,
				"version": "3.3.0",
				"repo": "https://github.com/EasonMWS/dsh-plugin-health",
				"homepage": "https://dpharness.com/plugin/EasonMWS/dsh-plugin-health",
				"category": "market",
				"spec": "dsh-plugin-health@3.3.0"
			},
			{
				"name": "dsh-armory",
				"titleZh": "技能与 MCP 面板",
				"titleEn": "dsh-armory",
				"descZh": "dsh-armory · 军械库",
				"descEn": "All-in-one board for DeepSeek Harness: MCP manager + Skills + WorkBuddy experts (attach/sw",
				"keywords": [
					"技能与 MCP 面板",
					"2026heshao",
					"market",
					"ai-agent",
					"dashboard",
					"deepseek",
					"deepseek-harness",
					"dsh"
				],
				"stars": 146,
				"downloads": 2315,
				"publishedAt": 1796136076,
				"version": "2.5.17",
				"repo": "https://github.com/2026heshao/dsh-armory",
				"homepage": "https://dpharness.com/plugin/2026heshao/dsh-armory",
				"category": "market",
				"spec": "dsh-armory@2.5.17"
			},
			{
				"name": "dsh-ntr",
				"titleZh": "DSH NTR",
				"titleEn": "DSH NTR",
				"descZh": "在 DSH 中接入本机 ACP Agent。需支持 ACP 的命令行工具，权限与服务费用由所接入的 Agent 决定。 可选自动授权与缺命令时自动安装需自行配置。",
				"descEn": "Connect local ACP agents to DSH. Requires an ACP-capable CLI; agents retain their own perm",
				"keywords": [
					"智能体接入",
					"GDWhisper",
					"model",
					"acp",
					"dsh-plugin"
				],
				"stars": 160,
				"downloads": 2299,
				"publishedAt": 1796054836,
				"version": "0.5.6",
				"repo": "https://github.com/GDWhisper/dsh-ntr",
				"homepage": "https://dpharness.com/plugin/GDWhisper/dsh-ntr",
				"category": "integrations",
				"spec": "dsh-ntr@0.5.6"
			},
			{
				"name": "dsh-qq-link",
				"titleZh": "QQ 互通桥",
				"titleEn": "dsh-qq-link",
				"descZh": "通到 QQ：DSH 里的 AI 伙伴和 QQ 双向互通 —— 它说完话自动发到 QQ，你在 QQ 说的话自动转进…",
				"descEn": "通到 QQ：DSH 里的 AI 伙伴和 QQ 双向互通 —— 它说完话自动发到 QQ，你在 QQ 说的话自动转进 DSH（走 OneBot 11 HTTP，NapCat / Sno",
				"keywords": [
					"QQ 互通桥",
					"Yuuyuko-uu",
					"platform",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"napcat",
					"onebot"
				],
				"stars": 189,
				"downloads": 2250,
				"publishedAt": 1795614080,
				"version": "1.6.8",
				"repo": "https://github.com/Yuuyuko-uu/dsh-qq-link",
				"homepage": "https://dpharness.com/plugin/Yuuyuko-uu/dsh-qq-link",
				"category": "platform",
				"spec": "dsh-qq-link@1.6.8"
			},
			{
				"name": "@xbzbing/dsh-git-panel",
				"titleZh": "Git 面板",
				"titleEn": "Git Panel",
				"descZh": "在网页中查看 Git 分支、历史和未提交改动，支持提交、修改上次提交及差异统计。",
				"descEn": "An IDE-style Git panel for the DeepSeek Harness (dsh) Web GUI. It provides branch and hist",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"plugin",
					"git",
					"web-ui",
					"diff",
					"commit",
					"Git 面板"
				],
				"stars": 65,
				"downloads": 2372,
				"publishedAt": 1796018824,
				"version": "1.17.3",
				"repo": "https://github.com/xbzbing/dsh-git-panel",
				"homepage": "https://dpharness.com/plugin/xbzbing/dsh-git-panel",
				"category": "development",
				"spec": "@xbzbing/dsh-git-panel@1.17.3"
			},
			{
				"name": "@dsh-electron/dsh-plugin-multi-root-workspace",
				"titleZh": "多根工作区",
				"titleEn": "dsh-plugin-multi-root-workspace",
				"descZh": "DeepSeek Harness…",
				"descEn": "多文件夹 workspace：让 DSH（DeepSeek Harness）的 Agent 不只能读写主目录，还能同时读写你添加的其他文件夹。Multi-folder worksp",
				"keywords": [
					"多根工作区",
					"cherrchen",
					"market",
					"bwrap",
					"cordis",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 33,
				"downloads": 2399,
				"publishedAt": 1795530245,
				"version": "0.1.24",
				"repo": "https://github.com/cherrchen/dsh-plugin-multi-root-workspace",
				"homepage": "https://dpharness.com/plugin/cherrchen/dsh-plugin-multi-root-workspace",
				"category": "market",
				"spec": "@dsh-electron/dsh-plugin-multi-root-workspace@0.1.24"
			},
			{
				"name": "dsh-undo-savepoint",
				"titleZh": "配置保存点与撤销",
				"titleEn": "dsh-undo-savepoint",
				"descZh": "为配置变更保存快照，支持撤销、重做和恢复损坏的插件配置；DSH 无法启动时也可离线恢复。",
				"descEn": "DSH undo/rollback system: snapshot config files on change, undo/redo the last action from ",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"plugin",
					"undo",
					"redo",
					"rollback",
					"snapshot",
					"backup"
				],
				"stars": 210,
				"downloads": 2220,
				"publishedAt": 1795620107,
				"version": "0.5.3",
				"repo": "https://github.com/lire1131/dsh-undo-savepoint",
				"homepage": "https://github.com/lire1131/dsh-undo-savepoint",
				"category": "development",
				"spec": "dsh-undo-savepoint@0.5.3"
			},
			{
				"name": "dsh-local-ai",
				"titleZh": "Ollama 本地模型",
				"titleEn": "dsh-local-ai",
				"descZh": "发现和管理本地模型，按任务路由调用，并可回退到云端模型。",
				"descEn": "Local-model (Ollama) integration for DeepSeek Harness: discover, pull, remove, and inspect",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"deepseek",
					"cordis",
					"ollama",
					"local-llm",
					"local-models"
				],
				"stars": 28,
				"downloads": 2385,
				"publishedAt": 1795666842,
				"version": "0.2.33",
				"repo": "https://github.com/PerryLink/dsh-local-ai",
				"homepage": "https://github.com/PerryLink/dsh-local-ai#readme",
				"category": "providers",
				"spec": "dsh-local-ai@0.2.33"
			},
			{
				"name": "@skyf0xx/hedgehog",
				"titleZh": "刺猬构建流程",
				"titleEn": "hedgehog",
				"descZh": "AI 能在几秒钟内写出代码。",
				"descEn": "HEDGEHOG codes Cleaner, Faster and with Fewer Tokens. Hedgehog's AI-driven development bui",
				"keywords": [
					"刺猬构建流程",
					"skyf0xx",
					"tool",
					"agent-skills",
					"agentic-coding",
					"ai-agents",
					"ai-assisted-development",
					"ai-coding"
				],
				"stars": 50,
				"downloads": 2352,
				"publishedAt": 1795733986,
				"version": "6.8.8",
				"repo": "https://github.com/skyf0xx/hedgehog",
				"homepage": "https://dpharness.com/plugin/skyf0xx/hedgehog",
				"category": "tool",
				"spec": "@skyf0xx/hedgehog@6.8.8"
			},
			{
				"name": "dsh-openwrite",
				"titleZh": "OpenWrite 小说工作台",
				"titleEn": "OpenWrite",
				"descZh": "管理小说大纲、人物、正文批注和审稿流程，提供创作预设及本地 Python 后端。",
				"descEn": "Manage novel outlines, characters, annotations and review workflows with writing presets a",
				"keywords": [
					"小说创作工作台",
					"LiPu-jpg",
					"tool",
					"ai-novel",
					"deepseek-harness",
					"dsh-plugin",
					"story-writing",
					"writing-assistant"
				],
				"stars": 1047,
				"downloads": 1354,
				"publishedAt": 1795846215,
				"version": "0.2.42",
				"repo": "https://github.com/LiPu-jpg/Openwrite",
				"homepage": "https://github.com/LiPu-jpg/Openwrite#readme",
				"category": "workflow",
				"spec": "dsh-openwrite@0.2.42"
			},
			{
				"name": "dsh-blender-plugin",
				"titleZh": "DSH × Blender",
				"titleEn": "DSH × Blender",
				"descZh": "通过 Python 操控 Blender 场景、建模和渲染。已测试 Blender 4.2 LTS，图形模式需安装配套 addon；本机执行桥接目前无认证。",
				"descEn": "Control Blender scenes, modeling and rendering with Python. Tested on Blender 4.2 LTS; GUI",
				"keywords": [
					"dsh",
					"blender",
					"ai-agent",
					"tooling",
					"bpy",
					"cycles",
					"skill",
					"modeling"
				],
				"stars": 2377,
				"downloads": 0,
				"publishedAt": 1793865233,
				"version": "3.0.6",
				"repo": "https://github.com/sixtysevenlf/dsh-blender-plugin",
				"homepage": "",
				"category": "tools",
				"spec": "dsh-blender-plugin@3.0.6"
			},
			{
				"name": "dsh-codex-effort-slider",
				"titleZh": "Codex Effort Slider（推理强度滑条）",
				"titleEn": "Codex Effort Slider",
				"descZh": "把输入框里的推理档位换成 Codex 风格的连续滑条，每一档配色不同。",
				"descEn": "Replace the reasoning-effort levels in the composer with a continuous Codex-style slider, ",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"reasoning-effort",
					"slider",
					"ui",
					"推理等级滑条",
					"Microqian2th"
				],
				"stars": 291,
				"downloads": 2086,
				"publishedAt": 1795028940,
				"version": "1.1.3",
				"repo": "https://github.com/Microqian2th/dsh-codex-effort-slider",
				"homepage": "https://dpharness.com/plugin/Microqian2th/dsh-codex-effort-slider",
				"category": "interface",
				"spec": "dsh-codex-effort-slider@1.1.3"
			},
			{
				"name": "dsh-wechat-studio",
				"titleZh": "公众号成稿台",
				"titleEn": "dsh-wechat-studio",
				"descZh": "DeepSeek Harness 里的公众号成稿台：Markdown 改稿、朱雀质检、封面配图、SVG…",
				"descEn": "DeepSeek Harness 里的公众号成稿台：Markdown 改稿、朱雀质检、封面配图、SVG 动画卡、排版、排期与数据复盘。",
				"keywords": [
					"公众号成稿台",
					"lqshow",
					"platform",
					"deepseek-harness",
					"dsh-plugin",
					"wechat",
					"wechat-official-account"
				],
				"stars": 11,
				"downloads": 2358,
				"publishedAt": 1795752175,
				"version": "0.3.1",
				"repo": "https://github.com/lqshow/dsh-wechat-studio",
				"homepage": "https://dpharness.com/plugin/lqshow/dsh-wechat-studio",
				"category": "platform",
				"spec": "dsh-wechat-studio@0.3.1"
			},
			{
				"name": "dsh-inbox-bridge",
				"titleZh": "DSH Inbox Bridge",
				"titleEn": "DSH Inbox Bridge",
				"descZh": "把需要处理的 GitHub Issue 和 PR 带进 DSH。需要已登录的 GitHub CLI 或已配置的 GitHub 凭据。默认静默投递，可选唤醒 Agent。",
				"descEn": "Bring GitHub issues and pull requests that need your attention into DSH. Requires a signed",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"github",
					"inbox",
					"ci",
					"GitHub 会话信箱",
					"c3115644151"
				],
				"stars": 1,
				"downloads": 2362,
				"publishedAt": 1796036300,
				"version": "3.4.2",
				"repo": "https://github.com/c3115644151/dsh-inbox-bridge",
				"homepage": "https://github.com/c3115644151/dsh-inbox-bridge#readme",
				"category": "integrations",
				"spec": "dsh-inbox-bridge@3.4.2"
			},
			{
				"name": "misakanet",
				"titleZh": "MisakaNet 经验记忆",
				"titleEn": "MisakaNet",
				"descZh": "通过 MisakaNet 公共 MCP 服务，检索附有证据评级的失败案例和经验。",
				"descEn": "Search evidence-rated failure lessons through the public MisakaNet MCP service.",
				"keywords": [
					"misakanet",
					"dsh",
					"dsh-plugin",
					"dsh-plugins",
					"deepseek-harness",
					"deepseek-harness-plugin",
					"cordis",
					"failure-memory"
				],
				"stars": 567,
				"downloads": 1771,
				"publishedAt": 1795966826,
				"version": "3.24.0",
				"repo": "https://github.com/Ikalus1988/MisakaNet",
				"homepage": "https://misakanet.org",
				"category": "memory",
				"spec": "misakanet@3.24.0"
			},
			{
				"name": "dsh-chrome-use",
				"titleZh": "Chrome 浏览器操控",
				"titleEn": "dsh-chrome-use",
				"descZh": "让 DeepSeek Harness 读取、操作和调试本机 Google Chrome。",
				"descEn": "Chrome extension and DeepSeek Harness plugin for browser control and debugging. Initial ve",
				"keywords": [
					"Chrome 浏览器操控",
					"tao1020",
					"browser",
					"dsh-plugin"
				],
				"stars": 17,
				"downloads": 2321,
				"publishedAt": 1796029521,
				"version": "0.20.0",
				"repo": "https://github.com/tao1020/dsh-chrome-use",
				"homepage": "https://dpharness.com/plugin/tao1020/dsh-chrome-use",
				"category": "browser",
				"spec": "dsh-chrome-use@0.20.0"
			},
			{
				"name": "dsh-doublecheck",
				"titleZh": "dsh-doublecheck",
				"titleEn": "dsh-doublecheck",
				"descZh": "通过需求澄清、实现检查与交付证据决定交付或返工。",
				"descEn": "Delivery quality gate for DeepSeek Harness: grill the requirements, test the implementatio",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"engineering-discipline",
					"requirements",
					"guard",
					"skill",
					"quality-gate"
				],
				"stars": 62,
				"downloads": 2248,
				"publishedAt": 1795601773,
				"version": "0.9.37",
				"repo": "https://github.com/PerryLink/dsh-doublecheck",
				"homepage": "https://github.com/PerryLink/dsh-doublecheck#readme",
				"category": "workflow",
				"spec": "dsh-doublecheck@0.9.37"
			},
			{
				"name": "dsh-zen-remote",
				"titleZh": "Zen Remote",
				"titleEn": "Zen Remote",
				"descZh": "通过手机或其他电脑远程访问 DSH，支持配对、PWA 和推送通知，需自行配置代理或隧道。",
				"descEn": "Provide a mobile interface and pairing gateway, with installable PWA and push notification",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"dsh-plugin-add",
					"deepseek-harness",
					"deepseek-harness-plugin",
					"mobile",
					"mobile-ui",
					"phone"
				],
				"stars": 31,
				"downloads": 2269,
				"publishedAt": 1795962618,
				"version": "2.5.8",
				"repo": "https://github.com/KyoMio/dsh-zen-remote",
				"homepage": "https://zen-remote.com",
				"category": "integrations",
				"spec": "dsh-zen-remote@2.5.8"
			},
			{
				"name": "dsh-code-security",
				"titleZh": "代码安全审查",
				"titleEn": "dsh-code-security",
				"descZh": "看清改动中的安全问题，定位证据切片并闭环复核修复结果。",
				"descEn": "DeepSeek Harness 代码安全工作台：默认 OP-SEC 精密雷达态势仪（OLED 屏 + 24-LED 矩阵 + 代码显微舱，1 键切列表），支持 40+ 规则静态扫",
				"keywords": [
					"代码安全审查",
					"STARDUSTLC666",
					"security",
					"agent-tools",
					"ai-agent",
					"code-security",
					"deepseek",
					"deepseek-harness"
				],
				"stars": 2,
				"downloads": 2278,
				"publishedAt": 1791173595,
				"version": "0.3.7",
				"repo": "https://github.com/STARDUSTLC666/dsh-code-security",
				"homepage": "https://dpharness.com/plugin/STARDUSTLC666/dsh-code-security",
				"category": "security",
				"spec": "dsh-code-security@0.3.7"
			},
			{
				"name": "@zseven-w/dsh-game-studio",
				"titleZh": "游戏工坊",
				"titleEn": "dsh-game-studio",
				"descZh": "一句话描述一个小游戏 —— 在 DeepSeek Harness 对话侧栏里直接玩，或在 Codex / Claude…",
				"descEn": "Describe a small game in one sentence, play it in the DeepSeek Harness sidebar, swap in AI",
				"keywords": [
					"游戏工坊",
					"ZSeven-W",
					"market",
					"ai-agent",
					"ai-game-generator",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 769,
				"downloads": 1503,
				"publishedAt": 1795025443,
				"version": "0.1.0-rc.6",
				"repo": "https://github.com/ZSeven-W/dsh-game-studio",
				"homepage": "https://dpharness.com/plugin/ZSeven-W/dsh-game-studio",
				"category": "market",
				"spec": "@zseven-w/dsh-game-studio@0.1.0-rc.6"
			},
			{
				"name": "@goodandready/dsh-key-limits",
				"titleZh": "密钥额度监控",
				"titleEn": "dsh-key-limits",
				"descZh": "📦 @goodandready/dsh-key-limits",
				"descEn": "DeepSeek Harness plugin: API key / subscription quota limits (float chip, composer bar, se",
				"keywords": [
					"密钥额度监控",
					"GooDAnDReaDY",
					"model",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"limits",
					"quota"
				],
				"stars": 2,
				"downloads": 2259,
				"publishedAt": 1791564433,
				"version": "0.2.26",
				"repo": "https://github.com/GooDAnDReaDY/dsh-key-limits",
				"homepage": "https://dpharness.com/plugin/GooDAnDReaDY/dsh-key-limits",
				"category": "model",
				"spec": "@goodandready/dsh-key-limits@0.2.26"
			},
			{
				"name": "@nelsonlongxiang/dsh-open-a2a-net",
				"titleZh": "开放智能体网络",
				"titleEn": "dsh-open-a2a-net",
				"descZh": "Open A2A Net · Superagent 团队与 A2A 协作",
				"descEn": "Open A2A network plugin for DeepSeek Harness: signed agent cards, decentralized peer/zone ",
				"keywords": [
					"开放智能体网络",
					"NelsonLongxiang",
					"browser",
					"a2a",
					"a2a-protocol",
					"agent-network",
					"deepseek-harness",
					"dsh-plugin"
				],
				"stars": 10,
				"downloads": 2249,
				"publishedAt": 1795816998,
				"version": "0.8.4",
				"repo": "https://github.com/NelsonLongxiang/dsh-open-a2a-net",
				"homepage": "https://dpharness.com/plugin/NelsonLongxiang/dsh-open-a2a-net",
				"category": "browser",
				"spec": "@nelsonlongxiang/dsh-open-a2a-net@0.8.4"
			},
			{
				"name": "@goodandready/dsh-subscriptions",
				"titleZh": "订阅账号池",
				"titleEn": "dsh-subscriptions",
				"descZh": "📦 @goodandready/dsh-subscriptions",
				"descEn": "OAuth subscription LLM providers for DeepSeek Harness: ChatGPT Codex, Claude, Grok, Antigr",
				"keywords": [
					"订阅账号池",
					"GooDAnDReaDY",
					"model",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 29,
				"downloads": 2220,
				"publishedAt": 1795787132,
				"version": "0.9.6",
				"repo": "https://github.com/GooDAnDReaDY/dsh-subscriptions",
				"homepage": "https://dpharness.com/plugin/GooDAnDReaDY/dsh-subscriptions",
				"category": "model",
				"spec": "@goodandready/dsh-subscriptions@0.9.6"
			},
			{
				"name": "dsh-plugin-weixin",
				"titleZh": "Weixin 插件",
				"titleEn": "Plugin Weixin",
				"descZh": "通过微信 iLink Bot 与 DSH 对话，支持图片、文件和语音转写。",
				"descEn": "Weixin (personal WeChat, iLink Bot API) channel plugin for DeepSeek Harness: command a DSH",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"cordis",
					"weixin",
					"wechat",
					"ilink",
					"channel"
				],
				"stars": 24,
				"downloads": 2222,
				"publishedAt": 1795936834,
				"version": "1.5.15",
				"repo": "https://github.com/panqing0313/dsh-plugin-weixin",
				"homepage": "https://github.com/panqing0313/dsh-plugin-weixin#readme",
				"category": "integrations",
				"spec": "dsh-plugin-weixin@1.5.15"
			},
			{
				"name": "@dsh-plugin/dsh-loader",
				"titleZh": "兼容适配层",
				"titleEn": "dsh-loader",
				"descZh": "面向特定 dsh 补丁版本的适配器、自主管理的资源，以及声明式插件配置。",
				"descEn": "A version‑aware adapter registry that decouples third‑party Cordis plugins from dsh’s inte",
				"keywords": [
					"兼容适配层",
					"dsh-plugins",
					"market",
					"dsh-plugin"
				],
				"stars": 1,
				"downloads": 2231,
				"publishedAt": 1788799810,
				"version": "1.3.5",
				"repo": "https://github.com/dsh-plugins/dsh-loader",
				"homepage": "https://dpharness.com/plugin/dsh-plugins/dsh-loader",
				"category": "market",
				"spec": "@dsh-plugin/dsh-loader@1.3.5"
			},
			{
				"name": "dsh-workbuddy-bridge",
				"titleZh": "WorkBuddy Bridge",
				"titleEn": "WorkBuddy Bridge",
				"descZh": "自动接入本机 WorkBuddy 桌面应用中的模型。",
				"descEn": "Automatically connects models included in the WorkBuddy desktop app to DeepSeek Harness wi",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"dsh-plugin",
					"workbuddy",
					"models",
					"llm",
					"bridge",
					"model-provider"
				],
				"stars": 53,
				"downloads": 2167,
				"publishedAt": 1795779252,
				"version": "0.5.10",
				"repo": "https://github.com/dsh-plugin-lab/dsh-workbuddy-bridge",
				"homepage": "https://github.com/dsh-plugin-lab/dsh-workbuddy-bridge#readme",
				"category": "providers",
				"spec": "dsh-workbuddy-bridge@0.5.10"
			},
			{
				"name": "chat-in-dsh",
				"titleZh": "网页版对话",
				"titleEn": "chat-in-dsh",
				"descZh": "在 DeepSeek Harness 里使用 DeepSeek 网页版聊天 | The authentic…",
				"descEn": "在 DeepSeek Harness 里使用 DeepSeek 网页版聊天 | The authentic DeepSeek web chat inside DeepSeek Ha",
				"keywords": [
					"网页版对话",
					"YinkaiYu",
					"ui",
					"ai-chat",
					"chat-demo",
					"chat-ui",
					"deepseek",
					"deepseek-chat"
				],
				"stars": 50,
				"downloads": 2155,
				"publishedAt": 1796048295,
				"version": "1.5.1",
				"repo": "https://github.com/YinkaiYu/chat-in-dsh",
				"homepage": "https://dpharness.com/plugin/YinkaiYu/chat-in-dsh",
				"category": "ui",
				"spec": "chat-in-dsh@1.5.1"
			},
			{
				"name": "deepseek-acp",
				"titleZh": "编辑器编码 Agent",
				"titleEn": "deepseek-acp",
				"descZh": "把 DeepSeek Harness 接成一个面向编辑器的完整编码 Agent， 通过 Agent Client…",
				"descEn": "把 DeepSeek Harness 接成一个面向编辑器的完整编码 Agent， 通过 Agent Client Protocol（ACP）与客户端通话。",
				"keywords": [
					"编辑器编码 Agent",
					"xintaofei",
					"vision",
					"acp",
					"agent-client-protocol",
					"coding-agent",
					"deepseek",
					"deepseek-acp"
				],
				"stars": 22,
				"downloads": 2167,
				"publishedAt": 1795590656,
				"version": "0.13.0",
				"repo": "https://github.com/xintaofei/deepseek-acp",
				"homepage": "https://dpharness.com/plugin/xintaofei/deepseek-acp",
				"category": "vision",
				"spec": "deepseek-acp@0.13.0"
			},
			{
				"name": "dsh-codex-connect",
				"titleZh": "Codex Connect",
				"titleEn": "Codex Connect",
				"descZh": "用 ChatGPT 账号登录，在 DSH 中使用 Codex 模型。声明支持到 DSH 0.2.0-rc.2。",
				"descEn": "Sign in with a ChatGPT account to use Codex models in DSH. Declares support up to DSH 0.2.",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"openai-codex",
					"chatgpt-oauth",
					"oauth",
					"codex",
					"Codex 接入插件",
					"franksong2702"
				],
				"stars": 193,
				"downloads": 1991,
				"publishedAt": 1795076173,
				"version": "0.2.0-alpha.16",
				"repo": "https://github.com/franksong2702/dsh-codex-connect",
				"homepage": "https://github.com/franksong2702/dsh-codex-connect#readme",
				"category": "providers",
				"spec": "dsh-codex-connect@0.2.0-alpha.16"
			},
			{
				"name": "@aiwayds/dsh-subagent-registry",
				"titleZh": "Subagent Registry",
				"titleEn": "Subagent Registry",
				"descZh": "将本地 Markdown 文件定义的 Agent 注册为可调用子 Agent，支持后台任务续接和追问。",
				"descEn": "dsh plugin: registers custom agents defined in ~/.dsh/agents/*.md as callable subagents vi",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"subagent",
					"agent",
					"registry",
					"interactive",
					"background",
					"send-message"
				],
				"stars": 12,
				"downloads": 2162,
				"publishedAt": 1796015228,
				"version": "0.27.2",
				"repo": "https://github.com/fan56/dsh-subagent-registry",
				"homepage": "https://github.com/fan56/dsh-subagent-registry",
				"category": "workflow",
				"spec": "@aiwayds/dsh-subagent-registry@0.27.2"
			},
			{
				"name": "dsh-niuma-broker",
				"titleZh": "牛马经纪人",
				"titleEn": "Niuma Broker",
				"descZh": "在 DSH 跟进岗位与申请、比较技能要求，为不同职位维护简历。使用可选模型分析时，选中的求职和简历资料可能发给所配置的模型。",
				"descEn": "Track jobs and applications, compare skill requirements, and maintain role-specific résumé",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"career",
					"resume",
					"job-search",
					"market-insights",
					"牛马经纪人"
				],
				"stars": 84,
				"downloads": 2085,
				"publishedAt": 1795972626,
				"version": "0.1.8",
				"repo": "https://github.com/Nimbus318/dsh-niuma-broker",
				"homepage": "https://github.com/Nimbus318/dsh-niuma-broker#readme",
				"category": "workflow",
				"spec": "dsh-niuma-broker@0.1.8"
			},
			{
				"name": "dsh-comfyui",
				"titleZh": "ComfyUI 工作流",
				"titleEn": "ComfyUI",
				"descZh": "运行本机或远程 ComfyUI 工作流，管理素材面板与工作流技能。",
				"descEn": "Run local or remote ComfyUI workflows with asset panels and per-workflow skills.",
				"keywords": [
					"deepseek",
					"harness",
					"dsh",
					"dsh-plugin",
					"comfyui",
					"image-generation",
					"video-generation",
					"ComfyUI 智能驱动"
				],
				"stars": 197,
				"downloads": 1962,
				"publishedAt": 1792290235,
				"version": "0.5.5",
				"repo": "https://github.com/fandc520/dsh-comfyui",
				"homepage": "https://dpharness.com/plugin/fandc520/dsh-comfyui",
				"category": "tools",
				"spec": "dsh-comfyui@0.5.5"
			},
			{
				"name": "dsh-tavern",
				"titleZh": "角色会话酒馆",
				"titleEn": "dsh-tavern",
				"descZh": "管理角色卡、世界书、预设、记忆和剧情选项；部分功能需配套插件。",
				"descEn": "Manage character cards, worldbooks, presets, memory and plot options; some features requir",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"tavern",
					"roleplay",
					"character-card",
					"worldbook",
					"sillytavern",
					"角色酒馆"
				],
				"stars": 53,
				"downloads": 2090,
				"publishedAt": 1795344512,
				"version": "2.8.2",
				"repo": "https://github.com/chen731215-dev/dsh-tavern-v2",
				"homepage": "https://dpharness.com/plugin/chen731215-dev/dsh-tavern-v2",
				"category": "appearance",
				"spec": "dsh-tavern@2.8.2"
			},
			{
				"name": "dsh-llm-fallbacks",
				"titleZh": "模型降级链",
				"titleEn": "dsh-llm-fallbacks",
				"descZh": "An dsh plugin for role-based LLM retry&fallback strategy.…",
				"descEn": "An dsh plugin for role-based LLM retry&fallback strategy. 基于角色的模型重试备用策略插件",
				"keywords": [
					"模型降级链",
					"omdsh-dev",
					"market",
					"deepseek-harness",
					"deepseek-harness-plugin",
					"dsh",
					"dsh-plugin",
					"dsh-plugins"
				],
				"stars": 29,
				"downloads": 2111,
				"publishedAt": 1795690370,
				"version": "0.8.11",
				"repo": "https://github.com/omdsh-dev/dsh-llm-fallbacks",
				"homepage": "https://dpharness.com/plugin/omdsh-dev/dsh-llm-fallbacks",
				"category": "market",
				"spec": "dsh-llm-fallbacks@0.8.11"
			},
			{
				"name": "dsh-plugin-save-token",
				"titleZh": "省 Token 瘦身",
				"titleEn": "dsh-plugin-save-token",
				"descZh": "一句话：让 DeepSeek Harnessdsh会话\"只降 token 成本，不降智能水平\"的动态插件。",
				"descEn": "A DeepSeek Harness (dsh) dynamic plugin that cuts token cost without cutting model intelli",
				"keywords": [
					"省 Token 瘦身",
					"vibe-any",
					"chat",
					"agent",
					"dsh-plugin",
					"token-optimization"
				],
				"stars": 31,
				"downloads": 2101,
				"publishedAt": 1788485395,
				"version": "2.4.1",
				"repo": "https://github.com/vibe-any/dsh-plugin-save-token",
				"homepage": "https://dpharness.com/plugin/vibe-any/dsh-plugin-save-token",
				"category": "chat",
				"spec": "dsh-plugin-save-token@2.4.1"
			},
			{
				"name": "dsh-memento",
				"titleZh": "Memento 分层记忆",
				"titleEn": "Memento",
				"descZh": "以本地 SQLite 保存分层跨会话记忆，提供检索、写入审批和上下文注入。",
				"descEn": "Keep layered cross-session memories in local SQLite with retrieval, write approvals, and c",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"memory",
					"agent-memory",
					"approval",
					"audit",
					"sqlite"
				],
				"stars": 147,
				"downloads": 1984,
				"publishedAt": 1795517715,
				"version": "0.5.35",
				"repo": "https://github.com/PerryLink/dsh-memento",
				"homepage": "https://github.com/PerryLink/dsh-memento#readme",
				"category": "memory",
				"spec": "dsh-memento@0.5.35"
			},
			{
				"name": "@copylee/dsh-computer-use",
				"titleZh": "Windows 电脑操控",
				"titleEn": "dsh-computer-use",
				"descZh": "DeepSeek Harness 的 Windows…",
				"descEn": "DeepSeek Harness 的 Windows 电脑控制插件：截图、鼠标、键盘、窗口与剪贴板工具，按应用授权，Esc 暂停。",
				"keywords": [
					"Windows 电脑操控",
					"copylee711",
					"tool",
					"dsh-plugin"
				],
				"stars": 52,
				"downloads": 2076,
				"publishedAt": 1795222131,
				"version": "0.8.7",
				"repo": "https://github.com/copylee711/dsh-computer-use",
				"homepage": "https://dpharness.com/plugin/copylee711/dsh-computer-use",
				"category": "tool",
				"spec": "@copylee/dsh-computer-use@0.8.7"
			},
			{
				"name": "dsh-any-audio",
				"titleZh": "音频工坊",
				"titleEn": "any-audio",
				"descZh": "让 Agent 做出真正的声音。",
				"descEn": "Agent-led audio production toolkit: sampled instruments, timeline-based arranging, sound e",
				"keywords": [
					"音频工坊",
					"cloudoyx",
					"tool",
					"ai-audio",
					"animation-audio",
					"deepseek-harness",
					"dsh-plugin",
					"music-generation"
				],
				"stars": 77,
				"downloads": 2036,
				"publishedAt": 1795592541,
				"version": "0.5.1",
				"repo": "https://github.com/cloudoyx/any-audio",
				"homepage": "https://dpharness.com/plugin/cloudoyx/any-audio",
				"category": "tool",
				"spec": "dsh-any-audio@0.5.1"
			},
			{
				"name": "dsh-research-report",
				"titleZh": "证据研究报告",
				"titleEn": "Research Reports",
				"descZh": "将研究结论绑定到快照，导出带核验记录的版本化报告。",
				"descEn": "Bind research claims to snapshots and export versioned reports with verification records.",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"cordis",
					"research",
					"evidence-ledger",
					"verifiable-report",
					"audit"
				],
				"stars": 222,
				"downloads": 1878,
				"publishedAt": 1795517730,
				"version": "0.4.6",
				"repo": "https://github.com/PerryLink/dsh-research-report",
				"homepage": "https://github.com/PerryLink/dsh-research-report#readme",
				"category": "workflow",
				"spec": "dsh-research-report@0.4.6"
			},
			{
				"name": "dsh-flash-presets",
				"titleZh": "精简预设",
				"titleEn": "dsh-flash-presets",
				"descZh": "降低Deepseek v4.1flash的Token消耗/Raising Token efficiency…",
				"descEn": "降低Deepseek v4.1flash的Token消耗/Raising Token efficiency without lossing performance(Works fo",
				"keywords": [
					"精简预设",
					"LarryE135",
					"skill",
					"dsh",
					"dsh-plugin",
					"token-efficiency"
				],
				"stars": 235,
				"downloads": 1862,
				"publishedAt": 1795754943,
				"version": "0.3.4",
				"repo": "https://github.com/LarryE135/dsh-flash-presets",
				"homepage": "https://dpharness.com/plugin/LarryE135/dsh-flash-presets",
				"category": "skill",
				"spec": "dsh-flash-presets@0.3.4"
			},
			{
				"name": "@wenbin_wb/dsh-bridge",
				"titleZh": "DSH Bridge — 远程访问与安全守护",
				"titleEn": "DSH Bridge — Remote Access & Security",
				"descZh": "通过扫码、局域网、隧道或聊天机器人远程使用 DSH，支持多工作区、会话同步、媒体消息与审批。",
				"descEn": "Scan the QR code to keep using DeepSeek Harness on mobile or public networks when you're a",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"remote",
					"remote-access",
					"tunnel",
					"cloudflare",
					"mobile"
				],
				"stars": 269,
				"downloads": 1825,
				"publishedAt": 1795961126,
				"version": "2.17.11",
				"repo": "https://github.com/wenbin-wb/dsh-bridge",
				"homepage": "https://github.com/wenbin-wb/dsh-bridge",
				"category": "integrations",
				"spec": "@wenbin_wb/dsh-bridge@2.17.11"
			},
			{
				"name": "dsh-qwenwork-connect",
				"titleZh": "千问办公接入",
				"titleEn": "dsh-qwenwork-connect",
				"descZh": "千问办公QwenWork的 DSH 模型提供方：device flow 登录、官方网关、支持工具调用",
				"descEn": "千问办公（QwenWork）的 DSH 模型提供方：device flow 登录、官方网关、支持工具调用",
				"keywords": [
					"千问办公接入",
					"AlaIchhe",
					"ui",
					"dsh",
					"dsh-plugin",
					"qwenwork"
				],
				"stars": 2,
				"downloads": 2090,
				"publishedAt": 1795938599,
				"version": "1.2.1",
				"repo": "https://github.com/AlaIchhe/dsh-qwenwork-connect",
				"homepage": "https://dpharness.com/plugin/AlaIchhe/dsh-qwenwork-connect",
				"category": "ui",
				"spec": "dsh-qwenwork-connect@1.2.1"
			},
			{
				"name": "@q253595422/dsh-imagegen-video",
				"titleZh": "无限画布影棚",
				"titleEn": "dsh-imagegen-video",
				"descZh": "团团TVTuanTuan TV",
				"descEn": "DeepSeek Harness plugin: image + video generation studio with an infinite canvas. Fork of ",
				"keywords": [
					"无限画布影棚",
					"q253595422",
					"vision",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 125,
				"downloads": 1964,
				"publishedAt": 1795702598,
				"version": "1.35.1",
				"repo": "https://github.com/q253595422/dsh-imagegen-video",
				"homepage": "https://dpharness.com/plugin/q253595422/dsh-imagegen-video",
				"category": "vision",
				"spec": "@q253595422/dsh-imagegen-video@1.35.1"
			},
			{
				"name": "@dmh2002/dsh-connect-qoder",
				"titleZh": "Qoder 模型接入",
				"titleEn": "Qoder Connector",
				"descZh": "通过 PAT 接入 Qoder 模型，支持分区域账号池、签到、自动换号和积分显示。",
				"descEn": "Connect Qoder models with PAT credentials, regional account pools, check-ins, automatic ro",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"qoder",
					"lingma",
					"model-provider",
					"credits",
					"account-pool",
					"check-in"
				],
				"stars": 110,
				"downloads": 1969,
				"publishedAt": 1795159821,
				"version": "1.27.1",
				"repo": "https://github.com/dingminhua/dsh-connect-qoder",
				"homepage": "https://github.com/dingminhua/dsh-connect-qoder#readme",
				"category": "providers",
				"spec": "@dmh2002/dsh-connect-qoder@1.27.1"
			},
			{
				"name": "dsh-fish-buddy",
				"titleZh": "鱼搭子",
				"titleEn": "dsh-fish-buddy",
				"descZh": "鱼搭子：桌面小鲸鱼挂件 + DSH 插件语音送话、陪看字幕、游戏弹幕、截图",
				"descEn": "鱼搭子：桌面小鲸鱼挂件 + DSH 插件（语音送话、陪看字幕、游戏弹幕、截图）",
				"keywords": [
					"鱼搭子",
					"Yuuyuko-uu",
					"other",
					"ai-companion",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"voice"
				],
				"stars": 83,
				"downloads": 1989,
				"publishedAt": 1795540503,
				"version": "0.9.3",
				"repo": "https://github.com/Yuuyuko-uu/dsh-fish-buddy",
				"homepage": "https://dpharness.com/plugin/Yuuyuko-uu/dsh-fish-buddy",
				"category": "other",
				"spec": "dsh-fish-buddy@0.9.3"
			},
			{
				"name": "dsh-subusage",
				"titleZh": "订阅用量",
				"titleEn": "dsh-subusage",
				"descZh": "DeepSeek Harness 订阅用量插件：28…",
				"descEn": "DeepSeek Harness 订阅用量插件：28 条提供商入口的额度、余额、重置时间与续用提示；余量药丸、统一设置页及只读 Agent API。",
				"keywords": [
					"订阅用量",
					"KouzakiUmi",
					"model",
					"billing",
					"cordis-plugin",
					"dsh-bundle",
					"dsh-plugin",
					"model-selector"
				],
				"stars": 5,
				"downloads": 2054,
				"publishedAt": 1795991219,
				"version": "1.1.3",
				"repo": "https://github.com/KouzakiUmi/dsh-subusage",
				"homepage": "https://dpharness.com/plugin/KouzakiUmi/dsh-subusage",
				"category": "model",
				"spec": "dsh-subusage@1.1.3"
			},
			{
				"name": "dsh-bailian-models",
				"titleZh": "百炼模型目录",
				"titleEn": "dsh-bailian-models",
				"descZh": "预置阿里百炼 36 款模型与推理档位",
				"descEn": "[百炼（DashScope）模型目录预置插件]Alibaba Bailian (DashScope) model catalog preset for DeepSeek Harne",
				"keywords": [
					"百炼模型目录",
					"CroissanTTs",
					"skill",
					"bailian",
					"dashscope",
					"deepseek-harness",
					"dsh-plugin"
				],
				"stars": 1,
				"downloads": 2057,
				"publishedAt": 1789971317,
				"version": "1.5.0",
				"repo": "https://github.com/CroissanTTs/dsh-bailian-models",
				"homepage": "https://dpharness.com/plugin/CroissanTTs/dsh-bailian-models",
				"category": "skill",
				"spec": "dsh-bailian-models@1.5.0"
			},
			{
				"name": "dsh-sw-cad",
				"titleZh": "CAD 自动化配置包",
				"titleEn": "dsh-sw-cad",
				"descZh": "别的 CAD MCP 把工具丢给 agent，这个交给它一份能被验证的交付。",
				"descEn": "DSH/Codex/Antigravity × AutoCAD & SolidWorks · MCP servers + skills, a deliver check that ",
				"keywords": [
					"CAD 自动化配置包",
					"27painter",
					"tool",
					"ai-agent",
					"antigravity",
					"antigravity-plugin",
					"autocad",
					"cad"
				],
				"stars": 21,
				"downloads": 2033,
				"publishedAt": 1796116226,
				"version": "3.3.1",
				"repo": "https://github.com/27painter/dsh-sw-cad",
				"homepage": "https://dpharness.com/plugin/27painter/dsh-sw-cad",
				"category": "tool",
				"spec": "dsh-sw-cad@3.3.1"
			},
			{
				"name": "@copylee/dsh-office",
				"titleZh": "Office 实时协作",
				"titleEn": "dsh-office",
				"descZh": "DeepSeek Harness 插件：AI 直接在你打开的 Word / Excel / PowerPoint…",
				"descEn": "DeepSeek Harness 插件：AI 直接在你打开的 Word / Excel / PowerPoint 里改文档，改动实时可见，可以一起编辑（Windows）",
				"keywords": [
					"Office 实时协作",
					"copylee711",
					"tool",
					"deepseek-harness",
					"dsh-plugin"
				],
				"stars": 31,
				"downloads": 2018,
				"publishedAt": 1795222149,
				"version": "1.2.2",
				"repo": "https://github.com/copylee711/dsh-office",
				"homepage": "https://dpharness.com/plugin/copylee711/dsh-office",
				"category": "tool",
				"spec": "@copylee/dsh-office@1.2.2"
			},
			{
				"name": "@goodandready/dsh-clinebot",
				"titleZh": "ClinePass 接入",
				"titleEn": "dsh-clinebot",
				"descZh": "📦 @goodandready/dsh-clinebot",
				"descEn": "Native ClineBot / ClinePass provider companion plugin for DeepSeek Harness (DSH)",
				"keywords": [
					"ClinePass 接入",
					"GooDAnDReaDY",
					"model",
					"cline",
					"clinebot",
					"clinepass",
					"deepseek-harness",
					"dsh"
				],
				"stars": 11,
				"downloads": 2036,
				"publishedAt": 1795601819,
				"version": "0.6.50",
				"repo": "https://github.com/GooDAnDReaDY/dsh-clinebot",
				"homepage": "https://dpharness.com/plugin/GooDAnDReaDY/dsh-clinebot",
				"category": "model",
				"spec": "@goodandready/dsh-clinebot@0.6.50"
			},
			{
				"name": "dsh-dot-life",
				"titleZh": "Dot Life 角色陪伴",
				"titleEn": "Dot Life",
				"descZh": "让角色拥有安卓手机、QQ、事件记忆与日记，并可选配 microVM 电脑。需硬件虚拟化，首次手机组件下载约 2 GB，另需配置模型与账号访问。",
				"descEn": "A companion with an Android phone, QQ, event-based memory and a diary, plus an optional mi",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"dsh-bundle",
					"deepseek-harness",
					"companion",
					"character",
					"养鱼",
					"陪伴"
				],
				"stars": 22,
				"downloads": 2018,
				"publishedAt": 1796114264,
				"version": "0.26.6",
				"repo": "https://github.com/Kevinwu901113/dsh-dot",
				"homepage": "https://github.com/Kevinwu901113/dsh-dot#readme",
				"category": "integrations",
				"spec": "dsh-dot-life@0.26.6"
			},
			{
				"name": "dsh-soul",
				"titleZh": "Soul",
				"titleEn": "Soul",
				"descZh": "为 DeepSeek Harness 添加个性化设置。",
				"descEn": "Personalization settings for DeepSeek Harness.",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"dsh-soul",
					"deepseek",
					"deepseek-harness",
					"personalization",
					"persona",
					"system-prompt"
				],
				"stars": 11,
				"downloads": 2028,
				"publishedAt": 1795760120,
				"version": "0.16.2",
				"repo": "https://github.com/Aliuyanfeng/dsh-soul",
				"homepage": "https://github.com/Aliuyanfeng/dsh-soul#readme",
				"category": "tools",
				"spec": "dsh-soul@0.16.2"
			},
			{
				"name": "dsh-grove",
				"titleZh": "推理图谱协议",
				"titleEn": "grove",
				"descZh": "Code grows. Context windows don't. Plant a Grove 🌳",
				"descEn": "A formal workflow protocol that keeps AI coding agents on track through machine-enforced i",
				"keywords": [
					"推理图谱协议",
					"alxshelepenok",
					"dev",
					"agent-tooling",
					"agentic-workflow",
					"ai",
					"causality-cone",
					"cynefin"
				],
				"stars": 24,
				"downloads": 2010,
				"publishedAt": 1795417195,
				"version": "0.7.7",
				"repo": "https://github.com/alxshelepenok/grove",
				"homepage": "https://dpharness.com/plugin/alxshelepenok/grove",
				"category": "dev",
				"spec": "dsh-grove@0.7.7"
			},
			{
				"name": "dsh-prompt-history",
				"titleZh": "输入历史回溯",
				"titleEn": "dsh-prompt-history",
				"descZh": "⌨️ dsh-prompt-history",
				"descEn": "DSH web plugin: terminal-style composer — shell history (↑/↓, prefix search, Ctrl+R), Code",
				"keywords": [
					"输入历史回溯",
					"Xiaofei-fei",
					"browser",
					"autocomplete",
					"composer",
					"deepseek-harness",
					"dsh",
					"dsh-plugin"
				],
				"stars": 12,
				"downloads": 2013,
				"publishedAt": 1794987998,
				"version": "1.13.3",
				"repo": "https://github.com/Xiaofei-fei/dsh-prompt-history",
				"homepage": "https://dpharness.com/plugin/Xiaofei-fei/dsh-prompt-history",
				"category": "browser",
				"spec": "dsh-prompt-history@1.13.3"
			},
			{
				"name": "dsh-vscode-workbench",
				"titleZh": "VS Code 工作台",
				"titleEn": "VS Code Workbench",
				"descZh": "在 DSH 中提供文件浏览、Monaco 编辑器、搜索和本地 Git 操作面板。",
				"descEn": "Add file browsing, Monaco editing, search and local Git controls to DSH.",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"vscode",
					"workbench",
					"monaco",
					"editor",
					"terminal",
					"browser"
				],
				"stars": 29,
				"downloads": 1992,
				"publishedAt": 1795861255,
				"version": "0.6.0",
				"repo": "https://github.com/tingfeng347/dsh-vscode-workbench",
				"homepage": "https://github.com/tingfeng347/dsh-vscode-workbench#readme",
				"category": "development",
				"spec": "dsh-vscode-workbench@0.6.0"
			},
			{
				"name": "dsh-skill-hub",
				"titleZh": "技能中枢",
				"titleEn": "Skill Hub",
				"descZh": "在设置页浏览和开关技能，检查格式问题，并从仓库导入及跟踪更新。",
				"descEn": "Browse and toggle skills, diagnose metadata problems, and import or track updates from rep",
				"keywords": [
					"dsh-plugin",
					"dsh",
					"deepseek-harness",
					"skill",
					"skills",
					"skill-manager",
					"agent-skills",
					"skill-hub"
				],
				"stars": 46,
				"downloads": 1960,
				"publishedAt": 1796055787,
				"version": "0.3.40",
				"repo": "https://github.com/cheshireez/dsh-skill-hub",
				"homepage": "https://github.com/cheshireez/dsh-skill-hub",
				"category": "skills",
				"spec": "dsh-skill-hub@0.3.40"
			},
			{
				"name": "dsh-lsp-actions",
				"titleZh": "LSP 编辑动作",
				"titleEn": "dsh-lsp-actions",
				"descZh": "通过语言服务器执行诊断、格式化、补全、符号查询和重命名。",
				"descEn": "LSP action surface for DeepSeek Harness: diagnostics, formatting, completion, code actions",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"lsp",
					"language-server",
					"diagnostics",
					"formatting",
					"completion"
				],
				"stars": 44,
				"downloads": 1919,
				"publishedAt": 1795411305,
				"version": "0.5.24",
				"repo": "https://github.com/PerryLink/dsh-lsp-actions",
				"homepage": "https://github.com/PerryLink/dsh-lsp-actions#readme",
				"category": "tools",
				"spec": "dsh-lsp-actions@0.5.24"
			},
			{
				"name": "dsh-remote-plugin",
				"titleZh": "移动远程控制",
				"titleEn": "Mobile Remote",
				"descZh": "通过令牌网关从移动客户端访问会话、审批和文件，支持服务器切换及聊天离线缓存。",
				"descEn": "Access sessions, approvals and files from mobile clients through a token gateway, with ser",
				"keywords": [
					"dsh-plugin",
					"deepseek-harness",
					"dsh",
					"bundle",
					"remote-control",
					"mobile",
					"android",
					"webui"
				],
				"stars": 93,
				"downloads": 1862,
				"publishedAt": 1795800275,
				"version": "0.9.1",
				"repo": "https://github.com/Blank-not-black/dsh-Remote",
				"homepage": "https://github.com/Blank-not-black/dsh-Remote",
				"category": "integrations",
				"spec": "dsh-remote-plugin@0.9.1"
			},
			{
				"name": "dsh-fast",
				"titleZh": "DSH Fast",
				"titleEn": "DSH Fast",
				"descZh": "通过 /fast 查看会话加载时长、压缩、上下文占用和模型缓存命中率。插件运行期间会收集诊断数据。",
				"descEn": "Report session load times, compaction, context size and model cache hits through /fast. Co",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"deepseek",
					"cordis",
					"performance",
					"diagnostics",
					"profiling"
				],
				"stars": 14,
				"downloads": 1937,
				"publishedAt": 1795667389,
				"version": "0.2.33",
				"repo": "https://github.com/PerryLink/dsh-fast",
				"homepage": "https://github.com/PerryLink/dsh-fast#readme",
				"category": "usage",
				"spec": "dsh-fast@0.2.33"
			},
			{
				"name": "dsh-super-kanban",
				"titleZh": "Super Kanban",
				"titleEn": "Super Kanban",
				"descZh": "将 DSH 会话整理为项目看板，支持任务跟踪、验收与快聊。默认开启自动扫描和 AI 分析，会将会话摘录发给所选模型并可能产生费用。需 Node >=22.19 和已认证的宿主所有者",
				"descEn": "Turn DSH sessions into a project board with task tracking, acceptance review and quick cha",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"dsh-plugin",
					"kanban",
					"task-tracking",
					"project-management",
					"ai-agent",
					"session"
				],
				"stars": 152,
				"downloads": 1795,
				"publishedAt": 1795669916,
				"version": "0.11.1",
				"repo": "https://github.com/topmindspace/dsh-super-kanban",
				"homepage": "https://github.com/topmindspace/dsh-super-kanban#readme",
				"category": "workflow",
				"spec": "dsh-super-kanban@0.11.1"
			},
			{
				"name": "dsh-qq-access",
				"titleZh": "QQ 接入面板",
				"titleEn": "dsh-qq-access",
				"descZh": "DeepSeek Harness 接入个人 QQ插件，集成 NapCat 托管、私聊与群聊 AI 回复、QQ…",
				"descEn": "DeepSeek Harness 接入个人 QQ插件，集成 NapCat 托管、私聊与群聊 AI 回复、QQ 空间读取和留言功能。带有左侧栏面板，可进行可视化人设与权限管理",
				"keywords": [
					"QQ 接入面板",
					"Applepinea",
					"platform",
					"deepseek-harness",
					"deepseek-harness-plugin",
					"deepseek-harness-plugins",
					"dsh",
					"dsh-plugin"
				],
				"stars": 3,
				"downloads": 1936,
				"publishedAt": 1795530277,
				"version": "1.5.5",
				"repo": "https://github.com/Applepinea/dsh-qq-access",
				"homepage": "https://dpharness.com/plugin/Applepinea/dsh-qq-access",
				"category": "platform",
				"spec": "dsh-qq-access@1.5.5"
			},
			{
				"name": "dsh-whale-musume",
				"titleZh": "鲸鱼娘桌宠",
				"titleEn": "dsh-whale-musume",
				"descZh": "DeepSeek Harness 桌宠：元气鲸鱼娘，45 项成就、3…",
				"descEn": "DeepSeek Harness 桌宠：元气鲸鱼娘，45 项成就、3 个小游戏、跨端存档迁移；按工具类型切换工作姿态，桌面端与旧版 Web 双端支持（desktop pet / m",
				"keywords": [
					"鲸鱼娘桌宠",
					"Sutera-Diffusus",
					"market",
					"ai-assistant",
					"ai-companion",
					"cordis",
					"cute",
					"deepseek"
				],
				"stars": 229,
				"downloads": 1696,
				"publishedAt": 1794114959,
				"version": "2.5.3",
				"repo": "https://github.com/Sutera-Diffusus/dsh-whale-musume",
				"homepage": "https://dpharness.com/plugin/Sutera-Diffusus/dsh-whale-musume",
				"category": "market",
				"spec": "dsh-whale-musume@2.5.3"
			},
			{
				"name": "dsh-pet-live2d",
				"titleZh": "Live2D 桌宠",
				"titleEn": "Live2D Pet",
				"descZh": "在 DSH 界面添加 Live2D 桌宠，随鼠标、点击和会话状态切换动作、表情与台词。",
				"descEn": "A Live2D pet docked in the DSH interface: she follows the pointer, reacts to clicks and ch",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"live2d",
					"desktop-pet",
					"桌宠",
					"Live2D 桌宠",
					"A8Chann"
				],
				"stars": 83,
				"downloads": 1840,
				"publishedAt": 1794998114,
				"version": "3.7.0",
				"repo": "https://github.com/A8Chann/dsh-pet-live2d",
				"homepage": "https://github.com/A8Chann/dsh-pet-live2d#readme",
				"category": "appearance",
				"spec": "dsh-pet-live2d@3.7.0"
			},
			{
				"name": "archgraph-argo",
				"titleZh": "架构图记忆",
				"titleEn": "archgraph",
				"descZh": "一个由你定义本体的知识图谱框架 —— 通过一个统一的 MCP 接口接入你的编码 Agent。",
				"descEn": "ArchGraph — an architecture-graph driven framework for Agentic Engineering. A long-term me",
				"keywords": [
					"架构图记忆",
					"derekhu0002",
					"chat",
					"agent-framework",
					"agent-memory",
					"agent-orchestration",
					"agentic",
					"agentic-ai"
				],
				"stars": 4,
				"downloads": 1918,
				"publishedAt": 1792168027,
				"version": "0.29.18",
				"repo": "https://github.com/derekhu0002/archgraph",
				"homepage": "https://dpharness.com/plugin/derekhu0002/archgraph",
				"category": "chat",
				"spec": "archgraph-argo@0.29.18"
			},
			{
				"name": "@aiwayds/dsh-dcp",
				"titleZh": "Dcp",
				"titleEn": "Dcp",
				"descZh": "按规则裁剪和压缩上下文，无需模型生成摘要，可通过 /dcp 调用。",
				"descEn": "Deterministic context-pruning compaction backend for dsh: zero-LLM summaries, /dcp command",
				"keywords": [
					"dsh",
					"deepseek-harness",
					"dsh-plugin",
					"compaction",
					"context-pruning",
					"dcp",
					"确定性压缩",
					"fan56"
				],
				"stars": 21,
				"downloads": 1892,
				"publishedAt": 1796026635,
				"version": "0.15.0",
				"repo": "https://github.com/fan56/dsh-dcp",
				"homepage": "https://github.com/fan56/dsh-dcp",
				"category": "tools",
				"spec": "@aiwayds/dsh-dcp@0.15.0"
			},
			{
				"name": "dsh-chief",
				"titleZh": "参谋长指挥舱",
				"titleEn": "dsh-chief",
				"descZh": "DSH 参谋长dsh-chief",
				"descEn": "蹲在 DeepSeek Harness 旁的小助手：平时歇着不打扰，你在电脑前提建议、防手滑，离开后帮你包办到底。 A quiet sidekick beside DeepSeek",
				"keywords": [
					"参谋长指挥舱",
					"gluztm",
					"market",
					"agent-orchestration",
					"ai-agent",
					"ai-manager",
					"ai-orchestrator",
					"cognitive-desktop"
				],
				"stars": 23,
				"downloads": 1889,
				"publishedAt": 1795827378,
				"version": "2.0.1",
				"repo": "https://github.com/gluztm/dsh-chief",
				"homepage": "https://dpharness.com/plugin/gluztm/dsh-chief",
				"category": "market",
				"spec": "dsh-chief@2.0.1"
			},
			{
				"name": "dsh-draw",
				"titleZh": "DSH Draw",
				"titleEn": "DSH Draw",
				"descZh": "通过 OpenAI Images、智谱 CogView 等服务生成工作区图片。需服务凭据，提示词会发给所选服务，生成可能收费。",
				"descEn": "Generate workspace images through providers such as OpenAI Images or Zhipu CogView. Requir",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"deepseek",
					"cordis",
					"image-generation",
					"openai-images",
					"cogview"
				],
				"stars": 15,
				"downloads": 1883,
				"publishedAt": 1795666613,
				"version": "0.2.30",
				"repo": "https://github.com/PerryLink/dsh-draw",
				"homepage": "https://github.com/PerryLink/dsh-draw#readme",
				"category": "tools",
				"spec": "dsh-draw@0.2.30"
			},
			{
				"name": "dsh-notify-say",
				"titleZh": "语音通知",
				"titleEn": "dsh-notify-say",
				"descZh": "给 DeepSeek Harness Desktop 用的通知插件：任务跑完会说话。",
				"descEn": "Desktop notifications for DSH Desktop that actually speak: Windows TTS out of the box, VOI",
				"keywords": [
					"语音通知",
					"unifilitence",
					"desktop",
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"notification",
					"plugin"
				],
				"stars": 3,
				"downloads": 1893,
				"publishedAt": 1795531427,
				"version": "0.5.8",
				"repo": "https://github.com/unifilitence/dsh-notify-say",
				"homepage": "https://dpharness.com/plugin/unifilitence/dsh-notify-say",
				"category": "desktop",
				"spec": "dsh-notify-say@0.5.8"
			},
			{
				"name": "lunheng-article-pipeline",
				"titleZh": "论衡长文流水线",
				"titleEn": "Lunheng Article Pipeline",
				"descZh": "由九种角色分工完成长文检索、大纲确认、写作、评审、修改和交付。",
				"descEn": "Lunheng is a DeepSeek Harness skill pack for multi-agent long-form articles. It runs resea",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"skill",
					"bundle",
					"article-pipeline",
					"agent",
					"论文流水线",
					"论衡长文流水线"
				],
				"stars": 29,
				"downloads": 1841,
				"publishedAt": 1796019377,
				"version": "19.27.24",
				"repo": "https://github.com/zuoyunlai/lunheng-article-pipeline-dsh",
				"homepage": "https://github.com/zuoyunlai/lunheng-article-pipeline-dsh#readme",
				"category": "workflow",
				"spec": "lunheng-article-pipeline@19.27.24"
			},
			{
				"name": "dsh-argp",
				"titleZh": "守卫式上下文压缩",
				"titleEn": "dsh-argp",
				"descZh": "dsh-argp — 剪枝式长会话上下文压缩，遗忘可撤销",
				"descEn": "dsh 的上下文压缩插件：工具结果按实体标签确定性剪枝（0 LLM），对话正文只在压缩事务内 LLM 摘要，剪掉的原文可按标签逐字召回，必超窗的请求先压后发。 Context co",
				"keywords": [
					"守卫式上下文压缩",
					"yoza10635",
					"security",
					"agent",
					"compaction",
					"context-compression",
					"context-management",
					"cordis"
				],
				"stars": 18,
				"downloads": 1850,
				"publishedAt": 1795786106,
				"version": "2.3.0",
				"repo": "https://github.com/yoza10635/dsh-argp",
				"homepage": "https://dpharness.com/plugin/yoza10635/dsh-argp",
				"category": "security",
				"spec": "dsh-argp@2.3.0"
			},
			{
				"name": "dsh-cad",
				"titleZh": "CAD 查看与建模",
				"titleEn": "CAD Tools",
				"descZh": "在会话中查看二维与三维 CAD 文件，并调用参数化建模与导出工具。",
				"descEn": "View 2D and 3D CAD files and use parametric modeling and export tools from a conversation.",
				"keywords": [
					"deepseek-harness",
					"dsh",
					"dsh-plugin",
					"cad",
					"3d",
					"2d",
					"occt",
					"opencascade"
				],
				"stars": 51,
				"downloads": 1813,
				"publishedAt": 1795321205,
				"version": "0.18.0",
				"repo": "https://github.com/LAU-MARS/dsh-cad",
				"homepage": "https://lau-mars.github.io/dsh-cad/",
				"category": "tools",
				"spec": "dsh-cad@0.18.0"
			},
			{
				"name": "dsh-zhipu-toolkit",
				"titleZh": "智谱 GLM 工具包",
				"titleEn": "dsh-zhipu-toolkit",
				"descZh": "把智谱 GLM 全家族接入为模型路由并统计用量",
				"descEn": "Zhipu BigModel/GLM provider toolkit for DeepSeek Harness: dual-endpoint model catalog (Cod",
				"keywords": [
					"智谱 GLM 工具包",
					"Zn-Dk",
					"model",
					"deepseek-harness",
					"dsh-plugin",
					"glm",
					"model-provider",
					"zhipu"
				],
				"stars": 0,
				"downloads": 1855,
				"publishedAt": 1788958441,
				"version": "0.2.1",
				"repo": "https://github.com/Zn-Dk/dsh-zhipu-toolkit",
				"homepage": "https://dpharness.com/plugin/Zn-Dk/dsh-zhipu-toolkit",
				"category": "model",
				"spec": "dsh-zhipu-toolkit@0.2.1"
			},
			{
				"name": "@sshirkit/dsh-orchestrator",
				"titleZh": "调度模式",
				"titleEn": "dsh-orchestrator",
				"descZh": "主代理模型规划 + 子代理模型隔离执行 —— DeepSeek Harness 的「调度 · 监管 · 协调 ·…",
				"descEn": "Plan-only main agent with a plan-mode toggle; delegated workers on a switchable default ro",
				"keywords": [
					"调度模式",
					"SShiRkiT",
					"market",
					"deepseek",
					"deepseek-harness",
					"dsh-plugin",
					"dsh-plugin-desktop",
					"dsh-plugin-market"
				],
				"stars": 13,
				"downloads": 1836,
				"publishedAt": 1795519895,
				"version": "1.0.2",
				"repo": "https://github.com/SShiRkiT/dsh-orchestrator",
				"homepage": "https://dpharness.com/plugin/SShiRkiT/dsh-orchestrator",
				"category": "market",
				"spec": "@sshirkit/dsh-orchestrator@1.0.2"
			},
			{
				"name": "@linyanzhi/dsh-mesh",
				"titleZh": "多机智能体网络",
				"titleEn": "dsh-mesh",
				"descZh": "把你自己几台电脑和手机上的 DSH 连成一个 AI 网络：互相看见、互相读文件、互相派任务。",
				"descEn": "dsh-mesh：把你自己多台电脑/手机上的 DSH 连成一个 AI 网络——局域网优先、跨机文件传输、AI 互相委托（Windows 优先，Early 0.x）。 | LAN-f",
				"keywords": [
					"多机智能体网络",
					"LinYanZhi",
					"other",
					"agent-delegation",
					"ai-network",
					"deepseek-harness",
					"dsh",
					"dsh-mesh"
				],
				"stars": 24,
				"downloads": 1819,
				"publishedAt": 1795501128,
				"version": "0.3.57",
				"repo": "https://github.com/LinYanZhi/dsh-mesh",
				"homepage": "https://dpharness.com/plugin/LinYanZhi/dsh-mesh",
				"category": "other",
				"spec": "@linyanzhi/dsh-mesh@0.3.57"
			},
			{
				"name": "dsh-browser",
				"titleZh": "浏览器自动化",
				"titleEn": "dsh-browser",
				"descZh": "用 Playwright 操控真实网页，完成点击填表与截图",
				"descEn": "Playwright-powered browser automation for DeepSeek Harness",
				"keywords": [
					"浏览器自动化",
					"ben7am1n",
					"browser",
					"browser-automation",
					"deepseek-harness",
					"dsh-plugin",
					"playwright",
					"typescript"
				],
				"stars": 5,
				"downloads": 1835,
				"publishedAt": 1786638118,
				"version": "0.1.0",
				"repo": "https://github.com/ben7am1n/dsh-browser",
				"homepage": "https://dpharness.com/plugin/ben7am1n/dsh-browser",
				"category": "browser",
				"spec": "dsh-browser@0.1.0"
			},
			{
				"name": "dsh-claude-slider",
				"titleZh": "Claude 推理强度滑块",
				"titleEn": "Claude Slider",
				"descZh": "把 DSH 的推理强度下拉框替换成带动效的滑块，并可调整输入区外观。设置保存在浏览器。",
				"descEn": "Replace DSH’s reasoning effort dropdown with an animated slider and customize the composer",
				"keywords": [
					"dsh",
					"dsh-plugin",
					"deepseek-harness",
					"claude",
					"reasoning-slider",
					"effort-slider",
					"thinking",
					"推理强度滑块"
				],
				"stars": 6,
				"downloads": 1829,
				"publishedAt": 1795869127,
				"version": "2.24.1",
				"repo": "https://github.com/yicun0316/dsh-claude-slider",
				"homepage": "https://github.com/yicun0316/dsh-claude-slider#readme",
				"category": "appearance",
				"spec": "dsh-claude-slider@2.24.1"
			},
			{
				"name": "dsh-memu-memory",
				"titleZh": "角色记忆库",
				"titleEn": "dsh-memu-memory",
				"descZh": "面向长篇 RP 与陪伴对话的 DeepSeek Harness 记忆插件：给 AI…",
				"descEn": "面向长篇 RP 与陪伴对话的 DeepSeek Harness 记忆插件：给 AI 角色一份会淡、会不确定、只知道它该知道的事的记忆。本地优先，可选 MemU 引擎。",
				"keywords": [
					"角色记忆库",
					"Tkingxiao",
					"chat",
					"ai-memory",
					"character-ai",
					"companion",
					"deepseek-harness",
					"dsh"
				],
				"stars": 15,
				"downloads": 1813,
				"publishedAt": 1795812436,
				"version": "1.4.2",
				"repo": "https://github.com/Tkingxiao/dsh-memu-memory",
				"homepage": "https://dpharness.com/plugin/Tkingxiao/dsh-memu-memory",
				"category": "chat",
				"spec": "dsh-memu-memory@1.4.2"
			},
			{
				"name": "dsh-damage-pulse",
				"titleZh": "Damage Pulse",
				"titleEn": "Damage Pulse",
				"descZh": "按单次、会话和账户三层统计 DeepSeek 用量、费用和余额，每次扣费都有鲸娘和伤害数字式的动画反馈。",
				"descEn": "Track DeepSeek usage, costs and balance per call, session and account, with a whale-girl c",
				"keywords": [
					"deepseek-harness",
					"dsh-plugin",
					"token-monitor",
					"balance-monitor",
					"damage-animation",
					"cache-aware",
					"鲸鱼娘余额监控",
					"wssfk12138"
				],
				"stars": 291,
				"downloads": 1534,
				"publishedAt": 1795533173,
				"version": "4.3.0",
				"repo": "https://github.com/wssfk12138/dsh-damage-pulse",
				"homepage": "https://github.com/wssfk12138/dsh-damage-pulse#readme",
				"category": "usage",
				"spec": "dsh-damage-pulse@4.3.0"
			},
			{
				"name": "@leon___/dsh-client-liang-intensity-skin",
				"titleZh": "滑动变阻器皮肤",
				"titleEn": "dsh-liang-skin",
				"descZh": "DeepSeek Harness 滑动变阻器皮肤",
				"descEn": "DeepSeek Harness 滑动变阻器皮肤",
				"keywords": [
					"滑动变阻器皮肤",
					"kingOfSoySauce",
					"ui",
					"dsh-plugin"
				],
				"stars": 411,
				"downloads": 1413,
				"publishedAt": 1794806405,
				"version": "0.1.21",
				"repo": "https://github.com/kingOfSoySauce/dsh-liang-skin",
				"homepage": "https://dpharness.com/plugin/kingOfSoySauce/dsh-liang-skin",
				"category": "ui",
				"spec": "@leon___/dsh-client-liang-intensity-skin@0.1.21"
			}
		];
		// src/client/index.ts
		/**
		* 插件查找器（浏览器半）：浮动按钮 + 弹窗面板。
		*
		* 数据源（三条路径，自动合并去重）：
		* 1. 宿主插件市场 RPC `ctx.remote.pluginMarket`（listIndexes / search / setIndexes），服务端相关性检索。
		* 2. 浏览器直连多个社区 `index.json`：`Promise.allSettled` 并行拉取，按包名合并去重，
		*    作为宿主市场不可用（实验包未启用 / 404）时的真实清单来源。
		* 3. 内置静态目录 `EMBEDDED_CATALOG`：社区索引 Top N 快照，前两条都失败时离线兜底。
		*
		* 界面：九宫格 / 纵向列表切换；中 / 英双语；下载量 / 评分 / 时间 / 相关性排序；首屏 99 条 + 加载更多。
		*
		* 安装：`ctx.remote.pluginManager.inspect` 校验后 `installBundle`；管理服务不可用时复制 CLI 命令。
		*
		* 服务契约：必须在 `inject` 声明 `remote` 及子命名空间，否则 Cordis 守卫抛
		* `cannot get property "remote" without inject`。
		*/
		const DEFAULT_LIMIT = 99;
		const PAGE_SIZE = 50;
		const FETCH_CAP = 200;
		const DIRECT_PER_SOURCE = 300;
		const FETCH_TIMEOUT_MS = 1e4;
		/**
		* 浏览器直连的社区索引源（format:1 index.json）。
		* 与宿主市场互不依赖；某条失败不影响其余源，失败原因计入状态栏。
		*/
		const DIRECT_INDEX_URLS = [
			"https://dshopen.org/index.json",
			"https://dpharness.com/market/index.json",
			"https://cdn.dsh.so/market/index.json"
		];
		/** 宿主未配置索引时自动播种的默认源（走 setIndexes 持久化到 profile）。 */
		const DEFAULT_INDEX_URLS = ["https://dshopen.org/index.json", "https://dpharness.com/market/index.json"];
		/** Cordis 纤维需要的服务键；未声明就读 ctx.remote 会被守卫拒绝。 */
		const inject = [
			"remote",
			"remote.pluginMarket",
			"remote.pluginManager"
		];
		const I18N = {
			zh: {
				title: "🔍 插件查找器",
				placeholder: "输入关键词，例如 PPT、插件、plugin、dsh、awesome、思维导图",
				install: "安装",
				checking: "检查中…",
				installing: "安装中…",
				copied: "已复制命令",
				retry: "重试",
				installed: "已安装",
				empty: "没有找到匹配的插件，换个关键词试试。",
				grid: "九宫格",
				list: "列表",
				mini: "小图标",
				sortDownloads: "按下载量",
				sortRating: "按评分",
				sortTime: "按时间",
				sortRelevance: "按相关性",
				stars: "★",
				downloads: "下载",
				repo: "仓库",
				updated: "更新于",
				searching: "正在检索「{q}」…",
				found: "检索到 {n} 个，共匹配 {m} 个，按服务端相关性排序",
				total: "共 {n} 个，按当前选项排序",
				loading: "正在加载插件目录…",
				sources: "索引源 {ok}/{total} 成功",
				loadMore: "加载更多（剩余 {n} 个）",
				fallbackReason: "未连接插件市场：{r} · 展示内置目录 {n} 个",
				fallback: "未连接插件市场，展示内置目录 · 命中 {n} 个",
				offline: "离线内置目录",
				copyHint: "未连接插件管理服务，已复制安装命令到剪贴板",
				installedHint: "安装完成，重启或刷新后在插件列表启用",
				verifyFail: "插件校验未通过"
			},
			en: {
				title: "🔍 Plugin Finder",
				placeholder: "Search plugins, e.g. ppt, plugin, dsh, awesome, mindmap",
				install: "Install",
				checking: "Checking…",
				installing: "Installing…",
				copied: "Copied",
				retry: "Retry",
				installed: "Installed",
				empty: "No matching plugin. Try another keyword.",
				grid: "Grid",
				list: "List",
				mini: "Mini",
				sortDownloads: "Downloads",
				sortRating: "Rating",
				sortTime: "Updated",
				sortRelevance: "Relevance",
				stars: "★",
				downloads: "Downloads",
				repo: "Repo",
				updated: "Updated",
				searching: "Searching “{q}”…",
				found: "{n} result(s), {m} matched in total, sorted by relevance",
				total: "{n} plugin(s), sorted by current option",
				loading: "Loading plugin catalog…",
				sources: "{ok}/{total} indexes loaded",
				loadMore: "Load more ({n} left)",
				fallbackReason: "Market unavailable: {r} · showing embedded catalog ({n})",
				fallback: "Market unavailable, embedded catalog · {n} matched",
				offline: "Embedded catalog",
				copyHint: "Plugin manager unavailable; install command copied to clipboard",
				installedHint: "Installed. Restart or reload to enable it in the plugin list",
				verifyFail: "Plugin verification failed"
			}
		};
		const TRANSLATIONS = {
			plugin: [
				"插件",
				"扩展",
				"addon",
				"extension"
			],
			插件: [
				"plugin",
				"addon",
				"extension",
				"扩展"
			],
			ppt: [
				"ppt",
				"幻灯片",
				"演示文稿",
				"幻灯",
				"slides",
				"powerpoint"
			],
			幻灯片: [
				"ppt",
				"slides",
				"演示文稿"
			],
			演示文稿: ["ppt", "slides"],
			excel: [
				"excel",
				"表格",
				"spreadsheet",
				"sheet",
				"csv"
			],
			表格: [
				"excel",
				"spreadsheet",
				"sheet",
				"csv"
			],
			mindmap: [
				"mindmap",
				"mind map",
				"mind-map",
				"脑图",
				"思维导图",
				"outline"
			],
			思维导图: [
				"mindmap",
				"mind map",
				"脑图",
				"outline"
			],
			脑图: [
				"mindmap",
				"mind map",
				"思维导图"
			],
			code: [
				"code",
				"代码",
				"编程",
				"programming",
				"dev",
				"开发"
			],
			代码: [
				"code",
				"programming",
				"开发",
				"dev"
			],
			search: [
				"search",
				"搜索",
				"联网",
				"web"
			],
			搜索: [
				"search",
				"web search",
				"联网"
			],
			doc: [
				"doc",
				"pdf",
				"document",
				"文档",
				"markdown",
				"笔记"
			],
			文档: [
				"doc",
				"pdf",
				"document",
				"markdown",
				"笔记"
			],
			pdf: [
				"pdf",
				"文档",
				"document"
			],
			image: [
				"image",
				"photo",
				"picture",
				"图片",
				"ocr"
			],
			图片: [
				"image",
				"photo",
				"picture",
				"ocr"
			],
			video: [
				"video",
				"视频",
				"clip"
			],
			视频: ["video", "clip"],
			audio: [
				"audio",
				"音频",
				"speech",
				"transcript",
				"语音",
				"转写"
			],
			音频: [
				"audio",
				"speech",
				"语音",
				"转写"
			],
			translate: [
				"translate",
				"translation",
				"翻译",
				"多语言",
				"i18n"
			],
			翻译: [
				"translate",
				"translation",
				"i18n",
				"多语言"
			],
			chart: [
				"chart",
				"graph",
				"可视化",
				"图表",
				"visualization"
			],
			图表: [
				"chart",
				"graph",
				"visualization",
				"可视化"
			],
			calendar: [
				"calendar",
				"schedule",
				"日程",
				"提醒",
				"日历"
			],
			日历: [
				"calendar",
				"schedule",
				"日程",
				"提醒"
			]
		};
		function locPair(localized) {
			if (localized == null) return {
				zh: "",
				en: ""
			};
			if (typeof localized === "string") return {
				zh: localized,
				en: localized
			};
			return {
				zh: localized.zh ?? localized["zh-CN"] ?? "",
				en: localized.en ?? ""
			};
		}
		function pick(zh, en, lang) {
			return lang === "en" ? en || zh : zh || en;
		}
		function resolveText(localized) {
			const { zh, en } = locPair(localized);
			return ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en") === "zh" ? zh || en : en || zh;
		}
		function presentedVersion(entry) {
			const versions = entry?.versions ?? [];
			return versions.find((v) => v.version === entry.defaultVersion) ?? versions[0];
		}
		function catalogToNormalized(c) {
			return {
				name: c.name,
				titleZh: c.titleZh,
				titleEn: c.titleEn,
				descZh: c.descZh,
				descEn: c.descEn,
				author: "",
				version: c.version,
				publishedAt: c.publishedAt,
				downloads: c.downloads,
				rating: 0,
				stars: c.stars,
				keywords: c.keywords,
				spec: c.spec,
				repo: c.repo,
				homepage: c.homepage,
				category: c.category
			};
		}
		/** 从 labels 解析形如 `downloads-1k` / `downloads-10k` / `downloads-100k` 的量级。 */
		function downloadsFromLabels(labels) {
			if (!Array.isArray(labels)) return 0;
			for (const l of labels) {
				const m = String(l).match(/downloads?-?([\d.]+)(k|m)?/i);
				if (m) {
					let n = Number(m[1]);
					if (m[2] === "k" || m[2] === "K") n *= 1e3;
					else if (m[2] === "m" || m[2] === "M") n *= 1e6;
					return n;
				}
			}
			return 0;
		}
		/** 通用条目归一化；keys 用于宿主市场 sortKeys 映射，直连索引可省略。 */
		function normalizeEntry(entry, keys) {
			const v = presentedVersion(entry);
			const meta = entry?.metadata ?? {};
			const sk = meta.sortKeys ?? {};
			const num = (x) => {
				const n = Number(x);
				return Number.isFinite(n) ? n : 0;
			};
			const sortVal = (key) => key && sk[key] != null ? num(sk[key]) : 0;
			const tp = locPair(entry.title);
			const dp = locPair(entry.description);
			const stars = num(sk["github-stars"] ?? sk.stars ?? 0);
			const labelDownloads = downloadsFromLabels(entry.labels);
			const downloads = keys?.downloads ? sortVal(keys.downloads) : num(sk.downloads ?? sk.downloadCount ?? sk.installs ?? sk.installCount) || labelDownloads || num(sk.recommended ?? 0);
			const rating = keys?.rating ? sortVal(keys.rating) : num(sk.rating ?? sk.score ?? sk.popularity);
			const publishedAt = v?.publishTimestamp ?? entry?.publishTimestamp ?? num(sk.updated ?? meta.publishedAt ?? meta.updatedAt);
			return {
				name: entry.name,
				titleZh: tp.zh || tp.en || entry.name,
				titleEn: tp.en || tp.zh || entry.name,
				descZh: dp.zh || dp.en,
				descEn: dp.en || dp.zh,
				icon: entry.icon,
				author: entry.author,
				version: v?.version,
				publishedAt,
				downloads,
				rating,
				stars,
				keywords: meta.keywords ?? [],
				spec: v ? `${entry.name}@${v.version}` : entry.name,
				repo: entry.repository?.url || entry.homepage,
				homepage: entry.homepage,
				category: meta.category
			};
		}
		/** 合并两条同名条目：取数值更高者，空缺字段互补。 */
		function prefer(a, b) {
			const rank = (x) => x.downloads + x.stars * 10;
			const hi = rank(b) > rank(a) ? b : a;
			const lo = hi === b ? a : b;
			return {
				...hi,
				titleZh: hi.titleZh || lo.titleZh,
				titleEn: hi.titleEn || lo.titleEn,
				descZh: hi.descZh || lo.descZh,
				descEn: hi.descEn || lo.descEn,
				icon: hi.icon || lo.icon,
				author: hi.author || lo.author,
				repo: hi.repo || lo.repo,
				homepage: hi.homepage || lo.homepage,
				category: hi.category || lo.category,
				keywords: [.../* @__PURE__ */ new Set([...hi.keywords, ...lo.keywords])],
				version: hi.version || lo.version,
				publishedAt: Math.max(hi.publishedAt, lo.publishedAt),
				downloads: Math.max(hi.downloads, lo.downloads),
				stars: Math.max(hi.stars, lo.stars),
				rating: Math.max(hi.rating, lo.rating),
				spec: hi.spec || lo.spec
			};
		}
		/** 多组清单按包名合并去重。 */
		function mergeDedupe(...groups) {
			const map = /* @__PURE__ */ new Map();
			for (const group of groups) for (const item of group) {
				if (!item?.name) continue;
				const prev = map.get(item.name);
				map.set(item.name, prev ? prefer(prev, item) : item);
			}
			return [...map.values()];
		}
		/** 浏览器直连单个 index.json，并行调用、单源失败不影响其余。 */
		async function fetchDirectIndex(url) {
			const controller = new AbortController();
			const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
			try {
				const res = await fetch(url, {
					signal: controller.signal,
					credentials: "omit"
				});
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				const json = await res.json();
				return {
					list: (Array.isArray(json) ? json : json.plugins ?? []).slice(0, DIRECT_PER_SOURCE).map((p) => normalizeEntry(p)),
					ok: true
				};
			} catch (err) {
				return {
					list: [],
					ok: false,
					reason: err?.name === "AbortError" ? "timeout" : err?.message || String(err)
				};
			} finally {
				clearTimeout(timer);
			}
		}
		/** 并行拉取全部直连索引，合并去重并统计各源成败。 */
		async function fetchDirectIndexes(urls) {
			const settled = await Promise.allSettled(urls.map((url) => fetchDirectIndex(url)));
			const groups = [];
			const stats = {
				ok: 0,
				fail: 0,
				total: urls.length,
				failedLabels: []
			};
			settled.forEach((s, i) => {
				if (s.status === "fulfilled" && s.value.ok) {
					stats.ok += 1;
					groups.push(s.value.list);
				} else {
					stats.fail += 1;
					const reason = s.status === "fulfilled" ? s.value.reason : "rejected";
					stats.failedLabels.push(`${urls[i]} (${reason})`);
				}
			});
			return {
				list: mergeDedupe(...groups),
				stats
			};
		}
		/** 把查询拆成词条，并展开中英互译变体（去重、去空、小写）。 */
		function expandVariants(raw) {
			const tokens = raw.toLowerCase().trim().split(/[\s,，、/;；:：|]+/).filter(Boolean);
			const out = /* @__PURE__ */ new Set();
			for (const token of tokens) {
				out.add(token);
				for (const [key, values] of Object.entries(TRANSLATIONS)) if (token === key || token.includes(key) || values.some((w) => token.includes(w))) {
					out.add(key);
					for (const w of values) out.add(w);
				}
			}
			return [...out].filter(Boolean);
		}
		function score(item, variants) {
			if (variants.length === 0) return 0;
			const hay = [
				item.titleZh,
				item.titleEn,
				item.name,
				item.descZh,
				item.descEn,
				...item.keywords
			].map((s) => String(s || "").toLowerCase());
			let s = 0;
			for (const v of variants) {
				if (!v) continue;
				if (hay[0] === v) s += 120;
				else if (hay[0].startsWith(v)) s += 90;
				else if (hay[0].includes(v)) s += 60;
				if (hay[2] === v) s += 100;
				else if (hay[2].startsWith(v)) s += 80;
				else if (hay[2].includes(v)) s += 45;
				if (hay.slice(5).some((k) => k === v)) s += 55;
				else if (hay.slice(5).some((k) => k.includes(v))) s += 30;
				if (hay[1].includes(v)) s += 20;
				if (hay[3].includes(v)) s += 22;
				if (hay[4].includes(v)) s += 22;
			}
			return s;
		}
		function pickKey(decl, re) {
			for (const id of Object.keys(decl ?? {})) if (re.test(id) || re.test(resolveText(decl[id]?.title))) return id;
			return null;
		}
		function formatDate(ts) {
			if (!ts) return "";
			return (/* @__PURE__ */ new Date(ts * 1e3)).toLocaleDateString();
		}
		function rid() {
			try {
				return crypto.randomUUID();
			} catch {
				return `finder-${Date.now()}-${Math.random().toString(36).slice(2)}`;
			}
		}
		function el(tag, style, text) {
			const node = document.createElement(tag);
			if (style) Object.assign(node.style, style);
			if (text != null) node.textContent = text;
			return node;
		}
		function apply(ctx) {
			console.log("[dsh-plugin-finder] apply: entered");
			if (document.querySelector("[data-plugin-finder]")) return;
			const mount = () => {
				try {
					mountPanel(ctx);
				} catch (err) {
					console.error("[dsh-plugin-finder] mount failed", err);
				}
			};
			if (document.body) mount();
			else document.addEventListener("DOMContentLoaded", mount);
		}
		function mountPanel(ctx) {
			const remote = ctx?.remote;
			const market = remote?.pluginMarket;
			const manager = remote?.pluginManager;
			const state = {
				source: "loading",
				combined: [],
				remote: [],
				metadata: { sortKeys: {} },
				keys: {
					downloads: null,
					rating: null
				},
				query: "",
				sort: "downloads",
				reason: "",
				indexUrls: [],
				searching: false,
				loading: true,
				totalMatches: 0,
				stats: {
					ok: 0,
					fail: 0,
					total: DIRECT_INDEX_URLS.length,
					failedLabels: []
				},
				visibleCount: DEFAULT_LIMIT,
				seq: 0,
				lang: (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en",
				layout: "grid"
			};
			const t = (key, vars) => {
				let s = I18N[state.lang][key] || key;
				if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
				return s;
			};
			const btn = el("button", {
				position: "fixed",
				bottom: "24px",
				right: "24px",
				zIndex: "9999",
				padding: "10px 16px",
				borderRadius: "999px",
				border: "none",
				background: "#2563eb",
				color: "#fff",
				cursor: "pointer",
				fontSize: "14px",
				boxShadow: "0 4px 14px rgba(37,99,235,.35)"
			}, "🔍 插件 Finder");
			btn.dataset.pluginFinder = "";
			document.body.appendChild(btn);
			const overlay = el("div", {
				position: "fixed",
				inset: "0",
				background: "rgba(0,0,0,.5)",
				zIndex: "9998",
				display: "none",
				alignItems: "center",
				justifyContent: "center"
			});
			const dialog = el("div", {
				width: "min(820px, calc(100vw - 32px))",
				maxHeight: "80vh",
				overflow: "auto",
				background: "#fff",
				borderRadius: "14px",
				padding: "0",
				boxSizing: "border-box"
			});
			overlay.appendChild(dialog);
			document.body.appendChild(overlay);
			const panelHead = el("div", {
				position: "sticky",
				top: "0",
				zIndex: "30",
				background: "#fff",
				padding: "20px 20px 12px",
				boxSizing: "border-box",
				boxShadow: "0 1px 0 #eee"
			});
			dialog.appendChild(panelHead);
			const header = el("div", {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				marginBottom: "12px",
				gap: "8px"
			});
			const titleEl = el("h3", {
				margin: "0",
				fontSize: "18px"
			}, t("title"));
			const headerRight = el("div", {
				display: "flex",
				alignItems: "center",
				gap: "8px"
			});
			const langBox = el("div", {
				display: "flex",
				gap: "4px"
			});
			const langButtons = {};
			for (const l of ["zh", "en"]) {
				const b = el("button", {
					padding: "5px 10px",
					borderRadius: "8px",
					border: "1px solid #1677ff",
					cursor: "pointer",
					fontSize: "12px",
					background: "#fff",
					color: "#1677ff"
				}, l === "zh" ? "中" : "EN");
				b.addEventListener("click", () => {
					state.lang = l;
					refreshLangButtons();
					renderGrid();
				});
				langBox.appendChild(b);
				langButtons[l] = b;
			}
			const closeBtn = el("button", {
				border: "none",
				background: "transparent",
				fontSize: "20px",
				cursor: "pointer",
				color: "#888"
			}, "×");
			headerRight.appendChild(langBox);
			headerRight.appendChild(closeBtn);
			header.appendChild(titleEl);
			header.appendChild(headerRight);
			panelHead.appendChild(header);
			const searchRow = el("div", {
				display: "flex",
				justifyContent: "center",
				marginBottom: "10px"
			});
			const input = el("input", {
				width: "min(520px, 100%)",
				padding: "10px 14px",
				borderRadius: "10px",
				border: "2px solid #1677ff",
				boxSizing: "border-box",
				fontSize: "14px",
				outline: "none"
			});
			input.placeholder = t("placeholder");
			input.addEventListener("focus", () => {
				input.style.borderColor = "#2563eb";
				input.style.boxShadow = "0 0 0 3px rgba(37,99,235,.15)";
			});
			input.addEventListener("blur", () => {
				input.style.borderColor = "#1677ff";
				input.style.boxShadow = "none";
			});
			searchRow.appendChild(input);
			panelHead.appendChild(searchRow);
			const controlsRow = el("div", {
				display: "flex",
				gap: "8px",
				flexWrap: "wrap",
				alignItems: "center",
				justifyContent: "center",
				marginBottom: "10px"
			});
			const sortBox = el("div", {
				display: "flex",
				gap: "6px",
				flexWrap: "wrap",
				justifyContent: "center"
			});
			const SORT_OPTS = [
				{
					id: "relevance",
					key: "sortRelevance"
				},
				{
					id: "downloads",
					key: "sortDownloads"
				},
				{
					id: "rating",
					key: "sortRating"
				},
				{
					id: "time",
					key: "sortTime"
				}
			];
			const sortButtons = {};
			for (const opt of SORT_OPTS) {
				const b = el("button", {
					padding: "7px 12px",
					borderRadius: "8px",
					border: "1px solid #1677ff",
					cursor: "pointer",
					fontSize: "13px",
					background: "#fff",
					color: "#1677ff"
				}, t(opt.key));
				b.addEventListener("click", () => {
					state.sort = opt.id;
					state.visibleCount = DEFAULT_LIMIT;
					refreshSortButtons();
					renderGrid();
				});
				sortBox.appendChild(b);
				sortButtons[opt.id] = b;
			}
			controlsRow.appendChild(sortBox);
			const layoutBox = el("div", {
				display: "flex",
				gap: "6px"
			});
			const layoutButtons = {};
			for (const opt of [
				{
					id: "grid",
					key: "grid"
				},
				{
					id: "list",
					key: "list"
				},
				{
					id: "mini",
					key: "mini"
				}
			]) {
				const b = el("button", {
					padding: "7px 12px",
					borderRadius: "8px",
					border: "1px solid #888",
					cursor: "pointer",
					fontSize: "13px",
					background: "#fff",
					color: "#555"
				}, t(opt.key));
				b.addEventListener("click", () => {
					state.layout = opt.id;
					refreshLayoutButtons();
					renderGrid();
				});
				layoutBox.appendChild(b);
				layoutButtons[opt.id] = b;
			}
			controlsRow.appendChild(layoutBox);
			panelHead.appendChild(controlsRow);
			const status = el("div", {
				color: "#888",
				fontSize: "12px",
				marginBottom: "12px",
				textAlign: "center"
			});
			panelHead.appendChild(status);
			const list = el("div", {
				display: "flex",
				flexDirection: "column",
				gap: "12px",
				position: "relative",
				zIndex: "1",
				padding: "0 20px 20px"
			});
			dialog.appendChild(list);
			function refreshLangButtons() {
				for (const l of ["zh", "en"]) {
					const b = langButtons[l];
					const active = state.lang === l;
					b.style.background = active ? "#1677ff" : "#fff";
					b.style.color = active ? "#fff" : "#1677ff";
				}
				titleEl.textContent = t("title");
				input.placeholder = t("placeholder");
				for (const opt of SORT_OPTS) sortButtons[opt.id].textContent = t(opt.key);
				layoutButtons.grid.textContent = t("grid");
				layoutButtons.list.textContent = t("list");
				layoutButtons.mini.textContent = t("mini");
			}
			function refreshSortButtons() {
				for (const opt of SORT_OPTS) {
					const b = sortButtons[opt.id];
					const active = state.sort === opt.id;
					b.style.background = active ? "#1677ff" : "#fff";
					b.style.color = active ? "#fff" : "#1677ff";
				}
			}
			function refreshLayoutButtons() {
				for (const lay of [
					"grid",
					"list",
					"mini"
				]) {
					const b = layoutButtons[lay];
					const active = state.layout === lay;
					b.style.background = active ? "#555" : "#fff";
					b.style.color = active ? "#fff" : "#555";
				}
			}
			/** 本地打分排序；返回按当前排序规则排好的清单。 */
			function compareMetric(a, b) {
				switch (state.sort) {
					case "rating": return (b.rating || b.stars) - (a.rating || a.stars);
					case "time": return b.publishedAt - a.publishedAt;
					case "relevance": return b.downloads + b.stars * 10 - (a.downloads + a.stars * 10);
					default: return b.downloads - a.downloads;
				}
			}
			function applySortAndFilter(base) {
				const variants = expandVariants(state.query);
				const hasQuery = variants.length > 0;
				const useLocalFilter = state.source !== "market";
				const keepRelevanceOrder = state.source === "market" && hasQuery;
				let list = [...base];
				if (hasQuery && useLocalFilter) list = list.filter((item) => score(item, variants) > 0);
				if (state.sort === "relevance") {
					if (!keepRelevanceOrder) {
						if (hasQuery && useLocalFilter) list.sort((a, b) => score(b, variants) - score(a, variants));
						else list.sort(compareMetric);
					}
				} else list.sort(compareMetric);
				return list;
			}
			function normalizedList() {
				return applySortAndFilter(state.source === "market" && state.query.trim() && state.remote.length > 0 ? state.remote : state.source === "fallback" ? EMBEDDED_CATALOG.map(catalogToNormalized) : state.combined);
			}
			/** 调用宿主 pluginMarket.search 做实时相关性检索（跨全部已配置索引源）。 */
			async function searchRemote(text) {
				if (!market || state.indexUrls.length === 0) return;
				const mySeq = ++state.seq;
				state.searching = true;
				state.reason = "";
				renderGrid();
				try {
					const out = [];
					let total = 0;
					let metadata = { sortKeys: {} };
					for (const url of state.indexUrls) {
						const res = await market.search(url, {
							text,
							sort: { kind: "relevance" },
							offset: 0,
							limit: DEFAULT_LIMIT
						});
						if (!res?.ok) throw Object.assign(new Error(answerMessage(res)), { code: "search-error" });
						out.push(...res.value?.entries ?? []);
						total += Number(res.value?.total ?? 0);
						metadata = res.value?.metadata ?? metadata;
					}
					if (mySeq !== state.seq) return;
					const remoteNormalized = out.map((entry) => normalizeEntry(entry, state.keys));
					state.remote = mergeDedupe(remoteNormalized, state.combined);
					state.totalMatches = total;
					state.metadata = metadata;
					state.keys.downloads = pickKey(metadata.sortKeys, /download|install|downloads|安装|下载/i);
					state.keys.rating = pickKey(metadata.sortKeys, /rating|star|score|评分|星/i);
				} catch (err) {
					if (mySeq !== state.seq) return;
					const { code, message } = classifyError(err);
					state.remote = [];
					state.totalMatches = 0;
					state.reason = reasonText(code, message);
				} finally {
					if (mySeq === state.seq) {
						state.searching = false;
						renderGrid();
					}
				}
			}
			/** 真正安装：先 inspect 校验，再 installBundle；管理服务缺失时复制命令兜底。 */
			async function doInstall(item, installBtn) {
				const setBtn = (text, tone) => {
					installBtn.textContent = text;
					installBtn.disabled = tone === "busy";
					const [bg, fg] = {
						idle: ["#1677ff", "#fff"],
						busy: ["#e6f4ff", "#1677ff"],
						ok: ["#f6ffed", "#52c41a"],
						warn: ["#fff2f0", "#ff4d4f"]
					}[tone];
					installBtn.style.background = bg;
					installBtn.style.color = fg;
				};
				if (!manager) {
					try {
						await navigator.clipboard.writeText(`dsh plugin --profile web add ${item.spec}`);
					} catch {}
					setBtn(t("copied"), "busy");
					installBtn.title = t("copyHint");
					setTimeout(() => setBtn(t("install"), "idle"), 1500);
					return;
				}
				setBtn(t("checking"), "busy");
				installBtn.title = "";
				try {
					const inspected = await manager.inspect(item.spec, void 0);
					if (inspected && inspected.ok === false) throw new Error(inspected.error?.message || t("verifyFail"));
					setBtn(t("installing"), "busy");
					const result = await manager.installBundle(item.spec, {
						enabled: false,
						requestId: rid()
					});
					if (result && result.ok) {
						setBtn(t("installed"), "ok");
						installBtn.title = t("installedHint");
						return;
					}
					throw new Error(result?.error?.message || "install failed");
				} catch (err) {
					const msg = err?.message || String(err);
					setBtn(t("retry"), "warn");
					installBtn.title = msg;
					console.warn("[dsh-plugin-finder] install failed", item.spec, err);
				}
			}
			function avatarNode(item, size) {
				const wrap = el("div", {
					fontSize: `${size}px`,
					lineHeight: "1",
					flex: "0 0 auto"
				});
				let src = item.icon;
				if (src && !/^https?:|^data:/.test(src)) try {
					const base = item.homepage || item.repo || (typeof location !== "undefined" ? location.origin : "");
					src = base ? new URL(src, base).href : void 0;
				} catch {
					src = void 0;
				}
				if (src && /^https?:|^data:/.test(src)) {
					const img = document.createElement("img");
					img.src = src;
					img.width = size;
					img.height = size;
					img.alt = "";
					img.referrerPolicy = "no-referrer";
					img.onerror = () => {
						wrap.textContent = "📦";
					};
					wrap.appendChild(img);
				} else wrap.textContent = "📦";
				return wrap;
			}
			function metaLine(item) {
				const parts = [];
				if (item.version) parts.push(`v${item.version}`);
				if (item.stars) parts.push(`${t("stars")}${item.stars}`);
				if (item.downloads) parts.push(`${t("downloads")} ${item.downloads}`);
				if (item.publishedAt) parts.push(`${t("updated")} ${formatDate(item.publishedAt)}`);
				if (item.author) parts.push(item.author);
				return parts.join(" · ");
			}
			function installButton(item) {
				const b = el("button", {
					padding: "6px 14px",
					borderRadius: "8px",
					border: "1px solid #1677ff",
					background: "#1677ff",
					color: "#fff",
					fontSize: "12px",
					cursor: "pointer",
					flex: "0 0 auto"
				}, t("install"));
				b.addEventListener("click", (e) => {
					e.stopPropagation();
					doInstall(item, b);
				});
				return b;
			}
			function renderCard(item) {
				const card = el("li", {
					border: "1px solid #e5e5e5",
					borderRadius: "12px",
					padding: "16px",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					textAlign: "center",
					gap: "8px",
					background: "#fff",
					cursor: "pointer",
					listStyle: "none",
					transition: "border-color .15s"
				});
				card.appendChild(avatarNode(item, 36));
				card.appendChild(el("div", {
					fontWeight: "600",
					fontSize: "14px"
				}, pick(item.titleZh, item.titleEn, state.lang)));
				const desc = el("div", {
					fontSize: "12px",
					color: "#555",
					minHeight: "32px",
					opacity: "0",
					transition: "opacity .15s"
				}, pick(item.descZh, item.descEn, state.lang));
				card.appendChild(desc);
				card.appendChild(el("div", {
					fontSize: "11px",
					color: "#999"
				}, metaLine(item)));
				const installBtn = installButton(item);
				card.addEventListener("click", () => void doInstall(item, installBtn));
				card.addEventListener("mouseenter", () => {
					card.style.borderColor = "#1677ff";
					desc.style.opacity = "1";
				});
				card.addEventListener("mouseleave", () => {
					card.style.borderColor = "#e5e5e5";
					desc.style.opacity = "0";
				});
				card.title = pick(item.descZh, item.descEn, state.lang);
				card.appendChild(installBtn);
				return card;
			}
			/** 小图标紧凑卡片：整体约为九宫格的 50% 尺寸，隐藏简介、缩小图标与按钮。 */
			function renderMiniCard(item) {
				const card = el("li", {
					border: "1px solid #e5e5e5",
					borderRadius: "8px",
					padding: "8px",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					textAlign: "center",
					gap: "5px",
					background: "#fff",
					cursor: "pointer",
					listStyle: "none",
					transition: "border-color .15s"
				});
				card.appendChild(avatarNode(item, 18));
				const title = el("div", {
					fontWeight: "600",
					fontSize: "12px",
					maxWidth: "100%",
					overflow: "hidden",
					whiteSpace: "nowrap",
					textOverflow: "ellipsis"
				}, pick(item.titleZh, item.titleEn, state.lang));
				card.appendChild(title);
				card.appendChild(el("div", {
					fontSize: "10px",
					color: "#999",
					maxWidth: "100%",
					overflow: "hidden",
					whiteSpace: "nowrap",
					textOverflow: "ellipsis"
				}, metaLine(item)));
				const miniBtn = el("button", {
					padding: "4px 10px",
					borderRadius: "6px",
					border: "1px solid #1677ff",
					background: "#1677ff",
					color: "#fff",
					fontSize: "11px",
					cursor: "pointer"
				}, t("install"));
				miniBtn.addEventListener("click", (e) => {
					e.stopPropagation();
					doInstall(item, miniBtn);
				});
				card.addEventListener("click", () => void doInstall(item, miniBtn));
				card.addEventListener("mouseenter", () => {
					card.style.borderColor = "#1677ff";
				});
				card.addEventListener("mouseleave", () => {
					card.style.borderColor = "#e5e5e5";
				});
				card.title = pick(item.descZh, item.descEn, state.lang);
				card.appendChild(miniBtn);
				return card;
			}
			function renderRow(item) {
				const row = el("li", {
					border: "1px solid #e5e5e5",
					borderRadius: "12px",
					padding: "14px 16px",
					display: "flex",
					gap: "14px",
					background: "#fff",
					listStyle: "none",
					transition: "border-color .15s"
				});
				row.appendChild(avatarNode(item, 40));
				const middle = el("div", {
					flex: "1",
					minWidth: "0"
				});
				const titleRow = el("div", {
					display: "flex",
					alignItems: "baseline",
					gap: "8px",
					flexWrap: "wrap"
				});
				titleRow.appendChild(el("div", {
					fontWeight: "600",
					fontSize: "15px"
				}, pick(item.titleZh, item.titleEn, state.lang)));
				titleRow.appendChild(el("div", {
					fontSize: "12px",
					color: "#999"
				}, item.name));
				middle.appendChild(titleRow);
				if (item.category || item.keywords.length) {
					const tags = el("div", {
						display: "flex",
						gap: "6px",
						flexWrap: "wrap",
						marginTop: "4px"
					});
					if (item.category) tags.appendChild(el("span", {
						fontSize: "11px",
						color: "#1677ff",
						background: "#e6f4ff",
						borderRadius: "6px",
						padding: "2px 8px"
					}, item.category));
					for (const k of item.keywords.slice(0, 4)) tags.appendChild(el("span", {
						fontSize: "11px",
						color: "#666",
						background: "#f2f3f5",
						borderRadius: "6px",
						padding: "2px 8px"
					}, k));
					middle.appendChild(tags);
				}
				middle.appendChild(el("div", {
					fontSize: "13px",
					color: "#555",
					marginTop: "6px"
				}, pick(item.descZh, item.descEn, state.lang)));
				middle.appendChild(el("div", {
					fontSize: "11px",
					color: "#999",
					marginTop: "6px"
				}, metaLine(item)));
				if (item.repo) {
					const link = el("a", {
						fontSize: "11px",
						color: "#1677ff",
						marginTop: "4px",
						display: "inline-block"
					}, t("repo"));
					link.href = item.repo;
					link.target = "_blank";
					link.rel = "noopener noreferrer";
					link.addEventListener("click", (e) => e.stopPropagation());
					middle.appendChild(link);
				}
				const right = el("div", {
					display: "flex",
					flexDirection: "column",
					alignItems: "flex-end",
					justifyContent: "center",
					gap: "8px"
				});
				const installBtn = installButton(item);
				right.appendChild(installBtn);
				row.appendChild(middle);
				row.appendChild(right);
				row.addEventListener("mouseenter", () => {
					row.style.borderColor = "#1677ff";
				});
				row.addEventListener("mouseleave", () => {
					row.style.borderColor = "#e5e5e5";
				});
				return row;
			}
			function renderGrid() {
				list.innerHTML = "";
				const all = normalizedList();
				const items = all.slice(0, state.visibleCount);
				const kw = state.query.trim();
				if (state.loading) status.textContent = t("loading");
				else if (state.source === "fallback") status.textContent = state.reason ? t("fallbackReason", {
					r: state.reason,
					n: all.length
				}) : t("fallback", { n: all.length });
				else if (state.searching) status.textContent = t("searching", { q: kw });
				else {
					const srcStat = state.stats.total > 0 ? ` · ${t("sources", {
						ok: state.stats.ok,
						total: state.stats.total
					})}` : "";
					status.textContent = kw ? `${t("found", {
						n: items.length,
						m: state.totalMatches || all.length
					})}${srcStat}` : `${t("total", { n: all.length })}${srcStat}`;
				}
				if (items.length === 0 && !state.loading && !state.searching) {
					list.appendChild(el("div", {
						color: "#888",
						padding: "24px",
						textAlign: "center"
					}, t("empty")));
					return;
				}
				if (state.layout === "list") {
					list.style.display = "flex";
					list.style.flexDirection = "column";
					list.style.gap = "12px";
					for (const item of items) list.appendChild(renderRow(item));
				} else if (state.layout === "mini") {
					list.style.display = "grid";
					list.style.gridTemplateColumns = "repeat(auto-fill, minmax(110px, 1fr))";
					list.style.gap = "8px";
					for (const item of items) list.appendChild(renderMiniCard(item));
				} else {
					list.style.display = "grid";
					list.style.gridTemplateColumns = "repeat(auto-fill, minmax(168px, 1fr))";
					list.style.gap = "12px";
					for (const item of items) list.appendChild(renderCard(item));
				}
				const remaining = all.length - items.length;
				if (remaining > 0) {
					const more = el("button", {
						margin: "4px auto 0",
						padding: "8px 18px",
						borderRadius: "8px",
						border: "1px solid #1677ff",
						background: "#fff",
						color: "#1677ff",
						cursor: "pointer",
						fontSize: "13px"
					}, t("loadMore", { n: remaining }));
					more.addEventListener("click", () => {
						state.visibleCount += DEFAULT_LIMIT;
						renderGrid();
					});
					list.appendChild(more);
				}
			}
			function answerMessage(answer) {
				return answer?.error?.message || answer?.error?.reason || "unknown remote error";
			}
			/** 宿主市场拉取；成功返回归一化清单，失败抛带 code 的错误。 */
			async function fetchMarket() {
				if (!market) throw Object.assign(/* @__PURE__ */ new Error("pluginMarket service unavailable"), { code: "service-missing" });
				const indexes = await market.listIndexes();
				if (!indexes?.ok) throw Object.assign(new Error(answerMessage(indexes)), { code: "rpc-error" });
				let listIdx = indexes.value ?? [];
				if (listIdx.length === 0) {
					console.info("[dsh-plugin-finder] no index configured, seeding default community indexes");
					const seed = await market.setIndexes(DEFAULT_INDEX_URLS);
					if (!seed?.ok) throw Object.assign(new Error(answerMessage(seed) || "seeding default indexes failed"), { code: "empty-index" });
					const re = await market.listIndexes();
					if (!re?.ok) throw Object.assign(new Error(answerMessage(re)), { code: "rpc-error" });
					listIdx = re.value ?? [];
					if (listIdx.length === 0) throw Object.assign(/* @__PURE__ */ new Error("no market indexes configured"), { code: "empty-index" });
				}
				state.indexUrls = listIdx.map((i) => i?.url).filter(Boolean);
				const collected = [];
				let metadata = { sortKeys: {} };
				for (const idx of listIdx) {
					if (!idx?.url) continue;
					let offset = 0;
					while (collected.length < FETCH_CAP) {
						const res = await market.search(idx.url, {
							sort: { kind: "index" },
							offset,
							limit: PAGE_SIZE
						});
						if (!res?.ok) throw Object.assign(new Error(answerMessage(res)), { code: "search-error" });
						collected.push(...res.value?.entries ?? []);
						metadata = res.value?.metadata ?? metadata;
						if ((res.value?.entries ?? []).length < PAGE_SIZE) break;
						offset += PAGE_SIZE;
					}
					if (collected.length >= FETCH_CAP) break;
				}
				state.metadata = metadata;
				state.keys.downloads = pickKey(metadata.sortKeys, /download|install|downloads|安装|下载/i);
				state.keys.rating = pickKey(metadata.sortKeys, /rating|star|score|评分|星/i);
				return collected.map((entry) => normalizeEntry(entry, state.keys));
			}
			function classifyError(err) {
				const message = err?.message || String(err);
				const code = err?.code || "unknown";
				if (/HTTP 404|404\b/.test(message) || code === "not-mounted") return {
					code: "host-not-mounted",
					message
				};
				return {
					code,
					message
				};
			}
			function reasonText(code, msg) {
				switch (code) {
					case "service-missing": return state.lang === "zh" ? "未挂载插件市场远程服务（宿主未启用市场 bundle，或 inject 服务未满足）" : "Plugin market remote service not mounted";
					case "host-not-mounted": return state.lang === "zh" ? "宿主未启用「自定义插件市场」实验包：pluginMarket 服务未注册，接口 404" : "Market experimental bundle not enabled: pluginMarket service not registered (404)";
					case "rpc-error": return `Failed to read market index: ${msg}`;
					case "empty-index": return state.lang === "zh" ? "自动写入默认索引源失败；当前仍无插件市场索引" : "Failed to seed default indexes";
					case "search-error": return `Failed to search market entries: ${msg}`;
					default: return msg;
				}
			}
			async function load() {
				if (state.source !== "loading") return;
				state.loading = true;
				renderGrid();
				const marketAttempt = market ? fetchMarket().then((list) => ({
					ok: true,
					list
				})).catch((err) => ({
					ok: false,
					err
				})) : Promise.resolve({
					ok: false,
					err: Object.assign(/* @__PURE__ */ new Error("no market"), { code: "service-missing" })
				});
				const [marketSettled, direct] = await Promise.all([marketAttempt, fetchDirectIndexes(DIRECT_INDEX_URLS)]);
				state.stats = direct.stats;
				const directList = direct.list;
				let marketList = [];
				let marketErr = null;
				if (marketSettled.ok) marketList = marketSettled.list;
				else marketErr = marketSettled.err;
				if (marketErr === null) {
					state.combined = mergeDedupe(marketList, directList);
					state.source = "market";
					state.reason = "";
					state.loading = false;
					if (state.query.trim()) searchRemote(state.query);
				} else if (directList.length > 0) {
					state.combined = directList;
					state.source = "direct";
					const { code, message } = classifyError(marketErr);
					state.reason = reasonText(code, message);
					state.loading = false;
				} else {
					const { code, message } = classifyError(marketErr);
					state.combined = [];
					state.source = "fallback";
					state.reason = reasonText(code, message);
					state.loading = false;
				}
				state.visibleCount = DEFAULT_LIMIT;
				renderGrid();
			}
			let searchTimer;
			input.addEventListener("input", () => {
				state.query = input.value;
				state.visibleCount = DEFAULT_LIMIT;
				const kw = state.query.trim();
				if (state.source !== "market") {
					renderGrid();
					return;
				}
				if (!kw) {
					state.remote = [];
					state.totalMatches = 0;
					state.searching = false;
					if (searchTimer) clearTimeout(searchTimer);
					renderGrid();
					return;
				}
				renderGrid();
				if (searchTimer) clearTimeout(searchTimer);
				searchTimer = setTimeout(() => {
					searchRemote(state.query);
				}, 250);
			});
			const toggle = () => {
				const open = overlay.style.display === "flex";
				overlay.style.display = open ? "none" : "flex";
				if (!open) refreshLangButtons(), renderGrid();
			};
			btn.addEventListener("click", toggle);
			closeBtn.addEventListener("click", () => {
				overlay.style.display = "none";
			});
			overlay.addEventListener("click", (e) => {
				if (e.target === overlay) overlay.style.display = "none";
			});
			document.addEventListener("keydown", (e) => {
				if (e.key === "Escape") overlay.style.display = "none";
			});
			refreshLangButtons();
			refreshSortButtons();
			refreshLayoutButtons();
			load();
		}
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map