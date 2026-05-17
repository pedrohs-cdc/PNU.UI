import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Stethoscope,
  FlaskConical,
  Pill,
  HeartPulse,
  Syringe,
  Activity,
  FileText,
  Search,
  Filter,
  Calendar as CalendarIcon,
  Building2,
  Clock,
  ChevronRight,
  Download,
  Share2,
  Printer,
  Eye,
  PenLine,
  Plus,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  User,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type Patient = {
  id: string;
  name: string;
  cpf: string;
  birth: string;
  age: number;
  gender: "M" | "F";
  bloodType: string;
  unit: string;
  risk: "Baixo" | "Moderado" | "Alto" | "Crítico";
  status: string;
};

type EventType =
  | "consulta"
  | "exame"
  | "medicacao"
  | "internacao"
  | "vacina"
  | "procedimento"
  | "documento";

type TimelineEvent = {
  id: string;
  type: EventType;
  title: string;
  unit: string;
  category: "UBS" | "Ambulatório" | "UPA" | "Hospital" | "Internação" | "Exames" | "Outros";
  pro: string;
  proRole: string;
  date: Date;
  duration?: string;
  summary: string;
  tags: string[];
  attachments?: number;
  priority?: "rotina" | "urgente" | "emergencia";
  signed?: boolean;
};

const today = new Date(2026, 4, 17, 10, 42);
const d = (year: number, month: number, day: number, h = 10, m = 0) =>
  new Date(year, month - 1, day, h, m);

