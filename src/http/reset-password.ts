import { api } from "./api-client";

interface resetPasswordRequest{
    code: string,
    password: string
}

export async function resetPassword({code, password}: resetPasswordRequest){
    await api.put('password/reset', {
        json: {
            code, 
            password
        }
    })
}