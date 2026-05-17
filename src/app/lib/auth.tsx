import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Permission, Role } from "./types";

const ROLE_PERMS: Record<Role, Permission[]> = {
  admin: [
    "patients.read",
    "patients.write",
    "prescribe",
    "exams.read",
    "exams.write",
    "users.manage",
    "audit.view",
  ],
  medico: ["patients.read", "patients.write", "prescribe", "exams.read", "exams.write"],
  enfermeiro: ["patients.read", "patients.write", "exams.read"],
  recepcao: ["patients.read"],
  laboratorio: ["exams.read", "exams.write"],
};

type Session = {
  name: string;
  cpf: string;
  role: Role;
  council: string;
  unit: string;
};

type AuthCtx = {
  session: Session | null;
  permissions: Permission[];
  can: (p: Permission) => boolean;
  login: (s: Session) => void;
  logout: () => void;
  switchRole: (r: Role) => void;
};

const Ctx = createContext<AuthCtx | null>(null);

const defaultSession: Session = {
  name: "Dra. Renata Costa",
  cpf: "12345678901",
  role: "medico",
  council: "CRM 145.892",
  unit: "UBS Centro-Sul",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);

  const value = useMemo<AuthCtx>(() => {
    const perms = session ? ROLE_PERMS[session.role] : [];
    return {
      session,
      permissions: perms,
      can: (p) => perms.includes(p),
      login: (s) => setSession(s),
      logout: () => setSession(null),
      switchRole: (r) => setSession((s) => (s ? { ...s, role: r } : { ...defaultSession, role: r })),
    };
  }, [session]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Administrador",
  medico: "Médico",
  enfermeiro: "Enfermagem",
  recepcao: "Recepção",
  laboratorio: "Laboratório",
};

export { defaultSession };
