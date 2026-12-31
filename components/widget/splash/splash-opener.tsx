'use client'

import { useEffect } from 'react'

/** Giữ yên một nhịp để kịp nhìn trọn logo */
const HOLD_MS = 380
const MAX_MS = 5000
const FLY_MS = 950
/** Khu vườn bắt đầu trồi lên khi logo đã bay được một đoạn */
const RISE_MS = 380

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, ms)))

/** Đưa logo giữa màn hình về đúng chỗ logo trên header. */
async function flyHome() {
  const fly = document.querySelector<HTMLElement>('.splash-fly')
  const lift = document.querySelector<HTMLElement>('.splash-fly-y')
  const home = document.querySelector<HTMLElement>('[data-home-logo]')
  if (!fly || !lift || !home) return
  const from = lift.getBoundingClientRect()
  const to = home.getBoundingClientRect()
  const x = to.left + to.width / 2 - from.left - from.width / 2
  const y = to.top + to.height / 2 - from.top - from.height / 2
  const timing = { duration: FLY_MS, fill: 'forwards' } as const
  fly.animate({ transform: ['none', `translateX(${x}px)`] }, { ...timing, easing: 'cubic-bezier(0.6, 0, 0.3, 1)' })
  await lift.animate(
    [
      { transform: 'none', easing: 'ease-out' },
      /* Lấy đà: phồng và chùng xuống một chút */
      { transform: 'translateY(2.5%) scale(1.06)', offset: 0.2, easing: 'cubic-bezier(0.55, 0, 0.2, 1)' },
      { transform: `translateY(${y}px) scale(${to.width / from.width})` },
    ],
    timing,
  ).finished
  home.animate({ transform: ['none', 'scale(1.16, 0.86)', 'scale(0.95, 1.08)', 'none'] }, { duration: 420, easing: 'ease-out' })
}

/** Chờ logo ráp xong và ảnh khu vườn tải xong rồi mở. Bấm hoặc gõ phím thì mở ngay. */
export function SplashOpener() {
  useEffect(() => {
    const { dataset } = document.documentElement
    const waiting = () => dataset.splash === 'on' || dataset.splash === 'build'
    if (!waiting()) return
    let alive = true

    const pieces = () => document.querySelector('.splash-logo')?.getAnimations({ subtree: true }) ?? []

    const open = async () => {
      if (!alive || !waiting()) return
      for (const animation of pieces()) animation.finish()
      dataset.splash = 'fly'
      const landed = flyHome()
      await sleep(RISE_MS)
      dataset.splash = 'open'
      window.dispatchEvent(new Event('splash:open'))
      await landed
      delete dataset.splash
    }

    const logoBuilt = async () => {
      while (alive && dataset.splash === 'on') await sleep(40)
      await Promise.allSettled(pieces().map((animation) => animation.finished))
      await sleep(HOLD_MS)
    }
    const gardenReady = async () => {
      while (alive && !document.querySelector('.garden')) await sleep(60)
      await Promise.allSettled(
        [...document.querySelectorAll<HTMLImageElement>('.garden img')].map((image) => image.decode()),
      )
    }
    void Promise.race([Promise.all([logoBuilt(), gardenReady()]), sleep(MAX_MS - performance.now())]).then(open)

    window.addEventListener('pointerdown', open)
    window.addEventListener('keydown', open)
    return () => {
      alive = false
      window.removeEventListener('pointerdown', open)
      window.removeEventListener('keydown', open)
    }
  }, [])

  return null
}
