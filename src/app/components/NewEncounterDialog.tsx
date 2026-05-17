import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import {
  Stethoscope,
  Pill,
  FlaskConical,
  ShieldCheck,
  Plus,
  X,
  AlertTriangle,
  PenLine,
  ClipboardList,
} from "lucide-react";
import { toast } from "sonner";

type Prescription = { id: string; drug: string; posology: string };
type ExamReq = { id: string; name: string };

export function NewEncounterDialog({
  open,
  onOpenChange,
  patientName,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  patientName?: string;
}) {
  const [tab, setTab] = useState("anamnese");
  const [chief, setChief] = useState("");
  const [observation, setObservation] = useState("");
  const [category, setCategory] = useState("UBS");
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [exams, setExams] = useState<ExamReq[]>([]);
  const [drug, setDrug] = useState("");
  const [posology, setPosology] = useState("");
  const [exam, setExam] = useState("");

  const interactionAlert =
    prescriptions.some((p) => /losartana/i.test(p.drug)) &&
    prescriptions.some((p) => /aas|\bacetil/i.test(p.drug));

  const addPrescription = () => {
    if (!drug.trim() || !posology.trim()) return;
    setPrescriptions((arr) => [
      ...arr,
      { id: crypto.randomUUID(), drug: drug.trim(), posology: posology.trim() },
    ]);
    setDrug("");
    setPosology("");
  };

  const addExam = () => {
    if (!exam.trim()) return;
    setExams((arr) => [...arr, { id: crypto.randomUUID(), name: exam.trim() }]);
    setExam("");
  };

  const sign = () => {
    if (!chief.trim()) {
      toast.error("Informe a queixa principal", {
        description: "Campo obrigatório para registrar o atendimento.",
      });
      setTab("anamnese");
      return;
    }
    toast.success("Atendimento assinado e arquivado", {
      description: `${prescriptions.length} prescrição(ões) · ${exams.length} exame(s) solicitado(s).`,
    });
    setChief("");
    setObservation("");
    setPrescriptions([]);
    setExams([]);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-[#0F52BA]/10 text-[#0F52BA] flex items-center justify-center">
              <Stethoscope className="w-4 h-4" />
            </span>
            Novo atendimento{patientName ? ` · ${patientName}` : ""}
          </DialogTitle>
          <DialogDescription>
            Registre anamnese, prescrições e exames em uma única sessão. Assinatura digital
            ICP-Brasil ao final.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="bg-slate-100 rounded-xl p-1">
            <TabsTrigger
              value="anamnese"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#0F52BA]"
            >
              <ClipboardList className="w-3.5 h-3.5 mr-1.5" /> Anamnese
            </TabsTrigger>
            <TabsTrigger
              value="prescricao"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#0F52BA]"
            >
              <Pill className="w-3.5 h-3.5 mr-1.5" /> Prescrição
              {prescriptions.length > 0 && (
                <Badge className="ml-1.5 bg-[#0F52BA] text-white border-0">{prescriptions.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="exames"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#0F52BA]"
            >
              <FlaskConical className="w-3.5 h-3.5 mr-1.5" /> Exames
              {exams.length > 0 && (
                <Badge className="ml-1.5 bg-[#0F52BA] text-white border-0">{exams.length}</Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Anamnese */}
          <TabsContent value="anamnese" className="mt-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="enc-category">Categoria de atendimento</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="enc-category" className="h-11 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["UBS", "Ambulatório", "UPA", "Hospital", "Internação", "Exames", "Outros"].map(
                      (c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="enc-chief">Queixa principal *</Label>
                <Input
                  id="enc-chief"
                  value={chief}
                  onChange={(e) => setChief(e.target.value)}
                  placeholder="Ex: cefaleia há 3 dias"
                  className="h-11 rounded-xl"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="enc-obs">Evolução / observação clínica</Label>
              <Textarea
                id="enc-obs"
                value={observation}
                onChange={(e) => setObservation(e.target.value)}
                placeholder="Descreva sinais, sintomas, exame físico, hipótese diagnóstica..."
                className="min-h-32 rounded-xl"
              />
            </div>
          </TabsContent>

          {/* Prescrição */}
          <TabsContent value="prescricao" className="mt-5 space-y-3">
            <div className="rounded-xl border border-slate-200 p-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3">
                <Input
                  value={drug}
                  onChange={(e) => setDrug(e.target.value)}
                  placeholder="Medicamento (ex: Losartana 50mg)"
                  className="h-11 rounded-xl"
                  aria-label="Medicamento"
                />
                <Input
                  value={posology}
                  onChange={(e) => setPosology(e.target.value)}
                  placeholder="Posologia (1 cp · 1x/dia)"
                  className="h-11 rounded-xl"
                  aria-label="Posologia"
                />
                <Button
                  onClick={addPrescription}
                  className="h-11 rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F]"
                >
                  <Plus className="w-4 h-4 mr-1" /> Adicionar
                </Button>
              </div>

              {interactionAlert && (
                <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="leading-snug text-amber-900">
                    Interação potencial: Losartana + AAS pode reduzir o efeito anti-hipertensivo.
                    Avalie risco-benefício.
                  </div>
                </div>
              )}

              <ul className="space-y-2">
                {prescriptions.length === 0 ? (
                  <li className="text-slate-500 text-center py-4">
                    Nenhuma prescrição adicionada ainda.
                  </li>
                ) : (
                  prescriptions.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
                    >
                      <Pill className="w-4 h-4 text-emerald-700 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-slate-900" style={{ fontWeight: 600 }}>
                          {p.drug}
                        </div>
                        <div className="text-slate-500">{p.posology}</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          setPrescriptions((arr) => arr.filter((x) => x.id !== p.id))
                        }
                        aria-label={`Remover ${p.drug}`}
                      >
                        <X className="w-4 h-4 text-slate-400" />
                      </Button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </TabsContent>

          {/* Exames */}
          <TabsContent value="exames" className="mt-5 space-y-3">
            <div className="rounded-xl border border-slate-200 p-4 space-y-3">
              <div className="flex gap-3">
                <Input
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  placeholder="Ex: Hemograma completo, HbA1c, Ureia..."
                  className="h-11 rounded-xl"
                  aria-label="Exame"
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addExam())}
                />
                <Button onClick={addExam} className="h-11 rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F]">
                  <Plus className="w-4 h-4 mr-1" /> Solicitar
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Hemograma", "Glicemia", "HbA1c", "Colesterol", "Creatinina", "TSH"].map((s) => (
                  <button
                    key={s}
                    onClick={() =>
                      setExams((arr) => [...arr, { id: crypto.randomUUID(), name: s }])
                    }
                    className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:bg-[#0F52BA]/5 hover:text-[#0F52BA] hover:border-[#0F52BA]/30 transition-colors"
                  >
                    + {s}
                  </button>
                ))}
              </div>
              <ul className="space-y-2">
                {exams.length === 0 ? (
                  <li className="text-slate-500 text-center py-4">
                    Nenhum exame solicitado.
                  </li>
                ) : (
                  exams.map((x) => (
                    <li
                      key={x.id}
                      className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
                    >
                      <FlaskConical className="w-4 h-4 text-violet-700 shrink-0" />
                      <span className="flex-1 text-slate-900">{x.name}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setExams((arr) => arr.filter((e) => e.id !== x.id))}
                        aria-label={`Remover ${x.name}`}
                      >
                        <X className="w-4 h-4 text-slate-400" />
                      </Button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="gap-2 sm:gap-2">
          <div className="mr-auto flex items-center gap-2 text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            Assinatura ICP-Brasil habilitada
          </div>
          <Button variant="outline" onClick={() => onOpenChange(false)} className="rounded-xl">
            Cancelar
          </Button>
          <Button onClick={sign} className="rounded-xl bg-[#0F52BA] hover:bg-[#0A3D8F]">
            <PenLine className="w-4 h-4 mr-2" /> Assinar e salvar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
