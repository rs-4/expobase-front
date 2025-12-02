// DELETE THIS COMPONENT - This is a demo banner for the Expobase template showcase
// Remove this file and its import when using this template for your own app

import { useState } from 'react';
import { X } from 'lucide-react';

export const TemplateBanner = () => {
    const [isVisible, setIsVisible] = useState(true);

    const handleClose = () => {
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 py-4 px-6 text-center z-50">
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
                    onClick={handleClose}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:text-orange-100 transition-colors p-1"
                    aria-label="Close banner"
                >
                    <X size={20} />
                </button>
            </div>
        </div>
    );
};
