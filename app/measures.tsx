"use client";

import { Plus, Ruler, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import type { Entry } from "@/lib/content";

export function Measures({
  choices,
  product,
}: {
  choices: Entry[];
  product: string;
}) {
  const [rows, setRows] = useState<number[]>([]);
  const next = useRef(0);
  const add = () => {
    const id = ++next.current;
    setRows((prev) => [...prev, id]);
  };
  const types = choices.map((item) => item.title);
  return (
    <div className="measurements full">
      <div className="measure-title">
        <Ruler size={20} /> Okvirne mere <span>Opciono</span>
      </div>
      {rows.length > 0 && (
        <p>
          Izmerite otvor od zida do zida na nekoliko mesta. Unesite najmanju
          širinu i najmanju visinu u centimetrima. Za različite mere dodajte
          novi red.
        </p>
      )}
      {rows.map((id, index) => (
        <fieldset key={id} data-opening="">
          <legend>Otvor {index + 1}</legend>
          <label className="full">
            Vrsta proizvoda
            <select
              defaultValue={types.includes(product) ? product : ""}
              required
            >
              <option value="">Izaberite proizvod</option>
              {choices.map((item) => (
                <option key={item.id}>{item.title}</option>
              ))}
              <option>Ostalo</option>
            </select>
          </label>
          <label>
            Širina (cm)
            <input
              required
              type="number"
              inputMode="decimal"
              step="0.1"
              min="1"
              max="9999"
              placeholder="140"
            />
          </label>
          <label>
            Visina (cm)
            <input
              required
              type="number"
              inputMode="decimal"
              step="0.1"
              min="1"
              max="9999"
              placeholder="120"
            />
          </label>
          <label>
            Komada
            <input
              required
              type="number"
              inputMode="numeric"
              min="1"
              max="999"
              defaultValue="1"
            />
          </label>
          <button
            className="remove-opening full"
            type="button"
            aria-label={`Ukloni otvor ${index + 1}`}
            onClick={() => setRows((prev) => prev.filter((n) => n !== id))}
          >
            <Trash2 size={15} /> Ukloni
          </button>
        </fieldset>
      ))}
      {rows.length < 10 && (
        <button type="button" className="add-opening" onClick={add}>
          <Plus size={17} />
          {rows.length ? "Dodajte još jedan otvor" : "Dodajte mere"}
        </button>
      )}
    </div>
  );
}

// Keep the existing admin inbox and API compatible with measured requests.
export function prepareInquiry(form: HTMLFormElement) {
  const data = Object.fromEntries(new FormData(form));
  const products = new Set<string>();
  const lines = Array.from(form.querySelectorAll("[data-opening]"), (row) => {
    const type = row.querySelector("select")!.value;
    const [width, height, count] = Array.from(
      row.querySelectorAll("input"),
      (input) => input.valueAsNumber,
    );
    products.add(type);
    return `${type} — ${width} × ${height} cm, ${count} kom.`;
  });
  if (lines.length) {
    if (data.product) products.add(String(data.product));
    data.product = products.size > 1 ? "Više proizvoda" : [...products][0];
    data.notes = ["Okvirne mere (širina × visina)", ...lines, "", data.notes]
      .join("\n")
      .trim();
    if (data.notes.length > 2000)
      throw new Error(
        `Skratite poruku za ${data.notes.length - 2000} znakova da bi sve mere stale u upit.`,
      );
  }
  return { ...data, consent: data.consent === "on" };
}
