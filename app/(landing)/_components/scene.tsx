/* Ảnh vườn đã nén sẵn, chuyển động bằng CSS nên dùng <img> thay cho next/image. */
/* eslint-disable @next/next/no-img-element */

import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import './scene.css'

const SRC = '/assets/garden'
const STEM = { sen: 1, phuong: 3, mai: 2, giay: 1, huongduong: 2, cuc: 3 } as const

type FlowerName = keyof typeof STEM
type SceneProps = {
  /** day: trời xanh, sunset: hoàng hôn, dusk: chiều tím */
  tone?: 'day' | 'sunset' | 'dusk'
  className?: string
  /** Bỏ dãy nhà phía xa khi cảnh thấp, để chữ nằm trọn trên nền trời */
  plain?: boolean
  /** Lớp nằm sau ngọn đồi gần, ví dụ Flora ló đầu ra */
  behind?: ReactNode
  /** Lớp đứng trên bãi cỏ, ví dụ hoa trồng hai bên */
  planted?: ReactNode
  children: ReactNode
}

/** Cảnh vườn phẳng dùng cho các trang phụ, cùng thế giới với hero trang chủ. */
export function Scene({ tone = 'day', plain = false, className, behind, planted, children }: SceneProps) {
  return (
    <section className={cn('scene', className)} data-tone={tone}>
      <div className="scene-back" aria-hidden>
        <img className="scene-cloud scene-cloud-a" src={`${SRC}/cloud-1.webp`} alt="" />
        <img className="scene-cloud scene-cloud-b" src={`${SRC}/cloud-1.webp`} alt="" />
        <img className="scene-cloud scene-cloud-c" src={`${SRC}/cloud-1.webp`} alt="" />
        {plain ? null : <img className="scene-strip scene-far" src={`${SRC}/hills-far.webp`} alt="" />}
        {behind}
        <img className="scene-strip scene-near" src={`${SRC}/hills-near.webp`} alt="" />
        <div className="scene-lawn" />
        {planted}
      </div>
      {children}
      <div className="scene-grass" aria-hidden />
    </section>
  )
}

type FlowerProps = {
  name: FlowerName
  /** 1 nụ, 2 hé, 3 nở */
  stage?: 1 | 2 | 3
  /** Chiều cao thân và cỡ hoa, đơn vị px */
  stem: number
  head: number
  /** Vị trí ngang trong cảnh, % */
  x?: number
  delay?: number
  className?: string
}

/** Một bông hoa mọc từ dưới lên rồi đung đưa. */
export function Flower({ name, stage = 3, stem, head, x, delay = 0, className }: FlowerProps) {
  const style = {
    '--stem': `${stem}px`,
    '--head': `${head}px`,
    '--delay': `${delay}s`,
    left: x === undefined ? undefined : `${x}%`,
  } as CSSProperties
  return (
    <div className={cn('flower', className)} style={style} aria-hidden>
      <div className="flower-sway">
        <img className="flower-stem" src={`${SRC}/stem-${STEM[name]}.webp`} alt="" />
        <img className="flower-head" src={`${SRC}/${name}-${stage}.webp`} alt="" />
      </div>
    </div>
  )
}

/** Flora đứng trên đất, có bóng dưới chân. */
export function StandingFlora({ pose, className }: { pose: 'hello' | 'oops' | 'yay'; className?: string }) {
  return (
    <div className={cn('scene-flora', className)} aria-hidden>
      <img key={pose} src={`${SRC}/flora-${pose}.webp`} alt="" />
    </div>
  )
}
