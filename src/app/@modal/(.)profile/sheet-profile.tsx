import { format } from "date-fns";
import { Calendar, Info, LogOut, Scissors, Star, User } from "lucide-react";
import { auth } from "@/auth/auth";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { InformationProfile } from "./information-profile";

function getInicial(name: string): string {
    const inicials = name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .slice(0, 2)
        .join(" ");

    return inicials;
}

export async function SheetProfile() {
    const user = await auth();

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button
                    variant="login"
                    className="bg-yellow-400 h-12 w-12 flex items-center justify-center font-black text-base
                rounded-lg"
                >
                    {getInicial(user.name)}
                </Button>
            </SheetTrigger>

            <SheetContent showCloseButton={false} className="bg-superfice shadow-2xl border-[#1C1C1C] flex justify-between py-8 px-4">
                <SheetHeader className="flex flex-1">
                    <div className="flex justify-between items-center">
                        <div>
                            <SheetTitle className="text-3xl font-bold text-white">{user.name}</SheetTitle>
                            <span className="font-semibold text-yellow-400 italic">
                                {user.role}
                            </span>
                        </div>

                        {user.avatar === '' ? (
                            <div className="w-10 h-10 rounded-full bg-[#1C1C1C] border border-zinc-800 flex items-center justify-center">
                                <User className="w-5 h-5 text-zinc-400" />
                            </div>
                        ) : (
                            <Avatar className="w-10 h-10 rounded-full bg-[#1C1C1C] border border-zinc-800 flex items-center justify-center ">
                                <AvatarImage
                                    src={user.avatar}
                                    alt={getInicial(user.name)}
                                />
                                <AvatarFallback>{getInicial(user.name)}</AvatarFallback>
                            </Avatar>
                        )}
                    </div>

                    <SheetDescription className=" flex flex-col justify-end  flex-1 gap-5 pt-10">
                        <InformationProfile
                            icon={<Scissors className="h-5 w-5 text-base" />}
                            title="Função"
                            subTitle={user.equipes[0]?.functionsRole}
                        />
                        <InformationProfile
                            icon={<Star className="h-5 w-5 text-base" />}
                            title="Avaliação"
                            subTitle={user.equipes[0]?.avaliaçao.toFixed(2)}
                        />
                        <InformationProfile
                            icon={<Info className="h-5 w-5 text-base" />}
                            title="Status"
                            subTitle={user.equipes[0]?.status}
                        />
                        <InformationProfile
                            icon={<Calendar className="h-5 w-5 text-base" />}
                            title="Membro desde "
                            subTitle={format(user.createdAt, "dd/MM/yyyy")}
                        />
                    </SheetDescription>
                </SheetHeader>

                <div className="w-full flex items-center justify-between">
                    <span className="flex gap-1 text-sm text-yellow-400 ">
                        <p >ID:</p>
                        {user.matricula}
                    </span>

                    <Button asChild variant='edit'>
                        <a href="/api/auth/sign-out" >
                            <LogOut className="size-4" />
                            <span>
                                Sair da conta
                            </span>
                        </a>
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
