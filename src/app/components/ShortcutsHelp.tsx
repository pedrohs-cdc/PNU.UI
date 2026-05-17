import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Keyboard } from "lucide-react";

const SHORTCUTS: { group: string; items: { keys: string[]; label: string }[] }[] = [
  {
    group: "Navegação",
    items: [
      { keys: ["⌘", "K"], label: "Abrir paleta de comandos" },
      { keys: ["⌘", "F"], label: "Focar busca de pacientes" },
      { keys: ["G", "D"], label: "Ir para o dashboard" },
      { keys: ["G", "A"], label: "Ir para agenda" },
      { keys: ["Esc"], label: "Fechar modal ou voltar" },
    ],
  },
  {
    group: "Ações clínicas",
    items: [
      { keys: ["⌘", "N"], label: "Novo atendimento" },
      { keys: ["⌘", "P"], label: "Prescrever medicação" },
      { keys: ["⌘", "E"], label: "Solicitar exame" },
      { keys: ["⌘", "S"], label: "Assinar e salvar" },
    ],
  },
  {
    group: "Acessibilidade",
    items: [
      { keys: ["⌘", "J"], label: "Alternar tema claro/escuro" },
      { keys: ["⌘", "+"], label: "Aumentar tamanho da fonte" },
      { keys: ["⌘", "-"], label: "Reduzir tamanho da fonte" },
      { keys: ["?"], label: "Mostrar esta ajuda" },
    ],
  },
];

export function ShortcutsHelp({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-[#0F52BA]/10 text-[#0F52BA] flex items-center justify-center">
              <Keyboard className="w-4 h-4" />
            </span>
            Atalhos de teclado
          </DialogTitle>
          <DialogDescription>
            Navegue mais rápido pelo PNU usando atalhos. Pressione{" "}
            <kbd className="px-1.5 py-0.5 rounded border border-slate-200 bg-slate-50">?</kbd> a
            qualquer momento para abrir este painel.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {SHORTCUTS.map((g) => (
            <div key={g.group}>
              <div className="text-slate-500 uppercase tracking-wider mb-3" style={{ fontSize: "0.75rem" }}>
                {g.group}
              </div>
              <ul className="space-y-2">
                {g.items.map((s) => (
                  <li
                    key={s.label}
                    className="flex items-center justify-between gap-2 text-slate-700"
                  >
                    <span className="truncate">{s.label}</span>
                    <span className="flex items-center gap-1 shrink-0">
                      {s.keys.map((k) => (
                        <kbd
                          key={k}
                          className="px-1.5 py-0.5 rounded border border-slate-200 bg-slate-50 text-slate-700 leading-none"
                          style={{ fontSize: "0.75rem" }}
                        >
                          {k}
                        </kbd>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
