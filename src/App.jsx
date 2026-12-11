import { useEffect, useMemo, useState } from 'react'
import WorldMap from './components/WorldMap.jsx'
import BookCover from './components/BookCover.jsx'
import { books, byCountry, maxCount, ERAS, cn } from './data/books.js'
import {
  LangContext,
  bookAuthor,
  bookBlurb,
  bookSubtitle,
  bookTitle,
  countryLabel,
  detectLang,
  eraLabel,
  genreLabel,
  msg,
  storeLang,
  yearLabelI18n,
} from './i18n.js'

function Scores({ book, t }) {
  return (
    <div className="scores">
      <span className="sc sc-score" title={t('scoreTitle')}>
        {t('score')} {book.score}
      </span>
      <span className="sc sc-douban" title={t('doubanTitle')}>
        {t('douban')} {book.douban}
      </span>
      {book.nobel && (
        <span className="sc sc-nobel" title={t('nobelTitle', book.nobel)}>
          🏅 {t('nobel')} {book.nobel}
        </span>
      )}
    </div>
  )
}

function BookCard({ book, onOpen, showCountry = true, lang, t }) {
  const title = bookTitle(lang, book)
  const subtitle = bookSubtitle(lang, book)
  return (
    <article className="book-card" onClick={() => onOpen(book)}>
      <div className="card-cover">
        <BookCover book={book} size="sm" lang={lang} />
        <span className="rank-tag">#{book.rank}</span>
      </div>
      <div className="book-main">
        <h3 className="book-title">{title}</h3>
        {subtitle && <p className="book-original">{subtitle}</p>}
        <p className="book-meta">
          {bookAuthor(lang, book)}
          {showCountry && <> · {countryLabel(lang, book.country)}</>} ·{' '}
          {yearLabelI18n(lang, book.year)} ·{' '}
          <span className="tag">{genreLabel(lang, book.genre)}</span>
        </p>
        <p className="book-blurb">{bookBlurb(lang, book)}</p>
        <Scores book={book} t={t} />
      </div>
    </article>
  )
}

