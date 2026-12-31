'use client'

/* Ảnh ở đây đã nén sẵn và được JS xoay, phóng từng khung hình nên dùng <img> thay cho next/image. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, type CSSProperties } from 'react'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { CHAM_BLOOM_CONTENT } from '@/lib/content/cham-bloom-landing'
import './garden.css'

const SRC = '/assets/garden'

/** [loài, vị trí ngang %, chiều cao thân, cỡ hoa, kiểu thân, lớp, giây bắt đầu mọc] */
const PLANTS = [
  ['sen', 7, 43, 15, 1, 0, 0.1],
  ['mai', 19, 35, 13, 2, 0, 0.3],
  ['cuc', 30, 29, 12, 3, 0, 0.5],
  ['giay', 69, 30, 12, 1, 0, 0.2],
  ['huongduong', 80, 37, 15, 2, 0, 0.45],
  ['phuong', 93, 43, 15, 3, 0, 0.15],
  ['huongduong', 14, 44, 24, 2, 1, 0.35],
  ['giay', 27, 25, 19, 1, 1, 0.7],
  ['phuong', 35, 17, 17, 3, 1, 0.95],
  ['sen', 66, 16, 18, 1, 1, 0.85],
  ['mai', 74, 27, 20, 2, 1, 0.6],
  ['cuc', 87, 41, 24, 3, 1, 0.4],
  ['phuong', 4, 23, 27, 3, 2, 1.0],
  ['cuc', 22, 7, 22, 1, 2, 1.3],
  ['mai', 34, -2, 17, 2, 2, 1.5],
  ['giay', 67, -1, 17, 1, 2, 1.55],
  ['huongduong', 78, 6, 23, 2, 2, 1.25],
  ['sen', 96, 20, 28, 1, 2, 1.1],
] as const

/** Lớp cảnh: độ lệch theo chuột (px), lúc bắt đầu và lúc khuất hẳn khi cuộn (0 đến 1), quãng hạ (svh) */
const LAYERS = {
  far: [3, 0.44, 1, 72],
  plants0: [8, 0.34, 0.94, 72],
  near: [5, 0.38, 0.96, 62],
  flora: [7, 0.04, 0.42, 66],
  plants1: [13, 0.2, 0.84, 82],
  grass: [14, 0.28, 0.88, 48],
  plants2: [20, 0.08, 0.72, 92],
  bugs: [10, 0.1, 0.8, -85],
  leafLeft: [24, 0.14, 0.76, 56],
  leafRight: [24, 0.14, 0.76, 56],
} as const

/** Sau màn chào, từng lớp trồi lên từ dưới: [giây bắt đầu, quãng trồi (svh)] */
const RISE: Partial<Record<keyof typeof LAYERS, readonly [number, number]>> = {
  far: [0, 62],
  near: [0.18, 52],
  grass: [0.38, 36],
  leafLeft: [0.55, 60],
  leafRight: [0.55, 60],
  bugs: [0.7, 70],
}
const RISE_S = 1.7
/** Hoa chờ đồi lên gần xong mới mọc */
const PLANT_AFTER_RISE_MS = 650

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const smooth = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}

type Plant = {
  el: HTMLElement
  head: HTMLElement
  stages: HTMLElement[]
  x: number
  delay: number
  phase: number
  angle: number
  velocity: number
  hit: boolean
  open: number
  top: number
}

