import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import type { Feature } from '@/types';
import { featuresConfig } from '@/data/features';

export const FeaturesGrid = () => {
    const { t } = useTranslation();
    const [activeFeature, setActiveFeature] = useState(0);

    const features: Feature[] = featuresConfig.map(config => ({
        ...config,
        title: t(`features.${config.id}.title`),
        description: t(`features.${config.id}.description`),
    }));

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveFeature((prev) => (prev + 1) % features.length);
        }, 7000);
        return () => clearInterval(interval);
    }, [features.length]);

    return (
        <section className="py-16 lg:py-24 bg-background">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-foreground">
                        {t('features.title')}
                    </h2>
                    <p className="text-gray-400 text-xl max-w-3xl mx-auto font-light leading-relaxed">
                        {t('features.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* Left Column: Feature List */}
                    <div className="space-y-4">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className={`p-6 rounded-2xl transition-all duration-500 cursor-pointer border group ${activeFeature === index
                                    ? 'bg-accent/50 border-border shadow-2xl shadow-primary/10 scale-[1.02]'
                                    : 'bg-transparent border-transparent hover:bg-accent/30 hover:border-border/50'
                                    }`}
                                onClick={() => setActiveFeature(index)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-xl transition-transform duration-500 group-hover:scale-110 ${feature.bg} ${feature.color}`}>
                                        <feature.icon size={28} />
                                    </div>
                                    <div>
                                        <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${activeFeature === index ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                                            {feature.title}
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed text-lg font-light">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Dynamic Phone Mockup */}
                    <div className="relative mx-auto ">
                        {/* Glow behind phone */}
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[650px] bg-gradient-to-tr ${features[activeFeature].gradient} to-transparent blur-3xl -z-10 rounded-full transition-colors duration-700 transform-gpu will-change-transform opacity-50 dark:opacity-70`} />

                        {/* Phone Mockup Image - Dynamic based on active feature */}
                        <img
                            src={features[activeFeature].image}
                            alt={features[activeFeature].title}
                            className="scale-90 md:scale-100 w-full max-w-[320px] mx-auto drop-shadow-2xl transition-all duration-500 rounded-[40px]"
                        />

                        {/* Navigation Dots */}
                        <div className="flex justify-center gap-2 mt-6">
                            {features.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveFeature(index)}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${activeFeature === index
                                            ? 'w-8 bg-primary'
                                            : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                                        }`}
                                    aria-label={`Go to feature ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
