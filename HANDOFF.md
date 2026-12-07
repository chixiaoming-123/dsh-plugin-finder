# dsh-plugin-finder 交接文档（新对话可直接接手）

> 面向：后续继续开发 / 排障 / 发布本 DSH（DeepSeek Harness）插件的人。
> 目标：读完本文即可理解架构、复现本地测试、避开已踩过的坑，并完成打包安装。
> 插件版本：1.0.0　·　宿主版本参考：DSH `0.2.2-rc.5`　·　构建工具：tsdown + TypeScript

---

## 1. 这个插件做什么

在 DSH Web 界面右下角挂一个蓝色「🔍 插件查找器」悬浮按钮，点击弹出查找面板：

- **三条数据源自动合并**：① 宿主市场 RPC `pluginMarket`；② 浏览器直连多个社区 `index.json`（`Promise.allSettled` 并行，单源失败不影响其余）；③ 内置静态目录快照。三者按包名 `mergeDedupe` 合并去重，数值取高、空缺互补。
- **实时相关性检索**：接市场后，输入关键词即调用宿主 `pluginMarket.search(url, { text, sort:{kind:'relevance'} })` 跨全部已配置索引源检索；分词、中英、模糊匹配由宿主完成。面板 250ms 防抖 + 序号防竞态；市场不可用时退回本地 `expandVariants + score` 打分。
- **中英互译匹配**：内置词典，输入中文可命中英文条目，反之亦然。例如输入「插件」能命中 `plugin / addon / extension`；输入 `plugin` 能命中标题或简介含「插件」「扩展」的条目。
- **分页加载**：首屏 `DEFAULT_LIMIT=99` 条，底部「加载更多」每次追加 99 条；切换关键词 / 排序时重置回第一页。
- **四种排序**：相关性 / 下载量 / 评分（stars）/ 发布时间。
- **三种布局**：九宫格卡片（默认）、纵向列表（一行一插件：图标 + 标题/包名 + 标签 + 简介 + 元信息 + 仓库链接 + 安装按钮）、小图标紧凑卡片（约九宫格 50% 尺寸，隐藏简介、缩小图标与按钮），工具栏一键切换。
- **中英文界面**：头部「中 / EN」选项卡切换；插件标题、简介按当前语言取 `titleZh/titleEn`、`descZh/descEn`，界面文案走 `I18N` 词典。
- **内置静态目录**：`src/client/catalog.ts` 合并 dshopen / dpharness 两个社区索引 Top 300 快照，两条远端路径都失败时离线浏览与兜底检索。
- **真正安装**：优先调用宿主 `pluginManager.inspect` 校验 → `installBundle(spec, { enabled:false, requestId })` 一键安装；按钮依次经历「检查中… / 安装中… / 已安装 / 重试」。管理服务不可用时退化为复制 `dsh plugin --profile web add <name@version>` 命令。

### 1.1 功能与代码位置（全部在 `src/client/index.ts`）

| 需求 | 实现 |
|---|---|
| 服务依赖声明 | 导出 `inject = ['remote', 'remote.pluginMarket', 'remote.pluginManager']`（Cordis 守卫要求，详见 6.3） |
| 宿主市场拉取 | `fetchMarket()`：`listIndexes()` 取全部索引；若为空，先 `setIndexes(DEFAULT_INDEX_URLS)` 自动补入内置社区索引并重新读取 → 逐索引循环 `search(url, { sort:{kind:'index'}, offset, limit:50 })` 分页，累计上限 `FETCH_CAP=200`，返回归一化清单 |
| 直连多索引并行 | `fetchDirectIndexes(DIRECT_INDEX_URLS)`：`Promise.allSettled` 并行 `fetch` 各 `index.json`，单源 10s 超时、失败记 `stats.failedLabels`；`fetchDirectIndex()` 解析 `plugins[]` 并 `normalizeEntry()`，每源上限 `DIRECT_PER_SOURCE=300` |
| 合并去重 | `mergeDedupe(...groups)` 按 `name` 建 Map；`prefer()` 取下载/star 更高者，标题/简介/标签/链接空缺互补 |
| 关键词实时检索 | `searchRemote(text)`：逐索引 `search(url, { text, sort:{kind:'relevance'}, offset:0, limit:99 })`，`mergeDedupe(remote, combined)` 合并，记录 `total`；250ms 防抖，`state.seq` 丢弃过期响应 |
| 关键词动态重排 | `expandVariants()` 展开词条与中英变体 → `score()` 加权打分，有输入时按得分降序 |
| 分页加载 | `state.visibleCount` 初始 `DEFAULT_LIMIT=99`；`renderGrid()` 切片渲染，剩余条目显示「加载更多」按钮，点击追加 99 |
| 四种排序 | 相关性 / 下载量 / 评分（stars）/ 时间（`presentedVersion().publishTimestamp` 降序） |
| 中英互译 | `TRANSLATIONS` 词典，键值互为变体 |
| 大图标卡片 | `renderCard()`，`auto-fill` 网格 |
| 纵向列表行 | `renderRow()`：图标 + 标题/包名 + 标签 + 简介 + 元信息 + 仓库链接 + 安装按钮 |
| 小图标卡片 | `renderMiniCard()`：约九宫格 50% 尺寸，图标 18px、标题 12px 单行省略、隐藏简介、紧凑安装按钮，网格 `minmax(110px,1fr)` |
| 布局切换 | `state.layout: 'grid' \| 'list' \| 'mini'`，`refreshLayoutButtons()`，`renderGrid()` 按布局重排容器 |
| 中英文界面 | `state.lang: 'zh' \| 'en'`，`I18N` 词典 + `pick(zh, en, lang)`，`refreshLangButtons()` 刷新全部文案 |
| 内置目录 | `catalog.ts` 导出 `EMBEDDED_CATALOG`（Top 300 快照），`catalogToNormalized()` 映射为统一结构 |
| 一键安装 | `doInstall()`：`manager.inspect(spec)` → `manager.installBundle(spec, {enabled, requestId})`；无 manager 时复制命令兜底 |

