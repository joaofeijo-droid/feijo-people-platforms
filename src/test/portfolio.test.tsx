import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SheetToSystem } from "@/components/feijo/SheetToSystem";
import { punches } from "@/components/feijo/PunchCard";
import { demoFor } from "@/components/portfolio/ProjectDemos";
import { demos, projects } from "@/components/portfolio/data";

describe("demonstrações do portfólio", () => {
  it("todo projeto tem demonstração", () => {
    for (const p of projects) expect(demoFor[p.id]).toBeDefined();
  });

  it("a divisória do hero segue o controle", () => {
    const { container } = render(<SheetToSystem />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "80" } });
    expect(container.querySelector<HTMLElement>(".compare")?.style.getPropertyValue("--cut")).toBe(
      "80%",
    );
  });

  it("candidato avança até contratado e não passa disso", () => {
    render(<demoFor.villela.Demo />);
    for (let i = 0; i < 6; i++) fireEvent.click(screen.getByRole("button", { name: /Ana Souza/ }));
    expect(screen.getByRole("button", { name: "Ana Souza: Contratado" })).toBeInTheDocument();
  });

  it("ocorrência é encaminhada e recebe decisão", () => {
    render(<demoFor.fgf.Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Encaminhar: Conduta em partida" }));
    fireEvent.click(screen.getByRole("button", { name: "Registrar decisão: Conduta em partida" }));
    expect(screen.getByText("Decidida, jurídico")).toBeInTheDocument();
  });

  it("financeiro só consulta", () => {
    render(<demoFor.matilha.Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Financeiro" }));
    expect(screen.getAllByText(demos.matilha.read)).toHaveLength(demos.matilha.people.length);
    expect(screen.queryByText(demos.matilha.edit)).toBeNull();
  });

  it.each([
    [7, "Lobinho"],
    [10, "Lobinho"],
    [11, "Escoteiro"],
    [15, "Sênior"],
    [18, "Pioneiro"],
    [21, "Pioneiro"],
  ])("%i anos indica o ramo %s", (age, name) => {
    render(<demoFor.gempp.Demo />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: String(age) } });
    expect(screen.getByText(`Ramo ${name}`)).toBeInTheDocument();
  });

  it("HOLLERIX usa os furos corretos do código Hollerith", () => {
    expect([..."HOLLERIX"].map(punches)).toEqual([
      [12, 8],
      [11, 6],
      [11, 3],
      [11, 3],
      [12, 5],
      [11, 9],
      [12, 9],
      [0, 7],
    ]);
  });
});
