import type { ReactElement } from "react";

interface InformationProfileProps {
    icon: ReactElement;
    title: string;
    subTitle: string;
}

export function InformationProfile({
    icon: Icon,
    title,
    subTitle,
}: InformationProfileProps) {
    return (
        <div className="flex items-center gap-3">
            <span className="bg-amber-500 h-8 w-8 flex items-center justify-center rounded-lg">
                {Icon}
            </span>
            <div className="flex flex-col">
                <span className="text-xs">
                    {title}
                </span>
                <span className="text-yellow-500 text-sm font-semibold">{subTitle}</span>
            </div>
        </div>
    );
}
