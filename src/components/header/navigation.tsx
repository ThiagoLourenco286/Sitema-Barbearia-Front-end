import Link from "next/link";
import type { ComponentProps, ElementType } from "react";
import type { Button } from "../ui/button";

interface NavigationProps extends ComponentProps<typeof Button> {
    icon: ElementType;
    link: string;
    name: string;
}

export function Navigation({
    icon: Icon,
    link,
    name,
    ...props
}: NavigationProps) {
    return (
        <button

            className="w-full h-16 rounded-2xl hover:bg-yellow-400/80 hover:text-base text-ardosia pl-6 transition-colors duration-100"
            {...props}
        >
            <Link href={link} className="flex text-sm items-center gap-2">
                <Icon className="h-5 w-5" />
                <span className="font-semibold">
                    {name}
                </span>
            </Link>
        </button>
    );
}
