import { redirect } from "next/navigation";
import { isAuthenticated } from "@/auth/auth";

export default async function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    if (await isAuthenticated()) {
        redirect("/");
    }
    return (
        <div className="flex min-h-screen">
            <div className="w-full flex justify-center items-center">{children}</div>
        </div>
    );
}
