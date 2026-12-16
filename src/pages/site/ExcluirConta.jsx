import { Link } from "react-router-dom";
import {
  Trash2, ListOrdered, Database, Clock, Mail, Info,
} from "lucide-react";
import { T } from "@/components/site/tokens";
import { Secao, Cartao, FaixaAjuda } from "@/components/site/ui";

/* Exclusão de conta e de dados — aplicativo Rede Escuta Segura.
 *
 * Esta página é EXIGÊNCIA do Google Play: todo aplicativo com login precisa de
 * um endereço PÚBLICO, que abra sem conta e sem login, dizendo o nome do
 * aplicativo, o passo a passo para pedir a exclusão, o que é apagado, o que
 * fica e por quanto tempo. É também o direito de eliminação da LGPD (art. 18).
 *
 * Por isso ela fica fora de qualquer guarda de rota: quem quer sumir do
 * aplicativo não deveria ter de entrar nele para conseguir. E por isso o
 * caminho pelo e-mail está aqui com o mesmo peso do caminho pelo aplicativo —
 * quem perdeu o acesso à conta, ou está num aparelho vigiado, também tem
 * direito de apagar.
 *
 * O conteúdo foi conferido contra o código da API em 16/12/2026
 * (public/api/lib/base.php e entidades.php). Se o que o servidor guarda
 * mudar, esta página muda junto — e a declaração de Segurança dos dados do
 * Play também.
 */

const PASSOS = [
  "Abra o aplicativo Rede Escuta Segura e entre na sua conta.",
  "Toque em Meu Espaço e depois em Meus dados.",
  "Escolha Apagar tudo da conta e confirme digitando a palavra pedida.",
  "Pronto: os seus registros saem do servidor na hora.",
];

const APAGADO = [
  "Diário de emoções",
  "Plano de segurança",
  "Cartas para mim",
  "Itens salvos",
  "Conversas com profissional",
  "Consultas marcadas",
];

