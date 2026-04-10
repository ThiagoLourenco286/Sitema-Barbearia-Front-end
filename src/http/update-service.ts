import { api } from "./api-client";

interface UpdateServiceRequest{
    serviceId: string, 
    title: string,
    service: string,
    description: string,
    price: number
    minute: number
}

export async function updateService({serviceId, ...data}: UpdateServiceRequest){
    await api.put(`services/update/${serviceId}`, {
        json: {
            ...data
        }
    })
}