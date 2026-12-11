import { useState } from 'react'
import { theme } from '../data/books'
import {
  bookAuthor,
  bookTitle,
  countryLabel,
  genreLabel,
  msg,
  yearLabelI18n,
} from '../i18n.js'
import manifest from '../data/covers-manifest.json'

const HAVE = new Set(manifest)

// 优先使用从 Open Library 抓取的真实封面；缺失或加载失败时回退到设计封面
export default function BookCover({ book, size = 'md', lang = 'zh' }) {
  const [failed, setFailed] = useState(false)
  const t = theme(book.genre)
  const cls = `cover cover-${size}`
  const title = bookTitle(lang, book)
  const nobelTip = msg(lang, 'nobelTitle', book.nobel)

  if (HAVE.has(book.slug) && !failed) {
    return (
      <div className={`${cls} cover-photo`}>
        <img
          src={`./covers/${book.slug}.jpg`}
          alt={title}
          loading="lazy"
          onError={() => setFailed(true)}
        />
        {book.nobel && (
          <span className="cover-badge" title={nobelTip}>
            🏅
          </span>
        )}
      </div>
    )
  }

  return (
    <div
      className={cls}
      style={{ background: `linear-gradient(150deg, ${t.from}, ${t.to})`, color: t.ink }}
    >
      <span className="cover-spine" />
      <div className="cover-top">
        <span className="cover-genre">{genreLabel(lang, book.genre)}</span>
        {book.nobel && (
          <span className="cover-nobel" title={nobelTip}>
            🏅
          </span>
        )}
      </div>
      <div className="cover-title">{title}</div>
      <div className="cover-rule" />
      <div className="cover-foot">
        <span className="cover-author">{bookAuthor(lang, book)}</span>
        <span className="cover-year">
          {yearLabelI18n(lang, book.year)} · {countryLabel(lang, book.country)}
        </span>
      </div>
    </div>
  )
}