/** Chạy khu vườn trên DOM đã render sẵn. Trả về hàm dọn dẹp. */
function runGarden(root: HTMLElement) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const view = root.querySelector<HTMLElement>('.garden-view')!
  const copy = root.querySelector<HTMLElement>('.garden-copy')!
  const sky = root.querySelector<HTMLElement>('.garden-sky')!
  const layers = Object.entries(LAYERS).map(([name, motion]) => ({
    name,
    motion,
    rise: RISE[name as keyof typeof LAYERS],
    el: root.querySelector<HTMLElement>(`[data-layer="${name}"]`)!,
  }))
  const flora = root.querySelector<HTMLElement>('.garden-flora')!

  const plants: Plant[] = [...root.querySelectorAll<HTMLElement>('.plant')].map((el, i) => ({
    el,
    head: el.querySelector<HTMLElement>('.plant-head')!,
    stages: [...el.querySelectorAll<HTMLElement>('.plant-head img')],
    x: Number(el.dataset.x),
    delay: Number(el.dataset.delay),
    phase: i * 1.7,
    angle: 0,
    velocity: 0,
    hit: true,
    open: -1,
    top: 0,
  }))

  let start = Infinity
  const { splash } = document.documentElement.dataset
  const greeted = Boolean(splash) && splash !== 'open'
  /** Lúc màn chào mở ra. Không có màn chào thì cảnh đứng sẵn tại chỗ. */
  let risen = greeted ? Infinity : -Infinity
  const riseLeft = (now: number, delay: number) => Math.pow(1 - clamp((now - risen) / 1000 / RISE_S - delay / RISE_S), 3)
  let frame = 0
  let visible = true
  let width = 1
  let height = 1
  let travel = 1
  let pointer = { x: -1, y: 0, speed: 0 }
  let gust: { x: number; at: number } | null = null
  let aim = 0
  let drift = 0

  const measure = () => {
    width = view.clientWidth
    height = view.clientHeight
    travel = Math.max(1, root.offsetHeight - height)
    for (const plant of plants) {
      plant.top = height - plant.el.offsetHeight - plant.head.offsetHeight
    }
  }

  const draw = (now: number) => {
    const time = still ? 99 : Math.max(0, (now - start) / 1000)
    const progress = clamp((window.scrollY - root.offsetTop) / travel)
    drift += (aim - drift) * 0.06

    for (const { name, motion, rise, el } of layers) {
      const [parallax, from, to, fall] = motion
      const leave = still ? 0 : smooth((progress - from) / (to - from))
      const side = name === 'leafLeft' ? -34 : name === 'leafRight' ? 34 : 0
      const x = (side * leave * width) / 100 - (still ? 0 : drift * parallax)
      const below = rise ? rise[1] * riseLeft(now, rise[0]) : 0
      el.style.transform = `translate(${x.toFixed(1)}px,${(((fall * leave + below) * height) / 100).toFixed(1)}px)`
    }
    const copyLeft = riseLeft(now, 0.75)
    copy.style.opacity = String(clamp(1 - progress * 4.5) * (1 - copyLeft))
    copy.style.transform = `translateY(${((copyLeft * 0.22 - progress * 0.35) * height).toFixed(1)}px)`
    copy.style.visibility = progress > 0.23 ? 'hidden' : ''
    /* Trời mờ đi để lộ cuốn sách đang mọc lên ngay phía sau đồi */
    sky.style.opacity = String(1 - smooth((progress - 0.1) / 0.3))
    view.style.visibility = progress >= 0.995 ? 'hidden' : ''
    flora.classList.toggle('is-up', time > 1.6)
    pointer.speed *= 0.94

    for (const plant of plants) {
      const grown = still ? 1 : 1 - Math.pow(1 - clamp((time - plant.delay) / 1.5), 3)
      /* Cuộn xuống thì từng cây rút lại vào đất, cây mọc sau rút trước */
      const retreat = still ? 0 : smooth((progress - 0.02 - (1.6 - plant.delay) * 0.12) / 0.7)
      const rise = grown * (1 - retreat * 0.6)
      const open = still ? 1 : clamp((time - plant.delay - 1.1) / 1.7)

      if (!still) {
        const px = (plant.x / 100) * width
        if (pointer.x >= 0 && pointer.y > plant.top - 60 && progress < 0.1) {
          const distance = pointer.x - px
          const reach = height * 0.17
          if (Math.abs(distance) < reach) {
            plant.velocity -=
              Math.sign(distance || 1) *
              (1 - Math.abs(distance) / reach) *
              (0.0016 + pointer.speed * 0.002)
          }
        }
        if (gust && !plant.hit && now - gust.at > Math.abs(px - gust.x) * 0.55) {
          plant.hit = true
          plant.velocity +=
            Math.sign(px - gust.x || 1) * 0.032 * Math.max(0.3, 1 - Math.abs(px - gust.x) / width)
        }
        plant.velocity = (plant.velocity - plant.angle * 0.018) * 0.94
        plant.angle += plant.velocity
      }

      const breeze = still
        ? 0
        : Math.sin(time * 1.1 + plant.phase) * 0.014 + Math.sin(time * 2.3 + plant.phase) * 0.005
      const lean = plant.angle + breeze
      const pop = open > 0 && open < 1 ? Math.sin(open * Math.PI * 2) * 0.05 : 0
      plant.el.style.transform = `translateY(${((1 - rise) * 115).toFixed(2)}%) rotate(${lean.toFixed(4)}rad)`
      plant.head.style.transform = `rotate(${(lean * 0.8).toFixed(4)}rad) scale(${(0.45 + 0.55 * smooth(rise * 0.5 + open * 0.5) + pop).toFixed(3)})`

      if (open !== plant.open) {
        plant.open = open
        const [bud, half, full] = plant.stages
        bud.style.opacity = String(clamp(1 - (open - 0.3) / 0.14))
        half.style.opacity = String(
          open < 0.5 ? clamp((open - 0.2) / 0.14) : clamp(1 - (open - 0.76) / 0.14),
        )
        full.style.opacity = String(clamp((open - 0.64) / 0.14))
      }
    }
  }

  const loop = (now: number) => {
    draw(now)
    frame = visible ? requestAnimationFrame(loop) : 0
  }

  const stop = new AbortController()
  const { signal } = stop
  view.addEventListener(
    'pointermove',
    (event) => {
      pointer = {
        x: event.clientX,
        y: event.clientY,
        speed: Math.min(3, Math.abs(event.clientX - pointer.x) / 12),
      }
      aim = (event.clientX / width) * 2 - 1
    },
    { signal, passive: true },
  )
  view.addEventListener(
    'pointerdown',
    (event) => {
      gust = { x: event.clientX, at: performance.now() }
      for (const plant of plants) plant.hit = false
    },
    { signal, passive: true },
  )
  window.addEventListener('resize', measure, { signal })

  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !frame) frame = requestAnimationFrame(loop)
  })
  watcher.observe(root)
  measure()
  frame = requestAnimationFrame(loop)

  /* Chờ ảnh hoa giải mã xong mới cho mọc, nhưng không chờ quá 2,5 giây */
  const ready = Promise.allSettled(
    [...root.querySelectorAll<HTMLImageElement>('.plant img')].map((img) => img.decode()),
  )
  const timeout = new Promise((resolve) => setTimeout(resolve, 2500))
  /* Nếu đang có màn chào thì đợi nó mở ra mới bắt đầu, để thấy trọn cảnh vườn mọc lên */
  const revealed =
    greeted
      ? new Promise<void>((resolve) =>
          window.addEventListener(
            'splash:open',
            () => {
              risen = performance.now()
              setTimeout(resolve, PLANT_AFTER_RISE_MS)
            },
            { once: true, signal },
          ),
        )
      : Promise.resolve()
  void Promise.all([Promise.race([ready, timeout]), revealed]).then(() => {
    if (!signal.aborted) start = performance.now()
  })

  return () => {
    stop.abort()
    watcher.disconnect()
    cancelAnimationFrame(frame)
    visible = false
  }
}

