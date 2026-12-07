# dsh-plugin-finder

插件查找器：右下角悬浮蓝色按钮，点击弹出查找面板。三条数据源自动合并去重——宿主市场 RPC、浏览器直连多个社区 `index.json`（并行拉取、单源失败不影响其余）、内置静态目录；输入关键词实时检索，首屏 99 条 + 加载更多，可按相关性 / 下载量 / 评分 / 时间排序；支持九宫格 / 纵向列表切换、中 / 英双语；一键安装（`pluginManager.inspect` → `installBundle`；管理服务缺失时复制安装命令兜底）。

> 完整架构、RPC 契约、已验证社区索引源、索引格式、踩坑清单见 **[HANDOFF.md](./HANDOFF.md)**；打包、安装 spec、npm 发布与市场收录见 **[PUBLISH.md](./PUBLISH.md)**。

## 功能

- 多索引并行：`Promise.allSettled` 直连 dshopen / dpharness / dsh.so 等 `index.json`，按包名合并去重，状态栏显示 `索引源 ok/total`。
- 实时检索：市场可用时调 `pluginMarket.search(url, { text, sort:'relevance' })`；不可用时前端词典互译 + 本地打分，250ms 防抖。
- 三种布局：九宫格卡片 / 纵向列表（一行一插件，含标签、简介、元信息、仓库链接、安装按钮）/ 小图标紧凑卡片（约九宫格一半尺寸，隐藏简介）。
- 中英双语：头部「中 / EN」切换，标题与简介按语言展示。
- 分页：首屏 99 条，底部「加载更多」每次追加 99 条。
- 四种排序：相关性 / 下载量 / 评分 / 时间。
- 内置静态目录：合并两个社区索引 Top 300 快照，两条远端路径都失败时离线兜底。
- 市场不可用时状态栏显示具体失败原因（实验包未启用 / 服务未挂载 / 未配置索引源 / 远程错误）。
- 前提①：宿主需启用实验性「自定义插件市场」bundle（插件 → 实验性插件 → 更多）；未启用时市场接口返回 HTTP 404，面板仍可通过直连索引与内置目录展示清单。
- 前提②：启用后若 profile 没有索引源，插件会自动写入内置的两条社区索引（`https://dshopen.org/index.json`、`https://dpharness.com/market/index.json`）；播种失败时可在 DSH「发现」页手动添加 index.json 地址。
- 注意：浏览器直连索引受 CORS 限制，未返回跨域头的源会被自动跳过；跨域场景以宿主市场 RPC 为准。

## 目录

```
src/index.ts             宿主半（空 apply）
src/client/index.ts      浏览器半：市场 RPC + 检索排序 + 弹窗面板（纯 DOM）
src/client/catalog.ts    内置静态目录快照（自动生成）
cordis.patch.yml         bundle 层 insert 条目
tsdown.config.ts         双入口构建（lib ESM + client CJS 闭包）
```

## 构建与安装（Windows）

```powershell
cd C:\plugin-finder
pnpm install
pnpm build
Test-Path C:\plugin-finder\lib\client.js   # 必须 True

dsh plugin --profile web remove @chixiaoming/dsh-plugin-finder
dsh plugin --profile web add .
netstat -ano | findstr ":3080" | ForEach-Object { $p = ($_ -split '\s+')[-1]; if ($p -match '^\d+$') { taskkill /F /PID $p 2>&1 | Out-Null } }
Start-Sleep -Milliseconds 800
dsh web
```

## 验证

Console 先出现 `[dsh-plugin-finder] apply: entered`，再出现 `[dsh-plugin-finder] client apply: finder floating button mounted`；若出现 `[dsh-plugin-finder] mount failed`，按堆栈排查。
打开面板：首屏 99 条，状态栏显示总数与索引源成功数；输入 `PPT`、`插件`、`dsh`、`awesome`、`思维导图` 触发检索；切换九宫格 / 列表 / 小图标、中 / EN、四种排序验证；底部「加载更多」追加；点安装走 `inspect → installBundle`，未接管理服务时复制命令。头部控件吸顶、不透出。无索引源时插件自动播种内置社区索引；若播种失败，可在 DSH「发现」页添加 index.json 地址。

## 打包分发

```powershell
pnpm build
npm pack
# scoped 包打包产物名为 chixiaoming-dsh-plugin-finder-1.0.0.tgz
dsh plugin --profile web add .\chixiaoming-dsh-plugin-finder-1.0.0.tgz
```

完整安装 spec（registry / git / tarball / 本地目录）、npm 发布与市场收录步骤见 **[PUBLISH.md](./PUBLISH.md)**。
