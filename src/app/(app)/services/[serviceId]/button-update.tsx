"use client";

import { BadgeDollarSign, CaptionsIcon, Clock1, Pen, PenLine, ScissorsIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface UpdateServiceProps {
    service: {
        id: string;
        title: string;
        service: string;
        description: string;
        price: number;
        minute: number;
    };
    actionUpdateButton: (formData: FormData) => Promise<void>;
}

export function UpdateService({
    service,
    actionUpdateButton,
}: UpdateServiceProps) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant='edit' >
                    <PenLine />
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-lg bg-superfice border-[#1C1C1C]">
                <DialogHeader>
                    <DialogTitle className="text-white uppercase italic">Atualizar Serviço</DialogTitle>
                    <DialogDescription>
                        Edite os dados do serviço conforme necessário.
                    </DialogDescription>
                </DialogHeader>

                <form
                    action={async (formData: FormData) => {
                        await actionUpdateButton(formData);
                        setOpen(false);
                    }}
                    className="space-y-4"
                >
                    <input type="hidden" name="serviceId" value={service.id} />

                    <div className="space-y-2">
                        <Label htmlFor="title">Título</Label>
                        <div className="relative">
                            <CaptionsIcon className="absolute top-1/2 -translate-y-1/2 pl-2" />
                            <Input className="pl-8" id="title" name="title" defaultValue={service.title} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="service">Serviço</Label>
                        <div className="relative">
                            <ScissorsIcon className="absolute top-1/2 -translate-y-1/2 pl-2" />
                            <Input className="pl-8" id="service" name="service" defaultValue={service.service} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Descrição</Label>
                        <div className="relative">
                            <Pen className="absolute top-1/2 -translate-y-1/2 pl-2" />
                            <Input className="pl-8" id="description"
                                name="description"
                                defaultValue={service.description} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="price">Preço</Label>
                        <div className="relative">
                            <BadgeDollarSign className="absolute top-1/2 -translate-y-1/2 pl-2" />
                            <Input className="pl-8" id="price" name="price" defaultValue={service.price} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="minute">Tempo de Duração</Label>
                        <div className="relative">
                            <Clock1 className="absolute top-1/2 -translate-y-1/2 pl-2" />
                            <Input className="pl-8" id="minute" name="minute" defaultValue={service.minute} />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            variant='login'
                            type="submit"
                            className="w-full"
                        >
                            Salvar alterações
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
