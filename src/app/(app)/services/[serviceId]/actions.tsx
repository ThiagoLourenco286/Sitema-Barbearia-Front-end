"use server";
import { revalidatePath } from "next/cache";
import { deleteService } from "@/http/delete-service";
import { updateService } from "@/http/update-service";

export async function actionDeleteButton(serviceId: string) {
    try {
        await deleteService({
            serviceId,
        });
        revalidatePath("/services");
    } catch (_) { }
}


export async function actionUpdateButton(
    formData: FormData
) {
    const serviceId = formData.get("serviceId") as string

    await updateService({
        serviceId,
        title: formData.get("title") as string,
        service: formData.get("service") as string,
        description: formData.get("description") as string,
        price: Number(formData.get("price")),
        minute: Number(formData.get("minute")),
    });

    revalidatePath('/services')
}
