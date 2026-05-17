import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Activity, Lock, User, Eye, EyeOff, ShieldCheck, Fingerprint } from "lucide-react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Checkbox } from "./components/ui/checkbox";
import { Separator } from "./components/ui/separator";
import { toast, Toaster } from "sonner";
import { PatientSearchDashboard } from "./components/PatientSearchDashboard";
import { AuthProvider, defaultSession, useAuth } from "./lib/auth";
import { formatCpf, isValidCpf } from "./lib/cpf";

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}

function AppInner() {
  const { session, login, logout } = useAuth();
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const cpfRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!session) cpfRef.current?.focus();
  }, [session]);

  const cpfValid = isValidCpf(cpf);
  const passwordValid = password.length >= 6;
  const canSubmit = cpfValid && passwordValid && !loading;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cpfValid || !passwordValid) {
      toast.error("Verifique suas credenciais", {
        description: !cpfValid
          ? "CPF inválido (verifique os dígitos verificadores)."
          : "Senha deve ter ao menos 6 caracteres.",
      });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Acesso autorizado", {
        description: "Redirecionando ao painel institucional...",
      });
      login({ ...defaultSession, cpf: cpf.replace(/\D/g, "") });
    }, 1200);
  };

  if (session) {
    return <PatientSearchDashboard onLogout={logout} />;
  }

  const motionInitial = reduceMotion ? false : undefined;

  return (
    <div className="size-full min-h-screen flex bg-[#F6F8FB] text-slate-800 relative overflow-hidden">
      {/* Painel institucional esquerdo */}
      <div className="hidden lg:flex flex-col justify-between w-[55%] relative overflow-hidden bg-gradient-to-br from-[#0A3D8F] via-[#0F52BA] to-[#0A6FB8] text-white p-14">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.18, scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-[#22D3A1] to-transparent blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
          className="absolute -bottom-40 -left-20 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-cyan-400 to-transparent blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex items-center gap-3"
        >
          <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" strokeWidth={2.4} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="tracking-[0.18em] text-white/70">PNU</span>
            <span className="text-white">Prontuário Nacional Universal</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3A1] animate-pulse" />
            <span className="text-white/85 tracking-wide">Plataforma institucional segura</span>
          </div>
          <h1
            className="text-white leading-[1.1] tracking-tight"
            style={{ fontSize: "3rem", fontWeight: 600 }}
          >
            Saúde conectada, <br />
            histórico em um <span className="text-[#22D3A1]">único lugar</span>.
          </h1>
          <p className="mt-6 text-white/75 max-w-md leading-relaxed">
            Integração nacional de prontuários médicos: consultas, exames, internações,
            medicações e diagnósticos centralizados com segurança hospitalar.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-10">
            {[
              { label: "Atendimentos integrados", value: "12.4M" },
              { label: "Unidades conectadas", value: "8.9K" },
              { label: "Disponibilidade", value: "99,98%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-4"
              >
                <div
                  className="text-white tracking-tight"
                  style={{ fontSize: "1.5rem", fontWeight: 600 }}
                >
                  {stat.value}
                </div>
                <div className="text-white/60 mt-1 leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative flex items-center gap-6 text-white/70"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>LGPD · ISO 27001</span>
          </div>
          <Separator orientation="vertical" className="h-4 bg-white/20" />
          <span>© 2026 Ministério da Saúde</span>
        </motion.div>
      </div>

      {/* Painel de login direito */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full max-w-md"
        >
          {/* Logo mobile */}
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F52BA] to-[#0A6FB8] flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" strokeWidth={2.4} />
            </div>
            <div className="leading-tight">
              <div className="tracking-[0.18em] text-slate-500">PNU</div>
              <div className="text-slate-900">Prontuário Nacional</div>
            </div>
          </div>

          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#E8F1FF] text-[#0F52BA] mb-4">
              <Lock className="w-3.5 h-3.5" />
              <span>Acesso restrito autorizado</span>
            </div>
            <h2
              className="text-slate-900 tracking-tight"
              style={{ fontSize: "1.875rem", fontWeight: 600 }}
            >
              Bem-vindo de volta
            </h2>
            <p className="text-slate-500 mt-2 leading-relaxed">
              Entre com suas credenciais institucionais para acessar o prontuário.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="cpf" className="text-slate-700">
                CPF do profissional
              </Label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  id="cpf"
                  ref={cpfRef}
                  name="cpf"
                  inputMode="numeric"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={(e) => setCpf(formatCpf(e.target.value))}
                  className="h-12 pl-10 bg-white border-slate-200 rounded-xl focus-visible:ring-[#0F52BA]/30 focus-visible:border-[#0F52BA]"
                  autoComplete="username"
                  aria-invalid={cpf.length > 0 && !cpfValid}
                  aria-describedby="cpf-hint"
                  required
                />
                <span id="cpf-hint" className="sr-only">
                  CPF do profissional, 11 dígitos
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-slate-700">
                  Senha
                </Label>
                <button type="button" className="text-[#0F52BA] hover:underline">
                  Esqueci a senha
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Digite sua senha institucional"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pl-10 pr-10 bg-white border-slate-200 rounded-xl focus-visible:ring-[#0F52BA]/30 focus-visible:border-[#0F52BA]"
                  autoComplete="current-password"
                  aria-invalid={password.length > 0 && !passwordValid}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA]/40"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={remember}
                onCheckedChange={(v) => setRemember(Boolean(v))}
                className="data-[state=checked]:bg-[#0F52BA] data-[state=checked]:border-[#0F52BA]"
              />
              <Label htmlFor="remember" className="text-slate-600 cursor-pointer">
                Manter sessão segura neste dispositivo
              </Label>
            </div>

            <Button
              type="submit"
              disabled={!canSubmit}
              aria-busy={loading}
              className="w-full h-12 rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F] disabled:opacity-60 disabled:hover:bg-[#0F52BA] text-white transition-all shadow-[0_8px_24px_-8px_rgba(15,82,186,0.5)]"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Validando credenciais...
                </span>
              ) : (
                "Acessar prontuário"
              )}
            </Button>

            <div className="relative my-2">
              <Separator className="bg-slate-200" />
              <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-[#F6F8FB] px-3 text-slate-400">
                ou
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full h-12 rounded-xl border-slate-200 hover:bg-slate-50 text-slate-700"
            >
              <Fingerprint className="w-4 h-4 mr-2 text-[#0F52BA]" />
              Entrar com certificado digital (e-CPF)
            </Button>
          </form>

          <div className="mt-8 p-4 rounded-xl bg-[#F0FAF5] border border-[#C8EBD8]">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#22A06B]/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#22A06B]" />
              </div>
              <div className="leading-relaxed text-slate-600">
                Acesso liberado apenas pela administração central.{" "}
                <a href="#" className="text-[#22A06B] hover:underline">
                  Solicitar credencial institucional
                </a>
              </div>
            </div>
          </div>

          <p className="text-center mt-8 text-slate-400">
            Conexão segura · TLS 1.3 · Auditoria habilitada
          </p>
        </motion.div>
      </div>

      <Toaster position="top-right" richColors />
    </div>
  );
}