const EVENTS: TimelineEvent[] = [
  {
    id: "e1",
    type: "consulta",
    title: "Consulta de retorno · Clínica Geral",
    unit: "UBS Centro-Sul",
    category: "UBS",
    pro: "Dra. Renata Costa",
    proRole: "CRM 145.892 · Clínica Geral",
    date: d(2026, 5, 17, 9, 42),
    duration: "32 min",
    summary:
      "Paciente refere melhora parcial dos sintomas. Glicemia limítrofe; ajustado plano terapêutico e solicitada nova HbA1c em 60 dias. Mantida pressão arterial em níveis levemente elevados.",
    tags: ["HAS", "DM2", "Retorno"],
    priority: "rotina",
    signed: true,
  },
  {
    id: "e2",
    type: "exame",
    title: "Hemograma completo + Glicemia em jejum",
    unit: "Laboratório Central Norte",
    category: "Exames",
    pro: "Dr. Paulo Henrique",
    proRole: "Laudo bioquímico",
    date: d(2026, 5, 14, 7, 30),
    summary:
      "Glicemia 168 mg/dL (acima da referência). Hemograma sem alterações significativas. Hemoglobina 13,8 g/dL. Plaquetas e leucócitos dentro da normalidade.",
    tags: ["Laboratório", "Alterado"],
    attachments: 3,
    priority: "rotina",
    signed: true,
  },
  {
    id: "e3",
    type: "medicacao",
    title: "Renovação de receita — Losartana 50mg",
    unit: "UBS Centro-Sul",
    category: "UBS",
    pro: "Dra. Renata Costa",
    proRole: "CRM 145.892 · Clínica Geral",
    date: d(2026, 5, 10, 11, 15),
    summary: "Receita controlada renovada por 60 dias. Orientação reforçada sobre adesão e horários.",
    tags: ["Receita digital", "Renovação"],
    attachments: 1,
    priority: "rotina",
    signed: true,
  },
  {
    id: "e4",
    type: "vacina",
    title: "Vacinação · Influenza tetravalente",
    unit: "UBS Centro-Sul · Sala de vacinas",
    category: "UBS",
    pro: "Enfª Patrícia Lopes",
    proRole: "COREN 332.117",
    date: d(2026, 4, 22, 14, 5),
    summary: "Dose única aplicada conforme campanha nacional. Sem intercorrências imediatas.",
    tags: ["Imunização", "Campanha"],
    signed: true,
  },
  {
    id: "e5",
    type: "consulta",
    title: "Consulta cardiológica",
    unit: "Ambulatório Vila Nova",
    category: "Ambulatório",
    pro: "Dr. André Lima",
    proRole: "CRM 098.231 · Cardiologia",
    date: d(2026, 3, 18, 15, 30),
    duration: "45 min",
    summary:
      "Avaliação cardiológica de rotina. ECG sem alterações isquêmicas. Mantida conduta com ajuste de Sinvastatina.",
    tags: ["Cardiologia", "ECG"],
    attachments: 2,
    priority: "rotina",
    signed: true,
  },
  {
    id: "e6",
    type: "exame",
    title: "Ecocardiograma transtorácico",
    unit: "Hospital São Lucas · Imagem",
    category: "Exames",
    pro: "Dra. Helena Martins",
    proRole: "CRM 201.445 · Ecocardiografia",
    date: d(2026, 3, 5, 9, 0),
    summary:
      "Função sistólica preservada (FEVE 62%). Hipertrofia leve do ventrículo esquerdo. Demais câmaras de dimensões normais.",
    tags: ["Imagem", "Cardiologia"],
    attachments: 4,
    priority: "rotina",
    signed: true,
  },
  {
    id: "e7",
    type: "internacao",
    title: "Internação por descompensação hipertensiva",
    unit: "Hospital Regional Norte · Enfermaria 3B",
    category: "Internação",
    pro: "Equipe Cardiologia",
    proRole: "Plantão 24h",
    date: d(2026, 1, 12, 22, 18),
    duration: "3 dias",
    summary:
      "Internação por pico hipertensivo (PA 220/130) com cefaleia intensa. Estabilizada com nitroprussiato endovenoso. Alta hospitalar após 3 dias com plano terapêutico ajustado e seguimento ambulatorial.",
    tags: ["Internação", "Urgência", "Alta médica"],
    attachments: 6,
    priority: "emergencia",
    signed: true,
  },
  {
    id: "e8",
    type: "procedimento",
    title: "MAPA · Monitorização ambulatorial 24h",
    unit: "Ambulatório Vila Nova",
    category: "Ambulatório",
    pro: "Dr. André Lima",
    proRole: "CRM 098.231 · Cardiologia",
    date: d(2026, 1, 28, 8, 0),
    summary:
      "MAPA evidenciou descenso noturno preservado, com média de 24h em 142/88 mmHg. Sugerido ajuste terapêutico.",
    tags: ["Cardiologia", "Monitorização"],
    attachments: 1,
    signed: true,
  },
  {
    id: "e9",
    type: "consulta",
    title: "Atendimento de urgência",
    unit: "UPA Zona Leste",
    category: "UPA",
    pro: "Dr. Marcos Vieira",
    proRole: "CRM 187.231 · Emergência",
    date: d(2025, 12, 19, 23, 4),
    duration: "1h 12min",
    summary:
      "Quadro de tontura e cefaleia intensa. PA aferida 198/110. Medicado e liberado após estabilização, com orientação de seguimento.",
    tags: ["Urgência", "HAS"],
    priority: "urgente",
    signed: true,
  },
  {
    id: "e10",
    type: "exame",
    title: "Hemoglobina glicada (HbA1c)",
    unit: "Laboratório Central Norte",
    category: "Exames",
    pro: "Dr. Paulo Henrique",
    proRole: "Laudo bioquímico",
    date: d(2025, 11, 4, 7, 45),
    summary: "HbA1c 8,2% (acima do alvo terapêutico). Recomendado reforço de adesão e revisão de dieta.",
    tags: ["Laboratório", "Alterado"],
    attachments: 1,
    signed: true,
  },
  {
    id: "e11",
    type: "vacina",
    title: "Vacinação · COVID-19 (reforço bivalente)",
    unit: "UBS Jardim das Flores",
    category: "UBS",
    pro: "Enfº Tiago Andrade",
    proRole: "COREN 248.901",
    date: d(2025, 9, 12, 10, 30),
    summary: "Reforço aplicado conforme calendário do PNI. Sem reações adversas.",
    tags: ["Imunização", "COVID-19"],
    signed: true,
  },
];

