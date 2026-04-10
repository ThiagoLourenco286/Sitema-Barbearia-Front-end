import type { Appointment } from "@/types/appointment";
import { actionUpdateButton } from "./[appointmentId]/action";
import { ButtonDelete } from "./[appointmentId]/button-delete";
import { ButtonUpdateAppointment } from "./[appointmentId]/button-update";

type AppointmentCardProps = {
  appointment: Appointment;
};

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-[20%_25%_25%_25%_20%] items-center py-3">
      <div className="text-left pr-4 md:pr-0">
        <span className="text-label-small text-content-primary font-semibold">
          {appointment.time}
        </span>
      </div>
      <span className="">{` ${appointment.clientName}`}</span>
      <span className="">{` ${appointment.barber.barber.name}`}</span>

      <div className="text-left pr-4 hidden md:block mt-1 md:mt-0 col-span-2 md:col-span-1">
        <span className="text-paragraph-small-size text-content-secondary">
          {`${appointment.service.title}`}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <ButtonUpdateAppointment
          appointment={{
            id: appointment.id,
            clientName: appointment.clientName,
            scheduleAt: appointment.scheduleAt,
            phone: appointment.phone,
            description: appointment.description,
            barberId: appointment.barber.id,
            serviceId: appointment.service.id,
          }}
          actionUpdateButton={actionUpdateButton}
        />
        <ButtonDelete appointmentId={appointment.id} />
      </div>
    </div>
  );
}
