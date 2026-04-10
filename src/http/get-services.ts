import { api } from "./api-client";

interface GetServicesResponse {
  services: {
    id: string;
    title: string;
    service: string;
    description: string;
    price: number;
    minute: number;
  }[];
}

export async function getServices() {

 const result = await api
    .get("services").json<GetServicesResponse>();

  return result
}
