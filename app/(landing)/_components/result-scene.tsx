import { Flower, Scene, StandingFlora } from './scene'

type ResultSceneProps = {
  /** hello: đang chờ, oops: có trục trặc, yay: thành công */
  pose: 'hello' | 'oops' | 'yay'
  title: string
  children: React.ReactNode
  actions?: React.ReactNode
}

const TONES = { hello: 'day', oops: 'dusk', yay: 'sunset' } as const

/** Kết quả giao dịch: thành công thì cả vườn nở, chưa xong thì hoa còn là nụ. */
export function ResultScene({ pose, title, children, actions }: ResultSceneProps) {
  const stage = pose === 'yay' ? 3 : pose === 'hello' ? 2 : 1
  const head = pose === 'yay' ? 130 : 96
  return (
    <Scene
      tone={TONES[pose]}
      className="flex min-h-[100svh] items-end"
      planted={
        <>
          <Flower name="sen" stage={stage} x={5} stem={250} head={head} delay={0.1} />
          <Flower name="mai" stage={stage} x={13} stem={170} head={head * 0.9} delay={0.25} />
          <Flower name="phuong" stage={stage} x={90} stem={200} head={head} delay={0.2} className="max-md:hidden" />
          <Flower name="giay" stage={stage} x={97} stem={290} head={head * 0.9} delay={0.35} />
        </>
      }
    >
      <div
        className="wrap grid items-end gap-6 pb-20 pt-28 md:grid-cols-[1fr_1.45fr] md:gap-12 md:pb-24"
        aria-live="polite"
      >
        <StandingFlora pose={pose} className="mx-auto w-[150px] max-md:order-2 md:w-[min(300px,34svh)]" />
        <div className="sheet speech p-6 sm:p-10 md:mb-28">
          <h1 className="text-[clamp(1.8rem,3.6vw,2.8rem)]!">{title}</h1>
          <div className="mt-4 text-lg">{children}</div>
          {actions ? <div className="mt-7 flex flex-wrap gap-x-4 gap-y-2">{actions}</div> : null}
        </div>
      </div>
    </Scene>
  )
}