---

## 2. 目录结构与文件职责

```
plugin-finder/
├─ package.json            # 包元信息、exports 契约、dsh.bundle.patch、dsh.client.platform/inject
├─ cordis.patch.yml        # bundle 层 Loader 补丁：仅 insert 一行（id/name = 包名）
├─ tsdown.config.ts        # 双入口构建：lib(Node ESM) + client(浏览器 CJS 闭包)
├─ tsconfig.json           # TS 编译选项（tsdown 只转译，不做强制类型检查）
├─ HANDOFF.md              # 本文档
├─ PUBLISH.md              # 打包 / 安装 spec / npm 发布 / 市场收录说明
├─ README.md               # 精简使用说明
└─ src/
   ├─ index.ts             # 宿主半（Node）：空 apply，仅让条目进入 Loader
   └─ client/
      ├─ index.ts          # 浏览器半：apply 挂载悬浮按钮与弹窗（纯 DOM，无 React；inject 声明 remote 市场/管理服务）
      └─ catalog.ts        # 内置静态目录快照 EMBEDDED_CATALOG（由 scripts/gen-catalog.mjs 生成）
scripts/gen-catalog.mjs # 构建时脚本：合并两个社区索引，按 stars+downloads 取 Top 300 重生成 catalog.ts
```

> 刷新内置快照：`node scripts/gen-catalog.mjs`（需能访问两个索引地址；失败时回退本地缓存），再 `pnpm build`。

### 2.1 两个“半边”的概念

DSH 插件分宿主半（Node 进程）和浏览器半（Web 页面）：

- **宿主半 `src/index.ts`**：纯界面型插件，宿主侧没有逻辑，只导出一个空 `apply()`。它的作用是让插件在宿主 Loader 里形成一个条目；浏览器半靠 `package.json` 的 `dsh.client` + `exports["./client"]` 被发现。
- **浏览器半 `src/client/index.ts`**：真正的 UI 逻辑。导出 `apply(ctx)` 与 `inject` 服务键数组。面板 DOM 直接挂 `document.body`，不依赖 `slots` / `locale` 等界面插槽；但要读 `ctx.remote.pluginMarket` / `ctx.remote.pluginManager`，**必须**在 `inject` 里声明对应服务键（见 6.3 第 13 条）。

### 2.2 关键契约（对照官方可运行包 `dsh-client-ui-plugin-market` / `dsh-client-ui-plugin-manager` 核对）

- 包名、patch 行 `id`、ModuleLoader `id` 三处必须一致：`@chixiaoming/dsh-plugin-finder`。
- `exports` 必须包含：
  - `"./client": "./lib/client.js"` —— 浏览器半产物；
  - `"./package.json": "./package.json"` —— **缺这个会被当成非客户端行**，不会下发前端包。
- 浏览器半表面导出 `apply(ctx)` 与 `inject`；**不需要 `name` 导出**。
- `package.json` 的 `dsh.client.inject` 声明本前端包消费的**宿主 bundle id**（官方写法）：`@deepseek-ai/dsh-api-remotes`（提供 `remote`）、`@deepseek-ai/dsh-client-ui-plugin-manager`（提供安装管理能力）。这是运行时清单引用，不是 npm 安装依赖，**不要**写进 `devDependencies`。
- 浏览器半产物必须是 `window.__ModuleLoader__.load({ id, factory })` 惰性 CJS 闭包格式（由 tsdown 的 banner/footer/intro 包出来）。
- `cordis.patch.yml` 顶层只能是 `- insert:` 数组；**不要**把 `clientEntry` / `inject` / `type` / `platform` 写进 patch 文件，这些属于 `package.json` 的 `dsh.client`。

---

## 3. 数据源 RPC 契约

服务命名空间挂在 `ctx.remote` 下。方法签名从官方 `dsh-client-ui-plugin-market`、`dsh-client-ui-plugin-manager` 源码核对。

