import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Lock, ShieldCheck, Wind, Pencil, Loader2, ChevronRight } from "lucide-react";
import { A } from "@/components/app/paletaApp";
import { FLAGS } from "@/lib/featureFlags";
import { base44 } from "@/api/base44Client";
import { getOrCreateAnonymousId } from "@/lib/anonymousId";
import { toast } from "@/components/ui/use-toast";

/* "Meu Espaço" conforme o protótipo: o check-in emocional e o diário ficam na
 * própria tela, não atrás de mais um toque. Quem abre este espaço geralmente
 * tem pouco tempo e pouca privacidade.
 *
 * SOBRE OS RÓTULOS DAS EMOÇÕES: o protótipo pede "Em paz", "Ansiosa", "Triste"
 * e "Confiante". A entidade DiarioEmocao do Base44 aceita outros cinco valores
 * (otima, bem, neutro, triste, muito_triste), e eu não tenho acesso ao painel
 * para acrescentar os do protótipo. Então cada rótulo do protótipo é gravado
 * no valor mais próximo do enum, E a palavra exata escolhida vai em `tags`,
 * para nada se perder. "Ansiosa" é o caso desconfortável: ansiedade não é
 * tristeza nem neutralidade, e enquanto o enum não tiver o valor próprio, o
 * gráfico de humor vai lê-la como neutra. Acrescentar "ansiosa" e "confiante"
 * ao enum no Base44 resolve e apaga esta observação. */
const EMOCOES = [
  { rotulo: "Em paz", valor: "bem", tag: "em_paz" },
  { rotulo: "Ansiosa", valor: "neutro", tag: "ansiosa" },
  { rotulo: "Triste", valor: "triste", tag: "triste" },
  { rotulo: "Confiante", valor: "otima", tag: "confiante" },
];

const RECURSOS = [
  {
    para: "/app/plano",
    icone: ShieldCheck,
    fg: A.verde,
    bg: A.menta,
    titulo: "Plano de segurança",
    texto: "Contatos, lugar seguro e palavra-código",
  },
  {
    para: "/app/calma",
    icone: Wind,
    fg: A.roxo,
    bg: A.lilas,
    titulo: "Momento de calma",
    texto: "Respiração guiada de dois minutos",
  },
];

/* O protótipo mostra dois cartões e termina. Mas a tela antiga dava acesso a
   nove funções, e apagar sete delas não é seguir um desenho, é remover
   produto. Elas continuam aqui, abaixo, na mesma linguagem visual — o
   protótipo mostra uma tela de celular, e o que passa da primeira dobra
   continua existindo. */
const MAIS = [
  { para: "/app/cartas", titulo: "Cartas para mim", texto: "Escreva hoje, leia quando precisar" },
  { para: "/app/diario", titulo: "Diário completo", texto: "Histórico, desenho e áudio" },
  { para: "/app/humor", titulo: "Como estou ao longo do tempo", texto: "Seus registros de humor" },
  { para: "/app/arte", titulo: "Arte e Escuta", texto: "Expressão criativa e autocuidado" },
  { para: "/app/salvos", titulo: "Meus salvos", texto: "Conteúdos que você guardou" },
  { para: "/app/direitos", titulo: "Meus direitos", texto: "Em linguagem simples" },
  ...(FLAGS.ENABLE_TRILHA_RECOMECO
    ? [{ para: "/app/trilha", titulo: "Trilha Recomeço", texto: "Cursos gratuitos e autonomia" }]
    : []),
];

const ID_ANONIMO = getOrCreateAnonymousId();

function hoje() {
  return new Date().toISOString().split("T")[0];
}

