import { useEffect, useState } from "react";
import { api } from "@/api/apiClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NOMES_CAPA } from "@/components/rede/Desenhos";
import { APPS } from "@/data/aplicativos";
import { MENTORIA_TEMAS, MENTORIA_FORMATOS, MENTORIA_CONTATOS, nomeDe } from "@/data/cursos";

/* Formação e testes: projetos e participantes, cursos e aulas, mentorias e
   inscrições nos testes dos aplicativos. Só administração (o servidor confere). */

const data = (iso) => new Date(iso).toLocaleDateString("pt-BR");
const seletor = "h-11 rounded-md border border-input bg-background px-3 text-sm";
const Rotulo = ({ texto, children }) => <label className="block text-sm font-semibold space-y-1.5"><span>{texto}</span>{children}</label>;
const Vazio = ({ children }) => <Card className="p-6 text-sm text-muted-foreground">{children}</Card>;

/* Apagar sempre pede um segundo toque, no mesmo lugar. */
function Apagar({ rotulo = "Apagar", aviso, onConfirma }) {
  const [certeza, setCerteza] = useState(false);
  if (!certeza) return <Button type="button" variant="ghost" className="h-11 text-destructive" onClick={() => setCerteza(true)}>{rotulo}</Button>;
  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-sm">
      {aviso}
      <Button type="button" variant="destructive" className="h-11" onClick={() => { setCerteza(false); onConfirma(); }}>Sim, apagar</Button>
      <Button type="button" variant="outline" className="h-11" onClick={() => setCerteza(false)}>Cancelar</Button>
    </span>
  );
}