### 3.1 市场 `ctx.remote.pluginMarket`

#### `listIndexes()`

```ts
{ ok: true, value: Array<{ url: string; title?: LocalizedText; description?: LocalizedText }> }
```

- 遍历 `value` 里**全部**索引地址（本插件不只取第一个）；为空数组视为无市场。

#### `setIndexes(urls: string[])`

把当前 profile 保存的市场索引地址列表整体覆盖写入；返回 `{ ok: true, value }` 或 `{ ok: false, error: { message } }`。当前仅在索引为空时由 `fetchMarket()` 自动播种 `DEFAULT_INDEX_URLS`；面板不再提供手动添加索引源的输入框，增减源请到 DSH「发现」页操作。

#### 失败分类（`fetchMarket` 抛出的 `err.code`）

| code | 含义 | 面板中文原因 |
|---|---|---|
| `service-missing` | `ctx.remote.pluginMarket` 命名空间不存在：宿主未启用市场 bundle，或 `inject` 服务键未满足 | 未挂载插件市场远程服务（宿主未启用市场 bundle，或 inject 服务未满足） |
| `host-not-mounted` | 传输层回 **HTTP 404**：网关没有注册 `/api/pluginMarket/*` 路由，即宿主 `pluginMarket` 服务根本没被组合进当前 profile（最常见原因：实验性「自定义插件市场」bundle 未启用） | 宿主未启用「自定义插件市场」实验包：pluginMarket 服务未注册，接口 404。请到 插件 → 实验性插件 → 更多，启用「自定义插件市场」后重启 dsh web |
| `rpc-error` | `listIndexes()` 返回 `ok:false` | 读取市场索引失败：`<error.message>` |
| `empty-index` | 自动播种默认索引后 `listIndexes()` 仍为空，或 `setIndexes` 写入失败 | 自动写入默认索引源失败；当前仍无插件市场索引，可到 DSH「发现」页添加 index.json 地址 |
| `search-error` | 某个索引 `search()` 返回 `ok:false` | 检索市场条目失败：`<error.message>` |

#### 404 根因（已对照官方包核实）

插件市场在 DSH 里是一个**默认禁用的可选实验包**：`@deepseek-ai/dsh-experimental-plugin-market-bundle`，它依赖：

- `@deepseek-ai/dsh-plugin-market` —— 宿主 `pluginMarket` 服务（读取索引、检索条目、安装标注）；
- `@deepseek-ai/dsh-client-ui-plugin-market` —— 插件页「发现」标签页。

该 bundle 的 `cordis.patch.yml` 插入两行：`plugin-market`（宿主服务）与 `ui-plugin-market`（浏览器标签页）。**禁用时**：

1. 宿主不组合 `pluginMarket` 服务，apiproxy 没有 `/api/pluginMarket/listIndexes`、`/api/pluginMarket/search`、`/api/pluginMarket/setIndexes` 路由 → 客户端调用直接 **HTTP 404**；
2. 插件页只显示「已安装」标签，**没有「发现」标签页**；
3. 本查找器插件因此走内置静态目录。

> 关键鉴别：在官方插件页看的是「已安装」列表（始终可用），不代表市场服务已挂载。只有出现「发现」标签页、且能在 Network 看到 `/api/pluginMarket/listIndexes` 正常返回 200，才说明市场服务已启用。

**启用方式**（官方 README 一致）：Web 侧栏 → **插件** → 「实验性插件」旁的**更多** → 启用**自定义插件市场** → 重启 `dsh web`。启用后「发现」标签出现，本查找器的 `listIndexes/search` 才能命中已注册路由。若启用后「发现」里没有条目，再在「发现」页补一条 index.json 地址。

> 关键认知：**市场条目由宿主从配置的 index.json 地址拉取，和对话里的模型额度（“当前请求的额度已用尽”）通常是两条链路**。404 不是额度问题，而是服务/路由未注册；只有当该 index 地址本身走同一网关、被额度/鉴权拦截时，`listIndexes`/`search` 才会在 `error.message` 里返回对应提示——此时面板原因行和 Console `[dsh-plugin-finder] market unavailable` 警告会带上原始消息，可据此判断是否真是额度问题。

#### `search(indexUrl, query)`

```ts
search(url, {
  text?: string,            // 服务端文本检索；空串 = 索引全量列举
  category?: string,
  labels?: string[],
  sort: { kind: 'index' | 'relevance' | 'published' | 'key', id?, direction? },
  offset: number,           // 0 起；本插件检索页固定 0
  limit: number             // 1..100（MAX_LIMIT=100）；本插件用 99
})
```

- 有关键词时用 `sort:{kind:'relevance'}`，由宿主按文本相关性排序（标题/名称权重 3 倍、关键词 2 倍，CJK 二元组、前缀、编辑距离 ≤2）。
- 空关键词浏览用 `sort:{kind:'index'}`（索引顺序）。

