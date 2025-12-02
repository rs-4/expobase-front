import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'
import { ThemeProvider } from '@/components/theme-provider'
import '../i18n'

interface MyRouterContext {
  queryClient: QueryClient
}

import { seoData } from '@/data/seo'

// ... imports

import { NotFound } from '@/components/NotFound'

export const Route = createRootRouteWithContext<MyRouterContext>()({
  notFoundComponent: NotFound,
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'robots',
        content: seoData.default.robots,
      },
      {
        name: 'author',
        content: seoData.default.author,
      },
      {
        name: 'keywords',
        content: seoData.default.keywords,
      },
      {
        property: 'og:type',
        content: seoData.default.ogType,
      },
      {
        property: 'og:site_name',
        content: seoData.default.siteName,
      },
      {
        property: 'og:locale',
        content: seoData.default.ogLocale,
      },
      {
        property: 'og:image',
        content: seoData.default.ogImage,
      },
      {
        name: 'twitter:card',
        content: seoData.default.twitterCard,
      },
      {
        name: 'twitter:site',
        content: seoData.default.twitterHandle,
      },
      {
        name: 'twitter:creator',
        content: seoData.default.twitterHandle,
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          {children}
          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
              TanStackQueryDevtools,
            ]}
          />
          <Scripts />
        </ThemeProvider>
      </body>
    </html>
  )
}
