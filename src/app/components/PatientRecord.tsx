import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  IdCard,
  HeartPulse,
  Droplet,
  AlertTriangle,
  Pill,
  FlaskConical,
  Stethoscope,
  FileText,
  Activity,
  ShieldCheck,
  Printer,
  Share2,
  PenLine,
  CheckCircle2,
  Clock,
  Building2,
  User,
  TrendingUp,
  TrendingDown,
  Plus,
  Download,
  ChevronRight,
  Syringe,
  ClipboardList,
  Bell,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Progress } from "./ui/progress";
import { MedicalTimeline } from "./MedicalTimeline";
import { VitalsTrendChart } from "./VitalsTrendChart";
import { AIClinicalSummary } from "./AIClinicalSummary";
import { ExamViewerDialog } from "./ExamViewerDialog";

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

const riskStyles: Record<Patient["risk"], string> = {
  Baixo: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Moderado: "bg-amber-50 text-amber-700 border-amber-200",
  Alto: "bg-orange-50 text-orange-700 border-orange-200",
  Crítico: "bg-rose-50 text-rose-700 border-rose-200",
};

const vitals = [
  { label: "Pressão arterial", value: "138/86", unit: "mmHg", trend: "up", status: "alert" },
  { label: "Freq. cardíaca", value: "82", unit: "bpm", trend: "down", status: "ok" },
  { label: "Saturação O₂", value: "97", unit: "%", trend: "up", status: "ok" },
  { label: "Temperatura", value: "36,7", unit: "°C", trend: "down", status: "ok" },
  { label: "Glicemia", value: "168", unit: "mg/dL", trend: "up", status: "alert" },
  { label: "IMC", value: "28,4", unit: "kg/m²", trend: "up", status: "warn" },
];

const allergies = ["Dipirona", "Penicilina", "Frutos do mar"];
const conditions = [
  { name: "Diabetes Mellitus tipo 2", since: "2018", severity: "Controlada" },
  { name: "Hipertensão arterial sistêmica", since: "2015", severity: "Em ajuste" },
  { name: "Dislipidemia", since: "2020", severity: "Controlada" },
];

const medications = [
  { name: "Metformina 850mg", posology: "1 cp · 2x/dia · após refeições", since: "2018", prescriber: "Dr. R. Costa", adherence: 92 },
  { name: "Losartana 50mg", posology: "1 cp · 1x/dia · manhã", since: "2015", prescriber: "Dra. M. Souza", adherence: 87 },
  { name: "Sinvastatina 20mg", posology: "1 cp · 1x/dia · noite", since: "2020", prescriber: "Dr. R. Costa", adherence: 78 },
  { name: "AAS 100mg", posology: "1 cp · 1x/dia · manhã", since: "2021", prescriber: "Dr. A. Lima", adherence: 95 },
];

const timeline = [
  {
    type: "consulta",
    icon: Stethoscope,
    color: "bg-blue-50 text-[#0F52BA]",
    title: "Consulta de retorno · Clínica Geral",
    unit: "UBS Centro-Sul",
    pro: "Dra. Renata Costa · CRM 145.892",
    date: "Hoje, 09:42",
    summary:
      "Paciente refere melhora parcial dos sintomas. Mantida glicemia limítrofe; ajustado plano terapêutico e solicitada nova hemoglobina glicada.",
    tags: ["HAS", "DM2"],
  },
  {
    type: "exame",
    icon: FlaskConical,
    color: "bg-violet-50 text-violet-700",
    title: "Hemograma completo + Glicemia em jejum",
    unit: "Laboratório Central Norte",
    pro: "Laudo: Dr. Paulo Henrique",
    date: "Há 3 dias",
    summary:
      "Glicemia 168 mg/dL (acima de referência). Hemograma sem alterações significativas. Hemoglobina 13,8 g/dL.",
    tags: ["Laboratório"],
    attachments: 2,
  },
  {
    type: "medicacao",
    icon: Pill,
    color: "bg-emerald-50 text-emerald-700",
    title: "Renovação de receita — Losartana 50mg",
    unit: "UBS Centro-Sul",
    pro: "Dra. Renata Costa",
    date: "Há 1 semana",
    summary: "Receita controlada renovada por 60 dias. Orientação reforçada sobre adesão.",
    tags: ["Receita digital"],
  },
  {
    type: "internacao",
    icon: HeartPulse,
    color: "bg-rose-50 text-rose-700",
    title: "Internação · Hospital Regional Norte",
    unit: "Enfermaria 3B · Leito 12",
    pro: "Equipe Cardiologia",
    date: "Janeiro · 2026",
    summary:
      "Internação por descompensação hipertensiva. Alta hospitalar após 3 dias com plano terapêutico ajustado.",
    tags: ["Internação", "Alta"],
  },
  {
    type: "vacina",
    icon: Syringe,
    color: "bg-amber-50 text-amber-700",
    title: "Vacinação · Influenza tetravalente",
    unit: "UBS Centro-Sul · Sala de vacinas",
    pro: "Enfª Patrícia Lopes",
    date: "Abril · 2026",
    summary: "Dose única aplicada conforme campanha nacional. Sem intercorrências.",
    tags: ["Imunização"],
  },
];