返回：

```ts
{
  ok: true,
  value: {
    url: string,
    title?: LocalizedText,
    description?: LocalizedText,
    metadata?: { sortKeys: Record<string, { title: LocalizedText }> },
    fetchedAt: number,
    entries: MarketListingEntry[],
    total: number,          // 该索引匹配总数
    nextOffset: number | null
  }
}
```

#### 已验证的社区索引源（第三方，非官方）

> DSH **不内置任何公共市场**；索引源由用户自行添加。下列前两条已固化为代码常量 `DEFAULT_INDEX_URLS`：当 profile 没有任何索引时，`fetchMarket()` 会自动 `setIndexes` 写入这两个地址并重新读取，无需手动粘贴。其余地址为第三方资料，本次未实测，仅作参考。第三方索引存在供应链风险，安装仍走 `pluginManager.installBundle` 的校验/批准流程。

| 索引地址 | 条目数（实测） | 是否内置自动播种 | 备注 |
|---|---|---|---|
| `https://dshopen.org/index.json` | 1512 | ✅ `DEFAULT_INDEX_URLS[0]` | 开放插件市场，中英标题，含 `sortKeys` |
| `https://dpharness.com/market/index.json` | 3422 | ✅ `DEFAULT_INDEX_URLS[1]` | 严选插件库，`sortKeys` 含 `downloads`/`stars`/`updated` |
| `https://cdn.dsh.so/market/index.json` | 约 9726（第三方资料） | ❌ 未内置 | 体积约 12MB，本机拉取较慢，未在本次实测内 |
| `https://dsh.works/awesome-dsh-plugins/market/index.json` | 约 5876（第三方资料） | ❌ 未内置 | 实测返回 503，暂不可用 |
| `https://realoiyo.github.io/dsh-plugin-market/index.json` | 约 7490（第三方资料） | ❌ 未内置 | 实测拉取超时，暂不可用 |

添加方式：默认两条由插件自动写入；如需增减，在插件页「发现」输入地址（走 `setIndexes` 持久化到 profile 设置）。URL 必须是 `http/https`，不带凭据、不带 `#` 片段。

#### 索引文件格式（format 1，供自建参考）

```json
{
  "format": 1,
  "title": { "zh": "我的插件库", "en": "My Market" },
  "description": { "zh": "…", "en": "…" },
  "metadata": { "categories": [], "labels": [] },
  "plugins": [
    {
      "name": "scope/dsh-example",
      "title": { "zh": "示例插件", "en": "Example" },
      "description": { "zh": "简介", "en": "desc" },
      "icon": "https://origin/icon.svg",
      "author": "author",
      "metadata": {
        "category": "tools",
        "keywords": ["example", "示例"],
        "labels": [],
        "sortKeys": { "downloads": 1000, "stars": 50 }
      },
      "versions": [
        {
          "version": "1.0.0",
          "publishTimestamp": 1732000000,
          "source": { "type": "npm", "registry": "https://registry.npmjs.org/" },
          "engines": { "dsh": "^0.2.0" }
        }
      ]
    }
  ]
}
```

- `versions` 非空数组，版本为精确 SemVer；`source.type` 为 `npm`（可带 `registry`）或 `git`（`url` + 40 位 `commit` + 可选 `path`）。
- 相对图标地址基于索引 URL 解析；跨源图标必须是 https。
- 索引无签名，安装内容以已安装 manifest 为准。

### 3.2 安装管理 `ctx.remote.pluginManager`

#### `inspect(spec, signal?)`

安装前校验包名 / 版本（`spec = name@version`）。返回 `{ ok: true, value: { status, problem?, reason?, ... } }` 或 `{ ok: false, error: { message } }`；`status === 'refused'` 时不可安装。

#### `installBundle(spec, opts)`

```ts
installBundle(spec, {
  enabled: false,          // 安装后是否默认启用；本插件先不启用，由用户在插件列表开启
  requestId: string,       // 本次安装请求 id，用于对应宿主回传的安装流水
  approvedBuilds?: string[]// 需要用户放行的安装脚本（本流程不传；若宿主要求放行，按返回结果再补）
})
```

返回 `{ ok: true, value }` 或 `{ ok: false, error: { message } }`。

> 其他已核对但本插件暂未调用的方法：`removeBundle(packageName)`、`setBundleEnabled(name, enabled)`、`listBundles()`、`listPlugins()`；清单侧还有 `pluginInventory.list()`。

### 3.3 条目字段（防御性读取，缺失即兜底）

| 字段 | 说明 |
|---|---|
| `entry.name` | 包名，安装 spec 前缀 |
| `entry.title` / `entry.description` | `LocalizedText`（`{en, zh}` 或字符串），用 `resolveText()` 按当前语言解析 |
| `entry.icon` | 图标 URL；非 http/data 时回退 emoji |
| `entry.author` | 作者 |
| `entry.defaultVersion` | 默认版本号；`presentedVersion()` 优先匹配它，否则取 `versions[0]` |
| `entry.versions[].version` / `.publishTimestamp` | 版本号与发布时间（秒级时间戳） |
| `entry.metadata.keywords` | 关键词数组 |
| `entry.metadata.sortKeys` | 索引声明的排序键；下载量 / 评分的 key id 用正则按 id 或标题匹配，**不硬编码 key id** |

