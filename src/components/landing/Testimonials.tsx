import { useTranslation } from 'react-i18next';
import { influencers } from '@/data/influencers';
import { reviews } from '@/data/reviews';


export const Testimonials = () => {
    const { t } = useTranslation();

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4">
                {/* Influencers Section */}
                <div className="mb-24">
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
                        {t('testimonials.influencers_title')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {influencers.map((influencer, index) => (
                            <div key={index} className="relative group rounded-3xl overflow-hidden aspect-[4/5] bg-muted">
                                {/* Image */}
                                <img
                                    src={`/avatars/influencer_${index + 1}.png`}
                                    alt={influencer.name}
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                {/* Overlay Content */}
                                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-6 flex flex-col justify-end">
                                    <p className="text-foreground text-lg font-medium mb-2 line-clamp-3">"{influencer.quote}"</p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <img
                                            src={`/avatars/influencer_${index + 1}.png`}
                                            alt={influencer.name}
                                            className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
                                        />
                                        <div>
                                            <p className="font-bold text-foreground">{influencer.name}</p>
                                            <p className="text-sm text-muted-foreground">{influencer.handle}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* User Reviews Section */}
                <div>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
                            {t('testimonials.users_title')}
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            {t('testimonials.users_subtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {reviews.map((review, index) => (
                            <div key={index} className="p-6 rounded-2xl bg-card border border-border hover:border-border/80 transition-colors shadow-lg">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <span key={i} className="text-lg">⭐</span>
                                    ))}
                                </div>
                                <p className="text-muted-foreground mb-6 leading-relaxed min-h-[3rem]">"{t(`testimonials.reviews.${review.id}`)}"</p>
                                <div className="flex items-center gap-3">
                                    <img
                                        src={`/avatars/user_${(index % 3) + 1}.png`}
                                        alt={review.name}
                                        className="w-8 h-8 rounded-full object-cover"
                                    />
                                    <span className="font-bold text-foreground text-sm">{review.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
