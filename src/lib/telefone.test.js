import { describe, it, expect } from "vitest";
import { numeroParaLigar } from "./telefone";

describe("numeroParaLigar", () => {
  it.each([
    ["(83) 3310-9300 / (83) 3310-9303 / (83) 3310-9310", "8333109300"],
    ["(83) 99183-9744", "83991839744"],
    ["190 / 180", "190"],
    ["Polícia Militar: 190 | Polícia Civil: 197", "190"],
    ["0800 283 3883", "08002833883"],
    ["180", "180"],
    ["facebook.com/coletivobrutaflor / Plataformas digitais", ""],
    ["Consulta interna setorial", ""],
    [null, ""],
  ])("%s", (texto, esperado) => expect(numeroParaLigar(texto)).toBe(esperado));
});
