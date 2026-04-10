"use client";
import { format, startOfToday } from "date-fns";
import {
    CalendarIcon,
    ChevronDownIcon,
    Clock,
    Loader2,
    Plus,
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
import { useFormState } from "@/hooks/use-form-state";
import { useToastErros, useToastSuccess } from "@/hooks/use-toast-errors";
import { getEquipe } from "@/http/get-equipe";
import { getServices } from "@/http/get-services";
import { cn } from "@/lib/utils";
import { actionCreateAppointmentsForm } from "./action";

export function CreateAppointmentsForm() {
    const [date, setDate] = useState<Date>();
    const [value, setValue] = useState<string>();
    const [open, setIsOpen] = useState(false);

    const [serviceValue, setServiceValue] = useState("");
    const [services, setServices] = useState<{ id: string; title: string }[]>([]);

    useEffect(() => {
        getServices().then((data) => {
            setServices(data.services);
        });
    }, []);

    const [barberValue, setBarberValue] = useState("");
    const [barbers, setBarbers] = useState<{ id: string; name: string }[]>([]);

    useEffect(() => {
        getEquipe().then((data) => {
            const formatted = data.equipes.map((item) => ({
                id: item.id,
                name: item.barber.name,
            }));

            setBarbers(formatted);
        });
    }, []);

    const [{ errors, message, success }, isPending, handleSumit] = useFormState(
        actionCreateAppointmentsForm,
        () => {
            setIsOpen(false);
        },
    );

    useEffect(() => {
        if (!message) return;

        if (success === false) {
            toast.info(message);
        }
    }, [success, message]);

    useToastErros(errors);
    useToastSuccess(success === true, "Agendamento criado!");

    return (
        <Dialog open={open} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="login" className="h-8 w-8"><Plus /></Button>
            </DialogTrigger>
            <DialogContent className="bg-superfice border-[#1C1C1C]">
                <DialogTitle className="pb-5">Criar um novo agendamento</DialogTitle>
                <form onSubmit={handleSumit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="clientName" className="text-white/80">
                            Nome do Cliente
                        </Label>
                        <Input id="clientName" name="clientName" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone" className="text-white/80">
                            Telefone do Cliente
                        </Label>
                        <IMaskInput
                            id="phone"
                            name="phone"
                            placeholder="(99) 99999-9999"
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
                        <Input id="description" name="description" />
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
                                id="scheduleAt"
                                value={date ? date.toISOString() : ""}
                                required
                            />
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        type="button"
                                        className={cn(
                                            "w-full justify-between text-left font-normal bg-base border-zinc-800 text-content-primary hover:bg-background-tertiary hover:border-border-secondary hover:text-content-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-border-brand focus:border-border-brand focus-visible:border-border-brand",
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

                                <PopoverContent className="w-auto p-0 border-none" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        disabled={(date) => date < startOfToday()}
                                        className="text-white"
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="space-y-2">
                            <Select onValueChange={setValue} value={value} name="time">
                                <SelectTrigger aria-invalid>
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-content-brand" />
                                        <SelectValue placeholder="--:-- --" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent id="time" >
                                    {TIME_OPTIONS.map((time) => (
                                        <SelectItem key={time} value={time}>
                                            {time}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <Button variant="login" type="submit">
                        {isPending ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            <p> Criar agendamento</p>
                        )}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}

const generateTimeOptions = (): string[] => {
    const times = [];

    for (let hour = 9; hour <= 21; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            if (hour === 21 && minute > 0) break;
            const timeString = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
            times.push(timeString);
        }
    }

    return times;
};

const TIME_OPTIONS = generateTimeOptions();
