import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Toaster } from "sonner";
import {
  Activity,
  Search,
  Filter,
  Bell,
  Calendar,
  FileText,
  Users,
  AlertTriangle,
  TrendingUp,
  ChevronRight,
  Plus,
  LayoutDashboard,
  Stethoscope,
  ClipboardList,
  Pill,
  FlaskConical,
  Settings,
  LogOut,
  ShieldCheck,
  ArrowUpRight,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Separator } from "./ui/separator";
import { PatientRecord } from "./PatientRecord";
import { CommandPalette, useCommandPalette, type CommandAction } from "./CommandPalette";
import { ShortcutsHelp } from "./ShortcutsHelp";
import { NewEncounterDialog } from "./NewEncounterDialog";
import { UserManagement } from "./UserManagement";
import { PatientListSkeleton } from "./PatientListSkeleton";
import { useAuth, ROLE_LABEL } from "../lib/auth";
import { toast } from "sonner";

type Patient = {
  id: string;
  name: string;
  cpf: string;
  birth: string;
  age: number;
  gender: "M" | "F";
  bloodType: string;
  lastVisit: string;
  unit: string;
  category:
    | "UBS"
    | "Ambulatório"
    | "UPA"
    | "Hospital"
    | "Internação"
    | "Exames"
    | "Outros";
  risk: "Baixo" | "Moderado" | "Alto" | "Crítico";
  alerts: string[];
  status: "Ativo" | "Em atendimento" | "Internado" | "Alta";
};

const PATIENTS: Patient[] = [
  {
    id: "1",
    name: "Maria Aparecida Souza",
    cpf: "123.456.789-01",
    birth: "12/03/1962",
    age: 63,
    gender: "F",
    bloodType: "O+",
    lastVisit: "Há 2 dias",
    unit: "UBS Centro-Sul",
    category: "UBS",
    risk: "Alto",
    alerts: ["Diabetes", "Hipertensão"],
    status: "Em atendimento",
  },
  {
    id: "2",
    name: "Carlos Eduardo Lima",
    cpf: "987.654.321-00",
    birth: "07/11/1985",
    age: 40,
    gender: "M",
    bloodType: "A-",
    lastVisit: "Hoje, 09:42",
    unit: "Hospital Regional Norte",
    category: "Internação",
    risk: "Crítico",
    alerts: ["Pós-cirúrgico", "Alergia: Penicilina"],
    status: "Internado",
  },
  {
    id: "3",
    name: "Ana Beatriz Ferreira",
    cpf: "456.789.123-45",
    birth: "23/08/1998",
    age: 27,
    gender: "F",
    bloodType: "B+",
    lastVisit: "Há 1 semana",
    unit: "Ambulatório Vila Nova",
    category: "Ambulatório",
    risk: "Baixo",
    alerts: [],
    status: "Ativo",
  },
  {
    id: "4",
    name: "João Pedro Alves",
    cpf: "321.654.987-22",
    birth: "15/06/1974",
    age: 51,
    gender: "M",
    bloodType: "AB+",
    lastVisit: "Ontem, 16:20",
    unit: "UPA Zona Leste",
    category: "UPA",
    risk: "Moderado",
    alerts: ["Asma"],
    status: "Alta",
  },
  {
    id: "5",
    name: "Helena Cristina Moraes",
    cpf: "654.321.987-11",
    birth: "30/01/1955",
    age: 70,
    gender: "F",
    bloodType: "O-",
    lastVisit: "Há 3 dias",
    unit: "Hospital São Lucas",
    category: "Exames",
    risk: "Alto",
    alerts: ["Cardiopatia"],
    status: "Ativo",
  },
  {
    id: "6",
    name: "Rafael Mendes Oliveira",
    cpf: "789.123.456-33",
    birth: "04/09/1991",
    age: 34,
    gender: "M",
    bloodType: "A+",
    lastVisit: "Há 12 dias",
    unit: "UBS Jardim das Flores",
    category: "UBS",
    risk: "Baixo",
    alerts: [],
    status: "Ativo",
  },
];

const CATEGORIES = [
  "Todos",
  "UBS",
  "Ambulatório",
  "UPA",
  "Hospital",
  "Internação",
  "Exames",
  "Outros",
] as const;

const riskStyles: Record<Patient["risk"], string> = {
  Baixo: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Moderado: "bg-amber-50 text-amber-700 border-amber-200",
  Alto: "bg-orange-50 text-orange-700 border-orange-200",
  Crítico: "bg-rose-50 text-rose-700 border-rose-200",
};

const statusStyles: Record<Patient["status"], string> = {
  Ativo: "bg-slate-100 text-slate-700",
  "Em atendimento": "bg-blue-50 text-[#0F52BA]",
  Internado: "bg-rose-50 text-rose-700",
  Alta: "bg-emerald-50 text-emerald-700",
};

