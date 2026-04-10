import { Skeleton } from "@/components/skeleton";


export default function AppointmentLoading() {
    return (
        <main className="flex flex-col gap-20">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                    <Skeleton className="h-7 w-52 rounded-sm" />
                    <Skeleton className="h-8 w-8 rounded-sm" />
                </div>
                <Skeleton className="h-7 w-70 rounded-sm" />
            </div>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col ">
                    <div className="grid grid-cols-[20%_25%_25%_25%_20%] pr-12">
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                    </div>
                    <div className="h-px w-full bg-[#2E2C30] my-5" />
                    <Skeleton className="h-7 w-80 rounded-sm" />
                </div>
                <div className="flex flex-col ">
                    <div className="grid grid-cols-[20%_25%_25%_25%_20%] pr-12">
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                    </div>
                    <div className="h-px w-full bg-[#2E2C30] my-5" />
                    <Skeleton className="h-7 w-80 rounded-sm" />
                </div>
                <div className="flex flex-col ">
                    <div className="grid grid-cols-[20%_25%_25%_25%_20%] pr-12">
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                        <Skeleton className="h-7 w-26 rounded-sm" />
                    </div>
                    <div className="h-px w-full bg-[#2E2C30] my-5" />
                    <Skeleton className="h-7 w-80 rounded-sm" />
                </div>
            </div>
        </main>
    )
}