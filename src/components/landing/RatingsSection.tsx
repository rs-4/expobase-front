import { useTranslation } from 'react-i18next';


export const RatingsSection = () => {
    const { t } = useTranslation();

    return (
        <section className="py-20 bg-background border-t border-border">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col items-center justify-center gap-8 text-center">
                    {/* Stars */}
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <span key={i} className="text-4xl">⭐</span>
                        ))}
                    </div>

                    {/* Title */}
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                        {t('ratings.title')}
                    </h3>

                    {/* Platform Ratings - Inline */}
                    <div className="flex items-center gap-6 md:gap-8 text-lg md:text-xl font-semibold text-foreground">
                        <div className="flex items-center gap-2">
                            <svg viewBox="0 0 384 512" className="w-6 h-6 fill-foreground">
                                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z" />
                            </svg>
                            <span>4.8/5</span>
                        </div>

                        <span className="text-muted-foreground">•</span>

                        <div className="flex items-center gap-2">
                            <svg viewBox="0 0 512 512" className="w-6 h-6 fill-foreground">
                                <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                            </svg>
                            <span>4.7/5</span>
                        </div>
                    </div>

                    {/* Store Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                        <a href="#" className="transition-opacity hover:opacity-80">
                            <img
                                src='/logo/apple_dark.svg'
                                alt="Download on App Store"
                                className="h-14"
                            />
                        </a>
                        <a href="#" className="transition-opacity hover:opacity-80">
                            <img
                                src='/logo/google_dark.svg'
                                alt="Get it on Google Play"
                                className="h-14"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
