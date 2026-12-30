import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

type SiteHeaderProps = {
  backHref?: string
  backLabel?: string
  children?: React.ReactNode
}

/** Header gọn nằm trên cảnh vườn của các trang giao dịch và tài liệu */
export function SiteHeader({
  backHref = '/',
  backLabel = 'Trang chủ',
  children,
}: SiteHeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3">
        <Link href="/" className="shrink-0 rounded-xl">
          <Image
            src="/assets/logo/CHAM-Flora.png"
            alt="CHẠM Flora, về trang chủ"
            width={1920}
            height={1051}
            sizes="100px"
            className="h-[3.25rem] w-auto"
          />
        </Link>
        <div className="flex items-center gap-3">
          {children}
          <Link href={backHref} className="btn-game btn-paper btn-sm">
            <ArrowLeft aria-hidden />
            {backLabel}
          </Link>
        </div>
      </div>
    </header>
  )
}
