import { Link } from "react-router-dom";
import { Phone, Search, List, ChevronRight } from "lucide-react";
import { A } from "@/components/app/paletaApp";
import Ligar from "@/components/Ligar";

/* Ajuda — o pilar que reúne emergência, busca de serviço e lista de telefones.
 *
 * A separação entre 190 e 180 é o ponto inteiro desta tela. São coisas
 * diferentes e a diferença salva tempo: 190 é risco agora, 180 é orientação e
 * denúncia. Por isso os dois têm peso visual diferente, rótulo de finalidade
 * escrito e nunca aparecem lado a lado do mesmo tamanho aqui. */

export default function Ajuda() {
  return (
    <div className="px-4 py-4 space-y-3 max-w-md mx-auto">
      <h2 className="text-xl font-extrabold" style={{ color: A.tinta }}>
        De que ajuda você precisa?
      </h2>

      <Ligar
        numero="190"
        rotulo="Polícia Militar"
        descricao="Emergência policial. Use quando houver risco agora."
        className="w-full rounded-2xl px-5 py-4 flex items-center gap-3 text-left focus:outline-none focus:ring-4"
        style={{ background: A.rosa, color: "#FFFFFF" }}
      >
        <Phone className="w-6 h-6 flex-shrink-0" aria-hidden="true" />
        <span className="flex-1">
          <span className="block text-lg font-extrabold leading-tight">Ligar 190</span>
          <span className="block text-xs opacity-90 leading-tight mt-0.5">
            Perigo imediato
          </span>
        </span>
      </Ligar>

      <Ligar
        numero="180"
        rotulo="Central de Atendimento à Mulher"
        descricao="Orientação, informação e denúncia. Gratuito e sigiloso, 24 horas."
        className="w-full rounded-2xl px-5 py-4 flex items-center gap-3 text-left border-2 focus:outline-none focus:ring-4"
        style={{ background: A.cartao, borderColor: A.rosa, color: A.rosaTinta }}
      >
        <Phone className="w-6 h-6 flex-shrink-0" aria-hidden="true" />
        <span className="flex-1">
          <span className="block text-lg font-extrabold leading-tight">Disque 180</span>
          <span className="block text-xs leading-tight mt-0.5" style={{ color: A.texto }}>
            Orientação gratuita e sigilosa
          </span>
        </span>
      </Ligar>

      <Link
        to="/app/mapa"
        className="w-full rounded-2xl px-5 py-4 flex items-center gap-3 border focus:outline-none focus:ring-4"
        style={{ background: A.cartao, borderColor: A.borda }}
      >
        <Search className="w-5 h-5 flex-shrink-0" style={{ color: A.roxo }} aria-hidden="true" />
        <span className="flex-1">
          <span className="block text-sm font-bold leading-tight" style={{ color: A.tinta }}>
            Buscar ajuda perto de mim
          </span>
          <span className="block text-xs leading-tight mt-0.5" style={{ color: A.texto }}>
            Delegacias, CRAM, Defensoria e saúde
          </span>
        </span>
        <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: A.apagado }} aria-hidden="true" />
      </Link>

      <Link
        to="/app/telefones"
        className="w-full rounded-2xl px-5 py-4 flex items-center gap-3 border focus:outline-none focus:ring-4"
        style={{ background: A.cartao, borderColor: A.borda }}
      >
        <List className="w-5 h-5 flex-shrink-0" style={{ color: A.roxo }} aria-hidden="true" />
        <span className="flex-1">
          <span className="block text-sm font-bold leading-tight" style={{ color: A.tinta }}>
            Ver todos os telefones
          </span>
          <span className="block text-xs leading-tight mt-0.5" style={{ color: A.texto }}>
            Emergência, saúde e direitos humanos
          </span>
        </span>
        <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: A.apagado }} aria-hidden="true" />
      </Link>

      <p className="text-xs leading-relaxed pt-1" style={{ color: A.apagado }}>
        A busca por serviço não usa a localização do aparelho. Você escolhe a
        cidade.
      </p>
    </div>
  );
}
