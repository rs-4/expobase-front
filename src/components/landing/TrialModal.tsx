import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

export const TrialModal = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Open modal after 5 seconds
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
                onClick={() => setIsOpen(false)}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-md bg-card border border-border rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors p-2"
                >
                    <X size={20} />
                </button>

                <div className="text-center">
                    <div className="inline-block mb-4 text-5xl animate-bounce">🎁</div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">{t('trial.title')}</h2>
                    <p className="text-muted-foreground mb-8 text-sm">
                        {t('trial.subtitle')}
                    </p>

                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsOpen(false); }}>
                        <input
                            type="email"
                            placeholder={t('trial.email_placeholder')}
                            className="w-full px-5 py-3 rounded-xl bg-accent border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-purple-500 transition-colors"
                            required
                        />
                        <Button className="w-full h-12 text-base font-bold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                            {t('trial.cta')}
                        </Button>
                    </form>

                    <p className="mt-4 text-xs text-muted-foreground">
                        {t('trial.disclaimer')}
                    </p>
                </div>
            </div>
        </div>
    );
};
