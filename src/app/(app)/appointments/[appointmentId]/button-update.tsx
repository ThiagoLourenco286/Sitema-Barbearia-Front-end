"use client";

import { format, startOfToday } from "date-fns";
import {
    CalendarIcon,
    ChevronDownIcon,
    PenLine,
    Scissors,
    Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { IMaskInput } from "react-imask";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { getEquipe } from "@/http/get-equipe";
import { getServices } from "@/http/get-services";
import { cn } from "@/lib/utils";

interface Props {
    appointment: {
        id: string;
        clientName: string;
        phone: string;
        scheduleAt: Date;
        description: string;
        barberId: string;
        serviceId: string;
    };
    actionUpdateButton: (formData: FormData) => Promise<void>;
}

export function ButtonUpdateAppointment({
    appointment,
    actionUpdateButton,
}: Props) {
    const [open, setOpen] = useState(false);
    const [date, setDate] = useState<Date>(new Date(appointment.scheduleAt));
    const [time, setTime] = useState(
        new Date(appointment.scheduleAt).toTimeString().slice(0, 5),
    );

    const [serviceValue, setServiceValue] = useState(appointment.serviceId);
    const [barberValue, setBarberValue] = useState(appointment.barberId);

    const [services, setServices] = useState<{ id: string; title: string }[]>([]);
    const [barbers, setBarbers] = useState<{ id: string; name: string }[]>([]);

    useEffect(() => {
        getServices().then((data) => setServices(data.services));
        getEquipe().then((data) => {
            const formatted = data.equipes.map((item) => ({
                id: item.id,
                name: item.barber.name,
            }));
            setBarbers(formatted);
        });
    }, []);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="edit">
                    <PenLine />
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-lg bg-superfice border-[#1C1C1C]">
                <DialogHeader>
                    <DialogTitle>Atualizar cliente</DialogTitle>
                </DialogHeader>

                <form
                    action={async (formData) => {
                        try {
                            await actionUpdateButton(formData);
                            toast.success("Alterado", {
                                style: {
                                    background: "#16a34a",
                                    color: "#ffffff",
                                    border: "1px solid #22c55e",
                                },
                            });
                            setOpen(false);
                            // biome-ignore lint/suspicious/noExplicitAny: <error>
                        } catch (error: any) {
                            toast.error(error.message, {
                                style: {
                                    background: "#dc2626",
                                    color: "#ffffff",
                                    border: "1px solid #ef4444",
                                }
                            });
                        }
                    }}
                    className="space-y-4"
                >
                    <input type="hidden" name="appointmentId" value={appointment.id} />

                    <div className="space-y-2">
                        <Label htmlFor="clientName" className="text-white/80">
                            Nome do Cliente
                        </Label>
                        <Input
                            id="clientName"
                            name="clientName"
                            defaultValue={appointment.clientName}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone" className="text-white/80">
                            Telefone do Cliente
                        </Label>
                        <IMaskInput
                            name="phone"
                            defaultValue={appointment.phone}
                            mask="(00) 00000-0000"
                            className={cn(
                                "bg-base selection:bg-zinc-800 border-zinc-800 h-9 w-full min-w-0 rounded-md border  px-3 py-1 text-ardosia shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                                "focus-visible:border-zinc-800 focus-visible:ring-base ",
                                "aria-invalid:ring-base dark:aria-invalid:ring-destructive/40 ",
                            )}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="serviceId" className="text-white/80">
                            Serviço
                        </Label>
                        <Select value={serviceValue} onValueChange={setServiceValue}>
                            <SelectTrigger className="w-full">
                                <div className="flex items-center gap-2">
                                    <Scissors className="h-4 w-4 text-content-brand" />
                                    <SelectValue placeholder="Serviço" />
                                </div>
                            </SelectTrigger>

                            <SelectContent id="serviceId" position="popper">
                                {services.map((service) => (
                                    <SelectItem key={service.id} value={service.id}>
                                        {service.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <input type="hidden" name="serviceId" value={serviceValue} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Observações do Serviço</Label>
                        <Input
                            id="description"
                            name="description"
                            defaultValue={appointment.description}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="barberId">Barbeiro</Label>
                        <Select
                            value={barberValue || undefined}
                            onValueChange={setBarberValue}
                            name="barberId"
                        >
                            <SelectTrigger className="w-full">
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4 text-content-brand" />
                                    <SelectValue placeholder="" />
                                </div>
                            </SelectTrigger>

                            <SelectContent id="barberId" position="popper">
                                {barbers.map((barber) => (
                                    <SelectItem key={barber.id} value={barber.id}>
                                        {barber.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <input type="hidden" name="barberId" value={barberValue || ""} />
                    </div>

                    <div className="flex justify-between">
                        <div className="space-y-2">
                            <input
                                type="hidden"
                                name="scheduleAt"
                                value={date.toISOString()}
                            />

                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        type="button"
                                        className={cn(
                                            "w-full justify-between text-left font-normal bg-base border-zinc-800 text-content-primary hover:bg-background-tertiary hover:border-border-secondary hover:text-content-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-border-brand focus:border-border-brand focus-visible:border-zinc-800",
                                            !date?.valueOf() && "text-content-secondary",
                                        )}
                                    >
                                        <div className="flex items-center gap-2">
                                            <CalendarIcon className=" text-content-brand" size={20} />
                                            {date?.valueOf() ? (
                                                format(date.valueOf(), "dd/MM/yyyy")
                                            ) : (
                                                <span>Selecione uma data</span>
                                            )}
                                        </div>
                                        <ChevronDownIcon className="opacity-50 h-4 w-4" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={(d) => d && setDate(d)}
                                        disabled={(d) => d < startOfToday()}
                                        className="border-zinc-800 text-white"
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div>
                            <Select value={time} onValueChange={setTime} name="time">
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {TIME_OPTIONS.map((t) => (
                                        <SelectItem key={t} value={t}>
                                            {t}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" variant="login">
                            Salvar
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

const TIME_OPTIONS = Array.from({ length: 25 }, (_, i) => {
    const hour = 9 + Math.floor(i / 2);
    const minute = i % 2 === 0 ? "00" : "30";
    return `${hour.toString().padStart(2, "0")}:${minute}`;
});
