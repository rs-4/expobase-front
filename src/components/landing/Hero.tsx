import { useTranslation } from 'react-i18next';
import { AppStoreButtons } from '@/components/ui/AppStoreButtons';



export const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="bg-background relative pt-32 pb-24 lg:pt-52 lg:pb-40 overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-purple-500/20 blur-[100px] -z-10 rounded-full opacity-60 transform-gpu will-change-transform" />

            <div className="container mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Left Column: Text Content */}
                    <div className="text-center lg:text-left">
                        {/* Users Badge */}
                        <div className="inline-flex items-center gap-3 bg-accent border border-border rounded-full px-5 py-2 mb-10 backdrop-blur-md hover:bg-accent/80 transition-all duration-300 cursor-default shadow-lg shadow-purple-500/5 group">
                            <div className="flex -space-x-3">
                                {[1, 2, 3].map((i) => (
                                    <img
                                        key={i}
                                        src={`/avatars/hero_${i}.png`}
                                        alt={`User ${i}`}
                                        className="w-8 h-8 rounded-full border-2 border-background shadow-sm object-cover"
                                    />
                                ))}
                            </div>
                            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{t('hero.badge')}</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-[70px] font-bold leading-[1.05] tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/60">
                            {t('hero.title')}
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                            {t('hero.subtitle')}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start mb-20 lg:mb-0">
                            <AppStoreButtons />
                        </div>
                    </div>

                    {/* Right Column: Phone Mockup */}
                    <div className="relative mx-auto lg:mr-0">
                        {/* Glow behind phone */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[650px] bg-gradient-to-tr from-purple-500/30 to-blue-500/30 blur-3xl -z-10 rounded-full" />

                        {/* Phone Mockup Image */}
                        <img
                            src="/mockup/hero-phone.png"
                            alt="Expobase App Interface"
                            className="scale-90 md:scale-120 w-full mx-auto drop-shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
