import { LucideIcon } from "lucide-react";

export interface FeatureType {
    title: string;
    href: string;
    description?: string;
    icon?: LucideIcon | string;
    srcLogo?: string;
}

export interface typeKoleksiMenu {
    title: string;
    routeName: string;
    urlIcon: string;
    permission?: string;
}