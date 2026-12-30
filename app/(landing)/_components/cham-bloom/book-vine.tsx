/* eslint-disable @next/next/no-img-element */

import type { CSSProperties, RefObject } from 'react'
import { BOOK_PAGES } from './book-pages'

type BookVineProps = {
  page: number
  listRef: RefObject<HTMLUListElement | null>
  onSelect: (page: number) => void
}

/** Mục lục dạng dây leo: đọc tới trang nào thì thân mọc và hoa nở tới đó. */
export function BookVine({ page, listRef, onSelect }: BookVineProps) {
  return (
    <nav aria-label="Các trang trong sách" className="book-nav">
      <div className="vine-stem" aria-hidden>
        <img src="/assets/book/vine.webp" alt="" />
        <img className="vine-grown" src="/assets/book/vine.webp" alt="" />
      </div>
      <ul ref={listRef} className="vine-list scrollbar-none">
        {BOOK_PAGES.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              aria-current={index === page ? 'page' : undefined}
              data-bloomed={index <= page}
              style={{ '--tab': item.tabColor } as CSSProperties}
              onClick={() => onSelect(index)}
            >
              <span className="vine-label">{item.tab}</span>
              <span className="vine-flower" aria-hidden>
                <img src={`/assets/book/bud-${item.flower}.webp`} alt="" />
                <img src={`/assets/book/flower-${item.flower}.webp`} alt="" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <img className="vine-bee" src="/assets/book/bee-paper.webp" alt="" aria-hidden />
    </nav>
  )
}
