import { Skeleton } from "@/components/skeleton";

export default function ServicesLoading() {
    return (
        <main className="flex flex-col">

            <div className="flex flex-col gap-10">
                <div className="flex items-center justify-between">
                    <Skeleton className="h-7 w-68 rounded-sm" />
                    <Skeleton className="h-8 w-32 rounded-sm" />
                </div>

                <div className="grid grid-cols-3 gap-8">
                    <Skeleton className="w-96 h-60 rounded-2xl" />
                    <Skeleton className="w-96 h-60 rounded-2xl" />
                    <Skeleton className="w-96 h-60 rounded-2xl" />
                    <Skeleton className="w-96 h-60 rounded-2xl" />
                    <Skeleton className="w-96 h-60 rounded-2xl" />
                    <Skeleton className="w-96 h-60 rounded-2xl" />
                </div>
            </div>
        </main>
    )
}