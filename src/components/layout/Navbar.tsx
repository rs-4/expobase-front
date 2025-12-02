import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, ChevronDown, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { AppStoreButtons } from '@/components/ui/AppStoreButtons';
import { useTheme } from '@/components/theme-provider';

export const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { theme, setTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const [isBannerVisible, setIsBannerVisible] = useState(true);

    const languages = [
        { code: 'en', label: 'English', flag: '🇺🇸' },
        { code: 'fr', label: 'Français', flag: '🇫🇷' },
        { code: 'it', label: 'Italiano', flag: '🇮🇹' },
        { code: 'es', label: 'Español', flag: '🇪🇸' }
    ];

    const changeLanguage = (langCode: string) => {
        i18n.changeLanguage(langCode);
        setIsLangMenuOpen(false);
    };

    const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

    return (
        <>
            {/* DELETE THIS COMPONENT - Template demo banner */}
            {isBannerVisible && (
                <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 py-3 px-6 text-center z-50">
                    <div className="container mx-auto relative">
                        <p className="text-white text-sm md:text-base font-medium">
                            ⚡ This is a demo template available on{' '}
                            <a
                                href="https://expobase.dev"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold underline hover:text-orange-100 transition-colors"
                            >
                                expobase.dev
                            </a>{' '}
                            to create websites for your applications! 🚀
                        </p>
                        <button
                            onClick={() => setIsBannerVisible(false)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:text-orange-100 transition-colors p-1"
                            aria-label="Close banner"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>
            )}

            <nav className={`fixed ${isBannerVisible ? 'top-12' : 'top-0'} w-full z-40 backdrop-blur-xl bg-background/80 border-b border-border supports-[backdrop-filter]:bg-background/60 transform-gpu transition-all duration-300`}>
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 text-2xl font-bold tracking-tighter text-foreground logo">
                        <img src="/logo/expobase.png" alt="Expobase Logo" className="w-8 h-8" />
                        Expobase
                    </Link>

                    {/* Desktop Navigation - Left aligned */}
                    <div className="hidden lg:flex items-center gap-6 ml-12">
                        <Link to="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
                            {t('nav.home')}
                        </Link>
                        <Link to="/terms" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
                            {t('footer.terms')}
                        </Link>
                        <Link to="/privacy" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
                            {t('footer.privacy')}
                        </Link>
                        <Link to="/support" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
                            {t('footer.support')}
                        </Link>
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden lg:flex items-center lg:align-right justify-end gap-0">
                        {/* Language Switcher */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors  py-2 rounded-lg hover:bg-accent"
                            >
                                <Globe size={16} />
                                <span>{currentLang.code.toUpperCase()}</span>
                                <ChevronDown size={14} className={`transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isLangMenuOpen && (
                                <div className="absolute top-full right-0 w-40 bg-card border border-border rounded-xl shadow-xl overflow-hidden py-1">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => changeLanguage(lang.code)}
                                            className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 hover:bg-accent transition-colors ${i18n.language === lang.code ? 'text-foreground bg-accent' : 'text-muted-foreground'
                                                }`}
                                        >
                                            <span>{lang.flag}</span>
                                            <span>{lang.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Theme Toggle */}
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="p-2 rounded-lg hover:bg-accent text-foreground/80 hover:text-foreground transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <div className="scale-75 origin-right -ml-6">
                            <AppStoreButtons />
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button className="lg:hidden text-foreground p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden absolute top-20 left-0 w-full bg-background/95 border-b border-border p-6 flex flex-col gap-6 shadow-2xl backdrop-blur-xl">
                        {/* Navigation Links */}
                        <div className="flex flex-col gap-3">
                            <Link
                                to="/"
                                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-accent"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {t('nav.home')}
                            </Link>

                            <Link
                                to="/terms"
                                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-accent"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {t('footer.terms')}
                            </Link>

                            <Link
                                to="/privacy"
                                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-accent"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {t('footer.privacy')}
                            </Link>

                            <Link
                                to="/support"
                                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-accent"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {t('footer.support')}
                            </Link>
                        </div>

                        <div className="border-t border-border pt-4">
                            {/* Theme Toggle */}
                            <div className="flex items-center justify-between mb-4 px-3 py-2">
                                <span className="text-sm font-medium text-foreground/80">Theme</span>
                                <button
                                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                    className="p-2 rounded-lg bg-accent text-foreground hover:bg-accent/80 transition-colors flex items-center gap-2"
                                >
                                    {theme === 'dark' ? (
                                        <>
                                            <Sun size={18} />
                                            <span className="text-sm">Light</span>
                                        </>
                                    ) : (
                                        <>
                                            <Moon size={18} />
                                            <span className="text-sm">Dark</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Mobile Language Switcher */}
                            <div className="mb-4">
                                <p className="text-sm font-medium text-foreground/80 mb-2 px-3">Language</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => { changeLanguage(lang.code); setIsMenuOpen(false); }}
                                            className={`px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${i18n.language === lang.code
                                                ? 'bg-primary text-primary-foreground border-primary'
                                                : 'bg-accent text-foreground border-border hover:bg-accent/80'
                                                }`}
                                        >
                                            {lang.flag} {lang.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* App Store Buttons */}
                        <div className="pt-4 border-t border-border flex justify-center">
                            <AppStoreButtons />
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
};
