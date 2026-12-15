import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/api/apiClient";
import { APPS } from "@/data/aplicativos";
import { CONTATO } from "@/components/site/tokens";
import { Seta, Sozinha } from "@/components/rede/Desenhos";
import { Fone } from "@/components/rede/Pecas";

const rolar = (id) => document.getElementById(id)?.scrollIntoView();
const VAZIO = { nome: "", email: "", apps: [], aceite: false };

/* Inscrição para o teste. Vai para o nosso servidor, cifrada; só a
   administração vê a lista (painel, "Formação e testes"). */
function Inscricao({ form, setForm, caixa }) {
  const [erros, setErros] = useState({});
  const [falha, setFalha] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [pronto, setPronto] = useState(false);

  const muda = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }));

  async function enviar(e) {
    e.preventDefault();
    const novos = {
      nome: form.nome.trim() ? "" : "Escreva seu nome ou um apelido.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? "" : "Confira o e-mail. Exemplo: nome@gmail.com",
      apps: form.apps.length ? "" : "Escolha pelo menos um aplicativo.",
      aceite: form.aceite ? "" : "Precisamos da sua autorização para enviar o convite.",
    };
    setErros(novos);
    setFalha("");
    const ruim = Object.keys(novos).find((k) => novos[k]);
    if (ruim) {
      e.currentTarget.querySelector(`[name=${ruim}]`)?.focus();
      return;
    }
    setEnviando(true);
    try {
      await api.formacao.testarApps(form);
      setPronto(true);
      requestAnimationFrame(() => {
        caixa.current?.scrollIntoView({ block: "start" });
        caixa.current?.querySelector("h3")?.focus({ preventScroll: true });
      });
    } catch (err) {
      setFalha(err.message);
    } finally {
      setEnviando(false);
    }
  }

  if (pronto) {
    return (
      <div className="pedido" id="teste" ref={caixa}>
        <h3 tabIndex={-1}>Inscrição recebida</h3>
        <dl className="resumo">
          <dt>Nome</dt><dd>{form.nome}</dd>
          <dt>E-mail</dt><dd style={{ overflowWrap: "anywhere" }}>{form.email}</dd>
          <dt>Para testar</dt><dd>{APPS.filter((a) => form.apps.includes(a.id)).map((a) => a.nome).join(", ")}</dd>
        </dl>
        <p>A equipe vai mandar o convite por e-mail. Para mudar de ideia ou pedir para apagar seus dados, escreva para <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>.</p>
        <div className="acoes"><button type="button" className="bt claro" onClick={() => { setForm(VAZIO); setPronto(false); }}>Fazer outra inscrição</button></div>
      </div>
    );
  }

  return (
    <div className="pedido" id="teste" ref={caixa}>
      <form onSubmit={enviar} noValidate>
        <h3>Quero testar</h3>
        <label className="campo">Nome ou apelido
          <input name="nome" value={form.nome} onChange={(e) => muda("nome", e.target.value)} autoComplete="off" maxLength={80} aria-invalid={!!erros.nome} aria-describedby="er-nome" />
        </label>
        <p className="erro" id="er-nome" role="alert">{erros.nome}</p>
        <label className="campo">E-mail da sua conta Google
          <input name="email" type="email" value={form.email} onChange={(e) => muda("email", e.target.value)} autoComplete="off" maxLength={120} aria-invalid={!!erros.email} aria-describedby="aj-mail er-mail" />
        </label>
        <p className="peq" id="aj-mail" style={{ marginTop: 6 }}>O mesmo que você usa na Play Store do celular. Use um e-mail que só você abre.</p>
        <p className="erro" id="er-mail" role="alert">{erros.email}</p>
        <fieldset aria-describedby="er-apps">
          <legend>Quais aplicativos?</legend>
          {APPS.map((a) => (
            <label key={a.id} className="troca">
              <input type="checkbox" name="apps" checked={form.apps.includes(a.id)}
                onChange={(e) => muda("apps", e.target.checked ? [...form.apps, a.id] : form.apps.filter((x) => x !== a.id))} />
              {a.nome}
            </label>
          ))}
        </fieldset>
        <p className="erro" id="er-apps" role="alert">{erros.apps}</p>
        <label className="troca aceite">
          <input type="checkbox" name="aceite" checked={form.aceite} onChange={(e) => muda("aceite", e.target.checked)} aria-invalid={!!erros.aceite} aria-describedby="er-ok" />
          <span>Autorizo a Rede a usar meu nome e e-mail só para o convite e os avisos do teste. Posso pedir para apagar quando quiser. <Link to="/privacidade">Política de Privacidade</Link></span>
        </label>
        <p className="erro" id="er-ok" role="alert">{erros.aceite}</p>
        <p className="erro" role="alert">{falha}</p>
        <div className="acoes"><button className="bt" disabled={enviando}>{enviando ? "Enviando" : "Quero testar"}</button></div>
      </form>
    </div>
  );
}