export function PatientSearchDashboard({ onLogout }: { onLogout?: () => void }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Todos");
  const [risk, setRisk] = useState<string>("todos");
  const [selected, setSelected] = useState<Patient | null>(null);
  const [view, setView] = useState<"search" | "users">("search");
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [newEncounterOpen, setNewEncounterOpen] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const searchRef = useRef<HTMLInputElement>(null);
  const { session, can } = useAuth();
  const palette = useCommandPalette();

  useEffect(() => {
    const t = setTimeout(() => setInitialLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "?" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setShortcutsOpen(true);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "n") {
        e.preventDefault();
        setNewEncounterOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleCommand = (action: CommandAction) => {
    switch (action) {
      case "search":
        searchRef.current?.focus();
        break;
      case "new-encounter":
      case "prescribe":
        setNewEncounterOpen(true);
        break;
      case "request-exam":
        setNewEncounterOpen(true);
        break;
      case "users":
        if (can("users.manage")) setView("users");
        else toast.error("Acesso negado", { description: "Apenas administradores podem gerenciar usuários." });
        break;
      case "shortcuts":
        setShortcutsOpen(true);
        break;
      case "audit":
        toast.info("Auditoria", { description: "Painel de auditoria em construção." });
        break;
      case "settings":
        toast.info("Configurações em breve.");
        break;
      case "toggle-theme":
        toast.info("Tema escuro em breve.");
        break;
      case "logout":
        onLogout?.();
        break;
      case "agenda":
        toast.info("Agenda do dia em construção.");
        break;
    }
  };

  const handleSelect = useCallback((p: Patient) => setSelected(p), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PATIENTS.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.cpf.replace(/\D/g, "").includes(q.replace(/\D/g, "")) ||
        p.birth.includes(q);
      const matchesCategory = category === "Todos" || p.category === category;
      const matchesRisk = risk === "todos" || p.risk.toLowerCase() === risk;
      return matchesQuery && matchesCategory && matchesRisk;
    });
  }, [query, category, risk]);

  const stats = [
    {
      label: "Pacientes ativos",
      value: "12.482",
      delta: "+3,2%",
      icon: Users,
      tint: "bg-blue-50 text-[#0F52BA]",
    },
    {
      label: "Atendimentos hoje",
      value: "287",
      delta: "+18",
      icon: Stethoscope,
      tint: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Alertas de risco",
      value: "34",
      delta: "+5",
      icon: AlertTriangle,
      tint: "bg-amber-50 text-amber-700",
    },
    {
      label: "Exames pendentes",
      value: "96",
      delta: "−12",
      icon: FlaskConical,
      tint: "bg-violet-50 text-violet-700",
    },
  ];

  if (selected) {
    return <PatientRecord patient={selected} onBack={() => setSelected(null)} />;
  }

  if (view === "users") {
    return <UserManagement onBack={() => setView("search")} />;
  }

  return (
    <div className="min-h-screen w-full flex bg-[#F6F8FB] text-slate-800">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded-lg focus:bg-[#0F52BA] focus:text-white"
      >
        Pular para o conteúdo
      </a>
      {/* Sidebar */}
      <aside
        aria-label="Navegação principal"
        className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 p-5 sticky top-0 h-screen"
      >
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F52BA] to-[#0A6FB8] flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" strokeWidth={2.4} />
          </div>
          <div className="leading-tight">
            <div className="tracking-[0.18em] text-slate-500">PNU</div>
            <div className="text-slate-900">Prontuário Nacional</div>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          {[
            { icon: LayoutDashboard, label: "Visão geral", active: false, onClick: () => {} },
            { icon: Search, label: "Buscar pacientes", active: true, onClick: () => {} },
            { icon: ClipboardList, label: "Atendimentos", active: false, onClick: () => setNewEncounterOpen(true) },
            { icon: Pill, label: "Medicações", active: false, onClick: () => {} },
            { icon: FlaskConical, label: "Exames", active: false, onClick: () => {} },
            { icon: Calendar, label: "Agenda", active: false, onClick: () => {} },
            ...(can("users.manage")
              ? [{ icon: Users, label: "Usuários", active: false, onClick: () => setView("users") }]
              : []),
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              aria-current={item.active ? "page" : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA]/40 ${
                item.active
                  ? "bg-[#0F52BA] text-white shadow-[0_8px_20px_-10px_rgba(15,82,186,0.6)]"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <Separator className="my-6" />

        <div className="flex flex-col gap-1">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100">
            <Settings className="w-4 h-4" /> <span>Configurações</span>
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100"
          >
            <LogOut className="w-4 h-4" /> <span>Sair</span>
          </button>
        </div>

        <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#0A3D8F] to-[#0F52BA] p-4 text-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span className="tracking-wide">Sessão segura</span>
          </div>
          <p className="text-white/70 mt-1.5 leading-snug">
            Auditoria ativa · expira em 38 min
          </p>
        </div>
      </aside>

      {/* Main */}
      <main id="conteudo-principal" className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 lg:px-10 py-4 flex items-center gap-4">
          <div className="flex-1 max-w-xl relative">
            <label htmlFor="quick-search" className="sr-only">
              Busca rápida
            </label>
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
            <Input
              id="quick-search"
              ref={searchRef}
              placeholder="Busca rápida por CPF, nome ou data de nascimento..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 pl-10 bg-slate-50 border-slate-200 rounded-xl focus-visible:ring-[#0F52BA]/30 focus-visible:border-[#0F52BA]"
            />
            <kbd
              aria-hidden
              className="hidden md:block absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 bg-white border border-slate-200 rounded-md px-1.5 py-0.5"
            >
              ⌘ K
            </kbd>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              aria-label="Notificações (1 nova)"
              className="rounded-xl border-slate-200 relative"
            >
              <Bell className="w-4 h-4 text-slate-600" aria-hidden />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            </Button>
            <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-200">
              <Avatar className="w-9 h-9">
                <AvatarFallback className="bg-[#0F52BA] text-white">
                  {(session?.name ?? "DR")
                    .replace(/^(Dr\.|Dra\.|Enfª|Enfº)\s+/, "")
                    .split(" ")
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="leading-tight">
                <div className="text-slate-900">{session?.name ?? "Profissional"}</div>
                <div className="text-slate-500">
                  {session?.council ?? "—"} · {session ? ROLE_LABEL[session.role] : ""}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10 space-y-8">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-slate-500 mb-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Domingo, 17 de maio de 2026 · 10:42</span>
              </div>
              <h1
                className="text-slate-900 tracking-tight"
                style={{ fontSize: "1.875rem", fontWeight: 600 }}
              >
                Buscar pacientes
              </h1>
              <p className="text-slate-500 mt-1.5 leading-relaxed">
                Encontre o histórico completo de qualquer paciente da rede integrada PNU.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="rounded-xl border-slate-200 h-11">
                <FileText className="w-4 h-4 mr-2" /> Exportar relatório
              </Button>
              <Button
                onClick={() => setNewEncounterOpen(true)}
                className="rounded-xl h-11 bg-[#0F52BA] hover:bg-[#0A3D8F] text-white shadow-[0_8px_24px_-8px_rgba(15,82,186,0.5)]"
              >
                <Plus className="w-4 h-4 mr-2" /> Novo atendimento
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-2xl bg-white border border-slate-200 p-5 hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.18)] transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.tint}`}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0">
                    <TrendingUp className="w-3 h-3 mr-1" /> {s.delta}
                  </Badge>
                </div>
                <div
                  className="mt-4 text-slate-900 tracking-tight"
                  style={{ fontSize: "1.875rem", fontWeight: 600 }}
                >
                  {s.value}
                </div>
                <div className="text-slate-500 mt-0.5">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Search panel */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl bg-white border border-slate-200 p-6"
          >
            <div className="flex flex-col xl:flex-row xl:items-center gap-4">
              <div className="flex-1 relative">
                <label htmlFor="advanced-search" className="sr-only">
                  Busca avançada
                </label>
                <Search
                  className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden
                />
                <Input
                  id="advanced-search"
                  placeholder="Digite CPF (000.000.000-00), nome completo ou data de nascimento (DD/MM/AAAA)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-14 pl-12 bg-slate-50 border-slate-200 rounded-xl focus-visible:ring-[#0F52BA]/30 focus-visible:border-[#0F52BA]"
                />
              </div>
              <div className="flex items-center gap-3">
                <Select value={risk} onValueChange={setRisk}>
                  <SelectTrigger className="h-14 w-44 rounded-xl border-slate-200 bg-white">
                    <Filter className="w-4 h-4 mr-2 text-slate-500" />
                    <SelectValue placeholder="Risco" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os riscos</SelectItem>
                    <SelectItem value="baixo">Risco baixo</SelectItem>
                    <SelectItem value="moderado">Risco moderado</SelectItem>
                    <SelectItem value="alto">Risco alto</SelectItem>
                    <SelectItem value="crítico">Risco crítico</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  className="h-14 px-6 rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F] text-white"
                  onClick={() => {}}
                >
                  Buscar
                </Button>
              </div>
            </div>

            <div className="mt-5 -mx-1 overflow-x-auto">
              <Tabs
                value={category}
                onValueChange={(v) => setCategory(v as (typeof CATEGORIES)[number])}
              >
                <TabsList className="bg-slate-100 rounded-xl p-1">
                  {CATEGORIES.map((c) => (
                    <TabsTrigger
                      key={c}
                      value={c}
                      className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#0F52BA] data-[state=active]:shadow-sm px-4"
                    >
                      {c}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </motion.div>

          {/* Results */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                  Resultados ({filtered.length})
                </h3>
                <button className="text-[#0F52BA] hover:underline flex items-center gap-1">
                  Ver todos <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {initialLoading ? (
                <PatientListSkeleton count={4} />
              ) : filtered.length === 0 ? (
                <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-12 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center mb-3">
                    <Search className="w-5 h-5 text-slate-400" />
                  </div>
                  <p className="text-slate-700">Nenhum paciente encontrado</p>
                  <p className="text-slate-500 mt-1">
                    Ajuste os filtros ou refine sua busca.
                  </p>
                </div>
              ) : (
                filtered.map((p, i) => (
                  <motion.button
                    key={p.id}
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    onClick={() => handleSelect(p)}
                    aria-label={`Abrir ficha de ${p.name}`}
                    className="group w-full text-left rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#0F52BA]/30 hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA]/40 transition-all cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12 ring-2 ring-slate-100">
                        <AvatarFallback className="bg-gradient-to-br from-[#0F52BA] to-[#0A6FB8] text-white">
                          {p.name
                            .split(" ")
                            .slice(0, 2)
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-slate-900 truncate" style={{ fontWeight: 600 }}>
                            {p.name}
                          </h4>
                          <Badge
                            variant="outline"
                            className={`border ${riskStyles[p.risk]}`}
                          >
                            Risco {p.risk}
                          </Badge>
                          <Badge className={`${statusStyles[p.status]} border-0 hover:opacity-90`}>
                            {p.status}
                          </Badge>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-500">
                          <span>CPF {p.cpf}</span>
                          <span>· {p.birth} ({p.age} anos)</span>
                          <span>· Sexo {p.gender}</span>
                          <span>· Sangue {p.bloodType}</span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-600">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {p.unit}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {p.lastVisit}
                          </span>
                          <Badge variant="outline" className="border-slate-200 text-slate-600">
                            {p.category}
                          </Badge>
                        </div>

                        {p.alerts.length > 0 && (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                            {p.alerts.map((a) => (
                              <span
                                key={a}
                                className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-100"
                              >
                                {a}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-[#0F52BA] group-hover:bg-[#0F52BA]/5 group-hover:translate-x-0.5 transition-all">
                        Abrir ficha <ArrowUpRight className="w-4 h-4 ml-1" aria-hidden />
                      </span>
                    </div>
                  </motion.button>
                ))
              )}
            </div>

            {/* Aside cards */}
            <div className="space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl bg-white border border-slate-200 p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
                    Acessos recentes
                  </h3>
                  <Badge variant="outline" className="border-slate-200 text-slate-600">
                    Últimos 7 dias
                  </Badge>
                </div>
                <div className="space-y-3">
                  {PATIENTS.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      <Avatar className="w-9 h-9">
                        <AvatarFallback className="bg-slate-100 text-slate-600">
                          {p.name
                            .split(" ")
                            .slice(0, 2)
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="text-slate-900 truncate">{p.name}</div>
                        <div className="text-slate-500 truncate">
                          {p.unit} · {p.lastVisit}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="rounded-2xl bg-gradient-to-br from-[#0A3D8F] to-[#0F52BA] p-5 text-white overflow-hidden relative"
              >
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#22D3A1]/20 blur-2xl" />
                <ShieldCheck className="w-6 h-6 mb-3" />
                <h3 className="text-white" style={{ fontWeight: 600 }}>
                  Privacidade e auditoria
                </h3>
                <p className="text-white/75 mt-1.5 leading-relaxed">
                  Todo acesso a prontuário é registrado e auditado conforme LGPD e
                  protocolos institucionais.
                </p>
                <Button
                  variant="secondary"
                  className="mt-4 bg-white text-[#0F52BA] hover:bg-white/90 rounded-xl"
                >
                  Ver registros de acesso
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {filtered.length} pacientes encontrados
      </div>
      <CommandPalette
        open={palette.open}
        onOpenChange={palette.setOpen}
        onAction={(a) => {
          palette.setOpen(false);
          handleCommand(a);
        }}
      />
      <ShortcutsHelp open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
      <NewEncounterDialog open={newEncounterOpen} onOpenChange={setNewEncounterOpen} />
      <Toaster position="top-right" richColors />
    </div>
  );
}
