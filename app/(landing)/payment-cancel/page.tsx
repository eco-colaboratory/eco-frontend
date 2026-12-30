import Link from 'next/link'
import { SiteFooter, SiteHeader } from '@/app/(landing)/_components/layout'
import { ResultScene } from '@/app/(landing)/_components/result-scene'

export default function PaymentCancelPage() {
  return (
    <div className="flora flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <ResultScene
          pose="oops"
          title="Giao dịch đã hủy"
          actions={
            <>
              <Link href="/topup" className="btn-game">
                Thử nạp lại
              </Link>
              <Link href="/" className="btn-game btn-paper">
                Về trang chủ
              </Link>
            </>
          }
        >
          <p>
            Đừng lo, <strong>tài khoản ngân hàng của bạn không bị trừ tiền</strong>.
          </p>
          <p className="mt-3">
            Muốn nạp tiếp, bạn tạo đơn mới và thanh toán trong vòng 15 phút sau khi sang trang PayOS.
          </p>
        </ResultScene>
      </main>
      <SiteFooter />
    </div>
  )
}
