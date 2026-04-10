import { Header } from "@/components/header/header";
import { Nav } from "@/components/nav";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default async function AppLayoyt({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <div className="grid grid-cols-[330px_1fr] min-h-screen text-ardosia">
            <Header />
            <ScrollArea className="h-screen">
                <main className="flex flex-col px-12">
                    <Nav />

                    {children}
                    <ScrollBar orientation="vertical" />
                </main>
            </ScrollArea>
        </div >
    );
}
