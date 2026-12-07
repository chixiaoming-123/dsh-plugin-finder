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

import { EMBEDDED_CATALOG, type CatalogEntry } from './catalog'

type SortMode = 'downloads' | 'rating' | 'time' | 'relevance'
type Lang = 'zh' | 'en'
type Layout = 'grid' | 'list' | 'mini'
type Source = 'loading' | 'market' | 'direct' | 'fallback'
type MarketAttempt = { ok: true; list: Normalized[] } | { ok: false; err: any }

const DEFAULT_LIMIT = 99
const PAGE_SIZE = 50
const FETCH_CAP = 200
const DIRECT_PER_SOURCE = 300
const FETCH_TIMEOUT_MS = 10000

/**
 * 浏览器直连的社区索引源（format:1 index.json）。
 * 与宿主市场互不依赖；某条失败不影响其余源，失败原因计入状态栏。
 */
const DIRECT_INDEX_URLS = [
  'https://dshopen.org/index.json',
  'https://dpharness.com/market/index.json',
  'https://cdn.dsh.so/market/index.json'
]

/** 宿主未配置索引时自动播种的默认源（走 setIndexes 持久化到 profile）。 */
const DEFAULT_INDEX_URLS = [
  'https://dshopen.org/index.json',
  'https://dpharness.com/market/index.json'
]

/** Cordis 纤维需要的服务键；未声明就读 ctx.remote 会被守卫拒绝。 */
export const inject = [
  'remote',
  'remote.pluginMarket',
  'remote.pluginManager'
]

interface Normalized {
  name: string
  titleZh: string
  titleEn: string
  descZh: string
  descEn: string
  icon?: string
  author?: string
  version?: string
  publishedAt: number
  downloads: number
  rating: number
  stars: number
  keywords: string[]
  spec: string
  repo?: string
  homepage?: string
  category?: string
}

interface SourceStats {
  ok: number
  fail: number
  total: number
  failedLabels: string[]
}

// ---------------------------------------------------------------------------
// 中英文案
// ---------------------------------------------------------------------------

const I18N: Record<Lang, Record<string, string>> = {
  zh: {
    title: '🔍 插件查找器',
    placeholder: '输入关键词，例如 PPT、插件、plugin、dsh、awesome、思维导图',
    install: '安装',
    checking: '检查中…',
    installing: '安装中…',
    copied: '已复制命令',
    retry: '重试',
    installed: '已安装',
    empty: '没有找到匹配的插件，换个关键词试试。',
    grid: '九宫格',
    list: '列表',
    mini: '小图标',
    sortDownloads: '按下载量',
    sortRating: '按评分',
    sortTime: '按时间',
    sortRelevance: '按相关性',
    stars: '★',
    downloads: '下载',
    repo: '仓库',
    updated: '更新于',
    searching: '正在检索「{q}」…',
    found: '检索到 {n} 个，共匹配 {m} 个，按服务端相关性排序',
    total: '共 {n} 个，按当前选项排序',
    loading: '正在加载插件目录…',
    sources: '索引源 {ok}/{total} 成功',
    loadMore: '加载更多（剩余 {n} 个）',
    fallbackReason: '未连接插件市场：{r} · 展示内置目录 {n} 个',
    fallback: '未连接插件市场，展示内置目录 · 命中 {n} 个',
    offline: '离线内置目录',
    copyHint: '未连接插件管理服务，已复制安装命令到剪贴板',
    installedHint: '安装完成，重启或刷新后在插件列表启用',
    verifyFail: '插件校验未通过'
  },
  en: {
    title: '🔍 Plugin Finder',
    placeholder: 'Search plugins, e.g. ppt, plugin, dsh, awesome, mindmap',
    install: 'Install',
    checking: 'Checking…',
    installing: 'Installing…',
    copied: 'Copied',
    retry: 'Retry',
    installed: 'Installed',
    empty: 'No matching plugin. Try another keyword.',
    grid: 'Grid',
    list: 'List',
    mini: 'Mini',
    sortDownloads: 'Downloads',
    sortRating: 'Rating',
    sortTime: 'Updated',
    sortRelevance: 'Relevance',
    stars: '★',
    downloads: 'Downloads',
    repo: 'Repo',
    updated: 'Updated',
    searching: 'Searching “{q}”…',
    found: '{n} result(s), {m} matched in total, sorted by relevance',
    total: '{n} plugin(s), sorted by current option',
    loading: 'Loading plugin catalog…',
    sources: '{ok}/{total} indexes loaded',
    loadMore: 'Load more ({n} left)',
    fallbackReason: 'Market unavailable: {r} · showing embedded catalog ({n})',
    fallback: 'Market unavailable, embedded catalog · {n} matched',
    offline: 'Embedded catalog',
    copyHint: 'Plugin manager unavailable; install command copied to clipboard',
    installedHint: 'Installed. Restart or reload to enable it in the plugin list',
    verifyFail: 'Plugin verification failed'
  }
}

// ---------------------------------------------------------------------------
// 中英互译词典（兜底本地检索使用；市场检索由宿主完成）
// ---------------------------------------------------------------------------

