'use client'

import { useState } from 'react'
import Image from 'next/image'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { ChevronLeft, ChevronRight, Download, Share2, X } from 'lucide-react'
import { toast } from 'sonner'
import apiService, { getApiUrl } from '@/lib/api/core'
import { CHAM_BLOOM_CONTENT } from '@/lib/content/cham-bloom-landing'
import {
  ChamBloomMotionProvider,
  Navbar,
  SiteFooter,
} from '@/app/(landing)/_components/layout'
import { Flower, Scene, StandingFlora } from '@/app/(landing)/_components/scene'

const SCREENS = [
  { src: '/assets/game/ingame/1.png', alt: 'Khu vườn CHẠM Flora' },
  { src: '/assets/game/ingame/2.png', alt: 'Lớp học trong game' },
  { src: '/assets/game/ingame/3.png', alt: 'Cửa hàng hạt giống và vật phẩm' },
  { src: '/assets/game/ingame/4.png', alt: 'Chế độ tập trung học' },
  { src: '/assets/game/ingame/5.png', alt: 'Khu vườn theo thời tiết thật' },
] as const

const SPECS = [
  { label: 'Hệ điều hành', value: 'Windows 10/11, 64-bit' },
  { label: 'Dung lượng', value: '148 MB' },
  { label: 'Định dạng', value: '.exe' },
  { label: 'Độ tuổi', value: '13+' },
] as const

const STEPS = [
  {
    title: 'Tải tệp cài đặt',
    body: (
      <>
        Bấm nút tải ở trên và lưu tệp <code>ChamFlora_Setup.exe</code> vào máy.
      </>
    ),
  },
  {
    title: 'Mở và cài đặt',
    body: (
      <>
        Nhấp đúp vào tệp vừa tải. Nếu Windows hỏi xác nhận, chọn <strong>Yes</strong> hoặc{' '}
        <strong>Run anyway</strong>.
      </>
    ),
  },
  {
    title: 'Vào vườn',
    body: <>Mở CHẠM Flora trên màn hình Desktop, đăng nhập và gieo hạt đầu tiên.</>,
  },
] as const

const GROWTH = [
  { space: 'h-[330px]', flower: { stage: 1, stem: 110, head: 100 } },
  { space: 'h-[330px]', flower: { stage: 2, stem: 150, head: 140 } },
  { space: 'h-[330px]', flower: { stage: 3, stem: 185, head: 170 } },
] as const

