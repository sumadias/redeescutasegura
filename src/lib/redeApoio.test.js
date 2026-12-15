import { describe, it, expect, beforeAll } from "vitest";
import { carregarRede, servicosDaCidade } from "./redeApoio";
import { responder } from "./assistenteRede";
import { numeroParaLigar } from "./telefone";
import { MUNICIPIOS } from "@/data/redePB";

const todos = () => MUNICIPIOS.flatMap((m) => servicosDaCidade(m.ibge).map((s) => ({ ...s, cidade: m.nome })));
const cidade = (nome) => servicosDaCidade(MUNICIPIOS.find((m) => m.nome === nome).ibge);

describe("rede de apoio da Paraíba", () => {
  beforeAll(() => carregarRede());

  it("os 223 municípios têm serviço, além dos canais estaduais", () => {
    expect(MUNICIPIOS.filter((m) => !servicosDaCidade(m.ibge).some((s) => s.local)).map((m) => m.nome)).toEqual([]);
  });

  it("todo telefone gera um número que existe", () => {
    expect(todos().filter((s) => s.telefone && ![3, 10, 11].includes(numeroParaLigar(s.telefone).length))
      .map((s) => `${s.servico}: ${s.telefone}`)).toEqual([]);
  });

  it("acolhimento nunca tem endereço", () => {
    const l = todos().filter((s) => /abrigo|unidade (de )?acolhimento|casa de passagem/i.test(s.servico) || s.categoria === "Acolhimento de adultos");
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
});
