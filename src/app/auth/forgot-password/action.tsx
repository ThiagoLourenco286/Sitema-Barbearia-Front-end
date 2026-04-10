import { HTTPError } from "ky";
import z from "zod";
import { recoverPassword } from "@/http/recover-password";

const actionForgotPasswordSchema = z.object({
    matricula: z
        .string()
        .nonempty("A matrícula não pode ser vazia.")
        .max(9, { message: "A matricula so pode ser ate 9 caracteres" }),
    email: z
        .string()
        .min(6, { message: "Campo da senha não pode ser vazio." }),
});

export async function actionForgotPassword(data: FormData) {
    const result = actionForgotPasswordSchema.safeParse(Object.fromEntries(data));

    if (!result.success) {
        const errors = await result.error.flatten().fieldErrors;

        return {
            success: false,
            message: null,
            errors,
        };
    }

    const { matricula, email } = result.data;

    try {
        await recoverPassword({
            matricula,
            email,
        });
    } catch (err) {
        if (err instanceof HTTPError) {
            const { message } = await err.response.json();

            return {
                success: false,
                message,
                errors: null,
            };
        }

        return {
            success: false,
            message: "Erro inesperado, tente mais tarde.",
            errors: null,
        };
    }

    return {
        success: true,
        message: null,
        errors: null,
    };
}
