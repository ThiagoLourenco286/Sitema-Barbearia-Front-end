"use client";
import { CircleX, SearchIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { cn } from "@/lib/utils";
import { Input } from "./ui/input";

export function Search() {
    const router = useRouter();
    const searchParms = useSearchParams();
    const pathName = usePathname()

    const query = searchParms.get("q") ?? "";

    const handleSearch = useCallback(
        (event: React.FormEvent) => {
            event.preventDefault();

            if (query?.trim()) {
                router.push(`${pathName}?q=${encodeURIComponent(query)}`);
            }
        },
        [query, router, pathName],
    );

    const handleQuerySearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newQuery = event.target.value;

        router.push(`${pathName}?q=${encodeURIComponent(newQuery)}`, {
            scroll: false,
        });
    };

    const resetSearch = () => {
        router.push(`${pathName}`, {
            scroll: false,
        });
    };

    return (
        <form onSubmit={handleSearch} className="relative">
            <SearchIcon className={cn("absolute h-5 w-5 top-1/2 -translate-y-1/2 left-3",
                query ? 'text-white' : ''
            )} />
            <Input type="text" value={query} placeholder="Pesquisar..." onChange={handleQuerySearch} className={cn(
                "outline-none pl-12 border rounded-3xl h-14 w-125 text-md  placeholder:text-muted-foreground",
                query ? "border-none focus-within:border-none focus-within:ring-none transition-all" : ''
            )} />

            {query && (
                <CircleX onClick={resetSearch} className="absolute h-5 w-5 top-1/2 -translate-y-1/2 right-3" />
            )}
        </form>
    );
}
