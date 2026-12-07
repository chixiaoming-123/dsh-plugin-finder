// 构建时脚本：合并两个已验证社区索引，生成内置静态目录 src/client/catalog.ts
// 运行：node scripts/gen-catalog.mjs
import { writeFileSync, readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const PROJECT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCES = [
  'https://dshopen.org/index.json',
  'https://dpharness.com/market/index.json'
]
const LOCAL = ['/tmp/open.json', '/tmp/dh.json']
const CAP = 300

async function fetchJson(i) {
  const url = SOURCES[i]
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) })
    if (!res.ok) throw new Error(String(res.status))
    return await res.json()
  } catch (e) {
    if (existsSync(LOCAL[i])) return JSON.parse(readFileSync(LOCAL[i], 'utf8'))
    throw e
  }
}

const loc = (v) => (v == null ? {} : typeof v === 'string' ? { en: v, zh: v } : v)
const trim = (s, n) => String(s || '').replace(/\s+/g, ' ').trim().replace(/^★\s*[\d,]+\s*[│|·]\s*/, '').slice(0, n)

const merged = new Map()
for (const j of await Promise.all(SOURCES.map((_, i) => fetchJson(i)))) {
  for (const p of j.plugins || []) {
    if (!p?.name) continue
    const t = loc(p.title)
    const d = loc(p.description)
    const sk = p.metadata?.sortKeys || {}
    const ver = p.versions?.[0]
    const record = {
      name: p.name,
      titleZh: trim(t.zh || t['zh-CN'] || t.en, 40),
      titleEn: trim(t.en || t.zh, 40),
      descZh: trim(d.zh || d['zh-CN'] || d.en, 90),
      descEn: trim(d.en || d.zh, 90),
      keywords: (p.metadata?.keywords || []).slice(0, 8).map(String),
      stars: Number(sk['github-stars'] ?? sk.stars ?? 0) || 0,
      downloads: Number(sk.downloads ?? 0) || 0,
      publishedAt: Number(ver?.publishTimestamp ?? sk.updated ?? 0) || 0,
      version: ver?.version || '',
      repo: p.repository?.url || p.homepage || '',
      homepage: p.homepage || '',
      category: p.metadata?.category || '',
      spec: ver ? `${p.name}@${ver.version}` : p.name
    }
    const prev = merged.get(p.name)
    if (!prev) { merged.set(p.name, record); continue }
    // 合并：字段更全的优先
    merged.set(p.name, {
      ...prev,
      titleZh: prev.titleZh || record.titleZh,
      titleEn: prev.titleEn || record.titleEn,
      descZh: prev.descZh || record.descZh,
      descEn: prev.descEn || record.descEn,
      stars: Math.max(prev.stars, record.stars),
      downloads: Math.max(prev.downloads, record.downloads),
      publishedAt: Math.max(prev.publishedAt, record.publishedAt),
      version: prev.version || record.version,
      repo: prev.repo || record.repo,
      homepage: prev.homepage || record.homepage,
      category: prev.category || record.category,
      keywords: [...new Set([...prev.keywords, ...record.keywords])].slice(0, 8),
      spec: prev.spec || record.spec
    })
  }
}

const all = [...merged.values()]
all.sort((a, b) => (b.stars + b.downloads) - (a.stars + a.downloads))
const top = all.slice(0, CAP)

const lines = []
lines.push('// 自动生成：内置静态插件目录快照（' + new Date().toISOString().slice(0, 10) + '）')
lines.push('// 来源：https://dshopen.org/index.json 与 https://dpharness.com/market/index.json 合并去重，按 stars+downloads 取前 ' + CAP + '。')
lines.push('// 完整实时清单由远端索引在已连接市场时提供；本目录仅作离线浏览/兜底。')
lines.push('export interface CatalogEntry {')
lines.push('  name: string')
lines.push('  titleZh: string; titleEn: string')
lines.push('  descZh: string; descEn: string')
lines.push('  keywords: string[]')
lines.push('  stars: number; downloads: number; publishedAt: number')
lines.push('  version: string; repo: string; homepage: string; category: string; spec: string')
lines.push('}')
lines.push('')
lines.push('export const EMBEDDED_CATALOG: CatalogEntry[] = ' + JSON.stringify(top, null, 2))
lines.push('')

writeFileSync(`${PROJECT}/src/client/catalog.ts`, lines.join('\n'), 'utf8')
console.log('merged', all.length, 'embedded', top.length, 'bytes', lines.join('\n').length)
