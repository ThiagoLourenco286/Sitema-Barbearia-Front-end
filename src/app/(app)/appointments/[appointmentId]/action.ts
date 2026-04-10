"use server";

import { revalidatePath } from "next/cache";
import { deleteAppointment } from "@/http/delete-appointment";
import { updateAppointment } from "@/http/update-appointment";

export async function actionDeleteAppointment(appointmentId: string) {
  await deleteAppointment({
    appointmentId,
  });

  revalidatePath("/appointments");
}

export async function actionUpdateButton(formData: FormData) {
  const appointmentId = formData.get("appointmentId") as string;

  const date = formData.get("scheduleAt") as string;
  const time = formData.get("time") as string;

  if (!date || !time) {
    throw new Error("Data e hora são obrigatórias");
  }

  const [hour, minute] = time.split(":");

  const schedule = new Date(date);
  schedule.setHours(Number(hour));
  schedule.setMinutes(Number(minute));
  schedule.setSeconds(0);

  await updateAppointment({
    appointmentId,
    clientName: formData.get("clientName") as string,
    phone: formData.get("phone") as string,
    description: formData.get("description") as string,
    scheduleAt: schedule.toISOString(),
    barberId: formData.get("barberId") as string,
    serviceId: formData.get("serviceId") as string,
  });

  revalidatePath("/appointments");
}
