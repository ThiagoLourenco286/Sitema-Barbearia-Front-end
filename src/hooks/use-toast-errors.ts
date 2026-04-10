import { useEffect } from "react";
import { toast } from "sonner";

type Errors = Record<string, string[]> | null;

type TypeSuccess = boolean;

export function useToastErros(errors: Errors) {
  useEffect(() => {
    if (!errors) return;

    Object.values(errors).forEach((error) => {
      if (error?.[0]) {
        toast.error(error[0], {
          id: error[0],
        });
      }
    });
  }, [errors]);
}

export function useToastSuccess(success: TypeSuccess, message: string | null) {
  useEffect(() => {
    if (!success) return;

    toast.success(message, {
      style: {
        background: "#16a34a",
        color: "#ffffff",
        border: "1px solid #22c55e",
      },
    });
  }, [success, message]);
}