export function PatientRecord({
  patient,
  onBack,
}: {
  patient: Patient;
  onBack: () => void;
}) {
  const [tab, setTab] = useState("timeline");
  const [fullTimeline, setFullTimeline] = useState(false);
  const [examOpen, setExamOpen] = useState(false);

  if (fullTimeline) {
    return <MedicalTimeline patient={patient} onBack={() => setFullTimeline(false)} />;
  }

  const initials = patient.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");

  return (
    <div className="min-h-screen w-full bg-[#F6F8FB] text-slate-800">
      {/* Topbar */}
      <header
        aria-label="Cabeçalho da ficha do paciente"
        className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 lg:px-10 py-4 flex items-center gap-4"
      >
        <Button
          variant="ghost"
          onClick={onBack}
          className="rounded-xl text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Voltar à busca
        </Button>
        <div className="hidden md:flex items-center gap-2 text-slate-500">
          <span>Pacientes</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900">{patient.name}</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" className="rounded-xl border-slate-200 hidden sm:inline-flex">
            <Printer className="w-4 h-4 mr-2" /> Imprimir
          </Button>
          <Button variant="outline" className="rounded-xl border-slate-200 hidden sm:inline-flex">
            <Share2 className="w-4 h-4 mr-2" /> Compartilhar
          </Button>
          <Button className="rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F] text-white shadow-[0_8px_24px_-8px_rgba(15,82,186,0.5)]">
            <PenLine className="w-4 h-4 mr-2" /> Novo registro
          </Button>
        </div>
      </header>

      <main className="p-6 lg:p-10 space-y-8" aria-labelledby="patient-name">
        {/* Hero do paciente */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl overflow-hidden border border-slate-200 bg-white"
        >
          <div className="relative bg-gradient-to-br from-[#0A3D8F] via-[#0F52BA] to-[#0A6FB8] p-6 lg:p-8 text-white">
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "26px 26px",
              }}
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center gap-6">
              <Avatar className="w-20 h-20 ring-4 ring-white/20">
                <AvatarFallback className="bg-white text-[#0F52BA]" style={{ fontWeight: 600 }}>
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge className="bg-white/15 border-white/20 text-white hover:bg-white/15 backdrop-blur-sm">
                    PNU #BR-{patient.id.padStart(8, "0")}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`border ${riskStyles[patient.risk]} bg-white`}
                  >
                    Risco {patient.risk}
                  </Badge>
                  <Badge className="bg-emerald-400/20 border-emerald-300/40 text-emerald-50 hover:bg-emerald-400/20 backdrop-blur-sm">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Ficha verificada
                  </Badge>
                </div>
                <h1
                  id="patient-name"
                  className="text-white tracking-tight"
                  style={{ fontSize: "2rem", fontWeight: 600 }}
                >
                  {patient.name}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-white/80">
                  <span className="inline-flex items-center gap-1.5">
                    <IdCard className="w-3.5 h-3.5" /> {patient.cpf}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {patient.birth} ({patient.age} anos)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Sexo {patient.gender}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Droplet className="w-3.5 h-3.5" /> Tipo {patient.bloodType}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                {[
                  { label: "Atendimentos", value: "42" },
                  { label: "Internações", value: "3" },
                  { label: "Exames", value: "128" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3 min-w-[110px]"
                  >
                    <div
                      className="text-white tracking-tight"
                      style={{ fontSize: "1.5rem", fontWeight: 600 }}
                    >
                      {s.value}
                    </div>
                    <div className="text-white/70">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Faixa de contato */}
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {[
              { icon: Phone, label: "Telefone", value: "(11) 98765-4321" },
              { icon: Mail, label: "E-mail", value: "maria.souza@email.com" },
              { icon: MapPin, label: "Endereço", value: "R. das Flores, 245 · SP" },
              { icon: Building2, label: "Unidade vinculada", value: patient.unit },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-3 p-4 lg:p-5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                  <c.icon className="w-4 h-4 text-slate-600" />
                </div>
                <div className="min-w-0">
                  <div className="text-slate-500">{c.label}</div>
                  <div className="text-slate-900 truncate">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Alertas críticos */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-5 flex items-start gap-4"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-amber-900" style={{ fontWeight: 600 }}>
                Alertas clínicos ativos
              </h3>
              <Badge className="bg-amber-100 text-amber-800 border-0 hover:bg-amber-100">
                3 alertas
              </Badge>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {allergies.map((a) => (
                <Badge
                  key={a}
                  variant="outline"
                  className="bg-white border-amber-200 text-amber-800"
                >
                  Alergia: {a}
                </Badge>
              ))}
              <Badge variant="outline" className="bg-white border-rose-200 text-rose-700">
                Risco cardiovascular elevado
              </Badge>
            </div>
          </div>
          <Button variant="ghost" className="rounded-xl text-amber-800 hover:bg-amber-100">
            Gerenciar
          </Button>
        </motion.div>

        {/* Sinais vitais */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {vitals.map((v, i) => (
            <motion.div
              key={v.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="rounded-2xl bg-white border border-slate-200 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-slate-500">{v.label}</span>
                {v.trend === "up" ? (
                  <TrendingUp
                    className={`w-3.5 h-3.5 ${
                      v.status === "alert" ? "text-rose-500" : "text-emerald-500"
                    }`}
                  />
                ) : (
                  <TrendingDown
                    className={`w-3.5 h-3.5 ${
                      v.status === "alert" ? "text-rose-500" : "text-emerald-500"
                    }`}
                  />
                )}
              </div>
              <div className="mt-2 flex items-baseline gap-1">
                <span
                  className="text-slate-900 tracking-tight"
                  style={{ fontSize: "1.5rem", fontWeight: 600 }}
                >
                  {v.value}
                </span>
                <span className="text-slate-500">{v.unit}</span>
              </div>
              <div
                className={`mt-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md ${
                  v.status === "alert"
                    ? "bg-rose-50 text-rose-700"
                    : v.status === "warn"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {v.status === "alert" ? "Atenção" : v.status === "warn" ? "Limítrofe" : "Normal"}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tendências + IA */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <VitalsTrendChart />
          <AIClinicalSummary />
        </div>

        {/* Conteúdo em tabs + sidebar */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="bg-slate-100 rounded-xl p-1">
                {[
                  { v: "timeline", label: "Timeline", icon: Clock },
                  { v: "medicacoes", label: "Medicações", icon: Pill },
                  { v: "exames", label: "Exames", icon: FlaskConical },
                  { v: "documentos", label: "Documentos", icon: FileText },
                ].map((t) => (
                  <TabsTrigger
                    key={t.v}
                    value={t.v}
                    className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#0F52BA] data-[state=active]:shadow-sm px-4"
                  >
                    <t.icon className="w-3.5 h-3.5 mr-1.5" />
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* Timeline */}
              <TabsContent value="timeline" className="mt-5">
                <div className="rounded-2xl bg-white border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                      Timeline médica
                    </h3>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        onClick={() => setFullTimeline(true)}
                        className="rounded-xl text-[#0F52BA]"
                      >
                        Ver timeline completa <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                      <Button variant="ghost" className="rounded-xl text-[#0F52BA]">
                        <Plus className="w-4 h-4 mr-1.5" /> Adicionar
                      </Button>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute left-[19px] top-2 bottom-2 w-px bg-slate-200" />
                    <div className="space-y-6">
                      {timeline.map((evt, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                          className="relative pl-12"
                        >
                          <div
                            className={`absolute left-0 top-0 w-10 h-10 rounded-xl flex items-center justify-center ${evt.color} ring-4 ring-white`}
                          >
                            <evt.icon className="w-4 h-4" />
                          </div>

                          <div className="rounded-2xl border border-slate-200 p-4 hover:border-[#0F52BA]/30 hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.12)] transition-all">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <h4 className="text-slate-900" style={{ fontWeight: 600 }}>
                                  {evt.title}
                                </h4>
                                <div className="mt-1 text-slate-500 flex flex-wrap items-center gap-x-3">
                                  <span className="inline-flex items-center gap-1">
                                    <Building2 className="w-3 h-3" /> {evt.unit}
                                  </span>
                                  <span>· {evt.pro}</span>
                                </div>
                              </div>
                              <Badge variant="outline" className="border-slate-200 text-slate-600">
                                {evt.date}
                              </Badge>
                            </div>
                            <p className="mt-3 text-slate-600 leading-relaxed">{evt.summary}</p>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {evt.tags.map((t) => (
                                <Badge
                                  key={t}
                                  className="bg-slate-100 text-slate-700 border-0 hover:bg-slate-100"
                                >
                                  {t}
                                </Badge>
                              ))}
                              {evt.attachments && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="ml-auto rounded-lg text-[#0F52BA]"
                                >
                                  <Download className="w-3.5 h-3.5 mr-1" />
                                  {evt.attachments} anexos
                                </Button>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Medicações */}
              <TabsContent value="medicacoes" className="mt-5">
                <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                      Medicações em uso ({medications.length})
                    </h3>
                    <Button variant="ghost" className="rounded-xl text-[#0F52BA]">
                      <Plus className="w-4 h-4 mr-1.5" /> Prescrever
                    </Button>
                  </div>
                  {medications.map((m) => (
                    <div
                      key={m.name}
                      className="rounded-xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center gap-4 hover:border-[#0F52BA]/30 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                        <Pill className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-slate-900" style={{ fontWeight: 600 }}>
                          {m.name}
                        </div>
                        <div className="text-slate-500 mt-0.5">{m.posology}</div>
                        <div className="text-slate-400 mt-0.5">
                          Desde {m.since} · {m.prescriber}
                        </div>
                      </div>
                      <div className="md:w-48">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-slate-500">Adesão</span>
                          <span
                            className={
                              m.adherence >= 90
                                ? "text-emerald-700"
                                : m.adherence >= 80
                                ? "text-amber-700"
                                : "text-rose-700"
                            }
                          >
                            {m.adherence}%
                          </span>
                        </div>
                        <Progress value={m.adherence} className="h-1.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Exames */}
              <TabsContent value="exames" className="mt-5">
                <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                      Exames recentes
                    </h3>
                    <Button variant="ghost" className="rounded-xl text-[#0F52BA]">
                      <Plus className="w-4 h-4 mr-1.5" /> Solicitar exame
                    </Button>
                  </div>
                  {[
                    { name: "Hemoglobina glicada (HbA1c)", date: "12/05/2026", result: "7,8%", ref: "< 7,0%", status: "alert" },
                    { name: "Colesterol total", date: "12/05/2026", result: "198 mg/dL", ref: "< 200", status: "ok" },
                    { name: "Creatinina", date: "12/05/2026", result: "1,1 mg/dL", ref: "0,6–1,3", status: "ok" },
                    { name: "TSH", date: "02/04/2026", result: "3,4 µUI/mL", ref: "0,4–4,5", status: "ok" },
                    { name: "ECG de repouso", date: "18/03/2026", result: "Ritmo sinusal", ref: "Normal", status: "ok" },
                  ].map((e) => (
                    <button
                      key={e.name}
                      type="button"
                      onClick={() => setExamOpen(true)}
                      aria-label={`Abrir laudo de ${e.name}`}
                      className="w-full text-left rounded-xl border border-slate-200 p-4 flex items-center gap-4 hover:border-[#0F52BA]/30 hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA]/40 transition-all"
                    >
                      <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-center shrink-0">
                        <FlaskConical className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-slate-900" style={{ fontWeight: 600 }}>
                          {e.name}
                        </div>
                        <div className="text-slate-500">
                          {e.date} · Referência: {e.ref}
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`tracking-tight ${
                            e.status === "alert" ? "text-rose-700" : "text-slate-900"
                          }`}
                          style={{ fontSize: "1.125rem", fontWeight: 600 }}
                        >
                          {e.result}
                        </div>
                        <Badge
                          className={
                            e.status === "alert"
                              ? "bg-rose-50 text-rose-700 border-0 hover:bg-rose-50"
                              : "bg-emerald-50 text-emerald-700 border-0 hover:bg-emerald-50"
                          }
                        >
                          {e.status === "alert" ? "Alterado" : "Normal"}
                        </Badge>
                      </div>
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500">
                        <Download className="w-4 h-4" />
                      </span>
                    </button>
                  ))}
                </div>
              </TabsContent>

              {/* Documentos */}
              <TabsContent value="documentos" className="mt-5">
                <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                      Documentos e anexos
                    </h3>
                    <Button variant="ghost" className="rounded-xl text-[#0F52BA]">
                      <Plus className="w-4 h-4 mr-1.5" /> Anexar documento
                    </Button>
                  </div>
                  {[
                    { name: "RG · Documento de identidade", date: "Atualizado 03/2024", type: "PDF" },
                    { name: "Cartão Nacional de Saúde", date: "Atualizado 01/2023", type: "PDF" },
                    { name: "Termo de consentimento — Cirurgia", date: "Assinado 11/2025", type: "PDF" },
                    { name: "Laudo cardiológico", date: "Emitido 03/2026", type: "PDF" },
                  ].map((d) => (
                    <div
                      key={d.name}
                      className="rounded-xl border border-slate-200 p-4 flex items-center gap-4 hover:border-[#0F52BA]/30 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0F52BA] flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-slate-900" style={{ fontWeight: 600 }}>
                          {d.name}
                        </div>
                        <div className="text-slate-500">{d.date}</div>
                      </div>
                      <Badge variant="outline" className="border-slate-200 text-slate-600">
                        {d.type}
                      </Badge>
                      <Button variant="ghost" size="icon" className="rounded-lg">
                        <Download className="w-4 h-4 text-slate-500" />
                      </Button>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar direita */}
          <div className="space-y-5">
            {/* Condições crônicas */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <HeartPulse className="w-4 h-4 text-rose-600" />
                <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                  Condições crônicas
                </h3>
              </div>
              <div className="space-y-3">
                {conditions.map((c) => (
                  <div key={c.name} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0F52BA]" />
                    <div className="flex-1">
                      <div className="text-slate-900">{c.name}</div>
                      <div className="text-slate-500">
                        Desde {c.since} ·{" "}
                        <span
                          className={
                            c.severity === "Em ajuste"
                              ? "text-amber-700"
                              : "text-emerald-700"
                          }
                        >
                          {c.severity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Próximas ações */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-4 h-4 text-amber-600" />
                <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                  Próximas ações
                </h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Retorno cardiológico", date: "25 maio · 14:30", icon: Stethoscope },
                  { label: "Coleta HbA1c (60 dias)", date: "12 julho", icon: FlaskConical },
                  { label: "Renovar Sinvastatina", date: "08 junho", icon: Pill },
                ].map((a) => (
                  <div key={a.label} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                      <a.icon className="w-4 h-4 text-slate-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-slate-900 truncate">{a.label}</div>
                      <div className="text-slate-500">{a.date}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>

            {/* Equipe responsável */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardList className="w-4 h-4 text-[#0F52BA]" />
                <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                  Equipe responsável
                </h3>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Dra. Renata Costa", role: "Clínica Geral · CRM 145.892", initials: "RC" },
                  { name: "Dr. André Lima", role: "Cardiologia · CRM 098.231", initials: "AL" },
                  { name: "Enfª Patrícia Lopes", role: "Enfermagem · COREN 332.117", initials: "PL" },
                ].map((p) => (
                  <div key={p.name} className="flex items-center gap-3">
                    <Avatar className="w-9 h-9">
                      <AvatarFallback className="bg-slate-100 text-slate-700">
                        {p.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="text-slate-900 truncate">{p.name}</div>
                      <div className="text-slate-500 truncate">{p.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Assinatura digital */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0A3D8F] to-[#0F52BA] p-5 text-white relative overflow-hidden">
              <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-[#22D3A1]/25 blur-2xl" />
              <ShieldCheck className="w-6 h-6 mb-3" />
              <h3 className="text-white" style={{ fontWeight: 600 }}>
                Assinatura digital ICP-Brasil
              </h3>
              <p className="text-white/75 mt-1.5 leading-relaxed">
                Todos os registros são assinados com certificado e auditados em conformidade
                com a LGPD.
              </p>
              <Separator className="my-4 bg-white/15" />
              <div className="flex items-center gap-2 text-white/85">
                <Activity className="w-3.5 h-3.5" />
                <span>Última sincronização: agora há pouco</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <ExamViewerDialog open={examOpen} onOpenChange={setExamOpen} />
    </div>
  );
}
