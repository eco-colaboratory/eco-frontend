import { Suspense } from 'react'
import LegalPageContent from './term-client'
import { SiteFooter, SiteHeader } from '@/app/(landing)/_components/layout'

export default function LegalPage() {
  return (
    <div className="flora">
      <SiteHeader />
      <main>
        <Suspense fallback={<p className="wrap py-40 text-center">Đang mở tài liệu…</p>}>
          <LegalPageContent />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  )
}
