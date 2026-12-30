import Link from 'next/link'
import { CHAM_BLOOM_CONTENT } from '@/lib/content/cham-bloom-landing'

const LINKS = [
  { href: '/#about', label: 'Về Flora' },
  { href: '/#play', label: 'Trong game' },
  { href: '/#sponsorship', label: 'Gói tài trợ' },
  { href: '/#contact', label: 'Liên hệ' },
  { href: '/download', label: 'Tải game' },
  { href: '/#topup', label: 'Nạp coin' },
  { href: '/term?tab=terms', label: 'Điều khoản sử dụng' },
  { href: '/term?tab=privacy', label: 'Chính sách bảo mật' },
] as const

export function SiteFooter() {
  const { contact } = CHAM_BLOOM_CONTENT

  return (
    <footer className="bg-night text-white">
      <div className="wrap flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Cuối trang">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem]">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="underline-offset-4 hover:underline focus-visible:!outline-honey"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="/assets/proposal/CHAM-FLORA.pdf"
                download="CHAM-FLORA.pdf"
                className="underline-offset-4 hover:underline focus-visible:!outline-honey"
              >
                Proposal (PDF)
              </a>
            </li>
          </ul>
        </nav>
        <p className="shrink-0 text-sm text-white/80">{contact.copyright}</p>
      </div>
    </footer>
  )
}
