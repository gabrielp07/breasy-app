import {
    Square,
    Moon,
    Activity,
    Flower2,
    Zap,
    HelpCircle,
    LucideIcon
} from 'lucide-react';

export const getIcon = (iconName: string): LucideIcon => {
    switch (iconName) {
        case 'crop_square': return Square;
        case 'bedtime': return Moon;
        case 'graphic_eq': return Activity;
        case 'spa': return Flower2;
        case 'bolt': return Zap;
        default: return HelpCircle;
    }
};
