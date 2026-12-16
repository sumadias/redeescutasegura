import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import Ligar, { ConfirmacaoDeChamada } from "./Ligar";

/* O que estes testes protegem: um toque acidental num link de telefone não
 * pode discar. Vale para os links novos (componente Ligar) e para os 26 links
 * "tel:" antigos espalhados pelo aplicativo, que o ouvinte global pega sem
 * que ninguém precise editá-los. */

function montar(conteudo) {
  return render(
    <>
      {conteudo}
      <ConfirmacaoDeChamada />
    </>
  );
}

/* fireEvent.click devolve false quando o handler chamou preventDefault, que é
   exatamente o que impede a navegação para tel:. */
function clicarEsperandoBloqueio(el) {
  return fireEvent.click(el) === false;
}

afterEach(cleanup);

describe("confirmação antes de discar", () => {
  it("abre o diálogo em vez de discar, num link tel: comum", () => {
    montar(<a href="tel:180">Disque 180</a>);

    const bloqueou = clicarEsperandoBloqueio(screen.getByText("Disque 180"));

    expect(bloqueou).toBe(true);
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByText("180")).toBeTruthy();
  });

  it("usa o texto do link como rótulo quando não há rótulo explícito", () => {
    montar(<a href="tel:190">Polícia Militar</a>);
    fireEvent.click(screen.getByText("Polícia Militar"));

    const dialogo = screen.getByRole("dialog");
    expect(dialogo.textContent).toContain("Polícia Militar");
  });

  it("mostra o rótulo e a descrição declarados pelo componente Ligar", () => {
    montar(
      <Ligar numero="180" rotulo="Central de Atendimento à Mulher" descricao="Gratuito e sigiloso.">
        Ligar
      </Ligar>
    );
    fireEvent.click(screen.getByText("Ligar"));

    const dialogo = screen.getByRole("dialog");
    expect(dialogo.textContent).toContain("Central de Atendimento à Mulher");
    expect(dialogo.textContent).toContain("Gratuito e sigiloso.");
  });

  it("limpa a máscara do número antes de discar", () => {
    montar(<a href="tel:(83) 3310-9390">Delegacia</a>);
    fireEvent.click(screen.getByText("Delegacia"));

    expect(screen.getByText("8333109390")).toBeTruthy();
    const confirmar = screen.getByText("Ligar agora").closest("a");
    expect(confirmar.getAttribute("href")).toBe("tel:8333109390");
  });

  it("deixa passar sem confirmar quando o link é marcado como imediato", () => {
    montar(
      <a href="tel:190" data-ligar-imediato="true">
        Ligar 190
      </a>
    );

    const bloqueou = clicarEsperandoBloqueio(screen.getByText("Ligar 190"));

    expect(bloqueou).toBe(false);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("fecha sem discar quando a pessoa cancela", () => {
    montar(<a href="tel:180">Disque 180</a>);
    fireEvent.click(screen.getByText("Disque 180"));

    fireEvent.click(screen.getByText("Cancelar"));

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("o botão de confirmar não é interceptado de novo — senão o diálogo nunca discaria", () => {
    montar(<a href="tel:180">Disque 180</a>);
    fireEvent.click(screen.getByText("Disque 180"));

    const confirmar = screen.getByText("Ligar agora").closest("a");
    expect(confirmar.hasAttribute("data-ligar-imediato")).toBe(true);
  });
});
