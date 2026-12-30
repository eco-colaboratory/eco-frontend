'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

const PETALS = [1, 2, 3, 4, 5].map((n) => `/assets/book/petal-${n}.webp`)
const BLOOMS = [1, 2, 3].map((n) => `/assets/garden/bloom-${n}.webp`)
const MAX_PIECES = 60
/** Rê chuột bao nhiêu px thì rơi một cánh hoa */
const TRAIL_GAP = 58

type Piece = {
  image: HTMLImageElement
  x: number
  y: number
  vx: number
  vy: number
  size: number
  angle: number
  spin: number
  age: number
  life: number
  bloom: boolean
}

const load = (src: string) => {
  const image = new Image()
  image.src = src
  return image
}
const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)]
const between = (min: number, max: number) => min + Math.random() * (max - min)

/** Con trỏ của Flora: rê thì rơi cánh hoa, bấm thì nở hoa. Không chạy trong trang quản trị. */
export function CursorGarden() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isAdmin = usePathname().startsWith('/admin')

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const root = document.documentElement
    root.dataset.cursor = 'flora'
    const clearCursor = () => {
      delete root.dataset.cursor
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return clearCursor

    const petals = PETALS.map(load)
    const blooms = BLOOMS.map(load)
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    let pieces: Piece[] = []
    let frame = 0
    let before = 0
    let last: { x: number; y: number } | null = null
    let walked = 0

    const resize = () => {
      canvas.width = window.innerWidth * ratio
      canvas.height = window.innerHeight * ratio
    }

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - before) / 1000)
      before = now
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      pieces = pieces.filter((piece) => (piece.age += dt) < piece.life)
      for (const piece of pieces) {
        const t = piece.age / piece.life
        if (!piece.bloom) {
          piece.vy += 190 * dt
          piece.vx *= 1 - 1.6 * dt
          piece.vy *= 1 - 1.4 * dt
          piece.x += (piece.vx + Math.sin(piece.age * 5 + piece.spin) * 16) * dt
          piece.y += piece.vy * dt
        }
        piece.angle += piece.spin * dt
        const grow = piece.bloom ? 1 - Math.pow(1 - Math.min(1, t * 3), 3) * Math.cos(t * 9) : Math.min(1, t * 8)
        const size = piece.size * grow
        context.save()
        context.globalAlpha = Math.min(1, (1 - t) * 2.6)
        context.translate(piece.x, piece.y)
        context.rotate(piece.angle)
        context.drawImage(piece.image, -size / 2, -size / 2, size, size)
        context.restore()
      }
      frame = pieces.length ? requestAnimationFrame(loop) : 0
    }

    const add = (piece: Omit<Piece, 'age' | 'angle'>) => {
      if (!piece.image.complete || !piece.image.naturalWidth || pieces.length >= MAX_PIECES) return
      pieces.push({ ...piece, age: 0, angle: between(0, Math.PI * 2) })
      if (!frame) {
        before = performance.now()
        frame = requestAnimationFrame(loop)
      }
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const { clientX: x, clientY: y } = event
      if (last) walked += Math.hypot(x - last.x, y - last.y)
      last = { x, y }
      if (walked < TRAIL_GAP) return
      walked = 0
      add({
        image: pick(petals),
        x: x + 10,
        y: y + 20,
        vx: between(-26, 26),
        vy: between(-18, 14),
        size: between(13, 21),
        spin: between(-3, 3),
        life: between(1, 1.6),
        bloom: false,
      })
    }

    const onClick = (event: MouseEvent) => {
      /* detail là 0 khi bấm bằng bàn phím, lúc đó không có vị trí con trỏ */
      if (event.detail === 0) return
      const { clientX: x, clientY: y } = event
      const start = between(0, Math.PI)
      for (let i = 0; i < 7; i++) {
        const angle = start + (i / 7) * Math.PI * 2
        const speed = between(120, 210)
        add({
          image: pick(petals),
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          size: between(14, 22),
          spin: between(-5, 5),
          life: between(0.8, 1.2),
          bloom: false,
        })
      }
      add({ image: pick(blooms), x, y, vx: 0, vy: 0, size: 54, spin: 0.9, life: 0.75, bloom: true })
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('click', onClick, { capture: true, passive: true })
    return () => {
      clearCursor()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('click', onClick, { capture: true })
    }
  }, [isAdmin])

  if (isAdmin) return null
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[90] size-full" />
}
