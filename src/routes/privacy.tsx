import { createFileRoute } from '@tanstack/react-router'
import { LegalPageLayout } from '@/components/layout/LegalPageLayout'
import { TemplateBanner } from '@/components/ui/TemplateBanner'; // DELETE THIS LINE when using template
import { seoData } from '@/data/seo'
import { useTranslation } from 'react-i18next'

export const Route = createFileRoute('/privacy')({
    component: Privacy,
    head: () => ({
        meta: [
            {
                title: seoData.privacy.title,
            },
            {
                name: 'description',
                content: seoData.privacy.description,
            },
            {
                name: 'keywords',
                content: seoData.privacy.keywords || seoData.default.keywords,
            },
            {
                property: 'og:title',
                content: seoData.privacy.title,
            },
            {
                property: 'og:description',
                content: seoData.privacy.description,
            },
            {
                property: 'og:url',
                content: `${seoData.default.siteUrl}/privacy`,
            },
        ],
    }),
})

function Privacy() {
    const { t } = useTranslation();

    return (
        <>
            <LegalPageLayout titleKey="privacy.title" lastUpdatedKey="privacy.last_updated">
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-foreground">1. {t('privacy.intro_title')}</h2>
                    <p className="text-foreground/80">
                        {t('privacy.intro_text')}
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-foreground">2. {t('privacy.collect_title')}</h2>
                    <p className="text-foreground/80 mb-4">
                        {t('privacy.collect_text')}
                    </p>
                    <ul className="list-disc pl-6 text-foreground/80 space-y-2">
                        <li>{t('privacy.collect_personal')}</li>
                        <li>{t('privacy.collect_health')}</li>
                        <li>{t('privacy.collect_derivative')}</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-foreground">3. {t('privacy.use_title')}</h2>
                    <p className="text-foreground/80">
                        {t('privacy.use_text')}
                    </p>
                    <ul className="list-disc pl-6 text-foreground/80 space-y-2 mt-4">
                        <li>{t('privacy.use_account')}</li>
                        <li>{t('privacy.use_payments')}</li>
                        <li>{t('privacy.use_recommendations')}</li>
                        <li>{t('privacy.use_email')}</li>
                        <li>{t('privacy.use_transactions')}</li>
                    </ul>
                </section>
            </LegalPageLayout>
            {/* DELETE THIS COMPONENT - Template demo banner */}
            <TemplateBanner />
        </>
    );
}
