import { HTTPError } from "ky";
import z from "zod";
import { resetPassword } from "@/http/reset-password";

const actionResetPasswordSchema = z.object({
    code: z
        .string(),
    password: z.string().min(6, { message: "A senha não pode ser vazia." }),
    password_confirm: z.string({ message: "Favor revisar a senha." }),
}).refine((data) => data.password === data.password_confirm, {
    message: "A senha não é igual.",
    path: ["password_confirm"],
});

export async function actionResetPassword(data: FormData) {
    const result = actionResetPasswordSchema.safeParse(Object.fromEntries(data));

    if (!result.success) {
        const errors = await result.error.flatten().fieldErrors;

        return {
            success: false,
            message: null,
            errors,
        };
    }

    const { code, password } = result.data;

    try {
        await resetPassword({
            code,
            password,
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
