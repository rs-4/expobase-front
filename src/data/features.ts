import { Lock, Database, Zap, HardDrive } from 'lucide-react';
import type { FeatureConfig } from '@/types';

export const featuresConfig: FeatureConfig[] = [
    {
        id: 'auth',
        icon: Lock,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        gradient: "from-purple-500/20",
        image: "/mockup/features-settings.png"
    },
    {
        id: 'database',
        icon: Database,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        gradient: "from-blue-500/20",
        image: "/mockup/features-notif.png"
    },
    {
        id: 'realtime',
        icon: Zap,
        color: "text-green-400",
        bg: "bg-green-500/10",
        gradient: "from-green-500/20",
        image: "/mockup/features-settings.png"
    },
    {
        id: 'storage',
        icon: HardDrive,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        gradient: "from-cyan-500/20",
        image: "/mockup/features-notif.png"
    },
];