### 3.4 安装 spec

`spec = `${entry.name}@${version.version}``。无 manager 服务时兜底复制命令：`dsh plugin --profile web add <spec>`。

---

## 4. 检索与排序实现细节

### 4.1 三条数据路径与检索分工

- **宿主市场 + 有关键词**：走宿主 `searchRemote`，服务端 `relevance` 排序，面板不做本地打分；结果再与本地 `combined` 合并去重。
- **直连索引 / 兜底目录**：用前端 `expandVariants` + `score` 本地打分，保证宿主市场 404 或未启用时仍能检索真实社区清单与离线快照。
- **加载流程**：`load()` 并行发起宿主市场与直连多索引；市场成功 → `source='market'`；市场失败但直连有结果 → `source='direct'`；两者都空 → `source='fallback'`（内置快照）。

### 4.2 变体展开 `expandVariants(raw)`

1. 按空白 / 标点拆词条，小写、去空。
2. 每个词条查 `TRANSLATIONS`：词条等于 / 包含某个键，或包含某值时，把键与所有值并入变体集合。
3. 去重返回。

### 4.2 打分 `score(item, variants)`

对每个变体在不同字段加权：

| 命中位置 | 分值 |
|---|---|
| 标题完全相等 | 120 |
| 标题前缀 | 90 |
| 标题包含 | 60 |
| 包名完全相等 | 100 |
| 包名前缀（如 `dsh-`） | 80 |
| 包名包含 | 45 |
| 关键词相等 | 55 |
| 关键词包含 | 30 |
| 简介包含 | 22 |

总分 `> 0` 才进入结果；空关键词不打分，走排序选项。

### 4.4 排序与分页

- 排序统一走 `compareMetric()`，四种模式：`downloads` / `rating`（评分缺失时回退 stars）/ `time` / `relevance`（空词按 `下载量 + stars×10`，关键词按本地得分）。
- 市场 + 关键词 + 选「相关性」：保持服务端 `relevance` 顺序；选其它指标时在远端结果子集上按指标重排。
- 直连 / 兜底 + 关键词：先本地 `score>0` 过滤，再按所选指标排；选「相关性」按本地得分降序。
- **数值字段回退**（`normalizeEntry`，不同索引字段名不一致）：
  - 下载量：`sortKeys.downloads / downloadCount / installs` → labels `downloads-1k/10k/100k` 解析 → `sortKeys.recommended`（热度代理，dshopen 无真实下载量时兜底）。
  - 点赞：`sortKeys['github-stars'] ?? sortKeys.stars`。
  - 评分：`sortKeys.rating / score / popularity`，缺失时排序回退 stars。
  - 时间：`version.publishTimestamp` → 条目 `publishTimestamp` → `sortKeys.updated` → `metadata.updatedAt`。
- 分页：`state.visibleCount` 首屏 99，「加载更多」每次 +99；切换关键词 / 排序重置回第一页。
- 浏览拉取阶段上限 `FETCH_CAP=200`；直连单源上限 `DIRECT_PER_SOURCE=300`；单次宿主检索 `limit=99`（宿主上限 100）。

### 4.5 中英词典 `TRANSLATIONS`

当前覆盖：plugin/插件、ppt/幻灯片、excel/表格、mindmap/思维导图、code/代码、search/搜索、doc/pdf/文档、image/图片、video/视频、audio/音频、translate/翻译、chart/图表、calendar/日历。
**新增领域词时，在该对象里补键值对即可**，无需改打分逻辑。

---

## 5. 本机构建与测试（Windows）

### 5.1 前置环境

- Node.js 20+（本机验证 v22）、pnpm。
- DSH 桌面端已安装；`dsh` 命令在 PATH 中。

### 5.2 构建

```powershell
cd C:\plugin-finder
pnpm install
pnpm build
```

构建后**必须**确认两个产物存在：

```powershell
Test-Path C:\plugin-finder\lib\index.js    # 宿主半
Test-Path C:\plugin-finder\lib\client.js   # 浏览器半（缺它会直接 ENOENT 启动失败）
```

### 5.3 全量重装（清掉 profile 旧副本）

> profile 目录里可能残留旧构建产物，改完代码务必先 remove 再 add。

```powershell
dsh plugin --profile web remove @chixiaoming/dsh-plugin-finder
dsh plugin --profile web add .

# 杀掉占用 3080 的旧进程后重启
netstat -ano | findstr ":3080" | ForEach-Object {
  $p = ($_ -split '\s+')[-1]
  if ($p -match '^\d+$') { taskkill /F /PID $p 2>&1 | Out-Null }
}
Start-Sleep -Milliseconds 800
dsh web
```

