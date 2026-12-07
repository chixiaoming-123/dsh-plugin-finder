# DSH 插件打包与发布说明（以 dsh-plugin-finder 为实例）

> 适用版本：DSH `0.2.x`（Web profile）。本文只写可落地的结构、命令与校验项；未在本版本验证的命令不臆造。

## 1. 插件是什么

一个 DSH 插件本质是一个 **npm 风格的包**，包含两部分：

- **宿主半（Node）**：`lib/index.js`，导出 `apply(ctx)`，把插件插入宿主 Loader 条目；纯界面插件可以是空 `apply`。
- **浏览器半（Web 闭包）**：`lib/client.js`，以 `window.__ModuleLoader__.load({ id, factory })` 握手格式打包，在浏览器侧挂载 UI / 调用远程服务。
- **组合包补丁**：`cordis.patch.yml`，声明要插入宿主的行（id / name / disabled）。

插件通过 `package.json` 的 `dsh` 字段声明客户端平台、依赖注入与补丁位置。

## 2. 目录结构（本插件实例）

```
plugin-finder/
├── package.json            # 清单：name/version/exports/files/dsh/engines
├── cordis.patch.yml        # 宿主行补丁（insert）
├── tsdown.config.ts        # 双入口构建：lib（Node ESM）+ client（浏览器 CJS 闭包）
├── tsconfig.json
├── src/
│   ├── index.ts            # 宿主半：export function apply() {}
│   └── client/
│       ├── index.ts        # 浏览器半：UI + 检索 + 市场/管理 RPC
│       └── catalog.ts      # 内置静态目录（自动生成）
└── lib/                    # 构建产物（发布必须包含）
    ├── index.js
    └── client.js
```

## 3. package.json 必备字段

```json
{
  "name": "scope/dsh-plugin-finder",
  "version": "1.0.0",
  "description": "一句话说明插件做什么（插件列表展示这句）",
  "main": "lib/index.js",
  "exports": {
    ".": "./lib/index.js",
    "./client": "./lib/client.js",
    "./package.json": "./package.json"
  },
  "files": ["lib/index.js", "lib/client.js", "cordis.patch.yml"],
  "dsh": {
    "bundle": { "patch": "./cordis.patch.yml" },
    "client": {
      "platform": "web",
      "inject": ["@deepseek-ai/dsh-api-remotes", "@deepseek-ai/dsh-client-ui-plugin-manager"]
    }
  },
  "engines": { "dsh": ">=0.2.1-rc.3 <0.3.0-0" }
}
```

字段说明：

| 字段 | 说明 |
|---|---|
| `name` | kebab-case，建议带 `scope/`；市场条目以此为唯一标识 |
| `version` | 严格 SemVer（`1.0.0`，不要 `1.0`）；市场按版本选最高兼容版本 |
| `exports` | 必须暴露 `.`（宿主半）、`./client`（浏览器半）、`./package.json` |
| `files` | 发布进 tgz 的文件；只列产物与补丁，不要列 `src`、`node_modules` |
| `dsh.bundle.patch` | 指向 `cordis.patch.yml` |
| `dsh.client.platform` | Web 插件固定 `"web"` |
| `dsh.client.inject` | 本插件客户端纤维依赖的官方 bundle 列表；用到的远程服务所在 bundle 必须列出 |
| `engines.dsh` | 兼容的 DSH 版本范围；市场据此计算兼容性，不兼容版本不会成为默认版本 |

## 4. cordis.patch.yml

```yaml
- insert:
  - id: "@chixiaoming/dsh-plugin-finder"
    name: "@chixiaoming/dsh-plugin-finder"
```

- 顶层是数组；每条 `insert` 下列出宿主行。
- `id` 与包名保持一致；需要默认关闭可加 `disabled: true`。
- **scope 名以 `@` 开头时必须给 `id` / `name` 加双引号**：YAML 把行首 `@` 当作保留指示符，未加引号会报 `found character '@' that cannot start any token`（常被误判成缩进错误）。
- YAML 不要用 Tab，缩进用两个空格；不要写注释外的中文标点。

## 5. 浏览器半产物格式（关键）

`lib/client.js` 必须是 Loader 闭包，首行 / 尾行形如：

```js
window.__ModuleLoader__.load({ id: "@chixiaoming/dsh-plugin-finder", factory: (require) => {
  var module = { exports: {} }; var exports = module.exports;
  // …打包产物…
  return module.exports;
} });
```

本项目由 `tsdown.config.ts` 的 `banner / footer / intro` 自动生成；**不要手写外部打包工具破坏这个握手**。客户端代码里声明的远程服务必须在 `inject` 里登记，否则 Cordis 守卫抛 `cannot get property "remote" without inject`。

## 6. 本地构建与测试

```powershell
cd C:\plugin-finder
pnpm install
pnpm build            # 产出 lib/index.js、lib/client.js
```

安装 / 卸载 / 查看：

```powershell
# 链接本地目录（开发态，改动后重新 build，必要时先 remove 再 add）
dsh plugin --profile web add .

# 卸载
dsh plugin --profile web remove @chixiaoming/dsh-plugin-finder

# 查看已安装组合包（以宿主版本实际子命令为准）
dsh plugin --profile web list
```

重启并硬刷新：

```powershell
Get-NetTCPConnection -LocalPort 3080 -State Listen -ErrorAction SilentlyContinue |
  ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
dsh web
```

### 发布前自检

