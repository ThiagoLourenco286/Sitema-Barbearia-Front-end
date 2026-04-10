import { Bell } from "lucide-react";
import ProfilePage from "@/app/@modal/(.)profile/page";
import { auth } from "@/auth/auth";
import { Search } from "./search";

export async function Nav() {
    const user = await auth();

    const isAdmin = user.role === "ADMIN";

    return (
        <div className="flex justify-between items-center  py-12">
            <Search />
            <div className="flex items-center gap-4">
                <Bell className="h-6 w-6" />

                <div className="h-12 w-px bg-ardosia/50" />
                <div className="flex gap-4 items-center">
                    <div className="flex flex-col items-end">
                        <h1 className="text-white font-semibold italic">{user.role}</h1>
                        <p className="text-xs">
                            {isAdmin ? (
                                <span>Master Account</span>
                            ) : (
                                <span>{user.equipes[0]?.functionsRole}</span>
                            )}
                        </p>
                    </div>

                    <ProfilePage />
                </div>
            </div>
        </div>
    );
}
