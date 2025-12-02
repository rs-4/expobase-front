import { Link } from '@tanstack/react-router';
import { AppStoreButtons } from '@/components/ui/AppStoreButtons';
import { Linkedin, Instagram } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="bg-background border-t border-border py-8 lg:py-12">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="text-2xl font-bold tracking-tighter text-foreground mb-6 block">
                            Expobase
                        </Link>
                        <div className="flex flex-col gap-4 max-w-xs origin-left scale-90 sm:scale-100">
                            <AppStoreButtons />
                        </div>
                    </div>

                    {/* Legal Column */}
                    <div>
                        <h3 className="font-bold mb-6 text-foreground">{t('footer.legal')}</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link to="/terms" className="hover:text-foreground transition-colors">{t('footer.terms')}</Link></li>
                            <li><Link to="/privacy" className="hover:text-foreground transition-colors">{t('footer.privacy')}</Link></li>
                            <li><Link to="/support" className="hover:text-foreground transition-colors">{t('footer.support')}</Link></li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="font-bold mb-6 text-foreground">{t('footer.company')}</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><a href="mailto:apply@expobase.app" className="hover:text-foreground transition-colors">{t('nav.jobs')}</a></li>
                            <li><Link to="/" className="hover:text-foreground transition-colors">{t('nav.press')}</Link></li>
                            <li><Link to="/support" className="hover:text-foreground transition-colors">{t('footer.contact')}</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center border-t border-border pt-8">
                    <p className="text-sm text-gray-500 mb-4 md:mb-0">
                        {t('footer.copyright')}
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                            <Linkedin size={20} />
                        </a>
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                            {/* TikTok Icon */}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