- [ ] `pnpm build` 无报错，`lib/index.js`、`lib/client.js` 均已产出且为最新。
- [ ] 浏览器 Console 无 `mount failed`、无 `cannot get property ... without inject`。
- [ ] 面板能打开；市场不可用时能走兜底/内置目录，不白屏。
- [ ] 用到的远程命名空间都已在 `dsh.client.inject` 与 `inject` 数组声明。
- [ ] `inspect <spec>` 能读出名称/版本/描述，且判定为 bundle。
- [ ] `files` 未夹带 `node_modules`、`*.map`、临时转储文件。
- [ ] `engines.dsh` 范围与实测 DSH 版本一致。

## 7. 四种安装来源（install spec 形式）

`pluginManager.inspect` / `installBundle` 与 `dsh plugin add` 接受以下 spec：

| 类型 | 形式 | 示例 |
|---|---|---|
| registry（npm 仓库） | `name` 或 `name@range` | `@chixiaoming/dsh-plugin-finder@1.0.0` |
| git 简写 | `github:owner/repo`、`gitlab:…`、`gist:…` | `github:chixiaoming/dsh-plugin-finder` |
| git URL | `git+https://…`、`git@host:…`、`https://host/owner/repo(.git)(#commit)` | `git+https://github.com/chixiaoming/dsh-plugin-finder.git#a1b2c3d` |
| tarball | 本地绝对路径或 http URL，`.tgz` / `.tar.gz` | `C:\pkgs\chixiaoming-dsh-plugin-finder-1.0.0.tgz` |
| 本地目录 | 绝对路径（必须是绝对路径） | `C:\plugins\plugin-finder` |

> 子目录内的包：git 来源可追加 `&path:/<subdir>`；相对路径会被解析为调用方目录的相对路径。

## 8. 打成 tgz（分发 / 离线安装）

```powershell
pnpm build
npm pack
# scoped 包产出 chixiaoming-dsh-plugin-finder-1.0.0.tgz
dsh plugin --profile web add .\chixiaoming-dsh-plugin-finder-1.0.0.tgz
```

- `npm pack` 只打包 `files` 列出的内容；先确认 `lib/` 是最新产物。
- 不要把 `node_modules`、`*.map`、`full_dump.txt`、`list.txt` 等临时文件打进 tgz。

## 9. 发布到 npm 仓库

```powershell
npm login
npm publish --access public
```

发布后，他人通过 registry spec 安装：

```powershell
dsh plugin --profile web add @chixiaoming/dsh-plugin-finder@1.0.0
```

版本号遵循 SemVer；破坏性改动升 major，新功能升 minor，修复升 patch。

## 10. 上架到插件市场（index.json）

市场本身不内置清单，插件要被「发现」页检索到，需由某个索引文档（`index.json`，`format: 1`）收录。

### 10.1 索引条目结构

```json
{
  "format": 1,
  "title": { "zh": "我的插件库", "en": "My Market" },
  "plugins": [
    {
      "name": "@chixiaoming/dsh-plugin-finder",
      "title": { "zh": "插件查找器", "en": "Plugin Finder" },
      "description": { "zh": "实时检索市场插件，列表/九宫格/小图标切换，中英双语。", "en": "Search market plugins; list/grid/mini toggle, bilingual." },
      "icon": "https://origin/icon.svg",
      "author": "chixiaoming",
      "homepage": "https://github.com/chixiaoming/dsh-plugin-finder#readme",
      "repository": { "url": "https://github.com/chixiaoming/dsh-plugin-finder" },
      "metadata": {
        "category": "tools",
        "keywords": ["plugin", "finder", "搜索"],
        "sortKeys": { "downloads": 0, "stars": 0 }
      },
      "versions": [
        {
          "version": "1.0.0",
          "publishTimestamp": 1764662400,
          "source": { "type": "npm", "registry": "https://registry.npmjs.org/" },
          "engines": { "dsh": ">=0.2.1-rc.3 <0.3.0-0" }
        }
      ]
    }
  ]
}
```

### 10.2 version.source 两种形式

- npm：`{ "type": "npm", "registry": "https://registry.npmjs.org/" }`，安装目标为 `name@version`。
- git：`{ "type": "git", "url": "https://…", "commit": "<40 位 commit>", "path": "子目录（可选）" }`，安装目标为 `git+<url>.git#<commit>`。

### 10.3 收录步骤

1. 把 `index.json` 托管到可公开访问的 http/https 地址（静态站点 / CDN 均可）。
2. 在 DSH「发现」页添加该索引地址（走 `setIndexes`，持久化到 profile 设置）。
3. 索引地址必须是 `http/https`，不带账号密码、不带 `#` 片段。
4. 索引**没有签名**：清单只是市场声明，实际安装内容以已安装包的 manifest 为准；第三方索引存在供应链风险。

## 11. 常见踩坑

- **JSON / YAML 尾随逗号、中文标点**：profile `package.json`、索引 `index.json` 解析失败会导致 `dsh web` 直接起不来；改完先用 JSON 校验工具过一遍。
- **客户端闭包握手被破坏**：`lib/client.js` 缺少 `__ModuleLoader__.load` 包裹会挂载失败。
- **inject 缺服务键**：用到 `ctx.remote.xxx` 却没在 `inject` / `dsh.client.inject` 声明，守卫抛错。
- **版本不是 SemVer**：市场无法识别为兼容版本，可能不显示默认版本。
- **相对路径 / 本地 file 协议**：安装 spec 的本地路径必须绝对路径；索引 source 不接受 `file://`。
- **产物过期**：改完 `src` 必须重新 `pnpm build`，否则 tgz / 目录里是旧 `lib/`。
- **把 node_modules 打进包**：增大体积且易触发依赖脚本审批；`files` 只列产物。
