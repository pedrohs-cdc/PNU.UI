import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, RefreshCw, Copy, AlertTriangle, ShieldCheck, Lightbulb } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { toast } from "sonner";

type Insight = {
  type: "alert" | "trend" | "suggestion";
  text: string;
};

const INSIGHTS: Insight[] = [
  {
    type: "alert",
    text: "HbA1c (7,8%) acima do alvo terapêutico há 2 medidas consecutivas — considerar ajuste de antidiabético.",
  },
  {
    type: "trend",
    text: "Pressão arterial em queda gradual (158 → 138 mmHg em 5 meses), indicando boa resposta ao tratamento atual.",
  },
  {
    type: "suggestion",
    text: "Vacina antipneumocócica em atraso conforme idade e comorbidades — sugerir aplicação no próximo retorno.",
  },
  {
    type: "trend",
    text: "Adesão à Sinvastatina abaixo de 80% — investigar barreiras (efeito adverso, custo, esquecimento).",
  },
];

const typeStyle: Record<Insight["type"], { cls: string; icon: typeof AlertTriangle; label: string }> =
  {
    alert: { cls: "bg-rose-50 text-rose-700 border-rose-100", icon: AlertTriangle, label: "Alerta" },
    trend: { cls: "bg-blue-50 text-[#0F52BA] border-blue-100", icon: Sparkles, label: "Tendência" },
    suggestion: {
      cls: "bg-emerald-50 text-emerald-700 border-emerald-100",
      icon: Lightbulb,
      label: "Sugestão",
    },
  };

export function AIClinicalSummary() {
  const [loading, setLoading] = useState(false);
  const [generation, setGeneration] = useState(0);

  const regenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setGeneration((g) => g + 1);
      setLoading(false);
    }, 900);
  };

  const summary =
    "Paciente do sexo feminino, 63 anos, em acompanhamento por DM2 e HAS. Apresenta controle pressórico em melhora progressiva, mas controle glicêmico ainda insuficiente. Adesão medicamentosa heterogênea. Recomenda-se reforço educativo, ajuste de antidiabético e atualização vacinal.";

  return (
    <div className="rounded-2xl border border-[#0F52BA]/20 bg-gradient-to-br from-blue-50/60 to-violet-50/40 p-5 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#0F52BA]/10 blur-3xl" />

      <div className="relative flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-white border border-[#0F52BA]/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#0F52BA]" />
          </span>
          <div>
            <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
              Resumo clínico inteligente
            </h3>
            <div className="flex items-center gap-2 text-slate-500">
              <Badge className="bg-white border border-[#0F52BA]/20 text-[#0F52BA] hover:bg-white">
                IA · pré-visualização
              </Badge>
              <span>Gerado agora</span>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={regenerate}
          disabled={loading}
          className="rounded-lg text-[#0F52BA]"
        >
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
          {loading ? "Gerando..." : "Regenerar"}
        </Button>
      </div>

      <motion.p
        key={generation}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative text-slate-700 leading-relaxed"
      >
        {summary}
      </motion.p>

      <div className="relative mt-4 space-y-2">
        {INSIGHTS.map((ins, i) => {
          const cfg = typeStyle[ins.type];
          return (
            <motion.div
              key={`${generation}-${i}`}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: i * 0.06 }}
              className="rounded-xl bg-white border border-slate-200 p-3 flex items-start gap-3"
            >
              <div
                className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${cfg.cls}`}
              >
                <cfg.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <Badge variant="outline" className={`border ${cfg.cls} mb-1`}>
                  {cfg.label}
                </Badge>
                <p className="text-slate-700 leading-relaxed">{ins.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="relative flex items-center justify-between mt-4 pt-4 border-t border-slate-200/70">
        <div className="flex items-center gap-2 text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          Sugestão de apoio · não substitui julgamento clínico
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            navigator.clipboard?.writeText(summary);
            toast.success("Resumo copiado para a área de transferência");
          }}
          className="rounded-lg"
        >
          <Copy className="w-3.5 h-3.5 mr-1" /> Copiar
        </Button>
      </div>
    </div>
  );
}