const TRANSLATIONS: Record<string, string[]> = {
  plugin: ['插件', '扩展', 'addon', 'extension'],
  插件: ['plugin', 'addon', 'extension', '扩展'],
  ppt: ['ppt', '幻灯片', '演示文稿', '幻灯', 'slides', 'powerpoint'],
  幻灯片: ['ppt', 'slides', '演示文稿'],
  演示文稿: ['ppt', 'slides'],
  excel: ['excel', '表格', 'spreadsheet', 'sheet', 'csv'],
  表格: ['excel', 'spreadsheet', 'sheet', 'csv'],
  mindmap: ['mindmap', 'mind map', 'mind-map', '脑图', '思维导图', 'outline'],
  思维导图: ['mindmap', 'mind map', '脑图', 'outline'],
  脑图: ['mindmap', 'mind map', '思维导图'],
  code: ['code', '代码', '编程', 'programming', 'dev', '开发'],
  代码: ['code', 'programming', '开发', 'dev'],
  search: ['search', '搜索', '联网', 'web'],
  搜索: ['search', 'web search', '联网'],
  doc: ['doc', 'pdf', 'document', '文档', 'markdown', '笔记'],
  文档: ['doc', 'pdf', 'document', 'markdown', '笔记'],
  pdf: ['pdf', '文档', 'document'],
  image: ['image', 'photo', 'picture', '图片', 'ocr'],
  图片: ['image', 'photo', 'picture', 'ocr'],
  video: ['video', '视频', 'clip'],
  视频: ['video', 'clip'],
  audio: ['audio', '音频', 'speech', 'transcript', '语音', '转写'],
  音频: ['audio', 'speech', '语音', '转写'],
  translate: ['translate', 'translation', '翻译', '多语言', 'i18n'],
  翻译: ['translate', 'translation', 'i18n', '多语言'],
  chart: ['chart', 'graph', '可视化', '图表', 'visualization'],
  图表: ['chart', 'graph', 'visualization', '可视化'],
  calendar: ['calendar', 'schedule', '日程', '提醒', '日历'],
  日历: ['calendar', 'schedule', '日程', '提醒']
}

function locPair(localized: any): { zh: string; en: string } {
  if (localized == null) return { zh: '', en: '' }
  if (typeof localized === 'string') return { zh: localized, en: localized }
  return {
    zh: localized.zh ?? localized['zh-CN'] ?? '',
    en: localized.en ?? ''
  }
}

function pick(zh: string, en: string, lang: Lang): string {
  return lang === 'en' ? (en || zh) : (zh || en)
}

function resolveText(localized: any): string {
  const { zh, en } = locPair(localized)
  const lang = (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en'
  return lang === 'zh' ? (zh || en) : (en || zh)
}

function presentedVersion(entry: any): any {
  const versions = entry?.versions ?? []
  return versions.find((v: any) => v.version === entry.defaultVersion) ?? versions[0]
}

function catalogToNormalized(c: CatalogEntry): Normalized {
  return {
    name: c.name,
    titleZh: c.titleZh,
    titleEn: c.titleEn,
    descZh: c.descZh,
    descEn: c.descEn,
    author: '',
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
  }
}

/** 从 labels 解析形如 `downloads-1k` / `downloads-10k` / `downloads-100k` 的量级。 */
function downloadsFromLabels(labels: any): number {
  if (!Array.isArray(labels)) return 0
  for (const l of labels) {
    const m = String(l).match(/downloads?-?([\d.]+)(k|m)?/i)
    if (m) {
      let n = Number(m[1])
      if (m[2] === 'k' || m[2] === 'K') n *= 1000
      else if (m[2] === 'm' || m[2] === 'M') n *= 1_000_000
      return n
    }
  }
  return 0
}

/** 通用条目归一化；keys 用于宿主市场 sortKeys 映射，直连索引可省略。 */
function normalizeEntry(entry: any, keys?: { downloads: string | null; rating: string | null }): Normalized {
  const v = presentedVersion(entry)
  const meta = entry?.metadata ?? {}
  const sk = meta.sortKeys ?? {}
  const num = (x: any): number => { const n = Number(x); return Number.isFinite(n) ? n : 0 }
  const sortVal = (key: string | null | undefined): number =>
    key && sk[key] != null ? num(sk[key]) : 0
  const tp = locPair(entry.title)
  const dp = locPair(entry.description)
  const stars = num(sk['github-stars'] ?? sk.stars ?? 0)
  const labelDownloads = downloadsFromLabels(entry.labels)
  const downloads = keys?.downloads
    ? sortVal(keys.downloads)
    : (num(sk.downloads ?? sk.downloadCount ?? sk.installs ?? sk.installCount) ||
      labelDownloads ||
      num(sk.recommended ?? 0))
  const rating = keys?.rating
    ? sortVal(keys.rating)
    : num(sk.rating ?? sk.score ?? sk.popularity)
  const publishedAt = v?.publishTimestamp ?? entry?.publishTimestamp ?? num(sk.updated ?? meta.publishedAt ?? meta.updatedAt)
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
  }
}

/** 合并两条同名条目：取数值更高者，空缺字段互补。 */
function prefer(a: Normalized, b: Normalized): Normalized {
  const rank = (x: Normalized): number => x.downloads + x.stars * 10
  const hi = rank(b) > rank(a) ? b : a
  const lo = hi === b ? a : b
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
    keywords: [...new Set([...hi.keywords, ...lo.keywords])],
    version: hi.version || lo.version,
    publishedAt: Math.max(hi.publishedAt, lo.publishedAt),
    downloads: Math.max(hi.downloads, lo.downloads),
    stars: Math.max(hi.stars, lo.stars),
    rating: Math.max(hi.rating, lo.rating),
    spec: hi.spec || lo.spec
  }
}

/** 多组清单按包名合并去重。 */
function mergeDedupe(...groups: Normalized[][]): Normalized[] {
  const map = new Map<string, Normalized>()
  for (const group of groups) {
    for (const item of group) {
      if (!item?.name) continue
      const prev = map.get(item.name)
      map.set(item.name, prev ? prefer(prev, item) : item)
    }
  }
  return [...map.values()]
}