export default function Aplicativos() {
  const [form, setForm] = useState(VAZIO);
  const caixa = useRef(null);

  function testar(id) {
    setForm((f) => ({ ...f, apps: [...new Set([...f.apps, id])] }));
    caixa.current?.scrollIntoView({ block: "start" });
    caixa.current?.querySelector("[name=nome]")?.focus({ preventScroll: true });
  }

  return (
    <div className="rede">
      <section className="heroi apps-topo">
        <div className="dentro">
          <div className="fala-lado">
            <h1>Nossos aplicativos</h1>
            <p className="lead">Três aplicativos gratuitos, para Android. Estão em teste e ainda não estão abertos na loja. Se quiser, você pode participar do teste.</p>
            <p className="etq" style={{ marginTop: 24 }}>Do que você precisa?</p>
            <div className="escolhas" style={{ marginTop: 10 }}>
              {APPS.map((a) => <button key={a.id} type="button" className="escolha" onClick={() => rolar(`app-${a.id}`)}>{a.escolha}<Seta /></button>)}
            </div>
          </div>
          <div className="fones3" aria-hidden="true">{APPS.map((a) => <Fone key={a.id} app={a} />)}</div>
        </div>
      </section>

      {APPS.map((a, i) => (
        <section key={a.id} className={`faixa ${i === 1 ? "claro2" : "branco"}`} id={`app-${a.id}`}>
          <div className={`dentro app ${i % 2 ? "inverte" : ""}`}>
            <div className={`palco ${i === 1 ? "b" : ""}`}><Fone app={a} comTexto /></div>
            <div>
              <div className="app-nome">
                <img src={a.icone} alt="" width="72" height="72" loading="lazy" />
                <div><h2>{a.nome}</h2><p className="selo">Em teste</p></div>
              </div>
              <p className="lead">{a.resumo}</p>
              <dl className="pontos">{a.pontos.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
              <p className="nota">{a.nota}</p>
              <div className="acoes">
                <button type="button" className="bt" onClick={() => testar(a.id)} aria-label={`Quero testar o ${a.nome}`}>Quero testar</button>
                {a.botao && <Link className="bt claro" to={a.botao[1]}>{a.botao[0]}</Link>}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="faixa rosa">
        <div className="dentro topo-sec">
          <div>
            <h2>Antes de instalar, pense na sua segurança</h2>
            <p className="lead">O aplicativo aparece na tela do celular. Se alguém mexe no seu aparelho ou sabe a sua senha, pode ser mais seguro usar o site e sair rápido no fim.</p>
          </div>
          <div className="acoes"><Link className="bt claro" to="/orientacao/seguranca-digital">Ver o guia de segurança digital</Link></div>
        </div>
      </section>

      <section className="faixa lilas" id="testar">
        <div className="dentro duas" style={{ alignItems: "start" }}>
          <div className="pilha">
            <h2>Quer testar com a gente?</h2>
            <p className="lead">Deixe seu nome e e-mail. A equipe manda o convite com o link para instalar e você conta o que achou.</p>
            <p className="nota" style={{ background: "#fff" }}>Aplicativo em teste pode falhar. Não conte com ele em uma emergência: ligue 190.</p>
            <Sozinha quem="amiga" />
          </div>
          <Inscricao form={form} setForm={setForm} caixa={caixa} />
        </div>
      </section>
    </div>
  );
}
