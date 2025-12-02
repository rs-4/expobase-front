import { useTranslation } from 'react-i18next';

export const DarkModeBanner = () => {
    const { t } = useTranslation();

    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="container px-4 mx-auto text-center relative z-10">
                <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium text-white/80">
                    {t('dark_mode.badge')}
                </div>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
                    {t('dark_mode.title')}
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-12">
                    {t('dark_mode.subtitle')}
                </p>

                <div className="relative max-w-4xl mx-auto">
                    {/* Glow Effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-500/20 blur-[80px] -z-10 transform-gpu will-change-transform opacity-60" />

                    {/* Image Placeholder */}
                    <div className="relative aspect-[16/9] bg-[#1a1a1a] rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="text-white/20 text-2xl font-bold animate-pulse">
                            <img src="/mockup/dark.png" alt="Dark Mode Preview"
                                className="scale-70 md:scale-80 w-full mx-auto drop-shadow-2xl"

                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