/** 浏览器直连单个 index.json，并行调用、单源失败不影响其余。 */
async function fetchDirectIndex(url: string): Promise<{ list: Normalized[]; ok: boolean; reason?: string }> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetch(url, { signal: controller.signal, credentials: 'omit' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json = await res.json()
    const plugins: any[] = Array.isArray(json) ? json : (json.plugins ?? [])
    const list = plugins.slice(0, DIRECT_PER_SOURCE).map((p) => normalizeEntry(p))
    return { list, ok: true }
  } catch (err: any) {
    const reason = err?.name === 'AbortError' ? 'timeout' : (err?.message || String(err))
    return { list: [], ok: false, reason }
  } finally {
    clearTimeout(timer)
  }
}

/** 并行拉取全部直连索引，合并去重并统计各源成败。 */
async function fetchDirectIndexes(urls: string[]): Promise<{ list: Normalized[]; stats: SourceStats }> {
  const settled = await Promise.allSettled(urls.map((url) => fetchDirectIndex(url)))
  const groups: Normalized[][] = []
  const stats: SourceStats = { ok: 0, fail: 0, total: urls.length, failedLabels: [] }
  settled.forEach((s, i) => {
    if (s.status === 'fulfilled' && s.value.ok) {
      stats.ok += 1
      groups.push(s.value.list)
    } else {
      stats.fail += 1
      const reason = s.status === 'fulfilled' ? s.value.reason : 'rejected'
      stats.failedLabels.push(`${urls[i]} (${reason})`)
    }
  })
  return { list: mergeDedupe(...groups), stats }
}

/** 把查询拆成词条，并展开中英互译变体（去重、去空、小写）。 */
function expandVariants(raw: string): string[] {
  const tokens = raw.toLowerCase().trim().split(/[\s,，、/;；:：|]+/).filter(Boolean)
  const out = new Set<string>()
  for (const token of tokens) {
    out.add(token)
    for (const [key, values] of Object.entries(TRANSLATIONS)) {
      if (token === key || token.includes(key) || values.some((w) => token.includes(w))) {
        out.add(key)
        for (const w of values) out.add(w)
      }
    }
  }
  return [...out].filter(Boolean)
}

function score(item: Normalized, variants: string[]): number {
  if (variants.length === 0) return 0
  const hay = [item.titleZh, item.titleEn, item.name, item.descZh, item.descEn, ...item.keywords]
    .map((s) => String(s || '').toLowerCase())
  let s = 0
  for (const v of variants) {
    if (!v) continue
    if (hay[0] === v) s += 120
    else if (hay[0].startsWith(v)) s += 90
    else if (hay[0].includes(v)) s += 60
    if (hay[2] === v) s += 100
    else if (hay[2].startsWith(v)) s += 80
    else if (hay[2].includes(v)) s += 45
    if (hay.slice(5).some((k) => k === v)) s += 55
    else if (hay.slice(5).some((k) => k.includes(v))) s += 30
    if (hay[1].includes(v)) s += 20
    if (hay[3].includes(v)) s += 22
    if (hay[4].includes(v)) s += 22
  }
  return s
}

function pickKey(decl: any, re: RegExp): string | null {
  for (const id of Object.keys(decl ?? {})) {
    if (re.test(id) || re.test(resolveText(decl[id]?.title))) return id
  }
  return null
}

function formatDate(ts: number): string {
  if (!ts) return ''
  return new Date(ts * 1000).toLocaleDateString()
}

function rid(): string {
  try {
    return crypto.randomUUID()
  } catch {
    return `finder-${Date.now()}-${Math.random().toString(36).slice(2)}`
  }
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  style?: Partial<CSSStyleDeclaration>,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  if (style) Object.assign(node.style, style)
  if (text != null) node.textContent = text
  return node
}

export function apply(ctx: any): void {
  console.log('[dsh-plugin-finder] apply: entered')
  if (document.querySelector('[data-plugin-finder]')) return

  const mount = (): void => {
    try {
      mountPanel(ctx)
    } catch (err) {
      console.error('[dsh-plugin-finder] mount failed', err)
    }
  }

  if (document.body) mount()
  else document.addEventListener('DOMContentLoaded', mount)
}

