import { cookies } from "next/headers";
import { api } from "./api-client";

export interface GetOverviewResponse {
  status: {
    emAtendimento: number;
    disponivel: number;
    folga: number;
    ausente: number;
  };
  corteMes: number;
  rankingBarber: {
    id: string;
    barber: {
        name: string
    },
    avaliaçao: number;
    barberId: string;
  }[];
  totalBarber: number;
  faturamentoMensal: number;
}

export async function getOverview() {
  const cookieStore = cookies();
  const token = (await cookieStore).get('token')?.value

  const data = await api
    .get("", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .json<GetOverviewResponse>();

  return data;
}