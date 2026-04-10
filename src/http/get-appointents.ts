import { cookies } from "next/headers";
import { api } from "./api-client";

interface GetAppointmentsResponse {
  appointments: {
    id: string;
    clientName: string;
    phone: string;
    description: string;
    scheduleAt: Date;
    barber: {
      id: string;
      barber: {
        name: string;
        role: string;
      };
    };
    service: {
      id: string;
      price: number;
      title: string;
      service: string;
      minute: number;
    };
  }[];
}

export async function getAppointments() {

   

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const result = await api
    .get("appointments", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .json<GetAppointmentsResponse>();

  return result;
}