export default function DownloadPageClient() {
  const { contact } = CHAM_BLOOM_CONTENT
  const [isDownloading, setIsDownloading] = useState(false)
  const [hasDownloaded, setHasDownloaded] = useState(false)
  const [viewing, setViewing] = useState<number | null>(null)

  const move = (direction: 1 | -1) =>
    setViewing((index) =>
      index === null ? null : (index + direction + SCREENS.length) % SCREENS.length,
    )

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success('Đã sao chép liên kết trang tải game.')
    } catch {
      toast.error('Không sao chép được liên kết. Bạn hãy sao chép từ thanh địa chỉ nhé.')
    }
  }

  const handleDownloadClick = async () => {
    if (isDownloading) return

    setIsDownloading(true)
    try {
      const response = await apiService.get<{
        isSuccess: boolean;
        downloadUrl: string;
        expiresAt: string;
        fileName: string;
        fileSizeMb: number;
      }>('/api/v1/game/download')

      if (response.data && response.data.isSuccess && response.data.downloadUrl) {
        let finalUrl = response.data.downloadUrl
        
        // Chuẩn hóa link tương đối từ backend sang tuyệt đối nếu cần
        if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
          const cleanPath = finalUrl.startsWith('/') ? finalUrl.slice(1) : finalUrl
          finalUrl = getApiUrl(cleanPath)
        }

        // Chuyển hướng trình duyệt đến link tải để tự động follow redirect 302 về file thật
        window.location.assign(finalUrl)

        setHasDownloaded(true)
        toast.success('Bắt đầu tải game! Vui lòng kiểm tra mục tải xuống trên trình duyệt của bạn.', {
          duration: 5000,
        })
      } else {
        throw new Error('Response format is invalid')
      }
    } catch (err) {
      console.error('Download error:', err)
      const error = err as { code?: number; message?: string; data?: { error?: string; retryAfterSeconds?: number } }
      
      // apiService ném ra đối tượng ApiError (chứa code, message, data)
      if (error.code === 429 || error.data?.error === 'Rate limit exceeded') {
        const retryAfterSeconds = error.data?.retryAfterSeconds || 3600
        const minutes = Math.ceil(retryAfterSeconds / 60)
        toast.error(`Bạn đã vượt quá giới hạn tải xuống (Tối đa 5 lượt/giờ). Vui lòng thử lại sau ${minutes} phút.`, {
          duration: 6000,
        })
      } else {
        toast.error(error.message || 'Không thể lấy liên kết tải game. Vui lòng thử lại sau.', {
          duration: 5000,
        })
      }
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <ChamBloomMotionProvider>
      <div className="flora">
        <Navbar />
        <main>
          <Scene
            className="dl-scene"
            planted={
              <>
                <Flower name="sen" x={3} stem={210} head={130} delay={0.1} className="max-md:hidden" />
                <Flower name="mai" x={11} stem={120} head={96} delay={0.35} className="max-md:hidden" />
                <Flower name="cuc" x={57} stem={130} head={92} delay={0.3} className="max-md:hidden" />
                <Flower name="phuong" x={88} stem={150} head={110} delay={0.2} />
                <Flower name="huongduong" x={97} stem={290} head={150} delay={0.4} className="max-md:hidden" />
              </>
            }
          >
            <div className="wrap grid items-end gap-8 pb-16 pt-28 lg:min-h-[min(100svh,860px)] lg:grid-cols-[1.35fr_1fr] lg:pb-20">
              <div className="lg:self-center lg:pb-32">
                <h1 className="text-[clamp(2.4rem,5vw,4.6rem)]!">Tải CHẠM Flora về máy</h1>
                <p className="mt-4 max-w-[34rem] text-lg font-semibold">
                  Bản dành cho máy tính Windows. Cài xong là có ngay một mảnh vườn chờ bạn gieo hạt.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  <button
                    type="button"
                    onClick={handleDownloadClick}
                    disabled={isDownloading}
                    className="btn-game"
                  >
                    <Download aria-hidden />
                    {isDownloading ? 'Đang chuẩn bị tải…' : 'Tải bản Windows'}
                  </button>
                  <button type="button" onClick={handleShare} className="btn-game btn-paper">
                    <Share2 aria-hidden />
                    Chia sẻ
                  </button>
                </div>
                <p role="status" className="font-bold empty:hidden [&:not(:empty)]:mt-4">
                  {hasDownloaded ? 'Đang tải rồi đó. Cài xong nhớ gieo hạt ngay nhé!' : ''}
                </p>
                <dl className="sheet mt-8 grid max-w-[40rem] grid-cols-2 gap-x-6 gap-y-4 px-6 py-4 sm:grid-cols-[1.5fr_1fr_1fr_0.7fr]">
                  {SPECS.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[0.9rem] text-ink-soft">{spec.label}</dt>
                      <dd className="font-bold leading-snug">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <StandingFlora
                pose="hello"
                className="mx-auto w-[130px] lg:w-[min(330px,40svh)]"
              />
            </div>
          </Scene>

          <section id="anh-game" className="dl-field scroll-mt-0! pb-24 pt-12">
            <Flower name="giay" x={4} stem={200} head={110} className="max-xl:hidden" />
            <Flower name="cuc" x={10} stem={90} head={90} delay={0.2} className="max-xl:hidden" />
            <Flower name="mai" x={91} stem={110} head={96} delay={0.1} className="max-xl:hidden" />
            <Flower name="sen" x={96} stem={230} head={120} delay={0.3} className="max-xl:hidden" />
            <div className="wrap">
              <h2>Ngó qua khu vườn</h2>
            </div>
            <div className="scrollbar-none mx-auto mt-6 flex max-w-[1240px] snap-x gap-5 overflow-x-auto scroll-px-5 px-5 pb-10 pt-4 xl:overflow-visible">
              {SCREENS.map((screen, index) => (
                <button
                  key={screen.src}
                  type="button"
                  onClick={() => setViewing(index)}
                  aria-label={`Phóng to: ${screen.alt}`}
                  className="dl-shot w-[64vw] max-w-[250px] shrink-0 cursor-zoom-in snap-start xl:w-auto xl:max-w-none xl:flex-1"
                >
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={1200}
                    height={1920}
                    sizes="260px"
                    className="h-auto w-full rounded-[1.2rem]"
                  />
                </button>
              ))}
            </div>
          </section>

          <Scene>
            <div className="wrap pt-36 max-md:pb-36 max-md:pt-24">
              <h2>Cài đặt trong ba bước</h2>
              <ol className="mt-9 grid gap-x-10 gap-y-12 md:grid-cols-3">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="flex flex-col">
                    <div className="sheet flex-1 p-6">
                      <span className="step-number">{index + 1}</span>
                      <h3 className="mt-4">{step.title}</h3>
                      <p className="mt-1.5">{step.body}</p>
                    </div>
                    {/* Mỗi bước cây lớn thêm một chút */}
                    <div className={`relative max-md:hidden ${GROWTH[index].space}`}>
                      <Flower name="sen" {...GROWTH[index].flower} x={50} delay={index * 0.2} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Scene>

          <section className="bg-white py-12 text-center">
            <div className="wrap">
              <p>
                Cài chưa được? Nhắn{' '}
                <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer" className="link">
                  Fanpage
                </a>{' '}
                hoặc gửi email tới{' '}
                <a href={`mailto:${contact.email}`} className="link">
                  {contact.email}
                </a>
                .
              </p>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>

      <DialogPrimitive.Root open={viewing !== null} onOpenChange={(open) => !open && setViewing(null)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/85" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') move(-1)
              if (event.key === 'ArrowRight') move(1)
            }}
            className="fixed left-1/2 top-1/2 z-50 flex max-h-[96svh] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 outline-none"
          >
            {viewing !== null ? (
              <>
                <DialogPrimitive.Title className="font-display text-xl text-white">
                  {SCREENS[viewing].alt}
                </DialogPrimitive.Title>
                <Image
                  src={SCREENS[viewing].src}
                  alt={SCREENS[viewing].alt}
                  width={1200}
                  height={1920}
                  sizes="500px"
                  className="h-auto max-h-[74svh] w-auto max-w-[88vw] rounded-3xl border-4 border-white"
                />
              </>
            ) : null}
            <div className="flex gap-3">
              <button type="button" onClick={() => move(-1)} aria-label="Ảnh trước" className="btn-game btn-paper btn-sm">
                <ChevronLeft aria-hidden />
              </button>
              <DialogPrimitive.Close className="btn-game btn-sm">
                <X aria-hidden />
                Đóng
              </DialogPrimitive.Close>
              <button type="button" onClick={() => move(1)} aria-label="Ảnh sau" className="btn-game btn-paper btn-sm">
                <ChevronRight aria-hidden />
              </button>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </ChamBloomMotionProvider>
  )
}
