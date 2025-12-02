import { useTranslation } from 'react-i18next';
import { Link } from '@tanstack/react-router';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';

export const NotFound = () => {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans selection:bg-purple-500/30 pt-20">
            <Navbar />
            <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                    {t('not_found.title')}
                </h2>
                <p className="text-xl text-muted-foreground max-w-lg mb-10">
                    {t('not_found.description')}
                </p>
                <Link
                    to="/"
                    className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:scale-105"
                >
                    {t('not_found.button')}
                </Link>
            </main>
            <Footer />
        </div>
    );
};
