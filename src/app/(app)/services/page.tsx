import { getServices } from "@/http/get-services";
import { CardServices } from "./[serviceId]/card-services";
import CreateServicePage from "./create-services/page";

export default async function ServicesPage() {
    const { services } = await getServices();

    return (
        <div className="flex flex-col gap-10">
            <div className="flex justify-between items-center">
                <h2 className="uppercase text-2xl font-bold italic">
                    <span className="text-white">Gestão de </span>
                    <span className="text-yellow-400">serviços</span>
                </h2>

                <CreateServicePage />

            </div>
            <CardServices services={services} />
        </div>
    );
}