function BookModal({ book, onClose, lang, t }) {
  if (!book) return null
  const title = bookTitle(lang, book)
  const subtitle = bookSubtitle(lang, book)
  return (
    <div className="modal-mask" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label={t('close')} title={t('close')}>
          ×
        </button>
        <div className="modal-body">
          <div className="modal-cover">
            <BookCover book={book} size="lg" lang={lang} />
          </div>
          <div className="modal-info">
            <div className="modal-rank">{t('rankGlobal', book.rank)}</div>
            <h2 className="modal-title">{title}</h2>
            {subtitle && <p className="modal-original">{subtitle}</p>}
            <div className="modal-facts">
              <div>
                <span className="fk">{t('author')}</span>
                <span className="fv">{bookAuthor(lang, book)}</span>
              </div>
              <div>
                <span className="fk">{t('country')}</span>
                <span className="fv">{countryLabel(lang, book.country)}</span>
              </div>
              <div>
                <span className="fk">{t('year')}</span>
                <span className="fv">{yearLabelI18n(lang, book.year)}</span>
              </div>
              <div>
                <span className="fk">{t('genre')}</span>
                <span className="fv">{genreLabel(lang, book.genre)}</span>
              </div>
              <div>
                <span className="fk">{t('scoreTitle')}</span>
                <span className="fv gold">{book.score}</span>
              </div>
              <div>
                <span className="fk">{t('doubanTitle')}</span>
                <span className="fv gold">{book.douban}</span>
              </div>
            </div>
            {book.nobel && <div className="modal-nobel">{t('nobelBanner', book.nobel)}</div>}
            <p className="modal-blurb">{bookBlurb(lang, book)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Timeline({ list, onOpen, lang, t }) {
  const sorted = useMemo(() => list.slice().sort((a, b) => a.year - b.year), [list])
  const groups = ERAS.map((era) => ({
    era,
    items: sorted.filter((b) => b.era === era),
  })).filter((g) => g.items.length)

  return (
    <div className="timeline">
      <div className="tl-intro">
        <h2 className="section-title">{t('timelineTitle')}</h2>
        <p className="tl-sub">{t('timelineSub')}</p>
      </div>
      {groups.map((g) => (
        <section key={g.era} className="tl-era">
          <div className="tl-era-head">
            <span className="tl-era-name">{eraLabel(lang, g.era)}</span>
            <span className="tl-era-range">
              {t(
                'eraRange',
                yearLabelI18n(lang, g.items[0].year),
                yearLabelI18n(lang, g.items[g.items.length - 1].year),
                g.items.length,
              )}
            </span>
          </div>
          <div className="tl-line">
            {g.items.map((b) => (
              <div key={b.id} className="tl-item" onClick={() => onOpen(b)}>
                <span className="tl-year">{yearLabelI18n(lang, b.year)}</span>
                <span className="tl-dot" />
                <div className="tl-cover">
                  <BookCover book={b} size="sm" lang={lang} />
                </div>
                <div className="tl-meta">
                  <h4>
                    {bookTitle(lang, b)}
                    {b.nobel && <span className="tl-medal">🏅</span>}
                  </h4>
                  <p>
                    {bookAuthor(lang, b)} · {countryLabel(lang, b.country)} ·{' '}
                    <span className="tag">{genreLabel(lang, b.genre)}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function LangToggle({ lang, setLang, t }) {
  return (
    <div className="lang-toggle" role="group" aria-label={t('langToggleAria')}>
      <button
        type="button"
        className={lang === 'en' ? 'on' : ''}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
      >
        {t('langEn')}
      </button>
      <button
        type="button"
        className={lang === 'zh' ? 'on' : ''}
        onClick={() => setLang('zh')}
        aria-pressed={lang === 'zh'}
      >
        {t('langZh')}
      </button>
    </div>
  )
}

export default function App() {
  const [lang, setLangState] = useState(detectLang)
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [view, setView] = useState('map') // map | timeline | ranking
  const [openBook, setOpenBook] = useState(null)

  const setLang = (next) => {
    setLangState(next)
    storeLang(next)
  }

  const t = (key, ...args) => msg(lang, key, ...args)

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = msg(lang, 'docTitle')
  }, [lang])

  const q = query.trim().toLowerCase()
  const byScore = (a, b) => b.score - a.score

  const searchResults = useMemo(() => {
    if (!q) return []
    return books
      .filter((b) => {
        const hay = [
          b.title,
          b.original,
          b.en,
          b.author,
          b.enAuthor,
          b.country,
          cn(b.country),
        ]
          .filter(Boolean)
          .join('\0')
          .toLowerCase()
        return hay.includes(q)
      })
      .sort(byScore)
  }, [q])

  const selectedInfo = selected ? byCountry[selected] : null
  const selectedBooks = selectedInfo ? selectedInfo.books : []
  const searching = q.length > 0

  const switchView = (v) => {
    setView(v)
    setQuery('')
  }

  const langCtx = { lang, setLang, t }

  return (
    <LangContext.Provider value={langCtx}>
      <div className="app">
        <header className="topbar">
          <div className="brand">
            <span className="logo">◍</span>
            <div>
              <h1>{t('siteTitle')}</h1>
              <p className="sub">{t('siteSub')}</p>
            </div>
          </div>

          <div className="search-box">
            <span className="search-ico">🔍</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
            />
            {query && (
              <button className="clear" onClick={() => setQuery('')}>
                ×
              </button>
            )}
          </div>

          <div className="topbar-actions">
            <div className="view-toggle">
              <button
                className={view === 'map' && !searching ? 'on' : ''}
                onClick={() => switchView('map')}
              >
                {t('viewMap')}
              </button>
              <button
                className={view === 'timeline' && !searching ? 'on' : ''}
                onClick={() => switchView('timeline')}
              >
                {t('viewTimeline')}
              </button>
              <button
                className={view === 'ranking' && !searching ? 'on' : ''}
                onClick={() => switchView('ranking')}
              >
                {t('viewRanking')}
              </button>
            </div>
            <LangToggle lang={lang} setLang={setLang} t={t} />
          </div>
        </header>

        <main className="stage">
          {searching ? (
            <section className="results">
              <h2 className="section-title">{t('searchResults', query, searchResults.length)}</h2>
              <div className="grid">
                {searchResults.map((b) => (
                  <BookCard key={b.id} book={b} onOpen={setOpenBook} lang={lang} t={t} />
                ))}
                {!searchResults.length && <p className="empty-hint">{t('noResults')}</p>}
              </div>
            </section>
          ) : view === 'ranking' ? (
            <section className="results">
              <h2 className="section-title">{t('rankingTitle')}</h2>
              <div className="grid">
                {books.map((b) => (
                  <BookCard key={b.id} book={b} onOpen={setOpenBook} lang={lang} t={t} />
                ))}
              </div>
            </section>
          ) : view === 'timeline' ? (
            <section className="results">
              <Timeline list={books} onOpen={setOpenBook} lang={lang} t={t} />
            </section>
          ) : (
            <div className="map-stage">
              <div className="map-col">
                <WorldMap
                  byCountry={byCountry}
                  maxCount={maxCount}
                  selected={selected}
                  onSelect={setSelected}
                  lang={lang}
                  t={t}
                />
                <div className="legend">
                  <span>{t('legendLess')}</span>
                  <span className="bar" />
                  <span>{t('legendMore')}</span>
                  <span className="legend-tip">{t('legendTip')}</span>
                </div>
              </div>

              <aside className="side">
                {selectedInfo ? (
                  <>
                    <div className="side-head">
                      <div>
                        <h2>{countryLabel(lang, selected)}</h2>
                        <p className="side-sub">{t('sideSub', selected, selectedInfo.count)}</p>
                      </div>
                      <button className="deselect" onClick={() => setSelected(null)}>
                        {t('back')}
                      </button>
                    </div>
                    <div className="side-list">
                      {selectedBooks.map((b) => (
                        <BookCard
                          key={b.id}
                          book={b}
                          onOpen={setOpenBook}
                          showCountry={false}
                          lang={lang}
                          t={t}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="side-placeholder">
                    <div className="ph-ico">🌐</div>
                    <h2>{t('sidePlaceholderTitle')}</h2>
                    <p>{t('sidePlaceholderBody')}</p>
                    <div className="ph-top">
                      <h3>{t('top6')}</h3>
                      {books.slice(0, 6).map((b) => (
                        <div key={b.id} className="ph-row" onClick={() => setOpenBook(b)}>
                          <span className="ph-rank">#{b.rank}</span>
                          <span className="ph-title">{bookTitle(lang, b)}</span>
                          <span className="ph-country">{countryLabel(lang, b.country)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          )}
        </main>

        <BookModal book={openBook} onClose={() => setOpenBook(null)} lang={lang} t={t} />
      </div>
    </LangContext.Provider>
  )
}
