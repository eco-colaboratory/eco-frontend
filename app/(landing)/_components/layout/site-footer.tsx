import HalftoneWordmarkFooter, { type FooterColumn } from '@/components/ui/halftone-wordmark-footer'
import { CHAM_BLOOM_CONTENT } from '@/lib/content/cham-bloom-landing'

const { contact } = CHAM_BLOOM_CONTENT

const COLUMNS: FooterColumn[] = [
  {
    title: 'Khám phá',
    links: [
      { label: 'Về Flora', href: '/#about' },
      { label: 'Trong game', href: '/#play' },
      { label: 'Tải game', href: '/download' },
      { label: 'Nạp coin', href: '/#topup' },
    ],
  },
  {
    title: 'Đồng hành',
    links: [
      { label: 'Gói tài trợ', href: '/#sponsorship' },
      { label: 'Proposal (PDF)', href: '/assets/proposal/CHAM-FLORA.pdf', download: 'CHAM-FLORA.pdf' },
      { label: 'Liên hệ', href: '/#contact' },
      { label: 'Fanpage', href: contact.facebookUrl },
    ],
  },
  {
    title: 'Quy định',
    links: [
      { label: 'Điều khoản sử dụng', href: '/term?tab=terms' },
      { label: 'Chính sách bảo mật', href: '/term?tab=privacy' },
    ],
  },
]

/** Chân trang: tên game in bằng chấm tròn, rê chuột thì chấm dạt ra, bấm thì gợn sóng. */
export function SiteFooter() {
  return (
    <HalftoneWordmarkFooter
      wordmark="cham flora"
      label="CHẠM Flora"
      meta={contact.copyright}
      columns={COLUMNS}
      backToTopLabel="Lên đầu trang ↑"
      palette={{ background: '#1c1452', ink: '#ffffff', warm: '#ffc93c' }}
      fontFamily="var(--font-paytone)"
      fontWeight={400}
      monoFamily="var(--font-sans)"
      crop={-0.14}
      grain={0.3}
      height="clamp(490px, 32vw, 640px)"
      className="[--hwf-case:none] [--hwf-size:1rem] [--hwf-track:0] [&_.hwf-brand_span]:opacity-75! [&_.hwf-brand_strong]:font-bold! [&_.hwf-col_a]:inline-block [&_.hwf-col_a]:py-1 [&_.hwf-col_a]:opacity-100! [&_.hwf-col_h3]:mb-1! [&_.hwf-col_h3]:opacity-70! [&_:focus-visible]:outline-honey!"
    />
  )
}
