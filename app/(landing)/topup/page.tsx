/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect, type CSSProperties } from 'react'
import { toast } from 'sonner'
import { useAppSelector } from '@/lib/redux/hooks'
import { selectIsAuthenticated, selectAuthToken } from '@/lib/redux/slices/authSlice'
import { AuthModal } from '@/components/widget/auth'
import { fetchTopup, type CoinPackage } from '@/lib/api/services/fetchTopup'
import { fetchAuth, type UserProfile } from '@/lib/api/services/fetchAuth'
import { ChamBloomMotionProvider, SiteFooter, SiteHeader } from '@/app/(landing)/_components/layout'
import { Flower, Scene, StandingFlora } from '@/app/(landing)/_components/scene'
import { CoinIcon } from '@/app/(landing)/_components/coin-icon'

/** Gói càng lớn, hoa càng nở và càng cao */
const PLANTS = [
  { name: 'sen', stage: 1, stem: 70, head: 104 },
  { name: 'sen', stage: 2, stem: 105, head: 128 },
  { name: 'phuong', stage: 3, stem: 140, head: 144 },
  { name: 'huongduong', stage: 3, stem: 185, head: 164 },
] as const

function plantOf(index: number, total: number) {
  if (total < 2) return PLANTS[3]
  return PLANTS[Math.round((index / (total - 1)) * (PLANTS.length - 1))]
}

const STEPS = [
  {
    title: 'Đăng nhập đúng tài khoản game',
    body: 'Coin được cộng vào tài khoản bạn đang đăng nhập trên trang này.',
  },
  {
    title: 'Chọn gói và bấm Nạp ngay',
    body: 'Trang sẽ chuyển bạn sang cổng thanh toán PayOS.',
  },
  {
    title: 'Quét mã QR để chuyển khoản',
    body: 'Chuyển đúng số tiền và nội dung. Coin tự động vào game khi giao dịch thành công.',
  },
] as const