### 5.4 验证点

1. 页面右下角出现蓝色「🔍 插件查找器」按钮。
2. F12 → Console 先出现 `[dsh-plugin-finder] apply: entered`，随后出现 `[dsh-plugin-finder] client apply: finder floating button mounted`；若出现 `[dsh-plugin-finder] mount failed`，以其后的错误堆栈为准。
3. 打开面板：首屏 99 条，状态栏显示 `共 N 个 · 索引源 ok/total`；可切换「相关性 / 下载量 / 评分 / 时间」，底部「加载更多」追加。输入关键词 250ms 防抖触发 `searchRemote`（市场）或本地打分（直连/兜底）。状态栏：`检索到…/共 N 个` 表示已接市场；直连成功显示合并清单；`未连接插件市场：<原因> · 展示内置目录` 表示兜底。头部搜索框、排序与布局按钮吸顶，不随列表滚动。
4. 搜索框输入：
   - `PPT` / `ppt` → 命中 PPT 相关；
   - `插件` → 命中 `plugin` / `addon` 等英文条目；
   - `dsh` / `awesome` → 命中包名 / 标题 / 关键词 / 简介包含该串的条目；
   - `思维导图` / `mindmap` 互通；无结果时显示空态提示。
5. 悬停卡片看简介；点「安装」：
   - 接上 plugin-manager 时按钮依次变为「检查中… / 安装中…」，成功显示「已安装」，失败显示「重试」并在 tooltip / Console 给出原因；
   - 未接管理服务时复制安装命令，按钮短暂变为「已复制命令」。

### 5.5 只读排查命令（Console）

```js
// 启动图里本插件条目（确认宿主把它当 web 客户端包下发）
JSON.stringify((window.__DSH_BOOT__?.entries || []).find(e => e.id === "@chixiaoming/dsh-plugin-finder"))

// 按钮节点是否已挂到 DOM（有元素返回该 button，null 表示未挂载）
document.querySelector('[data-plugin-finder]')

// 检查 remote 命名空间是否就绪（在插件 fiber 上下文外可能取不到，仅作旁证）
Object.keys(window.__DSH_BOOT__?.entries || [])
```

判读：

- 启动日志直接报 `ENOENT: lib/client.js`：构建没产出前端包 → 回到 `pnpm build`，确认 `Test-Path lib\client.js` 为 True。
- 条目找不到：宿主没把它当 web 客户端包 → 查 `package.json` 的 `dsh.client.platform`、`exports["./client"]`、`exports["./package.json"]`。
- Network 有 `client.js` 200，但响应体搜不到 `finder floating button mounted`：profile 是旧副本 → 走 5.3 全量重装。
- Console 完全没有 `apply: entered`：浏览器半纤维根本没被激活（注入依赖未满足 / 条目未下发），先核对 `__DSH_BOOT__.entries`，再核对 `inject` 里的服务键在本版本是否存在。诊断时可临时把 `package.json` 的 `dsh.client.inject` 数组清空、只保留表面 `export const inject` 中确实可用的键，逐步定位是哪个 bundle / 服务阻塞了纤维。
- 有 `apply: entered` 但紧跟 `mount failed`，错误为 `cannot get property "remote" without inject`：**`inject` 数组漏了 `remote`（或对应子命名空间）**；Cordis 守卫在未声明时直接拒绝读取。对照 2.2 / 6.3 第 13 条。
- 有 `mounted` 日志但按钮不可见：检查 `document.body` 挂载时机 / 是否被 CSS 层级遮挡，用 `document.querySelector('[data-plugin-finder]')` 确认节点是否在 DOM 中。
- 面板一直显示内置目录：看状态栏 `<原因>` 分类（3.1 失败表），并展开 Console 的 `[dsh-plugin-finder] market unavailable` 警告读取 `err.code / err.message`。四类：`host-not-mounted`（HTTP 404，实验性「自定义插件市场」bundle 未启用，按 3.1「404 根因」启用后重启）、`service-missing`（服务未挂载 / inject 未满足）、`empty-index`（自动播种默认索引后仍为空，或 `setIndexes` 写入失败，到「发现」页补 index.json 地址）、`rpc-error` / `search-error`（远程返回错误，消息里可能是网络、鉴权或额度提示）。
- 点安装一直「重试」：先看 Console 的 `install failed` 原因；常见为 spec 无法解析、宿主拒绝安装、或需要放行安装脚本（`approvedBuilds`）。

---

## 6. 已踩过的坑（务必避免重复）

### 6.1 构建 / 产物

