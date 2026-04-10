"use client";
import { addDays, format, isValid } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
    CalendarIcon,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { NavigationButton } from "./navigation-button";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

export function DatePicker() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const dateParam = searchParams.get("date");

    const getInitialDate = useCallback(() => {
        if (!dateParam) return;

        const [year, month, day] = dateParam.split("-").map(Number);
        const parsedDate = new Date(year, month - 1, day);

        if (!isValid(parsedDate)) return new Date();

        return parsedDate;
    }, [dateParam]);

    const [date, setDate] = useState<Date | undefined>(getInitialDate);
    const [, setIsPopoverOpen] = useState(false);

    const updateURLWithDate = (selectedDate: Date | undefined) => {
        if (!selectedDate) return;

        const newParams = new URLSearchParams(searchParams.toString());
        newParams.set("date", format(selectedDate, "yyyy-MM-dd"));
        router.push(`${pathname}?${newParams.toString()}`);
    };

    const handleNavigateDay = (days: number) => {
        const newDate = addDays(date || new Date(), days);
        updateURLWithDate(newDate);
    };

    const handleDateSelect = (selectedData: Date | undefined) => {
        updateURLWithDate(selectedData);
        setIsPopoverOpen(false);
    };

    useEffect(() => {
        const newDate = getInitialDate();

        if (date?.getTime() !== newDate?.getTime()) {
            setDate(newDate);
        }
    }, [date, getInitialDate]);

    return (
        <div className="flex items-center gap-2">
            <NavigationButton
                tooltipText="Dia anterior"
                onClick={() => handleNavigateDay(-1)}
            >
                <ChevronLeft className="h-4 w-4" />
            </NavigationButton>

            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        className={cn(
                            "justify-between text-left font-normal bg-base border-zinc-800 text-content-primary hover:bg-background-tertiary hover:border-border-secondary hover:text-content-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-border-brand focus:border-border-brand focus-visible:border-zinc-800",
                            !date?.valueOf() && "text-content-secondary",
                        )}
                    >
                        <div className="flex items-center gap-2 text-white">
                            <CalendarIcon className="h-4 w-4 " />
                            {date ? (
                                format(date, "dd/MM/yyyy")
                            ) : (
                                <span>Selecione uma data</span>
                            )}
                        </div>
                        <ChevronDown className="h-4 w-4 opacity-50 text-white" />
                    </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0 border-none">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleDateSelect}
                        autoFocus
                        locale={ptBR}
                        className="border-zinc-800 text-white"
                    />
                </PopoverContent>
            </Popover>

            <NavigationButton
                tooltipText="Próximo dia"
                onClick={() => handleNavigateDay(1)}
            >
                <ChevronRight className="h-4 w-4" />
            </NavigationButton>
        </div>
    );
}
