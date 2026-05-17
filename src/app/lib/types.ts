export type Risk = "Baixo" | "Moderado" | "Alto" | "Crítico";

export type Category =
  | "UBS"
  | "Ambulatório"
  | "UPA"
  | "Hospital"
  | "Internação"
  | "Exames"
  | "Outros";

export type PatientStatus = "Ativo" | "Em atendimento" | "Internado" | "Alta";

export type Patient = {
  id: string;
  name: string;
  cpf: string;
  birth: string;
  age: number;
  gender: "M" | "F";
  bloodType: string;
  lastVisit: string;
  unit: string;
  category: Category;
  risk: Risk;
  alerts: string[];
  status: PatientStatus;
};

export type Role = "admin" | "medico" | "enfermeiro" | "recepcao" | "laboratorio";

export type Permission =
  | "patients.read"
  | "patients.write"
  | "prescribe"
  | "exams.read"
  | "exams.write"
  | "users.manage"
  | "audit.view";

export type User = {
  id: string;
  name: string;
  cpf: string;
  role: Role;
  council: string;
  unit: string;
  permissions: Permission[];
  status: "ativo" | "suspenso" | "pendente";
  lastAccess: string;
};