const typeConfig: Record<
  EventType,
  { icon: typeof Stethoscope; color: string; label: string }
> = {
  consulta: { icon: Stethoscope, color: "bg-blue-50 text-[#0F52BA] border-blue-100", label: "Consulta" },
  exame: { icon: FlaskConical, color: "bg-violet-50 text-violet-700 border-violet-100", label: "Exame" },
  medicacao: { icon: Pill, color: "bg-emerald-50 text-emerald-700 border-emerald-100", label: "Medicação" },
  internacao: { icon: HeartPulse, color: "bg-rose-50 text-rose-700 border-rose-100", label: "Internação" },
  vacina: { icon: Syringe, color: "bg-amber-50 text-amber-700 border-amber-100", label: "Vacina" },
  procedimento: { icon: Activity, color: "bg-cyan-50 text-cyan-700 border-cyan-100", label: "Procedimento" },
  documento: { icon: FileText, color: "bg-slate-100 text-slate-700 border-slate-200", label: "Documento" },
};

const priorityStyles: Record<NonNullable<TimelineEvent["priority"]>, string> = {
  rotina: "bg-slate-100 text-slate-700",
  urgente: "bg-amber-100 text-amber-800",
  emergencia: "bg-rose-100 text-rose-800",
};

const monthLabel = (date: Date) =>
  date
    .toLocaleDateString("pt-BR", { month: "long", year: "numeric" })
    .replace(/^./, (c) => c.toUpperCase());

const relative = (date: Date) => {
  const diff = Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return "Hoje";
  if (diff === 1) return "Ontem";
  if (diff < 7) return `Há ${diff} dias`;
  if (diff < 30) return `Há ${Math.floor(diff / 7)} semanas`;
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
};

const FILTERS: { value: EventType | "todos"; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "consulta", label: "Consultas" },
  { value: "exame", label: "Exames" },
  { value: "medicacao", label: "Medicações" },
  { value: "internacao", label: "Internações" },
  { value: "vacina", label: "Vacinas" },
  { value: "procedimento", label: "Procedimentos" },
];

