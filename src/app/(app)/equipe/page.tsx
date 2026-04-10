import { getEquipe } from "@/http/get-equipe";
import { CardEquipe } from "./card-equipe";

export default async function EquipePage() {

    const { equipes } = await getEquipe()
    
    return (
        <div>
            <h2 className="uppercase text-2xl font-bold italic">
                <span className="text-white">Nossa </span>
                <span className="text-yellow-400">equipe</span>
            </h2>
            <CardEquipe equipes={equipes} />
        </div>
    );
}
