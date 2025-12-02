import { useTranslation } from 'react-i18next';

export const AppStoreButtons = () => {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col sm:flex-row gap-2">
            <a href="https://expobase.dev" className="transition-opacity hover:opacity-80">
                <img
                    src='/logo/apple_dark.svg'
                    alt={t('app_store.app_store')}
                    className="h-14"
                />
            </a>
            <a href="https://expobase.dev" className="transition-opacity hover:opacity-80">
                <img
                    src='/logo/google_dark.svg'
                    alt={t('app_store.google_play')}
                    className="h-14"
                />
            </a>
        </div>
    );
};
