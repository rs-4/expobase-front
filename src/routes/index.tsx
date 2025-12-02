import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '@/components/landing/Hero'
import { FeaturesGrid } from '@/components/landing/FeaturesGrid'
import { Testimonials } from '@/components/landing/Testimonials'
import { DarkModeBanner } from '@/components/landing/DarkModeBanner'
import { RatingsSection } from '@/components/landing/RatingsSection'
import { TrialModal } from '@/components/landing/TrialModal'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

import { seoData } from '@/data/seo'

export const Route = createFileRoute('/')({
  component: Index,
  head: () => ({
    meta: [
      {
        title: seoData.home.title,
      },
      {
        name: 'description',
        content: seoData.home.description,
      },
      {
        name: 'keywords',
        content: seoData.home.keywords || seoData.default.keywords,
      },
      {
        property: 'og:title',
        content: seoData.home.title,
      },
      {
        property: 'og:description',
        content: seoData.home.description,
      },
      {
        property: 'og:url',
        content: seoData.default.siteUrl,
      },
    ],
  }),
})

function Index() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans selection:bg-purple-500/30">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturesGrid />
        <DarkModeBanner />
        <Testimonials />
        <RatingsSection />
      </main>
      <Footer />

      <TrialModal />
    </div>
  )
}
