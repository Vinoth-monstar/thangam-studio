import type { ReactNode } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { useLocale } from '@/lib/locale'

import appCss from '../styles.css?url'
import { seoHead } from '@/lib/monstarx/seo'

export const Route = createRootRoute({
  head: (ctx) => {
    const seo = seoHead(ctx)
    return {
      ...seo,
      // The localized pages each supply a complete LocalBusiness graph.
      scripts: [],
      links: [
        ...seo.links,
        { rel: 'icon', type: 'image/svg+xml', href: '/brand/thangam-favicon.svg' },
        { rel: 'apple-touch-icon', href: '/brand/thangam-favicon.png' },
        { rel: 'stylesheet', href: appCss },
      ],
    }
  },
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
  const { ta } = useLocale()
  return (
    <html lang={ta ? 'ta-IN' : 'en-IN'}>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-ink text-paper antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  const { t } = useLocale()
  return (
    <>
      <a
        href="#main-content"
        className="fixed -top-20 left-4 z-50 bg-gold px-5 py-3 text-sm font-semibold text-ink focus:top-4"
      >
        {t('Skip to content', 'உள்ளடக்கத்துக்குச் செல்ல')}
      </a>
      <Outlet />
    </>
  )
}

function NotFound() {
  const { t } = useLocale()
  return (
    <main className="flex min-h-screen items-center justify-center p-8 text-center">
      <div>
        <h1 className="text-3xl font-semibold">{t('Page not found', 'பக்கம் கிடைக்கவில்லை')}</h1>
        <p className="mt-2 text-neutral-500">
          {t('The page you are looking for does not exist.', 'நீங்கள் தேடும் பக்கம் இங்கே இல்லை.')}
        </p>
      </div>
    </main>
  )
}
