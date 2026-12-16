import { describe, it, expect, vi } from "vitest";

/* O módulo importa o cliente do Base44 no topo, e esse cliente abre a conexão
   ao ser importado. Num teste de função pura isso não deve acontecer. */
vi.mock("@/api/base44Client", () => ({
  base44: { entities: { Servico: { filter: () => Promise.resolve([]) } } },
}));

const {
  detectarCidade,
  normalizarCadastro,
  ordenarPorRelevancia,
  municipiosComServico,
  TEXTO_SIGILO,
} = await import("./servicosDoMunicipio");

describe("serviços do município", () => {
  it("nunca expõe o endereço de uma casa de acolhimento", () => {
    const abrigo = normalizarCadastro({
      id: 9,
      type: "casa_acolhimento",
      name: "Casa Abrigo Municipal",
      address: "Rua Sigilosa, 10 — João Pessoa",
      phone: "(83) 1111-1111",
    });

    expect(abrigo.sigiloso).toBe(true);
    expect(abrigo.endereco).toBe(TEXTO_SIGILO);
    expect(JSON.stringify(abrigo)).not.toContain("Rua Sigilosa");
  });

  it("deduz a cidade do abrigo antes de ocultar o endereço", () => {
    const abrigo = normalizarCadastro({
      id: 9,
      type: "casa_acolhimento",
      name: "Casa Abrigo",
      address: "Rua Sigilosa, 10 — João Pessoa",
    });
    /* sem isto o abrigo sumiria da busca por cidade */
    expect(abrigo.cidadeIbge).toBe("2507507");
  });

  it("prefere o nome de município mais longo quando há ambiguidade", () => {
    expect(detectarCidade("Av. Central, Campina Grande - PB").nome).toBe("Campina Grande");
  });

  it("mostra primeiro quem protege, depois quem cuida", () => {
    const ordenado = ordenarPorRelevancia([
      { categoria: "UPA / Saúde" },
      { categoria: "Delegacia / DEAM" },
      { categoria: "CRAM" },
    ]);
    expect(ordenado.map((s) => s.categoria)).toEqual([
      "Delegacia / DEAM",
      "CRAM",
      "UPA / Saúde",
    ]);
  });

  it("lista apenas municípios que têm serviço em arquivo versionado", () => {
    const lista = municipiosComServico();
    expect(lista.length).toBeGreaterThan(0);
    expect(lista.every((m) => m.ibge && m.nome)).toBe(true);
  });
});
