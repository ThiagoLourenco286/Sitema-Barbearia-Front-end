"use client";
import { DeleteIcon, Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { actionDeleteButton } from "./actions";


interface ButtonDeleteProps {
    serviceId: string
}

export function ButtonDelete({ serviceId }: ButtonDeleteProps) {

    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);

        await actionDeleteButton(serviceId);

        setIsDeleting(false);
    };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant='edit' size="icon" >
                    <Trash2 size={16} />
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent className="bg-superfice border-[#1C1C1C] ">
                <AlertDialogHeader>
                    <AlertDialogTitle className="text-white">Remover serviço</AlertDialogTitle>
                    <AlertDialogDescription>
                        Tem certeza que deseja remover este serviço? Esta ação não pode
                        ser desfeita.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel variant='edit'>Cancelar</AlertDialogCancel>
                    <AlertDialogAction variant='destructive' onClick={handleDelete} disabled={isDeleting}>
                        {isDeleting && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin " />
                        )}
                        Confirmar remoção
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
