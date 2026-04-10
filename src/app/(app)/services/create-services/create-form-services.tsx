"use client";
import {
    BadgeDollarSign,
    CaptionsIcon,
    Clock1,
    Loader2,
    Pen,
    ScissorsIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFormState } from "@/hooks/use-form-state";
import { useToastErros, useToastSuccess } from "@/hooks/use-toast-errors";
import { actionCreateService } from "./action";

export function CreateFormService() {

    const [isOpen, setIsOpen] = useState(false)

    const [{ success, errors, message }, isPending, handleSumit] =
        useFormState(actionCreateService, () => {
            setIsOpen(false)
        });

    useToastErros(errors);
    useToastSuccess(success === true, "Serviço criado com sucesso!");

    useEffect(() => {
        if (!message) return;

        if (success === false) {
            toast.info(message);
        }
    }, [success, message]);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild >
                <Button variant="login" >
                    Novo Serviço
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-superfice border-[#1C1C1C]">
                <DialogTitle className="text-white uppercase italic">
                    Criar um novo serviço
                </DialogTitle>
                <DialogDescription>
                    Cadastre um novo serviço para oferecer aos seus clientes. Você
                    pode definir nome, preço, categoria, tempo de duração e uma breve
                    descrição.
                </DialogDescription>
                <form onSubmit={handleSumit} className="space-y-4">
                    <div className="flex flex-col space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Título</Label>
                            <div className="relative">
                                <CaptionsIcon className="absolute top-1/2 -translate-y-1/2 pl-2" />
                                <Input className="pl-8" id="title" name="title" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="service">Serviço</Label>
                            <div className="relative">
                                <ScissorsIcon className="absolute top-1/2 -translate-y-1/2 pl-2" />
                                <Input className="pl-8" id="service" name="service" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Descrição</Label>
                            <div className="relative">
                                <Pen className="absolute top-1/2 -translate-y-1/2 pl-2" />
                                <Input className="pl-8" id="description" name="description" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price">Preço</Label>
                            <div className="relative">
                                <BadgeDollarSign className="absolute top-1/2 -translate-y-1/2 pl-2" />
                                <Input className="pl-8" id="price" name="price" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="minute">Tempo de Duração</Label>
                            <div className="relative">
                                <Clock1 className="absolute top-1/2 -translate-y-1/2 pl-2" />
                                <Input className="pl-8" id="minute" name="minute" />
                            </div>
                        </div>
                    </div>
                    <Button variant="login" type="submit" className="w-full">
                        {isPending ? <Loader2 className="animate-spin" /> : "Confirmar"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