export default function TopupPage() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const token = useAppSelector(selectAuthToken)

  const [authOpen, setAuthOpen] = useState(false)
  const [packages, setPackages] = useState<CoinPackage[]>([])
  const [profile, setProfile] = useState<UserProfile | null>(null)
  
  const [loadingPackages, setLoadingPackages] = useState(true)
  const [loadingProfile, setLoadingProfile] = useState(false)
  const [submittingId, setSubmittingId] = useState<string | null>(null)

  // Fetch danh sách gói coin
  useEffect(() => {
    async function loadPackages() {
      try {
        setLoadingPackages(true)
        const data = await fetchTopup.getPackages()
        setPackages(data)
      } catch (error: any) {
        toast.error(error.message || 'Không thể tải danh sách gói nạp. Vui lòng thử lại.')
      } finally {
        setLoadingPackages(false)
      }
    }
    loadPackages()
  }, [])

  // Fetch thông tin profile khi token / auth thay đổi
  useEffect(() => {
    async function loadProfile() {
      if (!isAuthenticated || !token) {
        setProfile(null)
        return
      }
      try {
        setLoadingProfile(true)
        const res = await fetchAuth.getProfile()
        if (res.isSuccess && res.data) {
          setProfile(res.data)
        }
      } catch (error: any) {
        console.error('Error fetching profile:', error)
      } finally {
        setLoadingProfile(false)
      }
    }
    loadProfile()
  }, [isAuthenticated, token])

  // Xử lý tạo đơn nạp coin
  const handleTopup = async (packageId: string) => {
    if (!isAuthenticated) {
      setAuthOpen(true)
      toast.info('Vui lòng đăng nhập để tiến hành nạp coin.')
      return
    }

    try {
      setSubmittingId(packageId)
      const data = await fetchTopup.createOrder(packageId)
      toast.success('Đang chuyển hướng tới trang thanh toán PayOS...')
      // Chuyển hướng người dùng sang trang thanh toán của PayOS
      window.location.assign(data.checkoutUrl)
    } catch (error: any) {
      toast.error(error.message || 'Tạo đơn hàng thất bại. Vui lòng thử lại.')
      setSubmittingId(null)
    }
  }

  const fullName =
    profile?.firstName && profile?.lastName
      ? `${profile.firstName} ${profile.lastName}`
      : profile?.username || 'Người chơi'

  return (
    <ChamBloomMotionProvider>
      <div className="flora">
        <SiteHeader />
        <main>
          <Scene tone="sunset" className="shop-scene">
            <div className="wrap grid gap-x-10 gap-y-6 pt-28 sm:pt-32 md:grid-cols-[1.4fr_1fr]">
              <div className="md:self-center">
                <h1>Nạp coin cho khu vườn</h1>
                <p className="mt-3 max-w-[34rem] text-lg">
                  Dùng coin để mua hạt giống hiếm, đồ trang trí và nâng cấp vườn trong game.
                </p>
              </div>
              {/* Flora đứng trên bảng số dư */}
              <div>
                <StandingFlora pose="hello" className="mx-auto w-[140px] max-md:hidden" />
                {isAuthenticated ? (
                  <div className="sheet relative flex flex-wrap items-center justify-between gap-4 p-5">
                    <div className="min-w-0">
                      <p className="truncate font-display text-xl">{fullName}</p>
                      <p className="truncate text-[0.95rem] text-ink-soft">
                        Cấp {profile?.level ?? 1}
                        {profile?.email ? `, ${profile.email}` : ''}
                      </p>
                    </div>
                    <p className="flex items-center gap-2 font-display text-3xl tabular-nums">
                      <CoinIcon className="size-8" />
                      {loadingProfile ? (
                        <span className="h-7 w-20 animate-pulse rounded-lg bg-line" aria-label="Đang tải số dư" />
                      ) : (
                        (profile?.currency.toLocaleString('vi-VN') ?? '0')
                      )}
                    </p>
                  </div>
                ) : (
                  <div className="sheet relative flex flex-wrap items-center justify-between gap-4 p-5">
                    <p className="max-w-[19rem]">Đăng nhập để xem số dư và nạp vào đúng tài khoản.</p>
                    <button type="button" onClick={() => setAuthOpen(true)} className="btn-game btn-sm">
                      Đăng nhập
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="wrap pb-28 pt-10">
              <h2>Chọn gói coin</h2>

              {loadingPackages ? (
                <div className="mt-40 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4" aria-label="Đang tải gói coin" role="status">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-44 animate-pulse rounded-2xl bg-white/80" />
                  ))}
                </div>
              ) : packages.length === 0 ? (
                <div className="sheet mx-auto mb-24 mt-10 max-w-[36rem] p-6">
                  <h3>Kệ hàng đang trống</h3>
                  <p className="mt-1">Chưa tải được gói coin nào. Bạn thử tải lại trang sau ít phút nhé.</p>
                  <button type="button" onClick={() => window.location.reload()} className="btn-game btn-sm mt-4">
                    Tải lại trang
                  </button>
                </div>
              ) : (
                <ul className="mt-4 grid grid-cols-2 items-end gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
                  {packages.map((pkg, index) => {
                    const plant = plantOf(index, packages.length)
                    return (
                    <li key={pkg.id}>
                      <div className="shop-plant" style={{ '--stem': `${plant.stem}px`, '--head': `${plant.head}px` } as CSSProperties}>
                        <Flower {...plant} delay={index * 0.12} />
                      </div>
                      <div className="sheet relative flex flex-col items-center p-3 pb-4 text-center sm:p-5">
                      <h3 className="flex items-center gap-1.5 text-2xl! tabular-nums">
                        <CoinIcon className="size-7" />
                        {pkg.coinAmount.toLocaleString('vi-VN')}
                        <span className="sr-only">coin</span>
                      </h3>
                      <p className="mb-4 mt-1 font-bold tabular-nums">{pkg.priceVnd.toLocaleString('vi-VN')} VNĐ</p>
                      <button
                        type="button"
                        onClick={() => handleTopup(pkg.id)}
                        disabled={submittingId !== null}
                        aria-label={`Nạp ${pkg.coinAmount.toLocaleString('vi-VN')} coin`}
                        className="btn-game btn-sm mt-auto w-full"
                      >
                        {submittingId === pkg.id ? 'Đang kết nối…' : 'Nạp ngay'}
                      </button>
                      </div>
                    </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </Scene>

          <section className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
            <div>
              <h2 className="text-[clamp(1.6rem,3vw,2.3rem)]!">Nạp thế nào?</h2>
              <ol className="mt-6 grid gap-6">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="step-number">
                      {index + 1}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="self-start rounded-3xl bg-petal-soft p-7">
              <h3>Nhớ giúp mình</h3>
              <ul className="mt-3 grid list-disc gap-2.5 pl-5">
                <li>
                  Link thanh toán có hiệu lực trong <strong>15 phút</strong>.
                </li>
                <li>
                  Mỗi link chỉ dùng <strong>một lần</strong>. Đừng chuyển khoản lại vào thông tin cũ.
                </li>
              </ul>
            </div>
          </section>
        </main>
        <SiteFooter />
        <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
      </div>
    </ChamBloomMotionProvider>
  )
}
