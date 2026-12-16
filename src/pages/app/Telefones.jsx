import { A } from "@/components/app/paletaApp";
import Ligar from "@/components/Ligar";

/* Telefones nacionais, gratuitos e ativos 24 horas.
 *
 * A ordem é por urgência, não por número: 190 primeiro porque é o único que
 * atende risco em curso. Nada aqui é telefone municipal — esses ficam na
 * busca por cidade, onde cada um carrega fonte e data de verificação.
 *
 * O Corpo de Bombeiros (193) estava aqui e saiu, para a lista ficar igual a do
 * protótipo. Ele continua verificado em src/data/redePB.js e no mapa completo;
 * se a equipe quiser de volta nesta tela, é uma linha. */
const TELEFONES = [
  {
    numero: "190",
    nome: "Polícia Militar",
    sub: "Emergência — risco agora",
    descricao: "Emergência policial. Use quando houver risco agora.",
    cor: A.rosa,
  },
  {
    numero: "180",
    nome: "Atendimento à Mulher",
    sub: "Orientação, informação e denúncia",
    descricao: "Central de Atendimento à Mulher. Gratuito e sigiloso, 24 horas.",
    cor: A.rosa,
  },
  {
    numero: "192",
    nome: "SAMU",
    sub: "Atendimento médico de urgência",
    descricao: "Serviço de Atendimento Móvel de Urgência.",
    cor: A.roxo,
  },
  {
    numero: "100",
    nome: "Direitos Humanos",
    sub: "Denúncia anônima",
    descricao: "Disque 100. Aceita denúncia anônima de violação de direitos.",
    cor: A.roxo,
  },
];

export default function Telefones() {
  return (
    <div className="px-4 py-4 max-w-md mx-auto">
      <p className="text-sm leading-relaxed" style={{ color: A.texto }}>
        Toque em um número para confirmar a chamada.
      </p>

      <ul className="mt-3 space-y-2.5">
        {TELEFONES.map((t) => (
          <li key={t.numero}>
            <Ligar
              numero={t.numero}
              rotulo={t.nome}
              descricao={t.descricao}
              className="w-full rounded-2xl border px-4 py-4 flex items-center gap-4 text-left focus:outline-none focus:ring-4"
              style={{ background: A.cartao, borderColor: A.borda }}
            >
              <span
                className="text-2xl font-extrabold tabular-nums w-14 flex-shrink-0"
                style={{ color: t.cor }}
              >
                {t.numero}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold leading-tight" style={{ color: A.tinta }}>
                  {t.nome}
                </span>
                <span className="block text-xs leading-tight mt-0.5" style={{ color: A.texto }}>
                  {t.sub}
                </span>
              </span>
            </Ligar>
          </li>
        ))}
      </ul>

      <p className="text-xs leading-relaxed mt-5" style={{ color: A.apagado }}>
        Todos são gratuitos e funcionam 24 horas, de qualquer telefone, inclusive
        sem crédito. Fonte: Ministério das Mulheres e Ministério dos Direitos
        Humanos e da Cidadania.
      </p>
    </div>
  );
}