1. **`tsconfig.json` 里不要设 `noEmit: true`**：虽然 tsdown 自身打包不读这个开关，但后续若用 `tsc` 类型检查会被误导；已移除。
2. **浏览器半产物必须落在 `lib/client.js`**：DSH 启动时强制 `stat` 这个文件，缺失直接 `ENOENT`，宿主启动失败（`1 required plugin did not activate`）。
3. **不要把私有 `@deepseek-ai/*` 写进 devDependencies**：这些包不在公网 npm，`pnpm install` 会 404。类型需要时用 `any` 兜底。注意：`package.json` 的 `dsh.client.inject` 引用宿主 bundle id 是运行时清单，**不是** devDependency，两者不要混淆。
4. **构建脚本只跑 `tsdown`**：不要混用旧的 `tsc && node wrap-client.js` 双脚本；tsdown 双入口配置在 `tsdown.config.ts`。
5. **类型小坑**：内联样式对象里数值要写字符串，如 `margin: '0'`、`fontWeight: '600'`，否则 `Partial<CSSStyleDeclaration>` 报 `number not assignable to string`。
6. **sourcemap**：client 产物带 `.map`，打包发布时确认 `files` 字段或 tgz 包含需要的产物即可，map 不影响运行。

### 6.2 清单 / 补丁配置

7. **`cordis.patch.yml` 顶层必须是 YAML 数组**（`- insert:` 开头）；写成对象会报 `must be a top-level YAML array of loader patch entries`，插件条目残缺、前端包不执行。
8. **不要在 patch 里写 `clientEntry` / `inject` / `type` / `platform`**：这些属于 `package.json` 的 `dsh.client`；patch 只负责 bundle 层条目。
9. **`exports["./package.json"]` 必须存在**：缺失会被扫描器跳过，插件只进已安装列表、不下发前端包。
10. **profile 旧副本会导致“代码改了但界面没变”**：每次改完务必 `remove` → `add` → 重启宿主；浏览器还会按启动 `rev` 缓存 bundle。

### 6.3 运行时 / 服务注入（本版重点）

11. **本版本不要依赖设置页插槽**：`settings.section` / `settings.plugins.tab` 在不同版本声明情况不同，曾出现“apply 跑了但面板不渲染”。当前方案直接挂 `document.body` 悬浮按钮，绕开插槽差异。
12. **不要使用不存在的 `ctx.sidebar.addAction(...)`**：0.2.2-rc.5 没有这个 API；正确 DOM 挂载方式见 `src/client/index.ts`。
13. **读 `ctx.remote` 必须先在 `inject` 声明，否则抛 `cannot get property "remote" without inject`**：
    - Cordis 客户端表面对服务属性有守卫：没在 `inject` 列出对应键，即使写成 `ctx?.remote` / `ctx?.remote?.pluginMarket` 也会在属性解析时抛错，纤维进入 `mount failed`、按钮不渲染。
    - 本插件需要的键：`remote`、`remote.pluginMarket`（市场检索）、`remote.pluginManager`（安装）。二者缺一不可：只写 `remote` 仍可能在读子命名空间时被拒。
    - 反面风险：**也不要声明本版本未提供的服务键**（如 `slots`、`locale` 若实际未用）。一旦注入键在宿主不存在，纤维会一直等待该服务而**不激活 `apply`**，表现为“无任何 apply 日志、按钮不出现”。只声明真正用到的键。
    - `package.json` 的 `dsh.client.inject` 与表面 `export const inject` 是两层：前者列宿主 bundle id，后者列 Cordis 服务键；两者都要与官方参考包对齐。
14. **HMR / 重复挂载**：`apply` 入口用 `document.querySelector('[data-plugin-finder]')` 判重；纤维停用通过 `ctx.effect` 回收 DOM。
15. **剪贴板**：`navigator.clipboard` 在非安全上下文可能不可用，已 `try/catch` 兜底，不阻断按钮反馈。

### 6.4 数据 / 检索

16. **下载量 / 评分字段不硬编码 key id**：索引 `metadata.sortKeys` 的实际 id 与文案以运行时返回为准，用正则匹配。
17. **服务端 text 检索与前端模糊检索分工**：市场已连接且有关键词时，走宿主 `searchRemote`（`text` + `relevance`），前端不重复打分；直连索引 / 内置目录场景才用前端 `expandVariants` + `score`。
18. **内置目录是社区快照**：`EMBEDDED_CATALOG` 的下载量 / stars 来自索引 `sortKeys` 的历史快照，可能滞后；接上真实市场后以远端返回为准，不要把快照数值当作实时统计。
19. **条目数量以市场实际返回为准**：默认首屏 99、拉取上限 200；若真实市场条目本身不足 99，界面显示的就是真实条数，不会用兜底数据凑数。
20. **直连索引受浏览器 CORS 限制**：`fetchDirectIndexes` 在浏览器侧直连 `index.json`，若索引源未返回 CORS 头，该源会被 `allSettled` 记为失败并跳过（状态栏 `索引源 ok/total` 体现）；跨域场景应以宿主市场 RPC 为准，直连路径只是补充。

### 6.5 关于“安装按钮是不是要发布后才出现”

