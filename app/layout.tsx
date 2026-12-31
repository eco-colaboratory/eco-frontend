import type { Metadata } from 'next'
import { Be_Vietnam_Pro, Paytone_One } from 'next/font/google'
import './globals.css'
import { Providers } from '@/lib/providers'
import { NavigationProgress } from '@/components/navigation-progress'
import { Toaster } from '@/components/ui/sonner'
import { getSiteUrl, SITE } from '@/lib/seo/site'
import { CursorGarden } from '@/components/widget/cursor-garden'
import { Splash } from '@/components/widget/splash'
import { ScrollToTop } from '@/components/widget/scroll-to-top'

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-be-vietnam-pro',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const paytone = Paytone_One({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-paytone',
  weight: '400',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.defaultDescription,
  keywords: ['CHẠM Flora', 'game hóa', 'môi trường', 'Gen Z', 'tài trợ', 'Flow & Flora'],
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.defaultDescription,
    images: [
      {
        url: SITE.gameThumbnail.url,
        width: SITE.gameThumbnail.width,
        height: SITE.gameThumbnail.height,
        alt: SITE.gameThumbnail.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.name,
    description: SITE.defaultDescription,
    images: [SITE.gameThumbnail.url],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${paytone.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <Splash />
        <Providers>
          <NavigationProgress />
          {children}
          <ScrollToTop />
          <CursorGarden />
          <Toaster theme="light" position="bottom-center" richColors closeButton />
        </Providers>
      </body>
    </html>
  )
}
