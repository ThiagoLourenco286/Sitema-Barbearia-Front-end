import { Skeleton } from "@/components/skeleton";

export default function EquipeLoading() {
    return (
        <main className="flex flex-col gap-10">
            <Skeleton className="h-7 w-46 rounded-sm" />

            <div className="flex flex-col gap-4">
                <Skeleton className="h-32 w-full rounded-lg" />
                <Skeleton className="h-32 w-full rounded-lg" />
                <Skeleton className="h-32 w-full rounded-lg" />
            </div>
        </main>
    )
}