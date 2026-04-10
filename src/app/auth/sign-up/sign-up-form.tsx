"use client";
import { FolderPen, Loader2, Lock, Scissors, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFormState } from "@/hooks/use-form-state";
import { useToastErros, useToastSuccess } from "@/hooks/use-toast-errors";
import { actionSignUpForm } from "./action";

export function SignUpForm() {
    const router = useRouter();

    const [{ errors, message, success }, isPending, handleSubmit] = useFormState(
        actionSignUpForm,
        () => {
            router.push("/auth/sign-in");
        },
    );

    useToastErros(errors);
    useToastSuccess(success === true, "Usuario cadastrado!");

    useEffect(() => {
        if (!message) return;

        if (success === false) {
            toast.info(message);
        }
    }, [success, message]);

    return (
        <div className="w-112.5 bg-log border border-zinc-800 rounded-xl">
            <div className="flex flex-col items-center justify-center space-y-6 py-8">
                <div className="flex gap-2">
                    <div className="bg-yellow-500 fill flex justify-center items-center px-2 rounded-md">
                        <Scissors className="h-6 w-6 fill text-base" />
                    </div>
                    <h1 className="uppercase text-3xl text-yellow-500 font-black">
                        <span className="text-white">Urban</span>
                        Admin
                    </h1>
                </div>
                <div className="flex flex-col justify-center items-center gap-2">
                    <h3 className="text-2xl text-white font-bold">Bem-vindo!</h3>
                    <p className="text-xs text-zinc-400">
                        Insira suas credenciais criar um novo usuario
                    </p>
                </div>
            </div>

            <div className="h-px bg-zinc-800 w-full" />

            <form
                onSubmit={handleSubmit}
                className="space-y-4 text-zinc-400 py-8 px-6"
            >
                <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs">
                        NOME
                    </Label>
                    <div className="relative">
                        <FolderPen className="absolute top-1/2 -translate-y-1/2 pl-2" />
                        <Input
                            className="pl-8 placeholder:text-xs"
                            name="name"
                            id="name"
                            placeholder="Nome Completo"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="matricula" className="text-xs">
                        MATRICULA
                    </Label>
                    <div className="relative">
                        <User className="absolute top-1/2 -translate-y-1/2 pl-2" />
                        <Input
                            className="pl-8 placeholder:text-xs"
                            name="matricula"
                            id="matricula"
                            placeholder="b45893"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <div>
                        <Label htmlFor="password" className="text-xs">
                            SENHA
                        </Label>
                    </div>
                    <div className="relative">
                        <Lock className="absolute top-1/2 -translate-y-1/2 pl-2" />
                        <Input
                            type="password"
                            className="pl-8"
                            name="password"
                            id="password"
                            placeholder="••••••"
                        />
                    </div>
                </div>

                <div className="space-y-2 pb-2">
                    <div>
                        <Label htmlFor="password_confirm" className="text-xs">
                            CONFIRMAR SENHA
                        </Label>
                    </div>
                    <div className="relative">
                        <Lock className="absolute top-1/2 -translate-y-1/2 pl-2" />
                        <Input
                            type="password"
                            className="pl-8"
                            name="password_confirm"
                            id="password_confirm"
                            placeholder="••••••"
                        />
                    </div>
                </div>

                <Button type="submit" variant="login" className="w-full ">
                    {isPending ? <Loader2 className="animate-spin" /> : "Criar usuario"}
                </Button>
            </form>

            <div className="h-px bg-zinc-800 w-full" />

            <div className="h-14 bg-base/50 rounded-b-xl flex items-center justify-center">
                <Link
                    href="/auth/sign-in"
                    className="text-xs flex items-start gap-1 text-zinc-400"
                >
                    Possui cadastro?
                    <span className="text-yellow-500">Faça login</span>
                </Link>
            </div>
        </div>
    );
}
