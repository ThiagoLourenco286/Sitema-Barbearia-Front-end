import { Cloudy, Moon, Sun } from "lucide-react";
import type { AppointmentPerid } from "@/types/appointment";
import { AppointmentCard } from "./appointment-card";

type PeridSectionProps = {
    perid: AppointmentPerid;
};

const peridIcons = {
    morning: <Sun className="text-yellow-400" />,
    afternoon: <Cloudy className="text-orange-400" />,
    evening: <Moon className="text-blue-400" />,
};

export async function PeridSection({ perid }: PeridSectionProps) {

    return (
        <section className="mb-8  rounded-xl">
            <div className=" items-center px-5 py-3 grid grid-cols-[20%_25%_25%_25%_20%] justify-between border-b border-[#2E2C30]">
                <div className="flex items-center gap-2">
                    {peridIcons[perid.type]}
                    <h2 className="text-label-large-size text-white">{perid?.title}</h2>
                </div>
                <span>Clientes</span>
                <span>Barbeiros</span>
                <span>Serviço</span>
                <span className="text-yellow-400/70">{perid.timeRange}</span>
            </div>

            {perid.appointments.length > 0 ? (
                <div className="px-5">
                    <div>
                        {perid.appointments.map((appointment) => {
                            return (
                                <AppointmentCard
                                    key={appointment.id}
                                    appointment={appointment}
                                />
                            );
                        })}
                    </div>
                </div>
            ) : (
                <p className="text-paragraph-small-size text-content-secondary p-5">
                    Nenhum agendamento para este período
                </p>
            )}
        </section>
    );
}
