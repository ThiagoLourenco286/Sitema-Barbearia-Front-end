export type AppointmentPeridDay = 'morning' | 'afternoon' | 'evening'

export type Appointment = {
  id: string;
  time: string;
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
  perid: AppointmentPeridDay
};

export type AppointmentPerid = {
    title: string;
    type: AppointmentPeridDay;
    timeRange: string;
    appointments: Appointment[]
}