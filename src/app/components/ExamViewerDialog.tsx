import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import {
  FlaskConical,
  Download,
  Share2,
  Printer,
  Building2,
  Calendar,
  User,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export type ExamResult = {
  label: string;
  value: string;
  unit?: string;
  ref: string;
  status: "ok" | "alert" | "warn";
  trend?: "up" | "down";
};

export type ExamDoc = {
  id: string;
  name: string;
  date: string;
  lab: string;
  professional: string;
  professionalRole: string;
  results: ExamResult[];
  conclusion: string;
  signed?: boolean;
};

const SAMPLE: ExamDoc = {
  id: "lab-2026-05-12",
  name: "Hemograma completo + Bioquímica",
  date: "12/05/2026 · 07:42",
  lab: "Laboratório Central Norte",
  professional: "Dr. Paulo Henrique",
  professionalRole: "CRBM 12.881 · Bioquímica clínica",
  signed: true,
  results: [
    { label: "Hemoglobina", value: "13,8", unit: "g/dL", ref: "12,0–16,0", status: "ok" },
    { label: "Hematócrito", value: "41,2", unit: "%", ref: "36–46", status: "ok" },
    { label: "Leucócitos", value: "7.840", unit: "/mm³", ref: "4.000–10.000", status: "ok" },
    { label: "Plaquetas", value: "240.000", unit: "/mm³", ref: "150–450k", status: "ok" },
    { label: "Glicemia jejum", value: "168", unit: "mg/dL", ref: "< 100", status: "alert", trend: "up" },
    { label: "HbA1c", value: "7,8", unit: "%", ref: "< 7,0", status: "alert", trend: "up" },
    { label: "Colesterol total", value: "198", unit: "mg/dL", ref: "< 200", status: "warn" },
    { label: "Creatinina", value: "1,1", unit: "mg/dL", ref: "0,6–1,3", status: "ok" },
  ],
  conclusion:
    "Hemograma sem alterações significativas. Glicemia em jejum e HbA1c acima do alvo terapêutico, sugerindo controle glicêmico insuficiente. Recomenda-se reavaliação do tratamento atual.",
};

const statusStyle: Record<ExamResult["status"], string> = {
  ok: "bg-emerald-50 text-emerald-700 border-emerald-100",
  warn: "bg-amber-50 text-amber-700 border-amber-100",
  alert: "bg-rose-50 text-rose-700 border-rose-100",
};

export function ExamViewerDialog({
  open,
  onOpenChange,
  exam = SAMPLE,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  exam?: ExamDoc;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-center">
              <FlaskConical className="w-4 h-4" />
            </span>
            {exam.name}
          </DialogTitle>
          <DialogDescription>
            Laudo bioquímico completo com referências e assinatura digital.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Calendar className="w-3.5 h-3.5" /> Coleta
            </div>
            <div className="text-slate-900 mt-1">{exam.date}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Building2 className="w-3.5 h-3.5" /> Laboratório
            </div>
            <div className="text-slate-900 mt-1">{exam.lab}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="flex items-center gap-1.5 text-slate-500">
              <User className="w-3.5 h-3.5" /> Responsável
            </div>
            <div className="text-slate-900 mt-1">{exam.professional}</div>
            <div className="text-slate-500">{exam.professionalRole}</div>
          </div>
        </div>

        <Separator className="my-4" />

        <h3 className="text-slate-900 mb-3" style={{ fontWeight: 600 }}>
          Resultados
        </h3>
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-left p-3">Parâmetro</th>
                <th className="text-left p-3">Resultado</th>
                <th className="text-left p-3">Referência</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {exam.results.map((r) => (
                <tr key={r.label} className="border-t border-slate-100">
                  <td className="p-3 text-slate-700">{r.label}</td>
                  <td className="p-3">
                    <span
                      className={`inline-flex items-baseline gap-1 ${
                        r.status === "alert" ? "text-rose-700" : "text-slate-900"
                      }`}
                      style={{ fontWeight: 600 }}
                    >
                      {r.value}
                      {r.unit && <span className="text-slate-500">{r.unit}</span>}
                      {r.trend === "up" && <TrendingUp className="w-3 h-3 text-rose-500" />}
                      {r.trend === "down" && <TrendingDown className="w-3 h-3 text-emerald-500" />}
                    </span>
                  </td>
                  <td className="p-3 text-slate-500">{r.ref}</td>
                  <td className="p-3">
                    <Badge
                      variant="outline"
                      className={`${statusStyle[r.status]} border`}
                    >
                      {r.status === "ok" ? "Normal" : r.status === "warn" ? "Limítrofe" : "Alterado"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 rounded-xl bg-blue-50 border border-blue-100 p-4">
          <h4 className="text-[#0F52BA] mb-1" style={{ fontWeight: 600 }}>
            Conclusão laboratorial
          </h4>
          <p className="text-slate-700 leading-relaxed">{exam.conclusion}</p>
        </div>

        {exam.signed && (
          <div className="mt-3 rounded-xl bg-emerald-50 border border-emerald-100 p-3 flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <div className="leading-snug">
              <div className="text-emerald-900">Laudo assinado digitalmente</div>
              <div className="text-emerald-700">ICP-Brasil · Hash SHA-256 verificado</div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-4">
          <Button className="rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F]">
            <Download className="w-4 h-4 mr-2" /> Baixar PDF
          </Button>
          <Button variant="outline" className="rounded-xl">
            <Printer className="w-4 h-4 mr-2" /> Imprimir
          </Button>
          <Button variant="outline" className="rounded-xl">
            <Share2 className="w-4 h-4 mr-2" /> Compartilhar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
