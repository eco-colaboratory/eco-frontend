/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { useAppSelector } from '@/lib/redux/hooks'
import { selectIsAuthenticated, selectAuthToken } from '@/lib/redux/slices/authSlice'
import { fetchTopup, type OrderStatusResponse } from '@/lib/api/services/fetchTopup'
import { fetchAuth, type UserProfile } from '@/lib/api/services/fetchAuth'
import { SiteFooter, SiteHeader } from '@/app/(landing)/_components/layout'
import { CoinIcon } from '@/app/(landing)/_components/coin-icon'
import { ResultScene } from '@/app/(landing)/_components/result-scene'

function PaymentSuccessContent() {
  const searchParams = useSearchParams()
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const token = useAppSelector(selectAuthToken)

  const orderCodeStr = searchParams.get('orderCode')
  const orderCode = orderCodeStr ? parseInt(orderCodeStr, 10) : null

  const [statusData, setStatusData] = useState<OrderStatusResponse | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(() => {
    return orderCode ? null : 'Không tìm thấy mã đơn hàng cần xác thực.'
  })
  const [loading, setLoading] = useState(() => !!orderCode)
  const [pollCount, setPollCount] = useState(0)

  // Polling API kiểm tra trạng thái đơn hàng
  useEffect(() => {
    if (!orderCode) {
      return
    }

    if (!isAuthenticated || !token) {
      // Đợi cho đến khi trạng thái xác thực sẵn sàng
      return
    }

    let isMounted = true
    let timer: NodeJS.Timeout
    const maxAttempts = 10
    const intervalMs = 2000

    async function pollStatus() {
      try {
        const data = await fetchTopup.getOrderStatus(orderCode!)
        if (!isMounted) return

        setStatusData(data)
        
        if (data.status === 'Paid') {
          // Thanh toán thành công, fetch lại profile mới để cập nhật số coin
          try {
            const profileRes = await fetchAuth.getProfile()
            if (profileRes.isSuccess && isMounted) {
              setProfile(profileRes.data)
            }
          } catch (pe) {
            console.error('Error fetching updated profile:', pe)
          }
          setLoading(false)
        } else if (data.status !== 'Pending') {
          // Các trạng thái kết thúc khác (Cancelled, Expired)
          setLoading(false)
        } else {
          // Nếu vẫn Pending, tiếp tục poll
          if (pollCount < maxAttempts - 1) {
            setPollCount((prev) => prev + 1)
            timer = setTimeout(pollStatus, intervalMs)
          } else {
            // Đã hết số lần poll nhưng vẫn Pending
            setLoading(false)
          }
        }
      } catch (error: any) {
        if (isMounted) {
          setErrorMsg(error.message || 'Lỗi khi kiểm tra trạng thái đơn nạp.')
          setLoading(false)
        }
      }
    }

    pollStatus()

    return () => {
      isMounted = false
      if (timer) clearTimeout(timer)
    }
  }, [orderCode, isAuthenticated, token, pollCount])

  // Xử lý làm mới thủ công
  const handleManualRefresh = async () => {
    if (!orderCode) return
    try {
      setLoading(true)
      const data = await fetchTopup.getOrderStatus(orderCode)
      setStatusData(data)
      if (data.status === 'Paid') {
        const profileRes = await fetchAuth.getProfile()
        if (profileRes.isSuccess) {
          setProfile(profileRes.data)
        }
        toast.success('Xác thực thanh toán thành công!')
      } else if (data.status === 'Pending') {
        toast.info('Giao dịch vẫn đang được xử lý bởi cổng thanh toán.')
      } else {
        toast.error(`Giao dịch ở trạng thái: ${data.status}`)
      }
    } catch (error: any) {
      toast.error(error.message || 'Kiểm tra thất bại.')
    } finally {
      setLoading(false)
    }
  }

  const homeLink = (
    <Link href="/" className="btn-game btn-paper">
      Về trang chủ
    </Link>
  )

  if (!orderCode || errorMsg) {
    return (
      <ResultScene
        pose="oops"
        title="Không kiểm tra được đơn này"
        actions={
          <>
            <Link href="/topup" className="btn-game">
              Quay lại nạp coin
            </Link>
            {homeLink}
          </>
        }
      >
        <p>{errorMsg || 'Không tìm thấy mã đơn hàng, hoặc liên kết đã bị thay đổi.'}</p>
      </ResultScene>
    )
  }

  if (loading) {
    const percent = Math.min(100, (pollCount + 1) * 10)
    return (
      <ResultScene pose="hello" title="Đang kiểm tra thanh toán">
        <p>
          Đơn <strong className="tabular-nums">#{orderCode}</strong> đang được xác nhận với PayOS. Bạn giữ
          trang này mở thêm chút nhé.
        </p>
        <div
          role="progressbar"
          aria-label="Tiến độ kiểm tra"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="mt-6 h-7 overflow-hidden rounded-full border-2 border-line bg-white p-[3px]"
        >
          <div
            className="h-full origin-left rounded-full bg-leaf transition-transform duration-300"
            style={{ transform: `scaleX(${percent / 100})` }}
          />
        </div>
      </ResultScene>
    )
  }

  if (statusData?.status === 'Paid') {
    return (
      <ResultScene
        pose="yay"
        title="Nạp coin thành công!"
        actions={
          <>
            {homeLink}
            <Link href="/topup" className="btn-game">
              Nạp thêm coin
            </Link>
          </>
        }
      >
        <p>
          Đơn <strong className="select-all tabular-nums">#{orderCode}</strong> đã thanh toán xong, coin đã
          vào tài khoản game của bạn.
        </p>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
          Số dư hiện tại
          <span className="flex items-center gap-2 font-display text-3xl tabular-nums">
            <CoinIcon className="size-8" />
            {profile ? profile.currency.toLocaleString('vi-VN') : '---'}
          </span>
        </p>
      </ResultScene>
    )
  }

  if (statusData?.status === 'Pending') {
    return (
      <ResultScene
        pose="oops"
        title="Đơn đang chờ ngân hàng"
        actions={
          <>
            <button type="button" onClick={handleManualRefresh} className="btn-game">
              Kiểm tra lại
            </button>
            <Link href="/topup" className="btn-game btn-paper">
              Quay lại nạp coin
            </Link>
          </>
        }
      >
        <p>
          Chưa thấy ngân hàng báo thanh toán cho đơn <strong>#{orderCode}</strong>. Nếu bạn vừa chuyển
          khoản, hãy đợi vài phút rồi kiểm tra lại.
        </p>
        <p className="mt-3">
          Đã bị trừ tiền mà sau 10 phút coin chưa vào game? Chụp màn hình giao dịch và nhắn Fanpage CHẠM
          Flora để được hỗ trợ.
        </p>
      </ResultScene>
    )
  }

  const expired = statusData?.status === 'Expired'
  return (
    <ResultScene
      pose="oops"
      title={expired ? 'Đơn đã hết hạn' : 'Đơn đã bị hủy'}
      actions={
        <>
          <Link href="/topup" className="btn-game">
            Tạo đơn mới
          </Link>
          {homeLink}
        </>
      }
    >
      <p>
        {expired
          ? `Đơn #${orderCode} đã quá 15 phút nên không dùng được nữa. Bạn tạo đơn mới để nạp nhé.`
          : `Đơn #${orderCode} đã bị hủy. Nếu vẫn muốn nạp, bạn hãy tạo đơn mới.`}
      </p>
    </ResultScene>
  )
}

export default function PaymentSuccessPage() {
  return (
    <div className="flora flex flex-col">
      <SiteHeader backHref="/topup" backLabel="Nạp coin" />
      <main className="flex-1">
        <Suspense fallback={<p className="wrap py-40 text-center">Đang tải thông tin đơn hàng…</p>}>
          <PaymentSuccessContent />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  )
}
