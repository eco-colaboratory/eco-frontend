import type { CSSProperties } from 'react'
import { LOGO_PIECES, type LogoPiece } from './pieces'
import { SplashOpener } from './splash-opener'
import './splash.css'

const SPRITE = '/assets/logo/logo-pieces.webp'
const WHOLE = '/assets/logo/logo-whole.webp'

/** Chạy trước khi vẽ: chỉ bật splash khi mở thẳng trang chủ, không có #hash, không giảm chuyển động.
 * Mảnh logo tải xong mới bắt đầu ráp, để không mảnh nào hiện ra giữa chừng. */
const START = `if(location.pathname==='/'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let d=document.documentElement.dataset;d.splash='on';Promise.all(['${SPRITE}','${WHOLE}'].map(s=>{let i=new Image;i.fetchPriority='high';i.src=s;return i.decode()})).then(()=>{if(d.splash==='on')d.splash='build'},()=>{})}`

/** Chữ cái: [giây bắt đầu, lệch ngang, lệch dọc (% cỡ chữ), góc xoay] */
const LETTERS: Record<string, readonly [number, number, number, number]> = {
  c: [0, -190, -60, -50],
  h: [0.08, -50, -210, 28],
  a1: [0.16, 50, -230, -24],
  m: [0.24, 170, -80, 44],
  f: [0.34, -200, 70, 40],
  l: [0.42, -90, 200, -32],
  r: [0.5, 80, 200, 30],
  a2: [0.58, 230, 60, -46],
}
const DELAYS: Record<string, number> = { 'flower-back': 1.45, core: 0.85, dot: 1.4, sprout: 1.55, leaves: 1.65 }

function pieceStyle({ name, box, sprite, flower }: LogoPiece) {
  const letter = LETTERS[name]
  const delay = letter?.[0] ?? DELAYS[name] ?? 0.95 + Number(name.split('-')[1]) * 0.075
  return {
    left: `${box[0]}%`,
    top: `${box[1]}%`,
    width: `${box[2]}%`,
    height: `${box[3]}%`,
    backgroundSize: `${sprite[0]}% ${sprite[1]}%`,
    backgroundPosition: `${sprite[2]}% ${sprite[3]}%`,
    '--late': `${delay.toFixed(3)}s`,
    '--from': letter && `translate(${letter[1]}%, ${letter[2]}%) rotate(${letter[3]}deg)`,
    '--flower': `${flower[0]}% ${flower[1]}%`,
  } as CSSProperties
}

/** Màn chào của trang chủ: các mảnh ráp thành logo, logo bay về góc header, khu vườn trồi lên. */
export function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: START }} />
      <div className="splash" aria-hidden>
        <div className="splash-sky" />
        {/* Hai lớp bay với nhịp khác nhau để đường bay cong */}
        <div className="splash-fly">
          <div className="splash-fly-y">
            <div className="splash-logo">
              {LOGO_PIECES.map((piece) => (
                <i
                  key={piece.name}
                  className={LETTERS[piece.name] ? 'splash-letter' : `splash-${piece.name.replace(/-\d$/, '')}`}
                  style={pieceStyle(piece)}
                />
              ))}
              {/* Logo gốc hiện đè lên đúng lúc ráp xong, để khớp với logo trên header */}
              <i className="splash-whole" style={{ '--late': '2.05s' } as CSSProperties} />
            </div>
          </div>
        </div>
      </div>
      <SplashOpener />
    </>
  )
}
