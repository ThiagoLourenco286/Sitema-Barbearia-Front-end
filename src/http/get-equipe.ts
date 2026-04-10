import { api } from "./api-client";

interface GetEquipeResponse {
  equipes: {
    id: string,
    barber: {
      id: string;
      name: string;
      avatar: string | null;
    };
    avaliaçao: number;
    status: string;
    functionsRole: string;
  }[];
}

export async function getEquipe() {

  const result = await api.get("equipe").json<GetEquipeResponse>();

  return result
}
