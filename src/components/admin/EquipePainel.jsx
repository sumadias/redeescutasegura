import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserCog } from "lucide-react";

/* Quem da equipe tem acesso ao painel. A pessoa precisa ter criado (e confirmado) a conta no site;
   aqui a administração só muda o papel dela. */

const PAPEIS = [
  { valor: "profissional", rotulo: "Profissional (atende no chat e na agenda)" },
  { valor: "manager", rotulo: "Gestão (cadastra serviços da rede)" },
  { valor: "admin", rotulo: "Administração" },
  { valor: "user", rotulo: "Remover acesso (volta a ser usuária)" },
];

async function chamar(metodo, caminho, corpo) {
  const r = await fetch(`/api/admin/${caminho}`, {
    method: metodo,
    credentials: "same-origin",
    headers: metodo === "GET" ? {} : { "Content-Type": "application/json", "X-Requested-With": "RES" },
    body: metodo === "GET" ? undefined : JSON.stringify(corpo),
  });
  const d = await r.json().catch(() => null);
  if (!r.ok) throw new Error(d?.message || "Não foi possível concluir.");
  return d;
}

export default function EquipePainel() {
  const [equipe, setEquipe] = useState([]);
  const [email, setEmail] = useState("");
  const [papel, setPapel] = useState("profissional");
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);

  const carregar = () => chamar("GET", "equipe").then(setEquipe).catch((e) => setAviso(e.message));
  useEffect(() => { carregar(); }, []);

  const salvar = async (e) => {
    e.preventDefault();
    setAviso("");
    setEnviando(true);
    try {
      await chamar("PUT", "papel", { email, role: papel });
      setAviso(`Pronto: ${email} agora tem o papel "${papel}".`);
      setEmail("");
      carregar();
    } catch (err) {
      setAviso(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Card className="p-5 space-y-4">
      <div className="flex items-center gap-2">
        <UserCog className="w-5 h-5 text-primary" />
        <h2 className="font-bold">Equipe com acesso ao painel</h2>
      </div>
      <form onSubmit={salvar} className="flex flex-col sm:flex-row gap-2">
        <Input type="email" required placeholder="e-mail da pessoa (já cadastrada no site)"
          value={email} onChange={(e) => setEmail(e.target.value)} className="sm:flex-1" aria-label="E-mail da pessoa" />
        <select value={papel} onChange={(e) => setPapel(e.target.value)} aria-label="Papel"
          className="h-10 rounded-md border border-input bg-background px-3 text-sm">
          {PAPEIS.map((p) => <option key={p.valor} value={p.valor}>{p.rotulo}</option>)}
        </select>
        <Button type="submit" disabled={enviando}>{enviando ? "Salvando..." : "Salvar"}</Button>
      </form>
      {aviso && <p className="text-sm text-muted-foreground" role="status">{aviso}</p>}
      {equipe.length > 0 && (
        <ul className="text-sm divide-y">
          {equipe.map((m) => (
            <li key={m.email} className="py-2 flex justify-between gap-2">
              <span className="truncate">{m.full_name || m.email}{m.full_name ? ` · ${m.email}` : ""}</span>
              <span className="text-muted-foreground shrink-0">{m.role}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