function Plants({ layer }: { layer: 0 | 1 | 2 }) {
  return (
    <div className="garden-layer" data-layer={`plants${layer}`}>
      {PLANTS.filter((plant) => plant[5] === layer).map(([name, x, stem, head, kind, , delay]) => (
        <div
          key={`${name}-${x}`}
          className={x > 31 && x < 68 ? 'plant plant-mid' : 'plant'}
          data-x={x}
          data-delay={delay}
          style={{ left: `${x}%`, '--stem': stem, '--head': head } as CSSProperties}
        >
          <div className="plant-stem">
            <img src={`${SRC}/stem-${kind}.webp`} alt="" />
          </div>
          <div className="plant-head">
            {[1, 2, 3].map((stage) => (
              <img key={stage} src={`${SRC}/${name}-${stage}.webp`} alt="" />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

const FLORA_PARTS = ['arm-left', 'body', 'head', 'sprout', 'eyes-open', 'eyes-closed', 'mouth-open', 'arm-right']

export function GardenHero() {
  const rootRef = useRef<HTMLElement>(null)
  const { hero } = CHAM_BLOOM_CONTENT

  useEffect(() => (rootRef.current ? runGarden(rootRef.current) : undefined), [])

  return (
    <section ref={rootRef} id="hero" className="garden" aria-label="Khu vườn của Flora">
      <div className="garden-view">
        <div className="garden-sky" aria-hidden>
          <img className="garden-cloud garden-cloud-a" src={`${SRC}/cloud-1.webp`} alt="" />
          <img className="garden-cloud garden-cloud-b" src={`${SRC}/cloud-1.webp`} alt="" />
          <img className="garden-cloud garden-cloud-c" src={`${SRC}/cloud-1.webp`} alt="" />
        </div>
        <div className="garden-scene" aria-hidden>
          <div className="garden-layer" data-layer="far">
            <img className="garden-strip" src={`${SRC}/hills-far.webp`} alt="" />
          </div>
          <Plants layer={0} />
          <div className="garden-layer" data-layer="near">
            <img className="garden-strip" src={`${SRC}/hills-near.webp`} alt="" />
          </div>
          <div className="garden-layer" data-layer="flora">
            <div className="garden-flora">
              {FLORA_PARTS.map((part) => (
                <img key={part} className={`flora-${part}`} src={`${SRC}/flora/${part}.webp`} alt="" />
              ))}
            </div>
          </div>
          <Plants layer={1} />
          <div className="garden-layer" data-layer="grass">
            <img className="garden-strip" src={`${SRC}/grass.webp`} alt="" />
          </div>
          <Plants layer={2} />
          <div className="garden-layer" data-layer="bugs">
            <img className="garden-bug garden-bee" src={`${SRC}/bee.webp`} alt="" />
            <img className="garden-bug garden-butterfly" src={`${SRC}/butterfly.webp`} alt="" />
          </div>
          <div className="garden-layer" data-layer="leafLeft">
            <img className="garden-leaf" src={`${SRC}/leaf-left.webp`} alt="" />
          </div>
          <div className="garden-layer" data-layer="leafRight">
            <img className="garden-leaf" src={`${SRC}/leaf-right.webp`} alt="" />
          </div>
        </div>
        <div className="garden-copy">
          <h1>{hero.headline}</h1>
          <p>{hero.tagline}</p>
          <div className="garden-actions">
            <Link href="/download" className="btn-game">
              <Download aria-hidden />
              Tải game
            </Link>
            <a href="#about" className="btn-game btn-paper">
              Mở sách
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
