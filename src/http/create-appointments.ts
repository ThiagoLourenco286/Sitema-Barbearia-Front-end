import { cookies } from "next/headers";
import { api } from "./api-client";

interface CreateAppointmentRequest {
  clientName: string;
  phone: string;
  description: string;
  scheduleAt: Date;
  barberId: string;
  serviceId: string;
}

// biome-ignore lint/suspicious/noConfusingVoidType: <Response void>
type CreateAppointmentResponse = void

export async function createAppointment({
  clientName,
  barberId,
  description,
  phone,
  scheduleAt,
  serviceId,
}: CreateAppointmentRequest): Promise<CreateAppointmentResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  await api
    .post("appointments/create", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      json: {
        clientName,
        description,
        phone,
        barberId,
        scheduleAt,
        serviceId,
      },
    })
}
