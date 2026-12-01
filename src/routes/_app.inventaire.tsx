import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ClipboardList } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useRole } from "@/lib/role";

export const Route = createFileRoute("/_app/inventaire")({
  head: () => ({ meta: [
    { title: "Inventaire — GestiPro" },
    { name: "description", content: "Comptez votre stock réel et corrigez les écarts de votre boutique." },
    { property: "og:title", content: "Inventaire — GestiPro" },
    { property: "og:description", content: "Comptez votre stock réel et corrigez les écarts de votre boutique." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Inventory,
});

const statusLabel: Record<string, string> = { draft: "En cours", validated: "Validé", cancelled: "Annulé" };

function Inventory() {
  const qc = useQueryClient();
  const { isAdmin } = useRole();
  const [note, setNote] = useState("");
  const list = useQuery({ queryKey: ["inventories"], queryFn: async () => {
    const { data, error } = await supabase.from("inventories").select("*").order("created_at", { ascending: false }).limit(50);
    if (error) throw error; return data;
  } });
  const draft = list.data?.find((i) => i.status === "draft");
  const lines = useQuery({ queryKey: ["inventory_lines", draft?.id], enabled: !!draft, queryFn: async () => {
    const { data, error } = await supabase.from("inventory_lines").select("*").eq("inventory_id", draft!.id).order("item_name");
    if (error) throw error; return data;
  } });
  const refresh = () => { qc.invalidateQueries({ queryKey: ["inventories"] }); qc.invalidateQueries({ queryKey: ["inventory_lines"] }); qc.invalidateQueries({ queryKey: ["products"] }); qc.invalidateQueries({ queryKey: ["catalog-options"] }); };
  const start = useMutation({ mutationFn: async () => { const { error } = await supabase.rpc("start_inventory", { _note: note.trim() }); if (error) throw error; }, onSuccess: () => { setNote(""); refresh(); toast.success("Inventaire commencé"); }, onError: (e: Error) => toast.error(e.message) });
  const count = useMutation({ mutationFn: async ({ id, value }: { id: string; value: number | null }) => { const { error } = await supabase.from("inventory_lines").update({ counted: value }).eq("id", id); if (error) throw error; }, onSuccess: () => qc.invalidateQueries({ queryKey: ["inventory_lines"] }), onError: (e: Error) => toast.error(e.message) });
  const close = useMutation({ mutationFn: async (validate: boolean) => { const { error } = await supabase.rpc("close_inventory", { _inventory: draft!.id, _validate: validate }); if (error) throw error; return validate; }, onSuccess: (v) => { refresh(); toast.success(v ? "Inventaire validé, stock corrigé" : "Inventaire annulé"); }, onError: (e: Error) => toast.error(e.message) });

  if (!isAdmin) return <p className="p-8 text-center text-muted-foreground">Réservé aux gérants.</p>;
  const rows = lines.data ?? [];
  const gaps = rows.filter((l) => l.counted !== null && l.counted !== l.expected).length;
  return <div className="mx-auto max-w-5xl space-y-6">
    <div><h1 className="text-3xl font-extrabold">Inventaire</h1><p className="text-muted-foreground">Comptez le stock réel ; à la validation, les écarts corrigent le stock.</p></div>
    {list.error && <p role="alert" className="text-sm text-destructive">Impossible de charger les inventaires.</p>}
    {!draft && <form className="flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); start.mutate(); }}>
      <Input aria-label="Note de l’inventaire" placeholder="Note (ex. inventaire de fin de mois)" value={note} onChange={(e) => setNote(e.target.value)} />
      <Button type="submit" disabled={start.isPending}><ClipboardList className="h-4 w-4" />Commencer un inventaire</Button>
    </form>}
    {draft && <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold">Inventaire en cours{draft.note ? ` — ${draft.note}` : ""} · {rows.filter((l) => l.counted !== null).length}/{rows.length} comptés · {gaps} écart(s)</p>
        <div className="flex gap-2"><Button variant="outline" disabled={close.isPending} onClick={() => confirm("Annuler cet inventaire ? Le stock ne sera pas modifié.") && close.mutate(false)}>Annuler</Button><Button disabled={close.isPending} onClick={() => confirm("Valider l’inventaire ? Le stock des articles comptés sera remplacé par la quantité comptée.") && close.mutate(true)}>Valider</Button></div></div>
      <div className="overflow-x-auto border-y"><table className="w-full text-sm"><thead className="bg-muted text-left text-muted-foreground"><tr><th className="p-3">Article</th><th className="p-3 text-right">Attendu</th><th className="p-3 text-right">Compté</th><th className="p-3 text-right">Écart</th></tr></thead><tbody className="divide-y">
        {lines.isLoading && <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">Chargement…</td></tr>}
        {rows.map((l) => <tr key={l.id}><td className="p-3">{l.item_name}</td><td className="p-3 text-right tabular">{l.expected}</td><td className="p-3 text-right"><Input aria-label={`Quantité comptée pour ${l.item_name}`} type="number" min="0" step="1" className="ml-auto h-9 w-24 text-right" defaultValue={l.counted ?? ""} onBlur={(e) => { const raw = e.target.value.trim(); const v = raw === "" ? null : Number(raw); if (v !== null && (!Number.isInteger(v) || v < 0)) { toast.error("Quantité invalide"); return; } if (v !== l.counted) count.mutate({ id: l.id, value: v }); }} /></td><td className={`p-3 text-right font-semibold tabular ${l.counted !== null && l.counted !== l.expected ? "text-destructive" : "text-muted-foreground"}`}>{l.counted === null ? "—" : l.counted - l.expected}</td></tr>)}
      </tbody></table></div>
    </div>}
    <div><h2 className="mb-2 font-semibold">Historique</h2><ul className="divide-y rounded-xl border bg-card text-sm">
      {!list.data?.length && <li className="p-4 text-muted-foreground">Aucun inventaire.</li>}
      {list.data?.map((i) => <li key={i.id} className="flex justify-between p-3"><span>{new Date(i.created_at).toLocaleDateString("fr-FR")} {i.note && `— ${i.note}`}</span><span className="text-muted-foreground">{statusLabel[i.status] ?? i.status}</span></li>)}
    </ul></div>
  </div>;
}
