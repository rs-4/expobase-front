// Component prop types
export interface PhoneMockupProps {
    children: React.ReactNode;
    className?: string;
    showNotch?: boolean;
}

export interface AppStoreButtonsProps {
    className?: string;
}

// Landing page data types
export interface Influencer {
    name: string;
    handle: string;
    image: string;
    quote: string;
}

export interface Review {
    id: number;
    name: string;
    rating: number;
}

export interface Feature {
    id: string;
    icon: React.ComponentType<{ size: number; className?: string }>;
    title: string;
    description: string;
    color: string;
    bg: string;
    gradient: string;
    image: string;
}

export interface FeatureConfig {
    id: string;
    icon: React.ComponentType<{ size: number; className?: string }>;
    color: string;
    bg: string;
    gradient: string;
    image: string; // Path to mockup image
}

export interface MealItem {
    name: string;
    cal: number;
    time: string;
}
