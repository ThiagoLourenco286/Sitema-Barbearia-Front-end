import { api } from "./api-client";

interface recoverPasswordRequest{
    matricula: string,
    email: string
}

// biome-ignore lint/suspicious/noConfusingVoidType: <responde void>
type recoverPasswordResponse = void

export async function recoverPassword({matricula, email}: recoverPasswordRequest): Promise<recoverPasswordResponse>{
    await api.post('password/recover', {
        json: {
            matricula, 
            email
        }
    })
}