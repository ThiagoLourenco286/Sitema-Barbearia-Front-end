import type {
  Appointment,
  AppointmentPerid,
  AppointmentPeridDay,
} from "@/types/appointment";

type AppointmentPrisma = {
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
};

export const getPerid = (hour: number): AppointmentPeridDay => {
  if (hour >= 9 && hour < 12) return "morning";
  if (hour >= 13 && hour < 18) return "afternoon";
  return "evening";
};

export function groupAppointmentByPerid(
  appointments: AppointmentPrisma[],
): AppointmentPerid[] {
  
 const transformAppointments: Appointment[] = (appointments ?? []).map((apt) => {
  const date = new Date(apt.scheduleAt);

  return {
    ...apt,
    time: date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    perid: getPerid(date.getHours()),
  };
});

  const morningAppointments = transformAppointments.filter(
    (apt) => apt.perid === "morning",
  );

  const afternoonAppointments = transformAppointments.filter(
    (apt) => apt.perid === "afternoon",
  );

  const eveningAppointments = transformAppointments.filter(
    (apt) => apt.perid === "evening",
  );

  return [
    {
      title: "Manhã",
      type: "morning",
      timeRange: "09h-12h",
      appointments: morningAppointments,
    },
    {
      title: "Tarde",
      type: "afternoon",
      timeRange: "13h-18h",
      appointments: afternoonAppointments,
    },
    {
      title: "Noite",
      type: "evening",
      timeRange: "19h-21h",
      appointments: eveningAppointments,
    },
  ];
}

