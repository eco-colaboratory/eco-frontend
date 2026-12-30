'use client'

/* Các mảnh giấy đã nén sẵn và nằm trong không gian 3D nên dùng <img> thay cho next/image. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { CHAM_BLOOM_CONTENT } from '@/lib/content/cham-bloom-landing'
import { cn } from '@/lib/utils'
import { TopupButton } from '../topup-button'
import { BookBackdrop, BookForeground } from './book-decor'
import { runBook } from './book-engine'
import { BOOK_PAGES, type Pop } from './book-pages'
import { BookVine } from './book-vine'
import { AboutDialog, RoadmapDialog, SponsorDialog } from './info-dialogs'
import './book.css'
import './decor.css'

const { contact, tiers } = CHAM_BLOOM_CONTENT
const LAST = BOOK_PAGES.length - 1

export function PopupBook() {
  const rootRef = useRef<HTMLElement>(null)
  const tabsRef = useRef<HTMLUListElement>(null)
  const bookRef = useRef<ReturnType<typeof runBook> | null>(null)
  const [page, setPage] = useState(0)
  const [tier, setTier] = useState<number | null>(null)

  useEffect(() => {
    if (!rootRef.current) return
    const book = runBook(rootRef.current, BOOK_PAGES.map((item) => item.ground), setPage)
    bookRef.current = book
    /* Mở thẳng link như /#sponsorship: mốc cuộn chỉ có sau khi trang dựng xong */
    const linked = BOOK_PAGES.findIndex((item) => `#${item.id}` === window.location.hash)
    if (linked >= 0) document.getElementById(BOOK_PAGES[linked].id)?.scrollIntoView({ behavior: 'instant' })
    return () => book.destroy()
  }, [])

  /* Trên điện thoại, dải tab cuộn ngang theo trang đang mở */
  useEffect(() => {
    const list = tabsRef.current
    const active = list?.children[page] as HTMLElement | undefined
    if (list && active) list.scrollTo({ left: active.offsetLeft - 120, behavior: 'smooth' })
  }, [page])

  const goTo = (index: number) => bookRef.current?.goTo(index)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      toast.success(`Đã chép ${contact.email}`)
    } catch {
      toast.info(contact.email)
    }
  }

  const actions: Record<string, ReactNode> = {
    book: (
      <button type="button" className="btn-game" onClick={() => goTo(1)}>
        Mở sách
      </button>
    ),
    about: <AboutDialog />,
    play: (
      <>
        <Link href="/download" className="btn-game">
          Tải game
        </Link>
        <Link href="/download#anh-game" className="btn-game btn-paper">
          Xem ảnh trong game
        </Link>
      </>
    ),
    journey: <RoadmapDialog />,
    sponsorship: (
      <>
        <SponsorDialog tier={tier ?? 2} onTierChange={setTier} />
        <a href="/assets/proposal/CHAM-FLORA.pdf" download="CHAM-FLORA.pdf" className="btn-game btn-paper">
          Tải proposal
        </a>
      </>
    ),
    topup: <TopupButton className="btn-game" />,
    contact: (
      <>
        <a
          href={`mailto:${contact.email}?subject=${encodeURIComponent('Hợp tác cùng CHẠM Flora')}`}
          className="btn-game"
        >
          Gửi email
        </a>
        <button type="button" className="btn-game btn-paper" onClick={copyEmail}>
          Chép địa chỉ
        </button>
        {[
          ['Facebook', contact.facebookUrl],
          ['TikTok', contact.tiktokUrl],
          ['YouTube', contact.youtubeUrl],
        ].map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-game btn-paper">
            {label}
          </a>
        ))}
      </>
    ),
  }

  return (
    <section
      ref={rootRef}
      className="book"
      aria-label="Cuốn sách của Flora"
      style={{ '--turns': LAST } as CSSProperties}
    >
      {/* Mốc cuộn cho các link /#about, /#sponsorship… */}
      {BOOK_PAGES.map((item, index) => (
        <span
          key={item.id}
          id={item.id}
          aria-hidden
          className="book-anchor"
          style={{ top: index === 0 ? 'var(--lead)' : `calc(var(--lead) + ${index * 95}svh + 6px)` }}
        />
      ))}

      <div
        className={cn('book-stage', page === LAST && 'is-night')}
        style={{ backgroundColor: BOOK_PAGES[page].sky }}
      >
        <div className="book-night" aria-hidden />
        <BookBackdrop />

        <div className="book-perspective" data-idle="">
          <div className="book-plane">
            {[6, 5, 4, 3, 2, 1].map((layer) => (
              <EdgePair key={layer} layer={layer} />
            ))}
            <div className="book-half book-half-l" />
            <div className="book-half book-half-r" />

            {BOOK_PAGES.slice(0, -1).map((item, index) => (
              <div key={item.id} className="book-leaf" style={{ zIndex: 9 - index }}>
                {index === 0 ? (
                  <div className="book-cover">
                    <span>Vườn của Flora</span>
                  </div>
                ) : (
                  <Ground page={index} side="r" />
                )}
                <Ground page={index + 1} side="l" back />
              </div>
            ))}

            {BOOK_PAGES.map((item) => (
              <div key={item.id} className="book-scene">
                {item.pops.map((pop, index) =>
                  pop.lift || pop.depth > 0.95 ? null : (
                    <div key={`shadow-${index}`} className="pop-shadow" style={placeOf(pop)} aria-hidden />
                  ),
                )}
                {item.pops.map((pop, index) => (
                  <PopItem key={index} pop={pop} selected={tier} onSelect={setTier} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="book-texts">
          {BOOK_PAGES.map((item) => (
            <div key={item.id} className="book-text">
              <h2>{item.title}</h2>
              <p aria-live={item.id === 'sponsorship' ? 'polite' : undefined}>
                {item.id === 'sponsorship' && tier !== null
                  ? `Gói ${tiers[tier].name}, ${tiers[tier].teaser}. ${tiers[tier].summary}`
                  : item.text}
              </p>
              {actions[item.id] ? <div className="book-actions">{actions[item.id]}</div> : null}
            </div>
          ))}
        </div>

        <BookForeground />
        <BookVine page={page} listRef={tabsRef} onSelect={goTo} />
      </div>
    </section>
  )
}

function EdgePair({ layer }: { layer: number }) {
  const className = cn('book-edge', layer === 6 && 'book-board', layer % 2 === 0 && 'book-edge-alt')
  const style = { transform: `translateZ(${-layer * 4}px)` }
  return (
    <>
      <div className={cn(className, 'book-edge-l')} style={style} />
      <div className={cn(className, 'book-edge-r')} style={style} />
    </>
  )
}

function Ground({ page, side, back }: { page: number; side: 'l' | 'r'; back?: boolean }) {
  return (
    <div
      className={cn('book-ground', `book-ground-${side}`, back && 'book-back')}
      style={
        {
          '--ground': BOOK_PAGES[page].ground,
          '--print': `url(/assets/book/page-${page}.webp)`,
        } as CSSProperties
      }
    />
  )
}

function placeOf(pop: Pop) {
  const small = { ...pop, ...pop.mobile }
  return {
    '--x': pop.x,
    '--d': pop.depth,
    '--w': pop.width,
    '--mx': small.x,
    '--md': small.depth,
    '--mw': small.width,
  } as CSSProperties
}

type PopItemProps = { pop: Pop; selected: number | null; onSelect: (tier: number) => void }

function PopItem({ pop, selected, onSelect }: PopItemProps) {
  const shared = {
    'data-depth': pop.depth,
    'data-lift': pop.lift ?? 0,
    style: placeOf(pop),
  }

  switch (pop.kind) {
    case 'art':
      return (
        <div className={cn('pop', pop.flip && 'pop-flip')} {...shared}>
          <img src={`/assets/book/${pop.src}.webp`} alt="" loading="lazy" decoding="async" />
        </div>
      )
    case 'photo':
      return (
        <figure className="pop pop-photo" {...shared}>
          <img src={`/assets/book/${pop.src}.webp`} alt={pop.alt} loading="lazy" decoding="async" />
          <figcaption>{pop.caption}</figcaption>
        </figure>
      )
    case 'sign':
      return (
        <div className="pop pop-sign" {...shared}>
          <strong>{pop.title}</strong>
          {pop.text}
        </div>
      )
    case 'coin':
      return (
        <div className="pop" {...shared} aria-hidden>
          <Coin />
        </div>
      )
    case 'flower': {
      const { tier } = pop
      const body = (
        <>
          <img className="pop-head" src={`/assets/book/flower-${pop.flower}.webp`} alt="" loading="lazy" decoding="async" />
          <img className="pop-stem" src={`/assets/book/stem-${pop.stem}.webp`} alt="" loading="lazy" decoding="async" />
        </>
      )
      if (tier === undefined) {
        return (
          <div className="pop pop-flower" {...shared}>
            {body}
          </div>
        )
      }
      return (
        <button
          type="button"
          className="pop pop-flower pop-tier"
          aria-pressed={selected === tier}
          aria-label={`Gói ${tiers[tier].name}, ${tiers[tier].teaser}`}
          onClick={() => onSelect(tier)}
          {...shared}
        >
          {body}
        </button>
      )
    }
  }
}

function Coin() {
  return (
    <svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="49" fill="#e79a12" />
      <circle cx="50" cy="46" r="45" fill="#ffc93c" />
      <g fill="#fff3c4">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse key={angle} cx="50" cy="29" rx="10" ry="13" transform={`rotate(${angle} 50 46)`} />
        ))}
      </g>
      <circle cx="50" cy="46" r="8" fill="#e79a12" />
    </svg>
  )
}
