import { useEffect, useState } from "react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "./ui/command";
import {
  Search,
  Stethoscope,
  Pill,
  FlaskConical,
  Calendar,
  Users,
  Settings,
  LogOut,
  ShieldCheck,
  Keyboard,
  FileText,
  Moon,
  Sun,
} from "lucide-react";

export type CommandAction =
  | "search"
  | "new-encounter"
  | "prescribe"
  | "request-exam"
  | "agenda"
  | "users"
  | "shortcuts"
  | "audit"
  | "settings"
  | "toggle-theme"
  | "logout";

export function CommandPalette({
  open,
  onOpenChange,
  onAction,
  isDark = false,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onAction: (a: CommandAction) => void;
  isDark?: boolean;
}) {
  const run = (a: CommandAction) => {
    onOpenChange(false);
    onAction(a);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Buscar comandos, pacientes ou ações..." />
      <CommandList>
        <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>

        <CommandGroup heading="Ações rápidas">
          <CommandItem onSelect={() => run("search")}>
            <Search className="w-4 h-4" />
            <span>Buscar paciente</span>
            <CommandShortcut>⌘ F</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("new-encounter")}>
            <Stethoscope className="w-4 h-4" />
            <span>Novo atendimento</span>
            <CommandShortcut>⌘ N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("prescribe")}>
            <Pill className="w-4 h-4" />
            <span>Prescrever medicação</span>
          </CommandItem>
          <CommandItem onSelect={() => run("request-exam")}>
            <FlaskConical className="w-4 h-4" />
            <span>Solicitar exame</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Navegação">
          <CommandItem onSelect={() => run("agenda")}>
            <Calendar className="w-4 h-4" />
            <span>Agenda do dia</span>
          </CommandItem>
          <CommandItem onSelect={() => run("users")}>
            <Users className="w-4 h-4" />
            <span>Gestão de usuários</span>
            <CommandShortcut>Admin</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("audit")}>
            <ShieldCheck className="w-4 h-4" />
            <span>Registros de auditoria</span>
          </CommandItem>
          <CommandItem onSelect={() => run("settings")}>
            <Settings className="w-4 h-4" />
            <span>Configurações</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Sistema">
          <CommandItem onSelect={() => run("toggle-theme")}>
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>Alternar tema {isDark ? "claro" : "escuro"}</span>
            <CommandShortcut>⌘ J</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("shortcuts")}>
            <Keyboard className="w-4 h-4" />
            <span>Atalhos de teclado</span>
            <CommandShortcut>?</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("logout")}>
            <LogOut className="w-4 h-4" />
            <span>Encerrar sessão</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return { open, setOpen };
}
