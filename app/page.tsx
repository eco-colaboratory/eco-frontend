import { buildPageMetadata } from '@/lib/seo/metadata'
import { GardenHero, PopupBook } from '@/app/(landing)/_components/cham-bloom'
import { ChamBloomMotionProvider, Navbar, SiteFooter } from '@/app/(landing)/_components/layout'
import { PageJsonLd } from '@/app/(landing)/_components/layout/page-json-ld'

export const metadata = buildPageMetadata({
  title: 'CHẠM Flora | Landing page tài trợ chiến dịch xanh cho Gen Z',
  description:
    'CHẠM Flora là dự án game hóa hành động xanh dành cho Gen Z, kết nối thương hiệu và cộng đồng qua vườn hoa ảo, điểm xanh và hiện thực hóa sân vườn thật. Trang tài trợ chính thức cho giai đoạn ra mắt 2026.',
  path: '/',
})

export default function HomePage() {
  return (
    <ChamBloomMotionProvider>
      <div className="flora">
        <PageJsonLd />
        <Navbar />
        <main>
          <GardenHero />
          <PopupBook />
        </main>
        <SiteFooter />
      </div>
    </ChamBloomMotionProvider>
  )
}
