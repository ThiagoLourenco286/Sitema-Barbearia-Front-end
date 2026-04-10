import { isSameDay, parseISO } from "date-fns";
import { DatePicker } from "@/components/date-peaker";
import { getAppointments } from "@/http/get-appointents";
import { groupAppointmentByPerid } from "@/utils/appointment-utils";
import CreateAppointments from "./create/page";
import { PeridSection } from "./perid-section";

export default async function AppointmentPage({
    searchParams,
}: {
    searchParams: Promise<{ date?: string }>;
}) {
    const { date } = await searchParams;
    const selectDate = date ? parseISO(date) : new Date();

    const { appointments } = await getAppointments();

    const filteredAppointments = appointments.filter((a) =>
        isSameDay(new Date(a.scheduleAt), selectDate)
    );

    const periods = groupAppointmentByPerid(filteredAppointments);

    return (
        <div className="space-y-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                    <h2 className="uppercase text-2xl font-bold italic">
                        <span className="text-white">Agenda</span>
                        <span className="text-yellow-400">mentos</span>
                    </h2>
                    <CreateAppointments />
                </div>
                <DatePicker />
            </div>
            {periods.map((perid) => {
                return <PeridSection perid={perid} key={perid.type} />;
            })}
        </div>
    );
}
