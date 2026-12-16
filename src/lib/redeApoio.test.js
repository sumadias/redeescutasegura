import { describe, it, expect, beforeAll } from "vitest";
import { carregarRede, servicosDaCidade } from "./redeApoio";
import { responder, detectarCidade, cidadesCitadas } from "./assistenteRede";
import { ESTADOS, municipiosDe, TODOS_MUNICIPIOS } from "./estados";
import { numeroParaLigar } from "./telefone";
import { MUNICIPIOS } from "@/data/redePB";

const todos = () => TODOS_MUNICIPIOS.flatMap((m) => servicosDaCidade(m.ibge).map((s) => ({ ...s, cidade: m.nome })));
const cidade = (nome) => servicosDaCidade(MUNICIPIOS.find((m) => m.nome === nome).ibge);

const em = (nome, uf) => servicosDaCidade(municipiosDe(uf).find((m) => m.nome === nome).ibge);

describe("rede de apoio", () => {
  beforeAll(() => Promise.all(ESTADOS.map((e) => carregarRede(e.uf))));

  it("os 759 municípios dos quatro estados têm serviço, além dos canais estaduais", () => {
    expect(ESTADOS.map((e) => municipiosDe(e.uf).length)).toEqual([223, 185, 167, 184]);
    expect(TODOS_MUNICIPIOS.filter((m) => !servicosDaCidade(m.ibge).some((s) => s.local)).map((m) => m.nome)).toEqual([]);
  });

  it("todo telefone gera um número que existe", () => {
    expect(todos().filter((s) => s.telefone && ![3, 10, 11].includes(numeroParaLigar(s.telefone).length))
      .map((s) => `${s.servico}: ${s.telefone}`)).toEqual([]);
  });

  it("acolhimento nunca tem endereço", () => {
    const l = todos().filter((s) => s.categoria !== "Posto de saúde").filter((s) => /abrigo|unidade (de )?acolhimento|casa de passagem/i.test(s.servico) || s.categoria === "Acolhimento de adultos");
    expect(l.length).toBeGreaterThan(10);
    expect(l.filter((s) => s.endereco).map((s) => s.servico)).toEqual([]);
  });

  it("as três delegacias que estavam erradas", () => {
    const deam = (c) => cidade(c).filter((s) => s.categoria === "Delegacia / DEAM");
    expect(deam("Cajazeiras")[0].telefone).toBe("(83) 3531-7022");
    expect(deam("Guarabira")[0].endereco).toContain("Ledônio Rodrigues de Bulhões");
    expect(deam("João Pessoa").map((s) => s.endereco).join()).toContain("Maximiano de Figueiredo, 499");
  });

  it("promotoria da comarca não conta como serviço especializado", () => {
    expect(cidade("Água Branca").find((s) => s.servico.startsWith("Promotoria")).geral).toBe(true);
  });

  it("assistente: delegacia em cidade com e sem DEAM, e lista fora do ar", () => {
    expect(responder("delegacia em Patos").cartoes[0].categoria).toBe("Delegacia / DEAM");
    expect(responder("delegacia em Cabaceiras").cartoes.length).toBeGreaterThan(0);
    expect(responder("delegacia em Patos", { semRede: true }).cartoes[0].telefone).toBe("180");
  });

  it("todo serviço tem categoria e fica no estado da cidade", () => {
    expect(todos().filter((s) => !s.categoria || !s.uf).map((s) => s.servico)).toEqual([]);
  });

  it("canal de um estado não aparece em outro", () => {
    expect(em("Recife", "PE").some((s) => s.telefone === "197" || s.telefone === "129")).toBe(false);
    expect(em("Fortaleza", "CE").some((s) => s.telefone === "129")).toBe(true);
  });

  it("abrigo sigiloso de mulheres não aparece, nem a cidade dele", () => {
    expect(todos().filter((s) => /sigilos/i.test(s.servico)).map((s) => s.servico)).toEqual([]);
    const r = responder("preciso de um abrigo em Recife");
    expect(r.texto).toContain("sigiloso");
    expect(r.cartoes[0].telefone).toBe("180");
  });

  it("as capitais têm delegacia da mulher", () => {
    for (const [c, uf] of [["Recife", "PE"], ["Natal", "RN"], ["Fortaleza", "CE"]])
      expect(responder(`delegacia em ${c}`).cartoes[0]).toMatchObject({ categoria: "Delegacia / DEAM", uf });
  });

  it("cidade de nome repetido: pergunta o estado", () => {
    expect(cidadesCitadas("delegacia em Santa Cruz").map((m) => m.uf).sort()).toEqual(["PB", "PE", "RN"]);
    const r = responder("delegacia em Santa Cruz");
    expect(r.sugestoes).toContain("Delegacia em Santa Cruz - RN");
    for (const s of r.sugestoes) expect(detectarCidade(s)).not.toBe(null);
    expect(detectarCidade("triunfo pe").uf).toBe("PE");
    expect(detectarCidade("moro em Parnamirim, Rio Grande do Norte").uf).toBe("RN");
    expect(detectarCidade("hospital em Triunfo", { ibge: "2516805" })?.uf).toBe("PB");
  });

  it("palavra do dia a dia não vira cidade", () => {
    for (const f of ["ele me esconde de todos", "sinto muita solidão", "quero a guarda e custódia dos filhos",
      "no natal ele me bateu", "caí da escada", "perdi a esperança", "ele mora em casa", "não tenho independência"])
      expect([f, cidadesCitadas(f).map((m) => m.nome)]).toEqual([f, []]);
    for (const [f, c] of [["Natal", "Natal"], ["delegacia natal", "Natal"], ["delegacia em Solidão", "Solidão"], ["moro em Conde", "Conde"],
      ["ceara mirim", "Ceará-Mirim"], ["jaboatão", "Jaboatão dos Guararapes"], ["Santa Cruz do Capibaribe", "Santa Cruz do Capibaribe"], ["CRAM Bonito", "Bonito"]])
      expect([f, detectarCidade(f)?.nome]).toEqual([f, c]);
  });
});
