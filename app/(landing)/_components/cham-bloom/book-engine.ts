const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const smooth = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}

/** Phần cuộn giữ trang đứng yên trước khi bắt đầu lật */
const HOLD = 0.38

/**
 * Lật sách theo vị trí cuộn. DOM do React render sẵn, ở đây chỉ ghi style.
 * Trả về goTo để tab và phím mũi tên điều khiển, cùng hàm dọn dẹp.
 */
export function runBook(root: HTMLElement, grounds: string[], onPage: (page: number) => void) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const narrow = window.matchMedia('(max-width: 820px)')
  const one = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!
  const all = <T extends HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)]

  const stage = one('.book-stage')
  const perspective = one('.book-perspective')
  const nav = one('.book-nav')
  const cover = one('.book-anchor')
  const plane = one('.book-plane')
  const night = one('.book-night')
  /* Chỉ ghi biến lên phần trang trí, để cả cuốn sách khỏi phải tính lại style mỗi khung hình */
  const moods = [...all('.decor'), nav]
  const written: Record<string, string> = {}
  const setMood = (name: string, value: string) => {
    if (written[name] === value) return
    written[name] = value
    for (const el of moods) el.style.setProperty(name, value)
  }
  const leaves = all('.book-leaf')
  const texts = all('.book-text')
  const halfLeft = one('.book-half-l')
  const halfRight = one('.book-half-r')
  const edgesLeft = all('.book-edge-l')
  const scenes = all('.book-scene').map((el) => ({
    el,
    shadows: [...el.querySelectorAll<HTMLElement>('.pop-shadow')],
    pops: [...el.querySelectorAll<HTMLElement>('.pop')].sort(
      (a, b) => Number(a.dataset.depth) - Number(b.dataset.depth),
    ),
  }))
  const last = scenes.length - 1

  let step = 1
  /** Quãng cuộn lúc khu vườn còn ở phía trước */
  let lead = 0
  let drawn = ''
  let position = -1
  let page = -1
  let frame = 0
  let visible = false

  const measure = () => {
    const width = stage.clientWidth
    const height = stage.clientHeight
    lead = cover.offsetTop
    step = Math.max(1, (root.offsetHeight - height - lead) / last)
    drawn = ''
    const size = Math.min(narrow.matches ? width * 1.42 : width * 0.74, height * 1.16, 1250)
    plane.style.setProperty('--book', `${size}px`)
  }

  const top = () => root.getBoundingClientRect().top + window.scrollY + lead

  const target = () => {
    const raw = clamp((window.scrollY - top()) / step, 0, last)
    if (still) return Math.round(raw)
    const index = Math.floor(raw)
    return index + clamp((raw - index - HOLD) / (1 - HOLD))
  }

  const paint = (el: HTMLElement, index: number) => {
    const key = String(index)
    if (el.dataset.ground === key) return
    el.dataset.ground = key
    el.style.setProperty('--ground', grounds[index])
    el.style.setProperty('--print', `url(/assets/book/page-${index}.webp)`)
  }

  const draw = () => {
    const goal = target()
    const entry = lead ? clamp((window.scrollY - top() + lead) / lead) : 1
    if (entry > 0) perspective.removeAttribute('data-idle')
    position = position < 0 || still ? goal : position + (goal - position) * 0.13
    if (Math.abs(goal - position) < 0.0006) position = goal

    /* Qua trang cuối, sân khấu trôi lên: dây hoa tan đi trước khi chạm thanh nút đầu trang */
    const past = window.scrollY - top() - last * step
    const leaving = narrow.matches ? 0 : smooth(clamp(past / (stage.clientHeight * 0.18)))

    const state = `${position.toFixed(4)} ${entry.toFixed(4)} ${leaving.toFixed(3)}`
    if (state === drawn) return
    drawn = state

    /* Sách trồi lên từ sau đồi, vượt quá một chút rồi lắng xuống */
    const climb = clamp((entry - 0.12) / 0.72)
    const sunk = still ? 0 : 1 - smooth(climb) - Math.sin(climb * Math.PI) * 0.05 * climb
    const sway = still ? 0 : Math.sin(climb * Math.PI * 2) * 3 * (1 - climb)
    perspective.style.transform = sunk ? `translateY(${(sunk * 78).toFixed(2)}%) rotate(${sway.toFixed(2)}deg)` : ''
    const arrived = smooth((entry - 0.7) / 0.2)
    const vine = arrived * (1 - leaving)
    nav.style.opacity = String(vine)
    nav.style.visibility = vine > 0.03 ? 'visible' : 'hidden'

    setMood('--in', smooth((entry - 0.42) / 0.46).toFixed(3))
    setMood('--open', smooth(position).toFixed(3))
    setMood('--travel', (position / last).toFixed(4))

    const index = Math.min(Math.floor(position), last - 1)
    const turn = position - index
    const opened = smooth(position)
    const closed = narrow.matches ? 1.08 : 0.8

    plane.style.transform = `translateX(${(-25 * closed * (1 - opened)).toFixed(2)}%) translateY(${(-11 * (1 - opened)).toFixed(2)}%) rotateX(${(24 + 37 * opened).toFixed(2)}deg) scale(${(closed + (1 - closed) * opened).toFixed(3)})`

    leaves.forEach((leaf, i) => {
      const flip = i < index ? 1 : i > index ? 0 : smooth((turn - 0.24) / 0.54)
      leaf.style.transform = `rotateY(${(-180 * flip).toFixed(2)}deg) translateZ(${flip > 0 && flip < 1 ? 1 : 0}px)`
      leaf.style.visibility = i === index || (i === index - 1 && turn === 0) ? 'visible' : 'hidden'
    })
    halfLeft.style.visibility = position > 0.99 ? 'visible' : 'hidden'
    for (const edge of edgesLeft) edge.style.visibility = position > 0.97 ? 'visible' : 'hidden'
    paint(halfLeft, Math.max(1, index))
    paint(halfRight, index + 1)

    scenes.forEach(({ el, pops, shadows }, i) => {
      const offset = position - i
      const rise = i === 0 ? 0 : offset <= 0 ? clamp((offset + 0.44) / 0.44) : clamp(1 - offset / 0.4)
      const shown = rise > 0.02
      el.style.visibility = shown ? 'visible' : 'hidden'
      if (!shown) return
      pops.forEach((pop, n) => {
        const own = offset < 0 ? clamp(rise * 1.7 - (n / pops.length) * 0.7) : rise
        const spring = own < 1 && offset < 0 ? 1 + Math.sin(own * Math.PI) * 0.07 : 1
        pop.style.transform = `rotateX(${(-69 * smooth(own) * spring).toFixed(2)}deg) translateY(${-Number(pop.dataset.lift)}%)`
        pop.style.opacity = String(clamp(own * 7))
      })
      for (const shadow of shadows) shadow.style.opacity = String(rise)
    })

    texts.forEach((text, i) => {
      const opacity = clamp(1.5 - Math.abs(position - i) * 5) * arrived
      text.style.opacity = String(opacity)
      text.style.visibility = opacity < 0.03 ? 'hidden' : 'visible'
    })
    const dusk = String(smooth((position - last + 1 - 0.4) / 0.5))
    night.style.opacity = dusk
    setMood('--night', dusk)

    const now = Math.round(position)
    if (now !== page) {
      page = now
      onPage(now)
    }
  }

  const loop = () => {
    draw()
    frame = visible ? requestAnimationFrame(loop) : 0
  }

  const goTo = (index: number) =>
    window.scrollTo({
      top: top() + clamp(index, 0, last) * step + (index > 0 ? 6 : 0),
      behavior: still ? 'auto' : 'smooth',
    })

  const stop = new AbortController()
  window.addEventListener('resize', measure, { signal: stop.signal })
  window.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (!visible || window.scrollY < top() - 5) return
      if (document.querySelector('[role="dialog"]')) return
      if ((event.target as HTMLElement).closest('input, textarea, [role="region"]')) return
      goTo(page + (event.key === 'ArrowRight' ? 1 : -1))
    },
    { signal: stop.signal },
  )
  const watcher = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) frame = requestAnimationFrame(loop)
    },
    { rootMargin: '30%' },
  )
  watcher.observe(root)
  /* Bìa tải sẵn ở mức ưu tiên thấp, cuộn nhanh xuống vẫn có hình */
  const early = new Image()
  early.fetchPriority = 'low'
  early.src = '/assets/book/cover-front.webp'
  /* Để ảnh hero tải trước, sau đó mới nạp ảnh sách */
  const wake = setTimeout(() => perspective.removeAttribute('data-idle'), 3500)
  measure()
  draw()

  return {
    goTo,
    destroy() {
      stop.abort()
      clearTimeout(wake)
      watcher.disconnect()
      cancelAnimationFrame(frame)
      visible = false
    },
  }
}
