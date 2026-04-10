"use client";
import { Clock, Inbox } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { actionUpdateButton } from "./actions";
import { ButtonDelete } from "./button-delete";
import { UpdateService } from "./button-update";

interface Service {
    id: string;
    title: string;
    service: string;
    description: string;
    price: number;
    minute: number;
}

interface Props {
    services: Service[];
}

export function CardServices({ services }: Props) {
    // biome-ignore lint/correctness/noUnusedVariables: <router>
    const router = useRouter();
    const searchParms = useSearchParams();

    const query = searchParms.get("q");

    const s = query
        ? services.filter((service) =>
            service.title.toLowerCase().includes(query?.toLowerCase()),
        )
        : services;

    const hashSearch = s.length > 0

    return (
        <div>
            <div className="grid grid-cols-3 gap-8">
                {s?.map((service) => {
                    return (
                        <Card
                            key={service.id}
                            className="w-full max-w-sm bg-superfice border border-[#1C1C1C]  px-4"
                        >
                            <CardHeader className="flex justify-between items-center">
                                <CardTitle className="w-fit bg-[#221E12] px-2 rounded-sm">
                                    <span className="text-[#D4A017] text-sm">{service.title}</span>
                                </CardTitle>
                                <div>
                                    <UpdateService
                                        service={service}
                                        actionUpdateButton={actionUpdateButton}
                                    />
                                    <ButtonDelete serviceId={service.id} />
                                </div>
                            </CardHeader>

                            <CardContent>
                                <CardDescription className="flex flex-col gap-1">
                                    <h1 className="text-[#F1F5F9] text-xl font-bold">
                                        {service.service}
                                    </h1>
                                    <span className="text-ardosia">{service.description}</span>
                                </CardDescription>
                            </CardContent>
                            <div className="h-px bg-[#1C1C1C] w-full" />

                            <CardFooter className=" flex justify-between">
                                <span className="text-[#F1F5F9] text-lg font-bold">
                                    R$: {service.price}
                                </span>
                                <span className="text-ardosia text-sm flex items-center gap-1">
                                    {service.minute} <Clock className="h-4 w-4" />
                                </span>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
            {!hashSearch && (
                <div className="w-full h-86 border-dashed border-2 flex flex-1 rounded-lg">
                    <div className="flex flex-col justify-center items-center w-full">
                        <Inbox className="h-20 w-20 text-yellow-400" />
                        <p className="text-2xl">Nenhum serviço foi encontrado</p>
                    </div>
                </div>
            )}
        </div>
    );
}