function Projetos({ painel, agir }) {
  const [nome, setNome] = useState("");
  const [listas, setListas] = useState({});
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <form className="flex flex-col sm:flex-row gap-3 sm:items-end"
          onSubmit={async (e) => { e.preventDefault(); if (await agir("projeto.salvar", { nome }, "Projeto criado.")) setNome(""); }}>
          <div className="flex-1"><Rotulo texto="Novo projeto aprovado"><Input className="h-11" value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={180} /></Rotulo></div>
          <Button className="h-11">Criar projeto</Button>
        </form>
      </Card>
      {painel.projetos.length === 0 && <Vazio>Nenhum projeto ainda. Crie o primeiro e inclua os e-mails de quem participa: só essas contas abrem a sala.</Vazio>}
      {painel.projetos.map((p) => (
        <Card key={p.id} className="p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-semibold text-lg flex-1">{p.nome}</h2>
            <label className="inline-flex items-center gap-2 text-sm min-h-11">
              <input type="checkbox" className="w-5 h-5" checked={p.ativo} onChange={(e) => agir("projeto.salvar", { id: p.id, nome: p.nome, ativo: e.target.checked }, e.target.checked ? "Projeto ativo." : "Projeto pausado: o acesso à sala foi fechado.")} />
              Projeto ativo
            </label>
            <Apagar rotulo="Apagar projeto" aviso="Apaga também a lista de participantes." onConfirma={() => agir("projeto.apagar", { id: p.id }, "Projeto apagado.")} />
          </div>
          <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); if (await agir("participantes.incluir", { id: p.id, lista: listas[p.id] || "" }, "Participantes incluídas.")) setListas({ ...listas, [p.id]: "" }); }}>
            <Rotulo texto="Incluir participantes (uma por linha: nome, e-mail)">
              <Textarea rows={3} value={listas[p.id] || ""} onChange={(e) => setListas({ ...listas, [p.id]: e.target.value })} placeholder={"Maria, maria@exemplo.com\noutra@exemplo.com"} required />
            </Rotulo>
            <Button className="h-11">Incluir</Button>
          </form>
          <p className="text-sm font-semibold">{p.participantes.length === 1 ? "1 participante" : `${p.participantes.length} participantes`}</p>
          <ul className="divide-y">
            {p.participantes.map((x) => (
              <li key={x.id} className="py-2 flex flex-wrap items-center gap-3 text-sm">
                <span className="flex-1 break-all">{x.nome ? `${x.nome}, ` : ""}{x.email}</span>
                <Apagar rotulo="Tirar" aviso="Fecha o acesso desta pessoa." onConfirma={() => agir("participante.apagar", { id: x.id }, "Participante retirada.")} />
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}

const CURSO_NOVO = { titulo: "", texto: "", capa: "caderno" };
function FormCurso({ inicial = CURSO_NOVO, rotulo, agir, aoFim }) {
  const [c, setC] = useState(inicial);
  return (
    <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); if (await agir("curso.salvar", c, "Curso salvo.")) { if (!c.id) setC(CURSO_NOVO); aoFim?.(); } }}>
      <div className="grid sm:grid-cols-[1fr_220px] gap-3">
        <Rotulo texto="Título"><Input className="h-11" value={c.titulo} onChange={(e) => setC({ ...c, titulo: e.target.value })} required maxLength={180} /></Rotulo>
        <Rotulo texto="Desenho da capa"><select className={`${seletor} w-full`} value={c.capa} onChange={(e) => setC({ ...c, capa: e.target.value })}>{Object.entries(NOMES_CAPA).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Rotulo>
      </div>
      <Rotulo texto="Descrição curta"><Textarea rows={2} value={c.texto} onChange={(e) => setC({ ...c, texto: e.target.value })} required maxLength={400} /></Rotulo>
      <Button className="h-11">{rotulo}</Button>
    </form>
  );
}

function FormAula({ inicial, rotulo, agir, aoFim }) {
  const [a, setA] = useState(inicial);
  return (
    <form className="space-y-3 rounded-lg border p-4" onSubmit={async (e) => { e.preventDefault(); if (await agir("aula.salvar", a, "Aula salva.")) { if (!a.id) setA({ ...inicial, ordem: Number(a.ordem) + 1 }); aoFim?.(); } }}>
      <div className="grid sm:grid-cols-[1fr_110px] gap-3">
        <Rotulo texto="Título da aula"><Input className="h-11" value={a.titulo} onChange={(e) => setA({ ...a, titulo: e.target.value })} required maxLength={180} /></Rotulo>
        <Rotulo texto="Ordem"><Input className="h-11" type="number" min={0} max={999} value={a.ordem} onChange={(e) => setA({ ...a, ordem: e.target.value })} /></Rotulo>
      </div>
      <Rotulo texto="Link do vídeo no YouTube (pode ser não listado)"><Input className="h-11" value={a.video} onChange={(e) => setA({ ...a, video: e.target.value })} placeholder="https://youtu.be/…" /></Rotulo>
      <Rotulo texto="Texto da aula ou transcrição do vídeo"><Textarea rows={5} value={a.texto} onChange={(e) => setA({ ...a, texto: e.target.value })} /></Rotulo>
      <div className="flex flex-wrap gap-2"><Button className="h-11">{rotulo}</Button>{aoFim && <Button type="button" variant="outline" className="h-11" onClick={aoFim}>Fechar</Button>}</div>
    </form>
  );
}

function Cursos({ painel, agir }) {
  const [editando, setEditando] = useState("");
  return (
    <div className="space-y-4">
      <Card className="p-5"><h2 className="font-semibold text-lg mb-3">Novo curso</h2><FormCurso rotulo="Criar curso" agir={agir} /></Card>
      {painel.cursos.length === 0 && <Vazio>Nenhum curso ainda. Um curso novo começa escondido: inclua as aulas e depois publique.</Vazio>}
      {painel.cursos.map((c) => (
        <Card key={c.id} className="p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[200px]"><h2 className="font-semibold text-lg">{c.titulo}</h2><p className="text-sm text-muted-foreground">{c.texto}</p></div>
            <label className="inline-flex items-center gap-2 text-sm min-h-11">
              <input type="checkbox" className="w-5 h-5" checked={c.publicado} onChange={(e) => agir("curso.salvar", { ...c, publicado: e.target.checked }, e.target.checked ? "Curso publicado." : "Curso escondido.")} />
              Publicado
            </label>
            <Button variant="outline" className="h-11" onClick={() => setEditando(editando === c.id ? "" : c.id)}>Editar curso</Button>
            <Apagar aviso="Apaga o curso e as aulas." onConfirma={() => agir("curso.apagar", { id: c.id }, "Curso apagado.")} />
          </div>
          {editando === c.id && <FormCurso inicial={c} rotulo="Salvar curso" agir={agir} aoFim={() => setEditando("")} />}
          <ol className="divide-y">
            {c.aulas.map((a) => (
              <li key={a.id} className="py-2 text-sm">
                {editando === a.id ? <FormAula inicial={a} rotulo="Salvar aula" agir={agir} aoFim={() => setEditando("")} /> : (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex-1">{a.ordem}. {a.titulo} <span className="text-muted-foreground">({[a.video && "vídeo", a.texto && "texto"].filter(Boolean).join(" e ")})</span></span>
                    <Button variant="outline" className="h-11" onClick={() => setEditando(a.id)}>Editar</Button>
                    <Apagar aviso="Apaga esta aula." onConfirma={() => agir("aula.apagar", { id: a.id }, "Aula apagada.")} />
                  </div>
                )}
              </li>
            ))}
          </ol>
          <FormAula key={`nova-${c.aulas.length}`} inicial={{ curso_id: c.id, titulo: "", video: "", texto: "", ordem: c.aulas.length + 1 }} rotulo="Incluir aula" agir={agir} />
        </Card>
      ))}
    </div>
  );
}

function Pedido({ m, agir }) {
  const [resposta, setResposta] = useState(m.resposta || "");
  const [situacao, setSituacao] = useState(m.situacao);
  return (
    <Card className="p-5 space-y-3">
      <p className="text-sm"><b className="break-all">{m.quem}</b>, pedido em {data(m.criado_em)}</p>
      <p className="text-sm">{nomeDe(MENTORIA_TEMAS, m.tema)}. {nomeDe(MENTORIA_FORMATOS, m.formato)}. Contato: {nomeDe(MENTORIA_CONTATOS, m.contato)}.</p>
      {m.contato === "email" && <p className="text-sm font-semibold">Responda por e-mail com assunto neutro, sem citar a Rede nem o tema.</p>}
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); agir("mentoria.responder", { id: m.id, resposta, situacao }, "Pedido atualizado."); }}>
        <Rotulo texto="Recado que aparece na sala da participante"><Textarea rows={3} maxLength={2000} value={resposta} onChange={(e) => setResposta(e.target.value)} /></Rotulo>
        <div className="flex flex-wrap gap-3 items-end">
          <Rotulo texto="Situação"><select className={seletor} value={situacao} onChange={(e) => setSituacao(e.target.value)}><option value="aguardando">Aguardando</option><option value="combinada">Combinada</option><option value="encerrada">Encerrada</option></select></Rotulo>
          <Button className="h-11">Salvar</Button>
        </div>
      </form>
    </Card>
  );
}

