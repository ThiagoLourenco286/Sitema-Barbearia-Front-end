import { api } from "./api-client"

interface deleteServiceRequest{
    serviceId: string
}

export async function deleteService({serviceId}: deleteServiceRequest){
    await api.delete(`services/delete/${serviceId}`)
}