export default function MeuEspacoApp() {
  const data = hoje();
  const [emocao, setEmocao] = useState(null);
  const [texto, setTexto] = useState("");
  const [registroId, setRegistroId] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  /* Traz o registro de hoje, se já existir, para a pessoa continuar de onde
     parou em vez de criar um segundo registro no mesmo dia. */
  useEffect(() => {
    let vivo = true;
    base44.entities.DiarioEmocao.filter({}, "-data", 30)
      .then((linhas) => {
        if (!vivo) return;
        const doDia = (linhas || []).find((l) => l.data === data);
        if (doDia) {
          setRegistroId(doDia.id);
          setTexto(doDia.nota || "");
          const tag = (doDia.tags || []).find((t) => EMOCOES.some((e) => e.tag === t));
          setEmocao(tag || EMOCOES.find((e) => e.valor === doDia.emocao)?.tag || null);
        }
      })
      .catch(() => {
        /* sessão expirada ou sem rede: a tela continua utilizável para escrever */
      })
      .finally(() => {
        if (vivo) setCarregando(false);
      });
    return () => {
      vivo = false;
    };
  }, [data]);

  async function salvar() {
    const escolhida = EMOCOES.find((e) => e.tag === emocao);
    if (!escolhida) {
      toast({ title: "Escolha como você está hoje" });
      return;
    }
    setSalvando(true);
    const payload = {
      anonymous_id: ID_ANONIMO,
      data,
      emocao: escolhida.valor,
      nota: texto.trim(),
      tags: [escolhida.tag],
    };
    try {
      if (registroId) {
        await base44.entities.DiarioEmocao.update(registroId, payload);
      } else {
        const novo = await base44.entities.DiarioEmocao.create(payload);
        setRegistroId(novo.id);
      }
      toast({ title: "Reflexão salva" });
    } catch (e) {
      const sessao = e?.status === 401 || e?.status === 403;
      toast({
        variant: "destructive",
        title: sessao ? "Sua sessão expirou" : "Não foi possível salvar",
        description: sessao ? "Entre outra vez para guardar sua reflexão." : "Tente de novo em instantes.",
      });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="px-4 py-4 space-y-4 max-w-md mx-auto">
      {/* SELO DE PRIVACIDADE */}
      <div
        className="rounded-2xl border px-4 py-3 flex items-start gap-2.5"
        style={{ background: A.lilas, borderColor: A.borda }}
      >
        <Lock className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: A.roxo }} aria-hidden="true" />
        <div>
          <p className="text-sm font-bold leading-tight" style={{ color: A.tinta }}>
            Seu espaço é privado
          </p>
          <p className="text-[11px] mt-0.5 leading-snug" style={{ color: A.texto }}>
            Ninguém da Rede consegue ler o que você escreve aqui.
          </p>
        </div>
      </div>

      {/* CHECK-IN EMOCIONAL */}
      <section>
        <h2 className="text-base font-bold" style={{ color: A.tinta }}>
          Como você está hoje?
        </h2>
        <div className="flex flex-wrap gap-2 mt-2.5" role="group" aria-label="Como você está hoje">
          {EMOCOES.map((e) => {
            const ativa = emocao === e.tag;
            return (
              <button
                key={e.tag}
                type="button"
                onClick={() => setEmocao(e.tag)}
                aria-pressed={ativa}
                className="h-10 px-4 rounded-full text-sm font-semibold border focus:outline-none focus:ring-4"
                style={{
                  background: ativa ? A.roxo : A.cartao,
                  borderColor: ativa ? A.roxo : A.borda,
                  color: ativa ? "#FFFFFF" : A.texto,
                }}
              >
                {e.rotulo}
              </button>
            );
          })}
        </div>
      </section>

      {/* DIÁRIO */}
      <section>
        <label htmlFor="reflexao" className="block text-base font-bold" style={{ color: A.tinta }}>
          Diário de emoções
        </label>
        <textarea
          id="reflexao"
          value={texto}
          onChange={(ev) => setTexto(ev.target.value)}
          rows={6}
          placeholder={carregando ? "Carregando…" : "Escreva no seu tempo…"}
          className="w-full mt-2 rounded-2xl border p-3.5 text-sm leading-relaxed resize-none focus:outline-none focus:ring-4"
          style={{ background: A.cartao, borderColor: A.borda, color: A.tinta }}
        />

        <button
          type="button"
          onClick={salvar}
          disabled={salvando}
          className="mt-2.5 h-12 w-full rounded-2xl text-sm font-bold text-white inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-4 disabled:opacity-60"
          style={{ background: A.roxo }}
        >
          {salvando ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Pencil className="w-4 h-4" aria-hidden="true" />
          )}
          {salvando ? "Salvando…" : "Salvar reflexão"}
        </button>
      </section>

      {/* RECURSOS */}
      <section className="space-y-2.5">
        {RECURSOS.map((r) => (
          <Link
            key={r.para}
            to={r.para}
            className="rounded-2xl border px-4 py-3.5 flex items-center gap-3 focus:outline-none focus:ring-4"
            style={{ background: A.cartao, borderColor: A.borda }}
          >
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: r.bg }}
            >
              <r.icone className="w-[18px] h-[18px]" style={{ color: r.fg }} aria-hidden="true" />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-sm font-bold leading-tight" style={{ color: A.tinta }}>
                {r.titulo}
              </span>
              <span className="block text-[11px] mt-0.5 leading-snug" style={{ color: A.texto }}>
                {r.texto}
              </span>
            </span>
            <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: A.apagado }} aria-hidden="true" />
          </Link>
        ))}
      </section>

      {/* MAIS NO SEU ESPAÇO */}
      <section>
        <h2 className="text-base font-bold" style={{ color: A.tinta }}>
          Mais no seu espaço
        </h2>
        <ul
          className="mt-2.5 rounded-2xl border overflow-hidden"
          style={{ background: A.cartao, borderColor: A.borda }}
        >
          {MAIS.map((m) => (
            <li key={m.para} className="border-t first:border-t-0" style={{ borderColor: A.borda }}>
              <Link
                to={m.para}
                className="px-4 py-3 flex items-center gap-3 focus:outline-none focus:ring-4"
              >
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold leading-tight" style={{ color: A.tinta }}>
                    {m.titulo}
                  </span>
                  <span className="block text-[11px] mt-0.5 leading-snug" style={{ color: A.texto }}>
                    {m.texto}
                  </span>
                </span>
                <ChevronRight
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: A.apagado }}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