function Mentorias({ painel, agir }) {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <label className="inline-flex items-center gap-3 min-h-11 font-semibold">
          <input type="checkbox" className="w-5 h-5" checked={painel.mentorias_abertas} onChange={(e) => agir("mentorias.abrir", { abertas: e.target.checked }, e.target.checked ? "Mentorias abertas." : "Mentorias fechadas.")} />
          Mentorias abertas para pedidos
        </label>
        <p className="text-sm text-muted-foreground mt-1">Fechado, o site diz que as mentorias estão em preparação. Abra quando já houver mentoras com termo de sigilo assinado.</p>
      </Card>
      {painel.mentorias.length === 0 ? <Vazio>Nenhum pedido.</Vazio> : painel.mentorias.map((m) => <Pedido key={m.id} m={m} agir={agir} />)}
    </div>
  );
}

function Testes({ painel, agir }) {
  const nomes = (ids) => APPS.filter((a) => ids?.includes(a.id)).map((a) => a.nome).join(", ");
  return (
    <div className="space-y-4">
      <Vazio>Para convidar: inclua o e-mail na lista de testadores da Play Store, mande o link com assunto neutro e marque como convidada. No fim do teste, apague as inscrições.</Vazio>
      {painel.testes.length === 0 ? <Vazio>Nenhuma inscrição.</Vazio> : (
        <Card className="p-5"><ul className="divide-y">
          {painel.testes.map((t) => (
            <li key={t.id} className="py-3 flex flex-wrap items-center gap-3 text-sm">
              <span className="flex-1 min-w-[220px] break-words"><b>{t.nome}</b>, {t.email}<br />{nomes(t.apps)}. Inscrição em {data(t.criado_em)}.</span>
              <label className="inline-flex items-center gap-2 min-h-11"><input type="checkbox" className="w-5 h-5" checked={t.situacao === "convidado"} onChange={(e) => agir("teste.situacao", { id: t.id, situacao: e.target.checked ? "convidado" : "novo" }, "Inscrição atualizada.")} />Convite enviado</label>
              <Apagar aviso="Apaga nome e e-mail." onConfirma={() => agir("teste.apagar", { id: t.id }, "Inscrição apagada.")} />
            </li>
          ))}
        </ul></Card>
      )}
    </div>
  );
}

const ABAS = [["projetos", "Projetos e participantes", Projetos], ["cursos", "Cursos e aulas", Cursos], ["mentorias", "Mentorias", Mentorias], ["testes", "Testes dos aplicativos", Testes]];

export default function AdminFormacao() {
  const [painel, setPainel] = useState(null);
  const [aviso, setAviso] = useState({ texto: "" });

  useEffect(() => { api.formacao.painel().then(setPainel).catch((e) => setAviso({ texto: e.message, erro: true })); }, []);

  async function agir(acao, dados, pronto) {
    try {
      setPainel(await api.formacao.painelAgir(acao, dados));
      setAviso({ texto: pronto });
      return true;
    } catch (e) {
      setAviso({ texto: e.message, erro: true });
      return false;
    }
  }

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Formação e testes</h1>
        <p className="text-sm text-muted-foreground">Nomes e e-mails ficam cifrados no banco. Não copie estas listas para fora do painel.</p>
      </div>
      <p role="status" className={`text-sm font-semibold min-h-5 sticky top-0 z-10 ${aviso.erro ? "text-destructive" : "text-primary"} ${aviso.texto ? "bg-background py-2" : ""}`}>{aviso.texto}</p>
      {!painel ? !aviso.erro && <p className="text-sm">Carregando</p> : (
        <Tabs defaultValue="projetos">
          <TabsList className="h-auto flex-wrap justify-start">
            {ABAS.map(([id, nome]) => <TabsTrigger key={id} value={id} className="min-h-11">{nome}</TabsTrigger>)}
          </TabsList>
          {ABAS.map(([id, , Aba]) => <TabsContent key={id} value={id} className="mt-4"><Aba painel={painel} agir={agir} /></TabsContent>)}
        </Tabs>
      )}
    </div>
  );
}
