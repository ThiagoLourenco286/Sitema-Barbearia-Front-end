"use server";
import { setHours, setMinutes, startOfToday } from "date-fns";
import { HTTPError } from "ky";
import { revalidatePath } from "next/cache";
import z from "zod";
import { createAppointment } from "@/http/create-appointments";

const actionCreateAppointmentsSchema = z.object({
  clientName: z.string({ message: "Campo não pode ser vazio" }),
  phone: z.string({ message: "Campo não pode ser vazio" }),
  description: z.string({ message: "Campo não pode ser vazio" }),
  scheduleAt: z.coerce.date().min(startOfToday(), "Data obrigatoria"),
  time: z.string().min(1, "A hora é obrigatória"),
  barberId: z.string({ message: "Campo não pode ser vazio" }),
  serviceId: z.string({ message: "Campo não pode ser vazio" }),
});

export async function actionCreateAppointmentsForm(data: FormData) {
  const result = actionCreateAppointmentsSchema.safeParse(
    Object.fromEntries(data),
  );

  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;

    return {
      success: false,
      errors,
      message: null,
    };
  }

  const {
    clientName,
    phone,
    description,
    scheduleAt,
    barberId,
    serviceId,
    time,
  } = result.data;

  const [hour, minute] = time.split(":");

  const scheduleDateTime = setMinutes(
    setHours(scheduleAt, Number(hour)),
    Number(minute),
  );

  try {
    await createAppointment({
      clientName,
      phone,
      description,
      scheduleAt: scheduleDateTime,
      barberId,
      serviceId,
    });

    revalidatePath("/appointments");
  } catch (err) {
    if (err instanceof HTTPError) {
      const data = await err.response.json();

      return {
        success: false,
        message: data.message,
        errors: null,
      };
    }

    return {
      success: false,
      message: "Um erro inesperado ocorreu, tente mais tarde.",
      errors: null,
    };
  }

  return {
    success: true,
    message: "Agendamento criado!",
    errors: null,
  };
}
