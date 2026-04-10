import { Calendar, Cog, Scissors, SquareKanban, Users } from "lucide-react";
import { auth } from "@/auth/auth";
import { Navigation } from "./navigation";

export async function Header() {
    const user = await auth();

    return (
        <div className="border-r border-ardosia/40 bg-[#0B0B0B] flex flex-col justify-between items-center p-8">
            <nav className="flex flex-col justify-between  h-full">
                <div className="flex items-center gap-2">
                    <div className="bg-yellow-400 rounded-lg h-10 w-10 flex items-center justify-center">
                        <Scissors className="text-base" />
                    </div>
                    <h1 className="text-white font-bold italic text-2xl">
                        URBAN
                        <span className="text-yellow-400">{user.role}</span>
                    </h1>
                </div>

                <div className="w-full">
                    <Navigation
                        link="/"
                        icon={SquareKanban}
                        name="OVERVIEW"
                    />
                    <Navigation
                        link="/appointments"
                        icon={Calendar}
                        name="AGENDAMENTOS"
                    />
                    <Navigation
                        link="/services"
                        icon={Scissors}
                        name="SERVIÇOS"
                    />
                    <Navigation
                        link="/equipe"
                        icon={Users}
                        name="EQUIPE"
                    />
                    <Navigation
                        link="/"
                        icon={Cog}
                        name="AJUSTES"
                    />
                </div>
            </nav>
        </div>
    );
}
