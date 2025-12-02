import { createFileRoute } from '@tanstack/react-router'
import { LegalPageLayout } from '@/components/layout/LegalPageLayout'
import { TemplateBanner } from '@/components/ui/TemplateBanner'; // DELETE THIS LINE when using template
import { seoData } from '@/data/seo'
import { useTranslation } from 'react-i18next'

export const Route = createFileRoute('/terms')({
  component: Terms,
  head: () => ({
    meta: [
      {
        title: seoData.terms.title,
      },
      {
        name: 'description',
        content: seoData.terms.description,
      },
      {
        name: 'keywords',
        content: seoData.terms.keywords || seoData.default.keywords,
      },
      {
        property: 'og:title',
        content: seoData.terms.title,
      },
      {
        property: 'og:description',
        content: seoData.terms.description,
      },
      {
        property: 'og:url',
        content: `${seoData.default.siteUrl}/terms`,
      },
    ],
  }),
})

function Terms() {
  const { t } = useTranslation();

  return (
    <>
      <LegalPageLayout titleKey="terms.title" lastUpdatedKey="terms.last_updated">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-foreground">1. {t('terms.agreement_title')}</h2>
          <p className="text-foreground/80">
            {t('terms.agreement_text')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-foreground">2. {t('terms.ip_title')}</h2>
          <p className="text-foreground/80">
            {t('terms.ip_text')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-foreground">3. {t('terms.user_title')}</h2>
          <p className="text-foreground/80">
            {t('terms.user_text')}
          </p>
          <ul className="list-disc pl-6 text-foreground/80 space-y-2 mt-4">
            <li>{t('terms.user_accurate')}</li>
            <li>{t('terms.user_maintain')}</li>
            <li>{t('terms.user_legal')}</li>
            <li>{t('terms.user_minor')}</li>
            <li>{t('terms.user_automated')}</li>
          </ul>
        </section>
      </LegalPageLayout>
      {/* DELETE THIS COMPONENT - Template demo banner */}
      <TemplateBanner />
    </>
  );
}
