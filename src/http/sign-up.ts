import { api } from "./api-client";

interface SignUpRequest {
    name: string;
    matricula: string;
    password: string;
}

// biome-ignore lint/suspicious/noConfusingVoidType: <response void>
type SignUpResponse = void;

export async function signUp({name, matricula, password}: SignUpRequest): Promise<SignUpResponse> {
     await api.post('session/create', {
        json: {
            name, 
            matricula,
            password
        }
    })
}