import { HTTPError } from "ky";
import z from "zod";
import { signUp } from "@/http/sign-up";

const signUpForm = z
    .object({
        name: z.string().refine((value) => value.split(" ").length > 1, {
            message: "Por favor, coloque o nome completo.",
        }),
        matricula: z
            .string().nonempty("A matricula é obrigatoria.")
            .max(9, { message: "A matricula so pode ser ate 9 caracteres" }),
        password: z.string().min(6, { message: "A senha não pode ser vazia." }),
        password_confirm: z.string({ message: "Favor revisar a senha." }),
    })
    .refine((data) => data.password === data.password_confirm, {
        message: "A senha não é igual.",
        path: ["password_confirm"],
    });

export async function actionSignUpForm(data: FormData) {
    const result = signUpForm.safeParse(Object.fromEntries(data));

    if (!result.success) {
        const errors = result.error.flatten().fieldErrors;

        return {
            success: false,
            message: null,
            errors,
        };
    }

    const { name, matricula, password } = result.data;

    try {
        await signUp({
            name,
            matricula,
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
            message: "Um erro ocorreu inexperadamente, retorne mais tarde.",
            errors: null,
        };
    }

    return {
        success: true,
        message: "Cadastrado",
        errors: null
    };
}
