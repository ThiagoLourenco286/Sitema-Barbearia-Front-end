import type { ElementType } from "react";

interface OverviewProps {
    icon: ElementType;
    title: string;
    subtitle: string | number;
}

export async function Overview({
    icon: Icon,
    title,
    subtitle,
    ...className
}: OverviewProps) {
    return (
        <div
            className={
                `bg-superfice border border-[#1C1C1C] rounded-lg p-6 space-y-6 h-42 w-56 ${className} `
            }
        >
            <div className="h-10 w-10 bg-[#1A1A1A] flex items-center justify-center rounded-sm">
                <Icon className="text-yellow-400 h-5 w-5" />
            </div>
            <div className="flex flex-col gap-1">
                <h1 className="text-ardosia uppercase font-bold text-xs">{title}</h1>
                <span className="text-2xl font-bold text-white">{subtitle}</span>
            </div>
        </div>
    );
}