- **不是。** 官方插件页 / 卡片上的「安装」按钮由宿主的 plugin-manager 界面与 `remote.pluginManager` 服务提供，与**我们这个查找器插件是否上架市场无关**。
- 只要当前 profile 挂载了 plugin-manager 相关 bundle，本面板的「安装」就能走 `inspect → installBundle`；该服务缺失时按钮退化为复制命令。
- 我们自己的插件要出现在市场列表里，才需要走 7.3 的上架流程；那是“被别人搜到”的前提，不影响本机安装别的插件。

---

## 7. 打包、安装与发布

### 7.1 本地目录安装（开发态，当前使用方式）

见 5.3。`dsh plugin --profile web add .` 会按 `link:` 方式链接本地目录，改动后重新 build 即可被读取（必要时先 remove）。

### 7.2 打成 tgz（分发给他人 / 离线安装）

```powershell
cd C:\plugin-finder
pnpm build
npm pack
# scoped 包产出 chixiaoming-dsh-plugin-finder-1.0.0.tgz
dsh plugin --profile web add .\chixiaoming-dsh-plugin-finder-1.0.0.tgz
```

注意：

- `package.json` 的 `files` 已列 `lib/index.js`、`lib/client.js`、`cordis.patch.yml`；发布前确认 `lib/` 已是最新构建产物。
- tgz 内不要夹带 `node_modules`、`*.map`（可选）、调试用的 `full_dump.txt` / `list.txt` 等临时文件。

### 7.3 分发与上架

完整打包、四种安装 spec（registry / git / tarball / path）、npm 发布、index.json 收录字段与自检清单见 **[PUBLISH.md](./PUBLISH.md)**。要点：

- 安装 spec：`name[@range]`、`github:owner/repo`、`git+https://…#commit`、`https://host/owner/repo(.git)(#commit)`、`.tgz/.tar.gz`（本地绝对路径或 http）、本地绝对目录路径。
- 上架市场：把插件条目写进某份 `format:1` 的 `index.json`（`plugins[]` + `versions[].source` 为 npm 或 git），托管到 http/https，再把索引地址加入 profile。
- 上架前自检：`exports` 完整、patch 为合法数组、`lib/client.js` 已产出、`inject` 键与本版本服务对齐、Console 无报错、兜底路径可降级。

---

## 8. 待接线的集成点（当前未完成）

1. **安装脚本放行（approvedBuilds）**：若宿主对含 install script 的包要求逐次放行，`installBundle` 需在结果回传后补 `approvedBuilds: [...]` 重试；当前流程未实现该二次确认。
2. **真实下载量 / 评分展示**：目前从索引 `sortKeys` 取值；若条目没有对应键，卡片该字段为 0 / 空，需按市场返回结构再补展示。
3. **分页上限**：`FETCH_CAP=200`（宿主浏览）、`DIRECT_PER_SOURCE=300`（直连单源）、面板 `DEFAULT_LIMIT=99` 首屏 + 加载更多；如需全量滚动可改为 IntersectionObserver 无限加载。
4. **安装状态回读**：安装成功后可订阅 `plugin-manager/changed` 事件刷新“已安装 / 可更新”标记（官方 market 插件用 `ctx.remote.$on(...)` 监听）。
5. **索引源管理**：空索引时已自动播种 `DEFAULT_INDEX_URLS`；面板不提供手动添加入口，增减源走 DSH「发现」页。可补：回显已配置地址列表、删除源、按源展示加载错误、允许用户在面板切换启用哪些内置默认源。
6. **词典扩充**：`TRANSLATIONS` 按领域持续补词。

---

## 9. 给新对话的速览要点（30 秒）

- 这是个 **DSH Web 客户端插件**，纯 DOM 悬浮面板，无 React 依赖，双入口 tsdown 构建。
- 核心文件：`src/client/index.ts`（全部 UI + 检索 + 市场/管理 RPC）；`src/index.ts`（空宿主半）。
- 服务：`export const inject = ['remote', 'remote.pluginMarket', 'remote.pluginManager']`；市场 `listIndexes()` + `search(...)`；安装 `inspect(spec)` + `installBundle(spec, {enabled, requestId})`；失败回退内置目录 `EMBEDDED_CATALOG`。
- 检索：市场场景走宿主 `relevance`；直连 / 兜底场景变体展开（含中英词典）+ 字段加权打分；首屏 99 + 加载更多；四种排序；九宫格 / 列表 / 小图标三种布局；头部控件吸顶、不透明白底覆盖到弹窗最顶边；中 / EN 双语。
- 构建：`pnpm install && pnpm build`，必须产出 `lib/client.js`；`remove` → `add .` → 重启 3080。
- 最容易踩的坑：patch 必须是 YAML 数组、`exports["./package.json"]` 不能少、私有包不能进 devDependencies、profile 要清旧副本、别用不存在的 sidebar API、**读 remote 必须在 inject 声明对应键**。
- 排障先看 Console 有无 `finder floating button mounted`；若报 `cannot get property "remote" without inject`，先核对 6.3 第 13 条。
