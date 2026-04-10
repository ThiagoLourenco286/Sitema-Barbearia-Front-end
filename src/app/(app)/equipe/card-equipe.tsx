"use client";
import { Calendar, Inbox, Star } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Equipe {
    barber: {
        id: string;
        name: string;
        avatar: string | null;
    };
    avaliaçao: number;
    status: string;
    functionsRole: string;
}

interface Props {
    equipes: Equipe[];
}

export function CardEquipe({ equipes }: Props) {
    // biome-ignore lint/correctness/noUnusedVariables: <Router>
    const router = useRouter();
    const searchParms = useSearchParams();

    const query = searchParms.get("q");

    const e = query ? equipes.filter((equipe) => equipe.barber.name.toLowerCase().includes(query?.toLowerCase())) : equipes

    const hashSearch = e.length > 0

    return (
        <div>
            <div className="flex flex-col space-y-4 pt-10">
                {e.map((equipe) => {
                    return (
                        <div
                            key={equipe.barber.id}
                            className="w-full h-30 rounded-2xl bg-superfice border border-[#1C1C1C] px-10 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-5">
                                <div>
                                    {equipe.barber.avatar ? (
                                        <div className="h-20 w-20 bg-ardosia/50 rounded-2xl" />
                                    ) : (
                                        <div>
                                            <Avatar>
                                                <AvatarImage>{equipe.barber.avatar}</AvatarImage>
                                                <AvatarFallback></AvatarFallback>
                                            </Avatar>
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="text-xl font-bold text-white">
                                        {equipe.barber.name}
                                    </h3>
                                    <span>{equipe.functionsRole}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-10">
                                <div>
                                    <h2 className="flex items-center text-lg text-[#FACC15] gap-1">
                                        <Star className="h-4 w-4" />
                                        <span>
                                            {Number(String(equipe.avaliaçao).replace(",", ".")).toFixed(
                                                1,
                                            )}
                                        </span>
                                    </h2>
                                    <span className="text-sm">Avaliação</span>
                                </div>

                                <div>
                                    <span>
                                        {equipe.status === "DISPONIVEL" ? (
                                            <p className="bg-[#022C22] rounded-full p-2 text-xs font-bold text-[#22C55E]">
                                                Disponivel
                                            </p>
                                        ) : (
                                            <p className="bg-[#111827] text-[#6B7280] rounded-full p-2 text-xs font-bold">
                                                {equipe.status}
                                            </p>
                                        )}
                                    </span>
                                </div>

                                <div className="bg-[#111827] p-2 rounded-md">
                                    <Calendar />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            {!hashSearch && (
                <div className="w-full h-86 border-dashed border-2 flex flex-1 rounded-lg">
                    <div className="flex flex-col justify-center items-center w-full">
                        <Inbox className="h-20 w-20 text-yellow-400" />
                        <p className="text-2xl">Nenhuma pessoa foi encontrada</p>
                    </div>
                </div>
            )}
        </div>
    );
}
