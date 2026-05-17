import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Plus,
  Search,
  Users,
  Stethoscope,
  ShieldCheck,
  UserCog,
  CheckCircle2,
  Pause,
  Clock,
  MoreVertical,
  Building2,
  Activity,
  KeyRound,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { toast } from "sonner";
import { ROLE_LABEL } from "../lib/auth";
import { formatCpf, isValidCpf } from "../lib/cpf";
import type { Role, User } from "../lib/types";

const SEED: User[] = [
  {
    id: "u1",
    name: "Dra. Renata Costa",
    cpf: "123.456.789-01",
    role: "medico",
    council: "CRM 145.892",
    unit: "UBS Centro-Sul",
    permissions: [],
    status: "ativo",
    lastAccess: "Agora há pouco",
  },
  {
    id: "u2",
    name: "Dr. André Lima",
    cpf: "987.654.321-00",
    role: "medico",
    council: "CRM 098.231",
    unit: "Ambulatório Vila Nova",
    permissions: [],
    status: "ativo",
    lastAccess: "Há 12 min",
  },
  {
    id: "u3",
    name: "Enfª Patrícia Lopes",
    cpf: "456.789.123-45",
    role: "enfermeiro",
    council: "COREN 332.117",
    unit: "UBS Centro-Sul",
    permissions: [],
    status: "ativo",
    lastAccess: "Há 1 h",
  },
  {
    id: "u4",
    name: "Marcos Silva",
    cpf: "321.654.987-22",
    role: "recepcao",
    council: "—",
    unit: "UPA Zona Leste",
    permissions: [],
    status: "ativo",
    lastAccess: "Ontem",
  },
  {
    id: "u5",
    name: "Dr. Paulo Henrique",
    cpf: "654.321.987-11",
    role: "laboratorio",
    council: "CRBM 12.881",
    unit: "Laboratório Central Norte",
    permissions: [],
    status: "ativo",
    lastAccess: "Há 4 h",
  },
  {
    id: "u6",
    name: "João Mendes",
    cpf: "789.123.456-33",
    role: "recepcao",
    council: "—",
    unit: "UBS Jardim das Flores",
    permissions: [],
    status: "pendente",
    lastAccess: "Nunca acessou",
  },
  {
    id: "u7",
    name: "Helena Souza",
    cpf: "147.258.369-58",
    role: "admin",
    council: "—",
    unit: "Matriz · Brasília",
    permissions: [],
    status: "ativo",
    lastAccess: "Há 3 h",
  },
];

const roleStyle: Record<Role, string> = {
  admin: "bg-violet-50 text-violet-700 border-violet-100",
  medico: "bg-blue-50 text-[#0F52BA] border-blue-100",
  enfermeiro: "bg-emerald-50 text-emerald-700 border-emerald-100",
  recepcao: "bg-slate-100 text-slate-700 border-slate-200",
  laboratorio: "bg-amber-50 text-amber-700 border-amber-100",
};

const statusStyle: Record<User["status"], { cls: string; label: string; icon: typeof CheckCircle2 }> = {
  ativo: { cls: "bg-emerald-50 text-emerald-700", label: "Ativo", icon: CheckCircle2 },
  suspenso: { cls: "bg-rose-50 text-rose-700", label: "Suspenso", icon: Pause },
  pendente: { cls: "bg-amber-50 text-amber-700", label: "Pendente", icon: Clock },
};

