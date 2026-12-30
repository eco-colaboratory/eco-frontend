import { CHAM_BLOOM_CONTENT } from '@/lib/content/cham-bloom-landing'
import { getSiteUrlFromRequest } from '@/lib/seo/request-site-url'
import { SITE } from '@/lib/seo/site'

export async function PageJsonLd() {
  const siteUrl = await getSiteUrlFromRequest()
  const { contact } = CHAM_BLOOM_CONTENT

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: SITE.name,
        url: siteUrl,
        description: SITE.defaultDescription,
        sameAs: [contact.facebookUrl],
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl.replace(/\/$/, '')}/assets/logo/CHAM-Flora.png`,
        },
      },
    ],
  }

  const safeJson = JSON.stringify(jsonLd).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />
  )
}