function mountPanel(ctx: any): void {
  const remote = ctx?.remote
  const market = remote?.pluginMarket
  const manager = remote?.pluginManager

  const state: {
    source: Source
    combined: Normalized[]
    remote: Normalized[]
    metadata: any
    keys: { downloads: string | null; rating: string | null }
    query: string
    sort: SortMode
    reason: string
    indexUrls: string[]
    searching: boolean
    loading: boolean
    totalMatches: number
    stats: SourceStats
    visibleCount: number
    seq: number
    lang: Lang
    layout: Layout
  } = {
    source: 'loading',
    combined: [],
    remote: [],
    metadata: { sortKeys: {} },
    keys: { downloads: null, rating: null },
    query: '',
    sort: 'downloads',
    reason: '',
    indexUrls: [],
    searching: false,
    loading: true,
    totalMatches: 0,
    stats: { ok: 0, fail: 0, total: DIRECT_INDEX_URLS.length, failedLabels: [] },
    visibleCount: DEFAULT_LIMIT,
    seq: 0,
    lang: (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
    layout: 'grid'
  }

  const t = (key: string, vars?: Record<string, string | number>): string => {
    let s = I18N[state.lang][key] || key
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v))
    return s
  }

  // ---------- 浮动按钮 ----------
  const btn = el('button', {
    position: 'fixed', bottom: '24px', right: '24px', zIndex: '9999',
    padding: '10px 16px', borderRadius: '999px', border: 'none',
    background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: '14px',
    boxShadow: '0 4px 14px rgba(37,99,235,.35)'
  }, '🔍 插件 Finder')
  btn.dataset.pluginFinder = ''
  document.body.appendChild(btn)

  // ---------- 弹窗 ----------
  const overlay = el('div', {
    position: 'fixed', inset: '0', background: 'rgba(0,0,0,.5)', zIndex: '9998',
    display: 'none', alignItems: 'center', justifyContent: 'center'
  })
  const dialog = el('div', {
    width: 'min(820px, calc(100vw - 32px))', maxHeight: '80vh', overflow: 'auto',
    background: '#fff', borderRadius: '14px', padding: '0', boxSizing: 'border-box'
  })
  overlay.appendChild(dialog)
  document.body.appendChild(overlay)

  // 吸顶头部容器：搜索框 / 排序 / 布局切换不随列表滚动；不透明白底覆盖到弹窗最顶边
  const panelHead = el('div', {
    position: 'sticky', top: '0', zIndex: '30', background: '#fff',
    padding: '20px 20px 12px', boxSizing: 'border-box',
    boxShadow: '0 1px 0 #eee'
  })
  dialog.appendChild(panelHead)

  // 头部：标题 + 语言切换 + 关闭
  const header = el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '8px' })
  const titleEl = el('h3', { margin: '0', fontSize: '18px' }, t('title'))
  const headerRight = el('div', { display: 'flex', alignItems: 'center', gap: '8px' })
  const langBox = el('div', { display: 'flex', gap: '4px' })
  const langButtons: Record<Lang, HTMLButtonElement> = {} as any
  for (const l of ['zh', 'en'] as Lang[]) {
    const b = el('button', {
      padding: '5px 10px', borderRadius: '8px', border: '1px solid #1677ff',
      cursor: 'pointer', fontSize: '12px', background: '#fff', color: '#1677ff'
    }, l === 'zh' ? '中' : 'EN')
    b.addEventListener('click', () => {
      state.lang = l
      refreshLangButtons()
      renderGrid()
    })
    langBox.appendChild(b)
    langButtons[l] = b
  }
  const closeBtn = el('button', {
    border: 'none', background: 'transparent', fontSize: '20px', cursor: 'pointer', color: '#888'
  }, '×')
  headerRight.appendChild(langBox)
  headerRight.appendChild(closeBtn)
  header.appendChild(titleEl)
  header.appendChild(headerRight)
  panelHead.appendChild(header)

  // 搜索行：输入框居中，醒目蓝色边框
  const searchRow = el('div', { display: 'flex', justifyContent: 'center', marginBottom: '10px' })
  const input = el('input', {
    width: 'min(520px, 100%)', padding: '10px 14px', borderRadius: '10px',
    border: '2px solid #1677ff', boxSizing: 'border-box', fontSize: '14px', outline: 'none'
  })
  input.placeholder = t('placeholder')
  input.addEventListener('focus', () => {
    input.style.borderColor = '#2563eb'
    input.style.boxShadow = '0 0 0 3px rgba(37,99,235,.15)'
  })
  input.addEventListener('blur', () => {
    input.style.borderColor = '#1677ff'
    input.style.boxShadow = 'none'
  })
  searchRow.appendChild(input)
  panelHead.appendChild(searchRow)

  // 控制行：四个排序按钮 + 布局切换（与搜索框分两行）
  const controlsRow = el('div', { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' })

  const sortBox = el('div', { display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' })
  const SORT_OPTS: Array<{ id: SortMode; key: string }> = [
    { id: 'relevance', key: 'sortRelevance' },
    { id: 'downloads', key: 'sortDownloads' },
    { id: 'rating', key: 'sortRating' },
    { id: 'time', key: 'sortTime' }
  ]
  const sortButtons: Record<SortMode, HTMLButtonElement> = {} as any
  for (const opt of SORT_OPTS) {
    const b = el('button', {
      padding: '7px 12px', borderRadius: '8px', border: '1px solid #1677ff',
      cursor: 'pointer', fontSize: '13px', background: '#fff', color: '#1677ff'
    }, t(opt.key))
    b.addEventListener('click', () => {
      state.sort = opt.id
      state.visibleCount = DEFAULT_LIMIT
      refreshSortButtons()
      renderGrid()
    })
    sortBox.appendChild(b)
    sortButtons[opt.id] = b
  }
  controlsRow.appendChild(sortBox)

  const layoutBox = el('div', { display: 'flex', gap: '6px' })
  const layoutButtons: Record<Layout, HTMLButtonElement> = {} as any
  const LAYOUT_OPTS: Array<{ id: Layout; key: string }> = [
    { id: 'grid', key: 'grid' },
    { id: 'list', key: 'list' },
    { id: 'mini', key: 'mini' }
  ]
  for (const opt of LAYOUT_OPTS) {
    const b = el('button', {
      padding: '7px 12px', borderRadius: '8px', border: '1px solid #888',
      cursor: 'pointer', fontSize: '13px', background: '#fff', color: '#555'
    }, t(opt.key))
    b.addEventListener('click', () => {
      state.layout = opt.id
      refreshLayoutButtons()
      renderGrid()
    })
    layoutBox.appendChild(b)
    layoutButtons[opt.id] = b
  }
  controlsRow.appendChild(layoutBox)
  panelHead.appendChild(controlsRow)

  const status = el('div', { color: '#888', fontSize: '12px', marginBottom: '12px', textAlign: 'center' })
  panelHead.appendChild(status)

  const list = el('div', { display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative', zIndex: '1', padding: '0 20px 20px' })
  dialog.appendChild(list)

  function refreshLangButtons(): void {
    for (const l of ['zh', 'en'] as Lang[]) {
      const b = langButtons[l]
      const active = state.lang === l
      b.style.background = active ? '#1677ff' : '#fff'
      b.style.color = active ? '#fff' : '#1677ff'
    }
    titleEl.textContent = t('title')
    input.placeholder = t('placeholder')
    for (const opt of SORT_OPTS) sortButtons[opt.id].textContent = t(opt.key)
    layoutButtons.grid.textContent = t('grid')
    layoutButtons.list.textContent = t('list')
    layoutButtons.mini.textContent = t('mini')
  }

  function refreshSortButtons(): void {
    for (const opt of SORT_OPTS) {
      const b = sortButtons[opt.id]
      const active = state.sort === opt.id
      b.style.background = active ? '#1677ff' : '#fff'
      b.style.color = active ? '#fff' : '#1677ff'
    }
  }

  function refreshLayoutButtons(): void {
    for (const lay of ['grid', 'list', 'mini'] as Layout[]) {
      const b = layoutButtons[lay]
      const active = state.layout === lay
      b.style.background = active ? '#555' : '#fff'
      b.style.color = active ? '#fff' : '#555'
    }
  }

  /** 本地打分排序；返回按当前排序规则排好的清单。 */
  function compareMetric(a: Normalized, b: Normalized): number {
    switch (state.sort) {
      case 'rating':
        return (b.rating || b.stars) - (a.rating || a.stars)
      case 'time':
        return b.publishedAt - a.publishedAt
      case 'relevance':
        return (b.downloads + b.stars * 10) - (a.downloads + a.stars * 10)
      case 'downloads':
      default:
        return b.downloads - a.downloads
    }
  }

  function applySortAndFilter(base: Normalized[]): Normalized[] {
    const variants = expandVariants(state.query)
    const hasQuery = variants.length > 0
    // 市场匹配以远端为准，不再本地二次过滤；直连/兜底目录本地过滤。
    const useLocalFilter = state.source !== 'market'
    const keepRelevanceOrder = state.source === 'market' && hasQuery

    let list = [...base]
    if (hasQuery && useLocalFilter) {
      list = list.filter((item) => score(item, variants) > 0)
    }

    if (state.sort === 'relevance') {
      // 市场远端已按服务端相关性排序，保持原顺序；其余场景按本地得分 / 指标排。
      if (!keepRelevanceOrder) {
        if (hasQuery && useLocalFilter) list.sort((a, b) => score(b, variants) - score(a, variants))
        else list.sort(compareMetric)
      }
    } else {
      list.sort(compareMetric)
    }
    return list
  }

  function normalizedList(): Normalized[] {
    const base: Normalized[] =
      state.source === 'market' && state.query.trim() && state.remote.length > 0
        ? state.remote
        : state.source === 'fallback'
          ? EMBEDDED_CATALOG.map(catalogToNormalized)
          : state.combined
    return applySortAndFilter(base)
  }

  /** 调用宿主 pluginMarket.search 做实时相关性检索（跨全部已配置索引源）。 */
  async function searchRemote(text: string): Promise<void> {
    if (!market || state.indexUrls.length === 0) return
    const mySeq = ++state.seq
    state.searching = true
    state.reason = ''
    renderGrid()
    try {
      const out: any[] = []
      let total = 0
      let metadata: any = { sortKeys: {} }
      for (const url of state.indexUrls) {
        const res = await market.search(url, {
          text, sort: { kind: 'relevance' }, offset: 0, limit: DEFAULT_LIMIT
        })
        if (!res?.ok) throw Object.assign(new Error(answerMessage(res)), { code: 'search-error' })
        out.push(...(res.value?.entries ?? []))
        total += Number(res.value?.total ?? 0)
        metadata = res.value?.metadata ?? metadata
      }
      if (mySeq !== state.seq) return
      const remoteNormalized = out.map((entry) => normalizeEntry(entry, state.keys))
      state.remote = mergeDedupe(remoteNormalized, state.combined)
      state.totalMatches = total
      state.metadata = metadata
      state.keys.downloads = pickKey(metadata.sortKeys, /download|install|downloads|安装|下载/i)
      state.keys.rating = pickKey(metadata.sortKeys, /rating|star|score|评分|星/i)
    } catch (err: any) {
      if (mySeq !== state.seq) return
      const { code, message } = classifyError(err)
      state.remote = []
      state.totalMatches = 0
      state.reason = reasonText(code, message)
    } finally {
      if (mySeq === state.seq) {
        state.searching = false
        renderGrid()
      }
    }
  }

  /** 真正安装：先 inspect 校验，再 installBundle；管理服务缺失时复制命令兜底。 */
  async function doInstall(item: Normalized, installBtn: HTMLButtonElement): Promise<void> {
    const setBtn = (text: string, tone: 'idle' | 'busy' | 'ok' | 'warn'): void => {
      installBtn.textContent = text
      installBtn.disabled = tone === 'busy'
      const styles: Record<string, [string, string]> = {
        idle: ['#1677ff', '#fff'],
        busy: ['#e6f4ff', '#1677ff'],
        ok: ['#f6ffed', '#52c41a'],
        warn: ['#fff2f0', '#ff4d4f']
      }
      const [bg, fg] = styles[tone]
      installBtn.style.background = bg
      installBtn.style.color = fg
    }

    if (!manager) {
      try {
        await navigator.clipboard.writeText(`dsh plugin --profile web add ${item.spec}`)
      } catch { /* 剪贴板不可用时静默忽略 */ }
      setBtn(t('copied'), 'busy')
      installBtn.title = t('copyHint')
      setTimeout(() => setBtn(t('install'), 'idle'), 1500)
      return
    }

    setBtn(t('checking'), 'busy')
    installBtn.title = ''
    try {
      const inspected = await manager.inspect(item.spec, undefined)
      if (inspected && inspected.ok === false) {
        throw new Error(inspected.error?.message || t('verifyFail'))
      }
      setBtn(t('installing'), 'busy')
      const result = await manager.installBundle(item.spec, { enabled: false, requestId: rid() })
      if (result && result.ok) {
        setBtn(t('installed'), 'ok')
        installBtn.title = t('installedHint')
        return
      }
      throw new Error(result?.error?.message || 'install failed')
    } catch (err: any) {
      const msg = err?.message || String(err)
      setBtn(t('retry'), 'warn')
      installBtn.title = msg
      console.warn('[dsh-plugin-finder] install failed', item.spec, err)
    }
  }

  function avatarNode(item: Normalized, size: number): HTMLElement {
    const wrap = el('div', { fontSize: `${size}px`, lineHeight: '1', flex: '0 0 auto' })
    let src: string | undefined = item.icon
    if (src && !/^https?:|^data:/.test(src)) {
      // 相对路径图标：尝试按仓库 / 主页 / 当前源解析；解析失败则回退 emoji，不把路径文本显示出来。
      try {
        const base = item.homepage || item.repo || (typeof location !== 'undefined' ? location.origin : '')
        src = base ? new URL(src, base).href : undefined
      } catch {
        src = undefined
      }
    }
    if (src && /^https?:|^data:/.test(src)) {
      const img = document.createElement('img')
      img.src = src
      img.width = size
      img.height = size
      img.alt = ''
      img.referrerPolicy = 'no-referrer'
      img.onerror = () => { wrap.textContent = '📦' }
      wrap.appendChild(img)
    } else {
      wrap.textContent = '📦'
    }
    return wrap
  }

  function metaLine(item: Normalized): string {
    const parts: string[] = []
    if (item.version) parts.push(`v${item.version}`)
    if (item.stars) parts.push(`${t('stars')}${item.stars}`)
    if (item.downloads) parts.push(`${t('downloads')} ${item.downloads}`)
    if (item.publishedAt) parts.push(`${t('updated')} ${formatDate(item.publishedAt)}`)
    if (item.author) parts.push(item.author)
    return parts.join(' · ')
  }

  function installButton(item: Normalized): HTMLButtonElement {
    const b = el('button', {
      padding: '6px 14px', borderRadius: '8px', border: '1px solid #1677ff',
      background: '#1677ff', color: '#fff', fontSize: '12px', cursor: 'pointer', flex: '0 0 auto'
    }, t('install'))
    b.addEventListener('click', (e) => {
      e.stopPropagation()
      void doInstall(item, b)
    })
    return b
  }

  function renderCard(item: Normalized): HTMLLIElement {
    const card = el('li', {
      border: '1px solid #e5e5e5', borderRadius: '12px', padding: '16px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
      gap: '8px', background: '#fff', cursor: 'pointer', listStyle: 'none', transition: 'border-color .15s'
    })
    card.appendChild(avatarNode(item, 36))
    card.appendChild(el('div', { fontWeight: '600', fontSize: '14px' }, pick(item.titleZh, item.titleEn, state.lang)))
    const desc = el('div', { fontSize: '12px', color: '#555', minHeight: '32px', opacity: '0', transition: 'opacity .15s' }, pick(item.descZh, item.descEn, state.lang))
    card.appendChild(desc)
    card.appendChild(el('div', { fontSize: '11px', color: '#999' }, metaLine(item)))
    const installBtn = installButton(item)
    card.addEventListener('click', () => void doInstall(item, installBtn))
    card.addEventListener('mouseenter', () => { card.style.borderColor = '#1677ff'; desc.style.opacity = '1' })
    card.addEventListener('mouseleave', () => { card.style.borderColor = '#e5e5e5'; desc.style.opacity = '0' })
    card.title = pick(item.descZh, item.descEn, state.lang)
    card.appendChild(installBtn)
    return card
  }

  /** 小图标紧凑卡片：整体约为九宫格的 50% 尺寸，隐藏简介、缩小图标与按钮。 */
  function renderMiniCard(item: Normalized): HTMLLIElement {
    const card = el('li', {
      border: '1px solid #e5e5e5', borderRadius: '8px', padding: '8px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
      gap: '5px', background: '#fff', cursor: 'pointer', listStyle: 'none', transition: 'border-color .15s'
    })
    card.appendChild(avatarNode(item, 18))
    const title = el('div', {
      fontWeight: '600', fontSize: '12px', maxWidth: '100%', overflow: 'hidden',
      whiteSpace: 'nowrap', textOverflow: 'ellipsis'
    }, pick(item.titleZh, item.titleEn, state.lang))
    card.appendChild(title)
    card.appendChild(el('div', { fontSize: '10px', color: '#999', maxWidth: '100%', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }, metaLine(item)))
    const miniBtn = el('button', {
      padding: '4px 10px', borderRadius: '6px', border: '1px solid #1677ff',
      background: '#1677ff', color: '#fff', fontSize: '11px', cursor: 'pointer'
    }, t('install'))
    miniBtn.addEventListener('click', (e) => { e.stopPropagation(); void doInstall(item, miniBtn) })
    card.addEventListener('click', () => void doInstall(item, miniBtn))
    card.addEventListener('mouseenter', () => { card.style.borderColor = '#1677ff' })
    card.addEventListener('mouseleave', () => { card.style.borderColor = '#e5e5e5' })
    card.title = pick(item.descZh, item.descEn, state.lang)
    card.appendChild(miniBtn)
    return card
  }

  function renderRow(item: Normalized): HTMLLIElement {
    const row = el('li', {
      border: '1px solid #e5e5e5', borderRadius: '12px', padding: '14px 16px',
      display: 'flex', gap: '14px', background: '#fff', listStyle: 'none', transition: 'border-color .15s'
    })
    row.appendChild(avatarNode(item, 40))

    const middle = el('div', { flex: '1', minWidth: '0' })
    const titleRow = el('div', { display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' })
    titleRow.appendChild(el('div', { fontWeight: '600', fontSize: '15px' }, pick(item.titleZh, item.titleEn, state.lang)))
    titleRow.appendChild(el('div', { fontSize: '12px', color: '#999' }, item.name))
    middle.appendChild(titleRow)

    if (item.category || item.keywords.length) {
      const tags = el('div', { display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '4px' })
      if (item.category) tags.appendChild(el('span', { fontSize: '11px', color: '#1677ff', background: '#e6f4ff', borderRadius: '6px', padding: '2px 8px' }, item.category))
      for (const k of item.keywords.slice(0, 4)) {
        tags.appendChild(el('span', { fontSize: '11px', color: '#666', background: '#f2f3f5', borderRadius: '6px', padding: '2px 8px' }, k))
      }
      middle.appendChild(tags)
    }

    middle.appendChild(el('div', { fontSize: '13px', color: '#555', marginTop: '6px' }, pick(item.descZh, item.descEn, state.lang)))
    middle.appendChild(el('div', { fontSize: '11px', color: '#999', marginTop: '6px' }, metaLine(item)))

    if (item.repo) {
      const link = el('a', { fontSize: '11px', color: '#1677ff', marginTop: '4px', display: 'inline-block' }, t('repo'))
      link.href = item.repo
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.addEventListener('click', (e) => e.stopPropagation())
      middle.appendChild(link)
    }

    const right = el('div', { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: '8px' })
    const installBtn = installButton(item)
    right.appendChild(installBtn)
    row.appendChild(middle)
    row.appendChild(right)
    row.addEventListener('mouseenter', () => { row.style.borderColor = '#1677ff' })
    row.addEventListener('mouseleave', () => { row.style.borderColor = '#e5e5e5' })
    return row
  }

  function renderGrid(): void {
    list.innerHTML = ''
    const all = normalizedList()
    const items = all.slice(0, state.visibleCount)
    const kw = state.query.trim()

    if (state.loading) {
      status.textContent = t('loading')
    } else if (state.source === 'fallback') {
      status.textContent = state.reason
        ? t('fallbackReason', { r: state.reason, n: all.length })
        : t('fallback', { n: all.length })
    } else if (state.searching) {
      status.textContent = t('searching', { q: kw })
    } else {
      const srcStat = state.stats.total > 0
        ? ` · ${t('sources', { ok: state.stats.ok, total: state.stats.total })}`
        : ''
      status.textContent = kw
        ? `${t('found', { n: items.length, m: state.totalMatches || all.length })}${srcStat}`
        : `${t('total', { n: all.length })}${srcStat}`
    }

    if (items.length === 0 && !state.loading && !state.searching) {
      list.appendChild(el('div', { color: '#888', padding: '24px', textAlign: 'center' }, t('empty')))
      return
    }

    if (state.layout === 'list') {
      list.style.display = 'flex'
      list.style.flexDirection = 'column'
      list.style.gap = '12px'
      for (const item of items) list.appendChild(renderRow(item))
    } else if (state.layout === 'mini') {
      list.style.display = 'grid'
      list.style.gridTemplateColumns = 'repeat(auto-fill, minmax(110px, 1fr))'
      list.style.gap = '8px'
      for (const item of items) list.appendChild(renderMiniCard(item))
    } else {
      list.style.display = 'grid'
      list.style.gridTemplateColumns = 'repeat(auto-fill, minmax(168px, 1fr))'
      list.style.gap = '12px'
      for (const item of items) list.appendChild(renderCard(item))
    }

    const remaining = all.length - items.length
    if (remaining > 0) {
      const more = el('button', {
        margin: '4px auto 0', padding: '8px 18px', borderRadius: '8px',
        border: '1px solid #1677ff', background: '#fff', color: '#1677ff',
        cursor: 'pointer', fontSize: '13px'
      }, t('loadMore', { n: remaining }))
      more.addEventListener('click', () => {
        state.visibleCount += DEFAULT_LIMIT
        renderGrid()
      })
      list.appendChild(more)
    }
  }

  // ---------- 远程数据 ----------

  function answerMessage(answer: any): string {
    return answer?.error?.message || answer?.error?.reason || 'unknown remote error'
  }

  /** 宿主市场拉取；成功返回归一化清单，失败抛带 code 的错误。 */
  async function fetchMarket(): Promise<Normalized[]> {
    if (!market) throw Object.assign(new Error('pluginMarket service unavailable'), { code: 'service-missing' })

    const indexes = await market.listIndexes()
    if (!indexes?.ok) throw Object.assign(new Error(answerMessage(indexes)), { code: 'rpc-error' })
    let listIdx: any[] = indexes.value ?? []
    if (listIdx.length === 0) {
      console.info('[dsh-plugin-finder] no index configured, seeding default community indexes')
      const seed = await market.setIndexes(DEFAULT_INDEX_URLS)
      if (!seed?.ok) throw Object.assign(new Error(answerMessage(seed) || 'seeding default indexes failed'), { code: 'empty-index' })
      const re = await market.listIndexes()
      if (!re?.ok) throw Object.assign(new Error(answerMessage(re)), { code: 'rpc-error' })
      listIdx = re.value ?? []
      if (listIdx.length === 0) throw Object.assign(new Error('no market indexes configured'), { code: 'empty-index' })
    }
    state.indexUrls = listIdx.map((i) => i?.url).filter(Boolean)

    const collected: any[] = []
    let metadata: any = { sortKeys: {} }
    for (const idx of listIdx) {
      if (!idx?.url) continue
      let offset = 0
      while (collected.length < FETCH_CAP) {
        const res = await market.search(idx.url, { sort: { kind: 'index' }, offset, limit: PAGE_SIZE })
        if (!res?.ok) throw Object.assign(new Error(answerMessage(res)), { code: 'search-error' })
        collected.push(...(res.value?.entries ?? []))
        metadata = res.value?.metadata ?? metadata
        if ((res.value?.entries ?? []).length < PAGE_SIZE) break
        offset += PAGE_SIZE
      }
      if (collected.length >= FETCH_CAP) break
    }

    state.metadata = metadata
    state.keys.downloads = pickKey(metadata.sortKeys, /download|install|downloads|安装|下载/i)
    state.keys.rating = pickKey(metadata.sortKeys, /rating|star|score|评分|星/i)
    return collected.map((entry) => normalizeEntry(entry, state.keys))
  }

  function classifyError(err: any): { code: string; message: string } {
    const message = err?.message || String(err)
    const code: string = err?.code || 'unknown'
    if (/HTTP 404|404\b/.test(message) || code === 'not-mounted') return { code: 'host-not-mounted', message }
    return { code, message }
  }

  function reasonText(code: string, msg: string): string {
    switch (code) {
      case 'service-missing':
        return state.lang === 'zh' ? '未挂载插件市场远程服务（宿主未启用市场 bundle，或 inject 服务未满足）' : 'Plugin market remote service not mounted'
      case 'host-not-mounted':
        return state.lang === 'zh'
          ? '宿主未启用「自定义插件市场」实验包：pluginMarket 服务未注册，接口 404'
          : 'Market experimental bundle not enabled: pluginMarket service not registered (404)'
      case 'rpc-error':
        return `Failed to read market index: ${msg}`
      case 'empty-index':
        return state.lang === 'zh' ? '自动写入默认索引源失败；当前仍无插件市场索引' : 'Failed to seed default indexes'
      case 'search-error':
        return `Failed to search market entries: ${msg}`
      default:
        return msg
    }
  }

  async function load(): Promise<void> {
    if (state.source !== 'loading') return
    state.loading = true
    renderGrid()

    // 并行：宿主市场 RPC + 浏览器直连多索引；互不阻塞。
    const marketAttempt: Promise<MarketAttempt> = market
      ? fetchMarket()
          .then((list) => ({ ok: true as const, list }))
          .catch((err) => ({ ok: false as const, err }))
      : Promise.resolve({ ok: false as const, err: Object.assign(new Error('no market'), { code: 'service-missing' }) })
    const [marketSettled, direct] = await Promise.all([marketAttempt, fetchDirectIndexes(DIRECT_INDEX_URLS)])

    state.stats = direct.stats
    const directList = direct.list

    let marketList: Normalized[] = []
    let marketErr: any = null
    if (marketSettled.ok) marketList = marketSettled.list
    else marketErr = (marketSettled as { ok: false; err: any }).err

    if (marketErr === null) {
      state.combined = mergeDedupe(marketList, directList)
      state.source = 'market'
      state.reason = ''
      state.loading = false
      if (state.query.trim()) void searchRemote(state.query)
    } else {
      if (directList.length > 0) {
        // 宿主市场不可用，但直连索引拿到了真实清单。
        state.combined = directList
        state.source = 'direct'
        const { code, message } = classifyError(marketErr)
        state.reason = reasonText(code, message)
        state.loading = false
      } else {
        // 两条远端路径都失败，回退内置快照。
        const { code, message } = classifyError(marketErr)
        state.combined = []
        state.source = 'fallback'
        state.reason = reasonText(code, message)
        state.loading = false
      }
    }
    state.visibleCount = DEFAULT_LIMIT
    renderGrid()
  }

  // ---------- 交互绑定 ----------

  let searchTimer: ReturnType<typeof setTimeout> | undefined
  input.addEventListener('input', () => {
    state.query = input.value
    state.visibleCount = DEFAULT_LIMIT
    const kw = state.query.trim()
    if (state.source !== 'market') { renderGrid(); return }
    if (!kw) {
      state.remote = []
      state.totalMatches = 0
      state.searching = false
      if (searchTimer) clearTimeout(searchTimer)
      renderGrid()
      return
    }
    renderGrid()
    if (searchTimer) clearTimeout(searchTimer)
    searchTimer = setTimeout(() => { void searchRemote(state.query) }, 250)
  })

  const toggle = (): void => {
    const open = overlay.style.display === 'flex'
    overlay.style.display = open ? 'none' : 'flex'
    if (!open) refreshLangButtons(), renderGrid()
  }
  btn.addEventListener('click', toggle)
  closeBtn.addEventListener('click', () => { overlay.style.display = 'none' })
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.style.display = 'none' })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') overlay.style.display = 'none' })

  refreshLangButtons()
  refreshSortButtons()
  refreshLayoutButtons()
  void load()
}
