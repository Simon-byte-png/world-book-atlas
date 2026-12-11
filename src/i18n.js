import { createContext, useContext } from 'react'
import { cn } from './data/books.js'

export const LANG_KEY = 'wba-lang'

export const GENRE_EN = {
  小说: 'Fiction',
  诗歌: 'Poetry',
  戏剧: 'Drama',
  散文: 'Essay',
  科幻: 'Sci-Fi / Fantasy',
  儿童: "Children's",
  哲学: 'Philosophy',
  纪实: 'Nonfiction',
}

export const ERA_EN = {
  古典: 'Classical',
  近代: 'Early Modern',
  现代: 'Modern',
  当代: 'Contemporary',
}

const dict = {
  zh: {
    siteTitle: '环球书榜',
    siteSub: 'World Book Atlas · 转动地球，检索世界好书',
    docTitle: '环球书榜 · World Book Atlas',
    searchPlaceholder: '搜索书名、作者或国家…',
    viewMap: '🌐 地球',
    viewTimeline: '📜 时间线',
    viewRanking: '🏆 总榜',
    langToggleAria: '切换语言',
    langZh: '中文',
    langEn: 'EN',
    searchResults: (q, n) => `搜索「${q}」· ${n} 个结果`,
    noResults: '没有找到匹配的书，换个关键词试试。',
    rankingTitle: '全球好书总榜',
    timelineTitle: '好书编年 · 一部横跨三千年的阅读史诗',
    timelineSub: '自公元前的荷马史诗，到当代的诺奖新作，沿时间之河顺流而下。',
    eraRange: (from, to, n) => `${from} — ${to} · ${n} 部`,
    legendLess: '收录较少',
    legendMore: '收录较多',
    legendTip: '拖动旋转地球 · 滚轮缩放 · 点击有色国家看书单',
    sideSub: (en, n) => `${en} · 收录 ${n} 本`,
    back: '返回',
    sidePlaceholderTitle: '转动地球，检索世界',
    sidePlaceholderBody:
      '拖动旋转、滚轮缩放。颜色越亮，收录的好书越多，点击即可转到该国并查看经典书单。',
    top6: '全球 Top 6 抢先看',
    score: '综合',
    douban: '豆瓣',
    nobel: '诺奖',
    scoreTitle: '综合评分',
    doubanTitle: '豆瓣评分（整理值）',
    nobelTitle: (y) => `诺贝尔文学奖 ${y}`,
    rankGlobal: (n) => `全球第 ${n} 名`,
    author: '作者',
    country: '国家',
    year: '年代',
    genre: '体裁',
    close: '关闭',
    nobelBanner: (y) => `🏅 作者获诺贝尔文学奖（${y} 年）`,
    zoomIn: '放大',
    zoomOut: '缩小',
    ttBooks: (n) => `${n} 本好书 · 点击查看`,
    ttEmpty: '暂无收录',
    bce: (n) => `公元前 ${n}`,
  },
  en: {
    siteTitle: 'World Book Atlas',
    siteSub: 'Spin the globe · discover classic books worldwide',
    docTitle: 'World Book Atlas',
    searchPlaceholder: 'Search title, author, or country…',
    viewMap: '🌐 Globe',
    viewTimeline: '📜 Timeline',
    viewRanking: '🏆 Ranking',
    langToggleAria: 'Switch language',
    langZh: '中文',
    langEn: 'EN',
    searchResults: (q, n) => `Search “${q}” · ${n} result${n === 1 ? '' : 's'}`,
    noResults: 'No matches. Try another keyword.',
    rankingTitle: 'Global Ranking',
    timelineTitle: 'A Reading Epic Across Three Millennia',
    timelineSub:
      'From Homeric epics before the Common Era to contemporary Nobel laureates — follow the river of time.',
    eraRange: (from, to, n) => `${from} — ${to} · ${n} title${n === 1 ? '' : 's'}`,
    legendLess: 'Fewer titles',
    legendMore: 'More titles',
    legendTip: 'Drag to spin · scroll to zoom · click a tinted country',
    sideSub: (en, n) => `${en} · ${n} title${n === 1 ? '' : 's'}`,
    back: 'Back',
    sidePlaceholderTitle: 'Spin the globe, find the world',
    sidePlaceholderBody:
      'Drag to rotate, scroll to zoom. Brighter countries hold more classics — click to open their reading list.',
    top6: 'Global Top 6',
    score: 'Score',
    douban: 'Douban',
    nobel: 'Nobel',
    scoreTitle: 'Composite score',
    doubanTitle: 'Douban score (curated snapshot)',
    nobelTitle: (y) => `Nobel Prize in Literature ${y}`,
    rankGlobal: (n) => `Global #${n}`,
    author: 'Author',
    country: 'Country',
    year: 'Year',
    genre: 'Genre',
    close: 'Close',
    nobelBanner: (y) => `🏅 Nobel Prize in Literature (${y})`,
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    ttBooks: (n) => `${n} title${n === 1 ? '' : 's'} · click to open`,
    ttEmpty: 'No titles yet',
    bce: (n) => `${n} BCE`,
  },
}

export function detectLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved === 'en' || saved === 'zh') return saved
  } catch {
    /* ignore */
  }
  const nav = String(
    (typeof navigator !== 'undefined' && (navigator.language || navigator.languages?.[0])) || 'en',
  ).toLowerCase()
  return nav.startsWith('zh') ? 'zh' : 'en'
}

export function storeLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang)
  } catch {
    /* ignore */
  }
}

export function genreLabel(lang, genre) {
  if (lang === 'en') return GENRE_EN[genre] || genre
  return genre
}

export function eraLabel(lang, era) {
  if (lang === 'en') return ERA_EN[era] || era
  return era
}

export function countryLabel(lang, country) {
  if (lang === 'en') return country
  return cn(country)
}

export function yearLabelI18n(lang, year) {
  if (year < 0) {
    const n = -year
    return lang === 'en' ? dict.en.bce(n) : dict.zh.bce(n)
  }
  return String(year)
}

export function bookTitle(lang, book) {
  if (lang === 'en') return book.en || book.original || book.title
  return book.title
}

export function bookAuthor(lang, book) {
  if (lang === 'en') return book.enAuthor || book.author
  return book.author
}

/** Subtitle under the main title: prefer original when it differs from the displayed title. */
export function bookSubtitle(lang, book) {
  const main = bookTitle(lang, book)
  if (book.original && book.original !== main) return book.original
  if (lang === 'en' && book.title && book.title !== main) return book.title
  return null
}

/**
 * Blurbs in data are Chinese-only. In EN mode show structured metadata instead of
 * machine-translating (avoids factual errors).
 */
export function bookBlurb(lang, book) {
  if (lang !== 'en') return book.blurb
  if (book.blurbEn) return book.blurbEn
  const parts = [
    book.original && book.original !== book.en ? `Original: ${book.original}` : null,
    yearLabelI18n('en', book.year),
    book.country,
    genreLabel('en', book.genre),
  ].filter(Boolean)
  return parts.join(' · ')
}

export function msg(lang, key, ...args) {
  const pack = dict[lang] || dict.en
  const v = pack[key]
  if (typeof v === 'function') return v(...args)
  return v ?? key
}

export const LangContext = createContext({
  lang: 'zh',
  setLang: () => {},
  t: (key, ...args) => msg('zh', key, ...args),
})

export function useLang() {
  return useContext(LangContext)
}
