import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { useState } from "react";
import { expect, it, vi } from "vitest";
import { DataTable } from "./DataTable";
import { FilterBar } from "./FilterBar";
import { ListViews } from "./ListViews";

const people = [{ id: "1", name: "Aina" }, { id: "2", name: "Bako" }, { id: "3", name: "Clara" }];
const columns = [{ id: "name", label: "Nom", render: ({ id, name }: typeof people[number]) => <a href={"#" + id}>{name}</a> },
  { id: "code", label: "Code", render: ({ id }: typeof people[number]) => "Code " + id }];

function People() {
  const [selected, setSelected] = useState("1");
  return <DataTable caption="Personnes" rows={people} rowKey={({ id }) => id} columns={columns} selected={selected} onSelect={({ id }) => setSelected(id)} />;
}
const current = () => screen.getAllByRole("row").filter((row) => row.getAttribute("aria-current") === "true").map(({ textContent }) => textContent);

it("choisit une ligne à la souris, au focus et avec les flèches", () => {
  render(<People />);
  expect(current()).toEqual(["AinaCode 1"]);
  fireEvent.click(screen.getByText("Code 3"));
  expect(current()).toEqual(["ClaraCode 3"]);
  act(() => screen.getByRole("link", { name: "Aina" }).focus());
  expect(current()).toEqual(["AinaCode 1"]);
  fireEvent.keyDown(screen.getByRole("link", { name: "Aina" }), { key: "ArrowDown" });
  expect(screen.getByRole("link", { name: "Bako" })).toHaveFocus();
  expect(current()).toEqual(["BakoCode 2"]);
  fireEvent.keyDown(screen.getByRole("link", { name: "Bako" }), { key: "ArrowUp" });
  fireEvent.keyDown(screen.getByRole("link", { name: "Aina" }), { key: "ArrowUp" });
  expect(current()).toEqual(["AinaCode 1"]);
});

it("affiche 25 lignes par page", () => {
  const rows = Array.from({ length: 30 }, (_, index) => ({ id: String(index), name: "Personne " + index }));
  render(<DataTable caption="Personnes" rows={rows} rowKey={({ id }) => id} columns={columns} />);
  expect(screen.getAllByRole("row")).toHaveLength(26);
  expect(screen.getByText("Page 1 sur 2")).toBeInTheDocument();
});

it("annonce la vue choisie et son nombre", () => {
  const change = vi.fn();
  render(<ListViews label="Statut" value="late" onChange={change} views={[{ id: "", label: "Toutes", count: 4 }, { id: "late", label: "En retard", count: 1 }]} />);
  const group = within(screen.getByRole("group", { name: "Statut" }));
  expect(group.getByRole("button", { name: "En retard 1" })).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(group.getByRole("button", { name: "Toutes 4" }));
  expect(change).toHaveBeenCalledWith("");
});

it("ne propose d’effacer les filtres que s’il y en a", () => {
  const reset = vi.fn();
  const { rerender } = render(<FilterBar result="3 personnes" />);
  expect(screen.getByRole("status")).toHaveTextContent("3 personnes");
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  rerender(<FilterBar result="1 personne" onReset={reset} />);
  fireEvent.click(screen.getByRole("button", { name: "Effacer les filtres" }));
  expect(reset).toHaveBeenCalled();
});
