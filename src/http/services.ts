import { cookies } from "next/headers";
import { api } from "./api-client";

interface CreateServicesRequest {
  title: string;
  service: string;
  description: string;
  price: number;
  minute: number;
}

// biome-ignore lint/suspicious/noConfusingVoidType: <responde null>
type CreateServicesResponse = void;

export async function createServices({
  title,
  description,
  minute,
  price,
  service,
}: CreateServicesRequest): Promise<CreateServicesResponse> {

    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    
    await api.post('services/create-services', {
        headers:{
          Authenticate: `Bearer${token}`
        },
        json: {
            title,
            description,
            minute,
            price,
            service
        }
    })
}
