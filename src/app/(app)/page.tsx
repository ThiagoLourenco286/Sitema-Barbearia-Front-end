import { DollarSign, Eye, Scissors, Trophy, Users } from "lucide-react";
import Link from "next/link";
import { Overview } from "@/components/overview";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getOverview } from "@/http/get-overwiew";

export default async function Home() {
  const { status, totalBarber, corteMes, faturamentoMensal, rankingBarber } =
    await getOverview();

  const posicoes = ["🥇", "🥈", "🥉"];

  return (
    <div className="grid grid-cols-4">
      <div className="bg-superfice border border-[#1C1C1C] rounded-lg p-6 space-y-6 w-62">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-[#1A1A1A] flex  items-center justify-center rounded-sm">
            <Trophy className="text-yellow-400 h-5 w-5" />
          </div>
          <h1 className="text-ardosia uppercase font-bold text-xs">
            Ranking Barber
          </h1>
        </div>
        {rankingBarber.map((rank, index) => {
          return (
            <div key={rank.id}>
              <span>
                {`${posicoes[index]} ${rank.barber.name} - ${rank.avaliaçao.toFixed(1)}`}
              </span>
            </div>
          );
        })}

        <div className="w-full h-px bg-[#1C1C1C] " />

        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h1 className="text-ardosia uppercase font-bold text-xs">
              Status Barbers
            </h1>

            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/equipe">
                  <Eye className="h-4 w-4" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>Visualizar a equipe</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-red-500/60">{`Ausentes ${status.ausente}`}</span>
            <span className="text-xs text-green-500/60">{`Disponiveis ${status.disponivel}`}</span>
            <span className="text-xs text-yellow-400/60">{`Em atendimento ${status.emAtendimento}`}</span>
            <span className="text-xs text-blue-500/60">{`Folga ${status.folga}`}</span>
          </div>
        </div>
      </div>

      <Overview
        icon={DollarSign}
        title="Receita mensal"
        subtitle={`R$ ${Number(faturamentoMensal.toFixed(2))}`}
      />

      <Overview
        icon={Users}
        title="Total de profissionais"
        subtitle={totalBarber}
      />

      <Overview icon={Scissors} title="Cortes/Mês" subtitle={corteMes} />
    </div>
  );
}