export default function ExcluirConta() {
  return (
    <>
      <div className="relative overflow-hidden" style={{ background: "#E6DEF8" }}>
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <h1 className="text-3xl md:text-[42px] font-semibold text-[#2E2352] leading-tight">
            Apagar a sua conta e os seus dados
          </h1>
          <p className="text-sm md:text-lg mt-4 leading-relaxed max-w-2xl" style={{ color: "#4F4570" }}>
            Aplicativo <strong>Rede Escuta Segura</strong>. Você pode apagar tudo
            quando quiser, sem precisar explicar o motivo a ninguém.
          </p>
        </div>
      </div>

      <Secao className="py-10 md:py-14">
        <Cartao className="p-6 flex gap-4">
          <span className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: T.roxoSuave }}>
            <ListOrdered className="w-5 h-5" style={{ color: T.roxo }} aria-hidden="true" />
          </span>
          <div>
            <p className="font-bold text-base" style={{ color: T.tinta }}>Pelo aplicativo</p>
            <ol className="mt-2 space-y-1.5">
              {PASSOS.map((p, i) => (
                <li key={p} className="text-sm leading-relaxed flex gap-2" style={{ color: T.texto }}>
                  <span className="font-bold flex-shrink-0" style={{ color: T.roxo }}>{i + 1}.</span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
          </div>
        </Cartao>

        <Cartao className="p-6 mt-4 flex gap-4">
          <span className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "#DCF2EA" }}>
            <Mail className="w-5 h-5" style={{ color: "#1F6B55" }} aria-hidden="true" />
          </span>
          <div>
            <p className="font-bold text-base" style={{ color: T.tinta }}>Por e-mail</p>
            <p className="text-sm mt-1.5 leading-relaxed" style={{ color: T.texto }}>
              Se você não consegue entrar na conta, ou prefere não abrir o
              aplicativo, escreva para{" "}
              <a href="mailto:contato@redeescutasegura.com.br"
                className="font-semibold underline" style={{ color: T.roxo }}>
                contato@redeescutasegura.com.br
              </a>{" "}
              do e-mail cadastrado, pedindo a exclusão da conta. Respondemos em
              até 15 dias, e apagamos assim que confirmarmos que o pedido é seu.
            </p>
          </div>
        </Cartao>

        <div className="grid gap-4 md:grid-cols-2 mt-4">
          <Cartao className="p-6 flex gap-4">
            <span className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "#FCEAF2" }}>
              <Trash2 className="w-5 h-5" style={{ color: "#8F2253" }} aria-hidden="true" />
            </span>
            <div>
              <p className="font-bold text-base" style={{ color: T.tinta }}>O que é apagado</p>
              <p className="text-sm mt-1.5 leading-relaxed" style={{ color: T.texto }}>
                Tudo o que é seu, e que fica guardado cifrado no servidor:
              </p>
              <ul className="mt-2 space-y-1">
                {APAGADO.map((d) => (
                  <li key={d} className="text-sm leading-relaxed flex gap-2" style={{ color: T.texto }}>
                    <span style={{ color: "#8F2253" }} aria-hidden="true">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm mt-2 leading-relaxed" style={{ color: T.texto }}>
                Junto com o cadastro: o seu e-mail, o seu nome e a sua senha.
              </p>
            </div>
          </Cartao>

          <Cartao className="p-6 flex gap-4">
            <span className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: T.roxoSuave }}>
              <Clock className="w-5 h-5" style={{ color: T.roxo }} aria-hidden="true" />
            </span>
            <div>
              <p className="font-bold text-base" style={{ color: T.tinta }}>O que fica, e por quanto tempo</p>
              <p className="text-sm mt-1.5 leading-relaxed" style={{ color: T.texto }}>
                O registro de tentativas de entrada guarda o endereço de internet
                por <strong>24 horas</strong>, e some sozinho. Serve só para
                impedir que alguém fique tentando adivinhar senhas.
              </p>
              <p className="text-sm mt-2 leading-relaxed" style={{ color: T.texto }}>
                Nada mais é mantido. Não guardamos cópia de segurança do seu
                conteúdo depois da exclusão, e ela não pode ser desfeita.
              </p>
            </div>
          </Cartao>
        </div>

        <Cartao className="p-6 mt-4 flex gap-4">
          <span className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "#DCF2EA" }}>
            <Database className="w-5 h-5" style={{ color: "#1F6B55" }} aria-hidden="true" />
          </span>
          <div>
            <p className="font-bold text-base" style={{ color: T.tinta }}>
              Apagar só uma parte, sem perder a conta
            </p>
            <p className="text-sm mt-1.5 leading-relaxed" style={{ color: T.texto }}>
              Em <strong>Meu Espaço → Meus dados</strong> você também apaga item
              por item: só o diário, só o plano de segurança, só uma carta. A
              conta continua, e o resto fica.
            </p>
          </div>
        </Cartao>

        <Cartao className="p-6 mt-4 flex gap-4" style={{ background: "#FCEAF2" }}>
          <Info className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#8F2253" }} aria-hidden="true" />
          <p className="text-sm leading-relaxed" style={{ color: "#8F2253" }}>
            <strong>Em perigo agora, ligue 190.</strong> O 190 não pede conta, não
            pede cadastro e não depende deste aplicativo. Apagar os seus dados
            aqui não tira de você nenhum direito de buscar ajuda.
          </p>
        </Cartao>

        <p className="text-sm mt-6 leading-relaxed" style={{ color: T.texto }}>
          Veja também a{" "}
          <Link to="/privacidade" className="font-semibold underline" style={{ color: T.roxo }}>
            Política de Privacidade
          </Link>{" "}
          e a página{" "}
          <Link to="/seguranca" className="font-semibold underline" style={{ color: T.roxo }}>
            Segurança e privacidade
          </Link>.
        </p>
      </Secao>

      <FaixaAjuda />
    </>
  );
}
