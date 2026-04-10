"use server";
import { HTTPError } from "ky";
import { revalidatePath } from "next/cache";
import z from "zod";
import { createServices } from "@/http/services";

const actionCreateServiceSchema = z.object({
    title: z
        .string().nonempty({ message: 'O campo não pode ser vazio' })
        .max(20, { message: "O nome so pode ser menor que 20 caracteres." }),
    service: z.string().nonempty({ message: 'O campo não pode ser vazio' }),
    description: z.string().nonempty({ message: 'O campo não pode ser vazio' }),
    price: z.coerce.number(),
    minute: z.coerce.number(),
})

export async function actionCreateService(data: FormData) {
    const result = actionCreateServiceSchema.safeParse(Object.fromEntries(data));

    if (!result.success) {
        const errors = result.error.flatten().fieldErrors;

        return {
            success: false,
            errors,
            message: null,
        };
    }

    const { title, minute, description, price, service } = result.data;

    try {
        await createServices({
            title,
            minute,
            description,
            price,
            service,
        });

        revalidatePath("/services");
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
        message: "Novo Serviço criado!",
        errors: null,
    };
}