export function UserManagement({ onBack }: { onBack: () => void }) {
  const [users, setUsers] = useState<User[]>(SEED);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "todos">("todos");
  const [statusFilter, setStatusFilter] = useState<User["status"] | "todos">("todos");
  const [newOpen, setNewOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    cpf: "",
    role: "medico" as Role,
    council: "",
    unit: "",
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      const okQ = !q || u.name.toLowerCase().includes(q) || u.cpf.includes(q);
      const okR = roleFilter === "todos" || u.role === roleFilter;
      const okS = statusFilter === "todos" || u.status === statusFilter;
      return okQ && okR && okS;
    });
  }, [users, query, roleFilter, statusFilter]);

  const stats = [
    { label: "Total", value: users.length, icon: Users, tint: "bg-blue-50 text-[#0F52BA]" },
    {
      label: "Médicos",
      value: users.filter((u) => u.role === "medico").length,
      icon: Stethoscope,
      tint: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Pendentes",
      value: users.filter((u) => u.status === "pendente").length,
      icon: Clock,
      tint: "bg-amber-50 text-amber-700",
    },
    {
      label: "Administradores",
      value: users.filter((u) => u.role === "admin").length,
      icon: ShieldCheck,
      tint: "bg-violet-50 text-violet-700",
    },
  ];

  const createUser = () => {
    if (!form.name.trim() || !isValidCpf(form.cpf) || !form.unit.trim()) {
      toast.error("Preencha os campos obrigatórios", {
        description: "Nome, CPF válido e unidade são obrigatórios.",
      });
      return;
    }
    setUsers((arr) => [
      {
        id: crypto.randomUUID(),
        name: form.name.trim(),
        cpf: form.cpf,
        role: form.role,
        council: form.council || "—",
        unit: form.unit.trim(),
        permissions: [],
        status: "pendente",
        lastAccess: "Nunca acessou",
      },
      ...arr,
    ]);
    toast.success("Usuário criado", {
      description: "Convite institucional enviado por e-mail seguro.",
    });
    setForm({ name: "", cpf: "", role: "medico", council: "", unit: "" });
    setNewOpen(false);
  };

  const toggleStatus = (id: string) => {
    setUsers((arr) =>
      arr.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "ativo" ? "suspenso" : "ativo" }
          : u,
      ),
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#F6F8FB] text-slate-800">
      <header
        aria-label="Cabeçalho gestão de usuários"
        className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 lg:px-10 py-4 flex items-center gap-4"
      >
        <Button
          variant="ghost"
          onClick={onBack}
          className="rounded-xl text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
        </Button>
        <div className="hidden md:block text-slate-500">
          Administração · <span className="text-slate-900">Gestão de usuários</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button
            onClick={() => setNewOpen(true)}
            className="rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F] text-white shadow-[0_8px_24px_-8px_rgba(15,82,186,0.5)]"
          >
            <Plus className="w-4 h-4 mr-2" /> Novo usuário
          </Button>
        </div>
      </header>

      <main className="p-6 lg:p-10 space-y-6" aria-label="Gestão de usuários">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 mb-3">
              <UserCog className="w-3.5 h-3.5" /> Acesso restrito · Matriz
            </div>
            <h1
              className="text-slate-900 tracking-tight"
              style={{ fontSize: "1.875rem", fontWeight: 600 }}
            >
              Gestão de usuários
            </h1>
            <p className="text-slate-500 mt-1.5">
              Cadastre, audite e gerencie permissões dos profissionais credenciados na rede PNU.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white border border-slate-200 p-5"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.tint}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div
                className="mt-4 text-slate-900 tracking-tight"
                style={{ fontSize: "1.875rem", fontWeight: 600 }}
              >
                {s.value}
              </div>
              <div className="text-slate-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex-1 relative">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <Input
              placeholder="Buscar por nome ou CPF..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 pl-10 bg-slate-50 border-slate-200 rounded-xl focus-visible:ring-[#0F52BA]/30 focus-visible:border-[#0F52BA]"
              aria-label="Buscar usuários"
            />
          </div>
          <Select value={roleFilter} onValueChange={(v) => setRoleFilter(v as typeof roleFilter)}>
            <SelectTrigger className="h-11 w-44 rounded-xl border-slate-200">
              <SelectValue placeholder="Perfil" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os perfis</SelectItem>
              {(Object.keys(ROLE_LABEL) as Role[]).map((r) => (
                <SelectItem key={r} value={r}>
                  {ROLE_LABEL[r]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Tabs
            value={statusFilter}
            onValueChange={(v) => setStatusFilter(v as typeof statusFilter)}
          >
            <TabsList className="bg-slate-100 rounded-xl p-1">
              <TabsTrigger value="todos" className="rounded-lg">
                Todos
              </TabsTrigger>
              <TabsTrigger value="ativo" className="rounded-lg">
                Ativos
              </TabsTrigger>
              <TabsTrigger value="pendente" className="rounded-lg">
                Pendentes
              </TabsTrigger>
              <TabsTrigger value="suspenso" className="rounded-lg">
                Suspensos
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-slate-900" style={{ fontWeight: 600 }}>
              {filtered.length} usuário(s)
            </h3>
            <span className="text-slate-500">Ordenado por último acesso</span>
          </div>
          <ul className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <li className="p-12 text-center text-slate-500">Nenhum usuário encontrado.</li>
            ) : (
              filtered.map((u) => {
                const st = statusStyle[u.status];
                return (
                  <li
                    key={u.id}
                    className="px-5 py-4 flex flex-wrap items-center gap-4 hover:bg-slate-50/60 transition-colors"
                  >
                    <Avatar className="w-11 h-11">
                      <AvatarFallback className="bg-gradient-to-br from-[#0F52BA] to-[#0A6FB8] text-white">
                        {u.name
                          .replace(/^(Dr\.|Dra\.|Enfª|Enfº)\s+/, "")
                          .split(" ")
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-slate-900 truncate" style={{ fontWeight: 600 }}>
                          {u.name}
                        </span>
                        <Badge variant="outline" className={`${roleStyle[u.role]} border`}>
                          {ROLE_LABEL[u.role]}
                        </Badge>
                        <Badge className={`${st.cls} border-0 hover:opacity-90`}>
                          <st.icon className="w-3 h-3 mr-1" /> {st.label}
                        </Badge>
                      </div>
                      <div className="mt-1 text-slate-500 flex flex-wrap items-center gap-x-3">
                        <span>CPF {u.cpf}</span>
                        <span>· {u.council}</span>
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3 h-3" /> {u.unit}
                        </span>
                      </div>
                    </div>
                    <div className="text-right hidden md:block">
                      <div className="text-slate-500 inline-flex items-center gap-1">
                        <Activity className="w-3 h-3" /> Último acesso
                      </div>
                      <div className="text-slate-700">{u.lastAccess}</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-lg border-slate-200"
                        onClick={() =>
                          toast.success("Nova senha temporária enviada", {
                            description: `Convite enviado a ${u.name}.`,
                          })
                        }
                      >
                        <KeyRound className="w-3.5 h-3.5 mr-1" /> Resetar
                      </Button>
                      <Button
                        variant={u.status === "ativo" ? "ghost" : "outline"}
                        size="sm"
                        className="rounded-lg"
                        onClick={() => toggleStatus(u.id)}
                      >
                        {u.status === "ativo" ? "Suspender" : "Ativar"}
                      </Button>
                      <Button variant="ghost" size="icon" className="rounded-lg" aria-label="Mais ações">
                        <MoreVertical className="w-4 h-4 text-slate-500" />
                      </Button>
                    </div>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </main>

      {/* Dialog novo usuário */}
      <Dialog open={newOpen} onOpenChange={setNewOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-[#0F52BA]/10 text-[#0F52BA] flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </span>
              Novo usuário institucional
            </DialogTitle>
            <DialogDescription>
              O usuário receberá convite por e-mail seguro e deverá ativar o cadastro com 2FA.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="usr-name">Nome completo *</Label>
              <Input
                id="usr-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="h-11 rounded-xl"
                placeholder="Ex: Dra. Camila Mendes"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="usr-cpf">CPF *</Label>
                <Input
                  id="usr-cpf"
                  value={form.cpf}
                  onChange={(e) => setForm({ ...form, cpf: formatCpf(e.target.value) })}
                  inputMode="numeric"
                  className="h-11 rounded-xl"
                  placeholder="000.000.000-00"
                  aria-invalid={form.cpf.length > 0 && !isValidCpf(form.cpf)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="usr-role">Perfil *</Label>
                <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as Role })}>
                  <SelectTrigger id="usr-role" className="h-11 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(ROLE_LABEL) as Role[]).map((r) => (
                      <SelectItem key={r} value={r}>
                        {ROLE_LABEL[r]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="usr-council">Conselho profissional</Label>
                <Input
                  id="usr-council"
                  value={form.council}
                  onChange={(e) => setForm({ ...form, council: e.target.value })}
                  className="h-11 rounded-xl"
                  placeholder="CRM / COREN / —"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="usr-unit">Unidade vinculada *</Label>
                <Input
                  id="usr-unit"
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="h-11 rounded-xl"
                  placeholder="Ex: UBS Centro-Sul"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setNewOpen(false)} className="rounded-xl">
              <X className="w-4 h-4 mr-1.5" /> Cancelar
            </Button>
            <Button onClick={createUser} className="rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F]">
              Criar e enviar convite
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
