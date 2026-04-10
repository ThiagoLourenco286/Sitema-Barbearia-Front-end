import { api } from "./api-client"

interface signInWithPasswordRequest{
    matricula: string,
    password: string
}

interface signInWithPasswordResponse{
    token: string
}

export async function signInWithPassword({matricula, password}:signInWithPasswordRequest ) {
    const result = await api.post('session/password', {
        json: {
            matricula, 
            password
        }
    }).json<signInWithPasswordResponse>()

    return result
} 