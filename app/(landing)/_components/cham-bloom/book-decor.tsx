/* Ảnh giấy đã nén sẵn, chuyển động bằng CSS nên dùng <img> thay cho next/image. */
/* eslint-disable @next/next/no-img-element */

import type { CSSProperties } from 'react'

const SRC = '/assets/book'

/** Hoa mọc hai bên bìa: [loài, vị trí ngang %, chiều cao cây svh, cỡ hoa svh, kiểu thân] */
const FLOWERS = [
  ['sen', 20, 47, 19, 1],
  ['phuong', 79.5, 40, 18, 3],
] as const

/** Cánh hoa rơi: [ảnh, vị trí ngang %, cỡ px, giây rơi, trễ, độ dạt vw] */
const PETALS = [
  [1, 4, 26, 15, 0, 6],
  [3, 13, 18, 19, -7, 4],
  [2, 22, 22, 17, -12, 7],
  [4, 31, 18, 21, -3, -5],
  [5, 40, 20, 18, -15, 5],
  [1, 55, 18, 20, -9, -6],
  [2, 64, 20, 16, -4, 5],
  [3, 71, 24, 19, -14, -7],
  [4, 80, 24, 15, -8, 4],
  [5, 88, 18, 22, -2, -6],
  [1, 95, 22, 18, -11, -5],
] as const

const vars = (values: Record<string, string | number>) => values as CSSProperties

/** Phía sau sách: tia nắng, mây, đồi và hoa giấy */
export function BookBackdrop() {
  return (
    <div className="decor decor-back" aria-hidden>
      <div className="decor-rays" />
      <img className="decor-cloud decor-cloud-a" src={`${SRC}/cloud.webp`} alt="" loading="lazy" />
      <img className="decor-cloud decor-cloud-b" src={`${SRC}/cloud.webp`} alt="" loading="lazy" />
      <img className="decor-cloud decor-cloud-c" src={`${SRC}/cloud.webp`} alt="" loading="lazy" />
      <img className="decor-hills" src={`${SRC}/hills.webp`} alt="" loading="lazy" />
      {FLOWERS.map(([name, x, stem, head, kind], index) => (
        <div
          key={name}
          className="decor-plant"
          style={vars({ '--x': x, '--stem': stem, '--head': head, '--late': index * 0.07 })}
        >
          <div className="decor-sway" style={{ animationDelay: `${index * -1.3}s` }}>
            <img className="decor-stem" src={`${SRC}/stem-${kind}.webp`} alt="" loading="lazy" />
            <img className="decor-head" src={`${SRC}/flower-${name}.webp`} alt="" loading="lazy" />
          </div>
        </div>
      ))}
    </div>
  )
}

/** Phía trước sách: bụi lá hai góc, cánh hoa rơi */
export function BookForeground() {
  return (
    <div className="decor decor-front" aria-hidden>
      <img className="decor-bush decor-bush-l" src={`${SRC}/bush-left.webp`} alt="" loading="lazy" />
      <img className="decor-bush decor-bush-r" src={`${SRC}/bush-right.webp`} alt="" loading="lazy" />
      {PETALS.map(([image, x, size, duration, delay, drift]) => (
        <img
          key={x}
          className="decor-petal"
          src={`${SRC}/petal-${image}.webp`}
          alt=""
          loading="lazy"
          style={vars({
            left: `${x}%`,
            width: `${size}px`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            '--drift': `${drift}vw`,
          })}
        />
      ))}
    </div>
  )
}
