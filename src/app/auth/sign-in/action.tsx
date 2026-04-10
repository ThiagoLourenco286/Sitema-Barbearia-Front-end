'use server'
import { HTTPError } from "ky";
import { cookies } from "next/headers";
import z from "zod";
import { signInWithPassword } from "@/http/sign-in";

const actionSignInSchema = z.object({
    matricula: z
        .string().nonempty("A matrícula não pode ser vazia.")
        .max(9, { message: "A matricula so pode ser ate 9 caracteres." }),
    password: z.string().min(6, { message: "Campo da senha não pode ser vazio." }),
});

export async function actionSignIn(data: FormData) {
    const result = actionSignInSchema.safeParse(Object.fromEntries(data));

    if (!result.success) {
        const errors = result.error.flatten().fieldErrors;

        return {
            success: false,
            message: null,
            errors,
        };
    }

    const { matricula, password } = result.data;

    try {
        const { token } = await signInWithPassword({
            matricula,
            password,
        });

        const cookistore = await cookies();
        cookistore.set("token", token, {
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });
    } catch (err) {
        if (err instanceof HTTPError) {
            const { message } = await err.response.json();

            return {
                success: false,
                message,
                errors: null
            }
        }

        return {
            success: false,
            message: 'Ocorreu um erro inesperado. Tente novamente em alguns minutos.',
            errors: null
        }
    }

    return {
        success: true,
        message: null,
        errors: null
    }
}
