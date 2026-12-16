import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Building2, Lock, MapPin, Clock, Phone, Map } from "lucide-react";
import { A } from "@/components/app/paletaApp";
import {
  municipiosComServico,
  useServicosDoMunicipio,
} from "@/lib/servicosDoMunicipio";
import Ligar from "@/components/Ligar";

/* "Buscar ajuda" conforme o protótipo: escolher a cidade e ver os serviços.
 *
 * Sem mapa e sem GPS, de propósito. O mapa pede uma camada de terceiros e uma
 * leitura visual que não serve a quem está com pressa; a localização
 * automática expõe onde a pessoa está. A cidade é escolhida à mão.
 *
 * O mapa completo do site continua existindo e há um link discreto no fim da
 * lista — ele traz endereço, horário e observação de cada serviço em detalhe.
 */

const CAMPINA_GRANDE = "2504009";
const JOAO_PESSOA = "2507507";

function Cartao({ s }) {
  const telefone = String(s.telefone || "").trim();
  return (
    <li
      className="rounded-2xl border p-3.5"
      style={{ background: A.cartao, borderColor: A.borda }}
    >
      <div className="flex items-start gap-3">
        <span
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: s.sigiloso ? A.rosaSuave : A.lilas }}
        >
          {s.sigiloso ? (
            <Lock className="w-[18px] h-[18px]" style={{ color: A.rosa }} aria-hidden="true" />
          ) : (
            <Building2 className="w-[18px] h-[18px]" style={{ color: A.roxo }} aria-hidden="true" />
          )}
        </span>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold leading-snug" style={{ color: A.tinta }}>
            {s.servico}
          </p>
          <p className="text-[11px] mt-0.5" style={{ color: A.apagado }}>
            {s.categoria}
          </p>

          {s.endereco ? (
            <p className="text-[11px] mt-1.5 leading-snug flex items-start gap-1" style={{ color: A.texto }}>
              <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>{s.endereco}</span>
            </p>
          ) : null}

          {s.horario ? (
            <p className="text-[11px] mt-1 leading-snug flex items-center gap-1" style={{ color: A.texto }}>
              <Clock className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
              {s.horario}
            </p>
          ) : null}
        </div>
      </div>

      {telefone ? (
        <Ligar
          numero={telefone}
          rotulo={s.servico}
          descricao={s.categoria}
          className="mt-3 h-10 w-full rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 border focus:outline-none focus:ring-4"
          style={{ borderColor: A.roxo, color: A.roxo, background: A.cartao }}
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          {telefone}
        </Ligar>
      ) : null}
    </li>
  );
}

export default function BuscarAjuda() {
  const municipios = useMemo(() => {
    const lista = municipiosComServico();
    /* As duas maiores cidades primeiro: é de onde vem a maior parte de quem
       procura. O resto segue em ordem alfabética. */
    const topo = lista.filter((m) => m.ibge === JOAO_PESSOA || m.ibge === CAMPINA_GRANDE);
    const resto = lista
      .filter((m) => m.ibge !== JOAO_PESSOA && m.ibge !== CAMPINA_GRANDE)
      .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    return [...topo, ...resto];
  }, []);

  const [ibge, setIbge] = useState(CAMPINA_GRANDE);
  const { servicos, carregando } = useServicosDoMunicipio(ibge);

  return (
    <div className="px-4 py-4 max-w-md mx-auto">
      <p className="text-sm leading-relaxed" style={{ color: A.texto }}>
        Escolha a cidade. Não usamos sua localização.
      </p>

      <label
        htmlFor="cidade"
        className="block text-xs font-bold mt-4 mb-1.5"
        style={{ color: A.tinta }}
      >
        Cidade
      </label>
      <select
        id="cidade"
        value={ibge}
        onChange={(e) => setIbge(e.target.value)}
        className="w-full h-12 rounded-xl border px-3 text-sm font-semibold focus:outline-none focus:ring-4"
        style={{ background: A.cartao, borderColor: A.borda, color: A.tinta }}
      >
        {municipios.map((m) => (
          <option key={m.ibge} value={m.ibge}>
            {m.nome}
          </option>
        ))}
      </select>

      {/* O contador mostra desde já o que veio dos arquivos versionados, e avisa
          que ainda chega mais do cadastro. Dizer só "Buscando…" com a lista já
          preenchida na tela contradiz o que a pessoa está vendo. */}
      <p className="text-xs font-bold mt-4" style={{ color: A.roxo }} aria-live="polite">
        {servicos.length} {servicos.length === 1 ? "serviço encontrado" : "serviços encontrados"}
        {carregando ? (
          <span className="font-normal" style={{ color: A.apagado }}>
            {" "}· buscando mais…
          </span>
        ) : null}
      </p>

      {!carregando && servicos.length === 0 ? (
        <p className="text-sm mt-3 leading-relaxed" style={{ color: A.texto }}>
          Ainda não há serviço verificado cadastrado nesta cidade. O Disque 180
          atende todo o país e localiza a rede mais próxima de você.
        </p>
      ) : null}

      <ul className="mt-3 space-y-2.5">
        {servicos.map((s) => (
          <Cartao key={`${s.id}-${s.servico}`} s={s} />
        ))}
      </ul>

      <Link
        to="/app/mapa-completo"
        className="mt-5 h-11 w-full rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 border focus:outline-none focus:ring-4"
        style={{ borderColor: A.borda, color: A.texto, background: A.cartao }}
      >
        <Map className="w-4 h-4" aria-hidden="true" />
        Ver no mapa
      </Link>
    </div>
  );
}