export function MedicalTimeline({
  patient,
  onBack,
}: {
  patient: Patient;
  onBack: () => void;
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("todos");
  const [period, setPeriod] = useState<string>("12m");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<TimelineEvent | null>(EVENTS[0]);

  const filtered = useMemo(() => {
    const cutoff = new Date(today);
    if (period === "30d") cutoff.setDate(cutoff.getDate() - 30);
    else if (period === "6m") cutoff.setMonth(cutoff.getMonth() - 6);
    else if (period === "12m") cutoff.setMonth(cutoff.getMonth() - 12);
    else cutoff.setFullYear(2000);

    const q = query.trim().toLowerCase();
    return EVENTS.filter((e) => {
      if (filter !== "todos" && e.type !== filter) return false;
      if (e.date < cutoff) return false;
      if (
        q &&
        !(
          e.title.toLowerCase().includes(q) ||
          e.summary.toLowerCase().includes(q) ||
          e.pro.toLowerCase().includes(q) ||
          e.unit.toLowerCase().includes(q)
        )
      )
        return false;
      return true;
    }).sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [filter, period, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, TimelineEvent[]>();
    for (const e of filtered) {
      const key = monthLabel(e.date);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(e);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { todos: filtered.length };
    for (const e of filtered) c[e.type] = (c[e.type] ?? 0) + 1;
    return c;
  }, [filtered]);

  const initials = patient.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");

  return (
    <div className="min-h-screen w-full bg-[#F6F8FB] text-slate-800">
      {/* Topbar */}
      <header
        aria-label="Cabeçalho da timeline médica"
        className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 lg:px-10 py-4 flex items-center gap-4"
      >
        <Button
          variant="ghost"
          onClick={onBack}
          className="rounded-xl text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Voltar à ficha
        </Button>
        <div className="hidden md:flex items-center gap-2 text-slate-500">
          <span>Pacientes</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>{patient.name}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900">Timeline médica</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" className="rounded-xl border-slate-200 hidden sm:inline-flex">
            <Printer className="w-4 h-4 mr-2" /> Imprimir
          </Button>
          <Button variant="outline" className="rounded-xl border-slate-200 hidden sm:inline-flex">
            <Download className="w-4 h-4 mr-2" /> Exportar PDF
          </Button>
          <Button className="rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F] text-white shadow-[0_8px_24px_-8px_rgba(15,82,186,0.5)]">
            <Plus className="w-4 h-4 mr-2" /> Novo evento
          </Button>
        </div>
      </header>

      <main className="p-6 lg:p-10 space-y-6" aria-label="Timeline médica">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-gradient-to-br from-[#0A3D8F] via-[#0F52BA] to-[#0A6FB8] p-6 lg:p-8 text-white relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "26px 26px",
            }}
          />
          <div className="absolute -top-20 -right-10 w-72 h-72 rounded-full bg-[#22D3A1]/20 blur-3xl" />
          <div className="relative flex flex-col lg:flex-row lg:items-center gap-6">
            <Avatar className="w-16 h-16 ring-4 ring-white/20">
              <AvatarFallback className="bg-white text-[#0F52BA]" style={{ fontWeight: 600 }}>
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 mb-2">
                <Clock className="w-3.5 h-3.5" />
                <span className="tracking-wide">Linha do tempo clínica</span>
              </div>
              <h1 className="text-white tracking-tight" style={{ fontSize: "1.875rem", fontWeight: 600 }}>
                {patient.name}
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-white/80">
                <span>CPF {patient.cpf}</span>
                <span>· {patient.age} anos</span>
                <span>· {patient.unit}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: "Eventos totais", value: EVENTS.length, icon: Activity },
                { label: "Consultas", value: counts.consulta ?? 0, icon: Stethoscope },
                { label: "Exames", value: counts.exame ?? 0, icon: FlaskConical },
                { label: "Internações", value: counts.internacao ?? 0, icon: HeartPulse },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-3 min-w-[100px]"
                >
                  <s.icon className="w-3.5 h-3.5 text-white/70" />
                  <div
                    className="mt-1 text-white tracking-tight"
                    style={{ fontSize: "1.5rem", fontWeight: 600 }}
                  >
                    {s.value}
                  </div>
                  <div className="text-white/65">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Filtros */}
        <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex-1 relative">
            <label htmlFor="timeline-search" className="sr-only">
              Buscar eventos na timeline
            </label>
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <Input
              id="timeline-search"
              placeholder="Buscar por título, profissional, unidade ou conteúdo do registro..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 pl-10 bg-slate-50 border-slate-200 rounded-xl focus-visible:ring-[#0F52BA]/30 focus-visible:border-[#0F52BA]"
            />
          </div>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="h-11 w-44 rounded-xl border-slate-200">
              <CalendarIcon className="w-4 h-4 mr-2 text-slate-500" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30d">Últimos 30 dias</SelectItem>
              <SelectItem value="6m">Últimos 6 meses</SelectItem>
              <SelectItem value="12m">Últimos 12 meses</SelectItem>
              <SelectItem value="all">Histórico completo</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="h-11 rounded-xl border-slate-200">
            <Filter className="w-4 h-4 mr-2" /> Filtros avançados
          </Button>
        </div>

        {/* Tabs de tipo */}
        <div className="overflow-x-auto -mx-1">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
            <TabsList className="bg-slate-100 rounded-xl p-1">
              {FILTERS.map((f) => (
                <TabsTrigger
                  key={f.value}
                  value={f.value}
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#0F52BA] data-[state=active]:shadow-sm px-4"
                >
                  {f.label}
                  <Badge className="ml-2 bg-slate-200 text-slate-700 border-0 hover:bg-slate-200">
                    {counts[f.value] ?? 0}
                  </Badge>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Layout principal: timeline + detalhe */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {/* Timeline */}
          <div className="xl:col-span-3 space-y-8">
            {grouped.length === 0 && (
              <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-12 text-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-slate-400" />
                </div>
                <p className="text-slate-700">Nenhum evento neste período</p>
                <p className="text-slate-500 mt-1">Ajuste os filtros para ampliar a busca.</p>
              </div>
            )}

            {grouped.map(([month, items]) => (
              <div key={month}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 tracking-wide">
                    {month}
                  </div>
                  <Separator className="flex-1 bg-slate-200" />
                  <span className="text-slate-500">{items.length} eventos</span>
                </div>

                <div className="relative">
                  <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-slate-200 via-slate-200 to-transparent" />
                  <div className="space-y-4">
                    {items.map((e, i) => {
                      const cfg = typeConfig[e.type];
                      const isActive = selected?.id === e.id;
                      return (
                        <motion.button
                          key={e.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.04 }}
                          onClick={() => setSelected(e)}
                          aria-pressed={isActive}
                          aria-label={`${cfg.label}: ${e.title}`}
                          className="relative w-full text-left pl-12 group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA]/40"
                        >
                          <div
                            className={`absolute left-0 top-1.5 w-10 h-10 rounded-xl flex items-center justify-center ${cfg.color} ring-4 ring-[#F6F8FB] transition-transform ${
                              isActive ? "scale-110" : "group-hover:scale-105"
                            }`}
                          >
                            <cfg.icon className="w-4 h-4" />
                          </div>

                          <div
                            className={`rounded-2xl border bg-white p-4 transition-all ${
                              isActive
                                ? "border-[#0F52BA] shadow-[0_12px_32px_-16px_rgba(15,82,186,0.4)]"
                                : "border-slate-200 group-hover:border-[#0F52BA]/30 group-hover:shadow-[0_8px_24px_-16px_rgba(15,23,42,0.15)]"
                            }`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                  <Badge
                                    variant="outline"
                                    className={`${cfg.color} border`}
                                  >
                                    {cfg.label}
                                  </Badge>
                                  {e.priority && e.priority !== "rotina" && (
                                    <Badge
                                      className={`${priorityStyles[e.priority]} border-0 hover:opacity-90`}
                                    >
                                      {e.priority === "emergencia" ? "Emergência" : "Urgente"}
                                    </Badge>
                                  )}
                                  {e.signed && (
                                    <span className="inline-flex items-center gap-1 text-emerald-700">
                                      <ShieldCheck className="w-3 h-3" /> Assinado
                                    </span>
                                  )}
                                </div>
                                <h4
                                  className="text-slate-900 truncate"
                                  style={{ fontWeight: 600 }}
                                >
                                  {e.title}
                                </h4>
                                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-slate-500">
                                  <span className="inline-flex items-center gap-1">
                                    <Building2 className="w-3 h-3" /> {e.unit}
                                  </span>
                                  <span>· {e.pro}</span>
                                </div>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-slate-900">{relative(e.date)}</div>
                                <div className="text-slate-500">
                                  {e.date.toLocaleTimeString("pt-BR", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </div>
                              </div>
                            </div>
                            <p className="mt-3 text-slate-600 leading-relaxed line-clamp-2">
                              {e.summary}
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {e.tags.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                                >
                                  {t}
                                </span>
                              ))}
                              {e.attachments && (
                                <span className="ml-auto inline-flex items-center gap-1 text-slate-500">
                                  <FileText className="w-3.5 h-3.5" /> {e.attachments} anexos
                                </span>
                              )}
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Painel de detalhe */}
          <div className="xl:col-span-2">
            <div className="sticky top-24 space-y-5">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
                >
                  <div
                    className={`p-5 border-b ${typeConfig[selected.type].color} border-b-current/10`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-white/70 backdrop-blur-sm flex items-center justify-center">
                        {(() => {
                          const Icon = typeConfig[selected.type].icon;
                          return <Icon className="w-5 h-5" />;
                        })()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="tracking-wide opacity-80">
                          {typeConfig[selected.type].label}
                        </div>
                        <h3
                          className="truncate"
                          style={{ fontSize: "1.125rem", fontWeight: 600 }}
                        >
                          {selected.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-5">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-slate-50 p-3">
                        <div className="text-slate-500">Data</div>
                        <div className="text-slate-900 mt-0.5">
                          {selected.date.toLocaleDateString("pt-BR", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                          })}
                        </div>
                        <div className="text-slate-500 mt-0.5">
                          {selected.date.toLocaleTimeString("pt-BR", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                          {selected.duration && ` · ${selected.duration}`}
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-3">
                        <div className="text-slate-500">Categoria</div>
                        <div className="text-slate-900 mt-0.5">{selected.category}</div>
                        <div className="text-slate-500 mt-0.5">PNU integrado</div>
                      </div>
                    </div>

                    <div>
                      <div className="text-slate-500 mb-2 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> Unidade
                      </div>
                      <div className="text-slate-900">{selected.unit}</div>
                    </div>

                    <div>
                      <div className="text-slate-500 mb-2 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" /> Profissional responsável
                      </div>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-slate-100 text-slate-700">
                            {selected.pro
                              .replace(/^(Dr\.|Dra\.|Enfª|Enfº)\s+/, "")
                              .split(" ")
                              .slice(0, 2)
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="text-slate-900 truncate">{selected.pro}</div>
                          <div className="text-slate-500 truncate">{selected.proRole}</div>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <div className="text-slate-500 mb-2">Resumo clínico</div>
                      <p className="text-slate-700 leading-relaxed">{selected.summary}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selected.tags.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          className="border-slate-200 text-slate-600"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>

                    {selected.signed && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-3 flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        <div className="leading-snug">
                          <div className="text-emerald-900">Assinatura digital válida</div>
                          <div className="text-emerald-700">
                            ICP-Brasil · auditoria registrada
                          </div>
                        </div>
                      </div>
                    )}

                    {selected.priority === "emergencia" && (
                      <div className="rounded-xl bg-rose-50 border border-rose-100 p-3 flex items-center gap-3">
                        <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
                        <div className="leading-snug">
                          <div className="text-rose-900">Atendimento de emergência</div>
                          <div className="text-rose-700">
                            Registro com prioridade máxima
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 pt-1">
                      <Button className="flex-1 rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F] text-white">
                        <Eye className="w-4 h-4 mr-2" /> Abrir registro
                      </Button>
                      <Button variant="outline" className="rounded-xl border-slate-200">
                        <PenLine className="w-4 h-4 mr-2" /> Anotar
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-xl border-slate-200">
                        <Share2 className="w-4 h-4" />
                      </Button>
                      {selected.attachments && (
                        <Button variant="outline" size="icon" className="rounded-xl border-slate-200">
                          <Download className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-10 text-center">
                  <p className="text-slate-500">Selecione um evento para ver os detalhes</p>
                </div>
              )}

              {/* Resumo do período */}
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-[#0F52BA]" />
                  <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                    Resumo do período
                  </h3>
                </div>
                <div className="space-y-3">
                  {FILTERS.filter((f) => f.value !== "todos").map((f) => {
                    const count = counts[f.value] ?? 0;
                    const max = Math.max(...FILTERS.map((x) => counts[x.value] ?? 0));
                    const pct = max ? (count / max) * 100 : 0;
                    return (
                      <div key={f.value}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-slate-600">{f.label}</span>
                          <span className="text-slate-900">{count}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#0F52BA] to-[#0A6FB8] rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
