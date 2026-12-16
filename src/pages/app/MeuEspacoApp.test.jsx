import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";

/* Esta tela exige login, então não dá para conferi-la no navegador sem uma
   conta. O teste é o que garante que ela segue o protótipo: selo de
   privacidade, as quatro emoções, o campo de diário e o botão de salvar. */

const filtrar = vi.fn(() => Promise.resolve([]));
const criar = vi.fn(() => Promise.resolve({ id: "novo" }));
const atualizar = vi.fn(() => Promise.resolve({}));
const avisar = vi.fn();

vi.mock("@/api/base44Client", () => ({
  base44: {
    entities: {
      DiarioEmocao: {
        filter: (...a) => filtrar(...a),
        create: (...a) => criar(...a),
        update: (...a) => atualizar(...a),
      },
    },
  },
}));
vi.mock("@/lib/anonymousId", () => ({ getOrCreateAnonymousId: () => "anon-teste" }));
vi.mock("@/components/ui/use-toast", () => ({ toast: (...a) => avisar(...a) }));

const { default: MeuEspacoApp } = await import("./MeuEspacoApp");

function montar() {
  return render(
    <MemoryRouter>
      <MeuEspacoApp />
    </MemoryRouter>
  );
}

beforeEach(() => {
  filtrar.mockClear();
  criar.mockClear();
  atualizar.mockClear();
  avisar.mockClear();
});
afterEach(cleanup);

describe("Meu Espaço", () => {
  it("mostra o selo de privacidade e as quatro emoções do protótipo", () => {
    montar();
    expect(screen.getByText("Seu espaço é privado")).toBeTruthy();
    expect(screen.getByText("Como você está hoje?")).toBeTruthy();
    for (const rotulo of ["Em paz", "Ansiosa", "Triste", "Confiante"]) {
      expect(screen.getByRole("button", { name: rotulo })).toBeTruthy();
    }
  });

  it("traz o diário e o botão de salvar na própria tela", () => {
    montar();
    expect(screen.getByLabelText("Diário de emoções")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Salvar reflexão/ })).toBeTruthy();
  });

  it("não grava nada sem a pessoa dizer como está", async () => {
    montar();
    fireEvent.click(screen.getByRole("button", { name: /Salvar reflexão/ }));
    await waitFor(() => expect(avisar).toHaveBeenCalled());
    expect(criar).not.toHaveBeenCalled();
  });

  it("guarda a palavra exata escolhida, além do valor aceito pelo Base44", async () => {
    montar();
    fireEvent.click(screen.getByRole("button", { name: "Ansiosa" }));
    fireEvent.change(screen.getByLabelText("Diário de emoções"), {
      target: { value: "hoje foi difícil" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Salvar reflexão/ }));

    await waitFor(() => expect(criar).toHaveBeenCalled());
    const enviado = criar.mock.calls[0][0];
    expect(enviado.nota).toBe("hoje foi difícil");
    /* "ansiosa" não existe no enum da entidade; sem a tag, a escolha se perderia */
    expect(enviado.tags).toContain("ansiosa");
    expect(enviado.emocao).toBe("neutro");
  });

  it("continua o registro de hoje em vez de criar um segundo", async () => {
    const hoje = new Date().toISOString().split("T")[0];
    filtrar.mockResolvedValueOnce([
      { id: "de-hoje", data: hoje, emocao: "triste", nota: "escrito mais cedo", tags: ["triste"] },
    ]);
    montar();

    await waitFor(() =>
      expect(screen.getByLabelText("Diário de emoções").value).toBe("escrito mais cedo")
    );

    fireEvent.click(screen.getByRole("button", { name: /Salvar reflexão/ }));
    await waitFor(() => expect(atualizar).toHaveBeenCalledWith("de-hoje", expect.anything()));
    expect(criar).not.toHaveBeenCalled();
  });

  it("mantém as funções que o protótipo não desenhou", () => {
    montar();
    expect(screen.getByText("Plano de segurança")).toBeTruthy();
    expect(screen.getByText("Momento de calma")).toBeTruthy();
    /* sem esta seção, sete funções ficariam sem porta dentro do aplicativo */
    expect(screen.getByText("Cartas para mim")).toBeTruthy();
    expect(screen.getByText("Meus direitos")).toBeTruthy();
  });
});
