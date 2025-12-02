import { ReactNode, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LegalPageLayoutProps {
    titleKey: string;
    lastUpdatedKey: string;
    children: ReactNode;
}

export const LegalPageLayout = ({ titleKey, lastUpdatedKey, children }: LegalPageLayoutProps) => {
    const { t } = useTranslation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-purple-500/30">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-32 max-w-4xl">
                <h1 className="text-4xl font-bold mb-8">{t(titleKey)}</h1>
                <div className="prose prose-invert max-w-none">
                    <p className="text-muted-foreground mb-6">
                        {t(lastUpdatedKey)}: {new Date().toLocaleDateString()}
                    </p>
                    {children}
                </div>
            </main>
            <Footer />
        </div>
    );
};
