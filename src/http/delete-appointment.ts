import { api } from "./api-client";

interface DeleteAppointmentRequest{
    appointmentId: string
}

export async function deleteAppointment({appointmentId}: DeleteAppointmentRequest){
    await api.delete(`appointments/delete/${appointmentId}`)
}