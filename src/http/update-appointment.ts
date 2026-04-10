import { cookies } from "next/headers";
import { api } from "./api-client";

interface UpdateAppointmentRequest {
  appointmentId: string;
  clientName: string;
  phone: string;
  scheduleAt: string;
  description: string;
  barberId: string;
  serviceId: string;
}

export async function updateAppointment({
  appointmentId,
  clientName,
  phone,
  scheduleAt,
  description,
  barberId,
  serviceId,
}: UpdateAppointmentRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  try {
    await api.put(`appointments/update/${appointmentId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      json: {
        clientName,
        phone,
        description,
        scheduleAt,
        barberId,
        serviceId,
      },
    }).json();
  // biome-ignore lint/suspicious/noExplicitAny: <error>
  } catch (err: any) {
    let message = "Erro ao atualizar agendamento";

    try {
      const data = await err.response.json();
      message = data.message || message;
    } catch {}

    throw new Error(message); // 🔥 repassa pro frontend
  }
}