"use client";

import { useMemo, useState } from "react";
import { waLink } from "@/lib/site";
import {
  allFamilies,
  availableIndices,
  familyRows,
  finishedTables,
  materialIndices,
  priceRange,
  solarSupplements,
  usd,
  type Price,
  type ZeissFamily,
} from "@/content/zeissPrices";

const INDEX_INFO: Record<string, { name: string; note: string }> = {
  "1.74": { name: "MR174", note: "La máxima finura para recetas altas" },
  "1.67": { name: "MR7", note: "Alta potencia con perfil delgado" },
  "1.6": { name: "MR8", note: "Equilibrio entre grosor y precio" },
  "1.59": { name: "Policarbonato", note: "Máxima resistencia al impacto" },
  "1.5": { name: "CR39", note: "Estándar para recetas bajas" },
};

function PriceCell({ value }: { value: Price }) {
  if (value == null) return <span className="zp-na">—</span>;
  return <span className="zp-price">{usd(value)}</span>;
}

function SummaryCard({
  kicker,
  title,
  from,
  note,
  accent,
}: {
  kicker: string;
  title: string;
  from: number | null;
  note: string;
  accent?: boolean;
}) {
  return (
    <div className={`zp-sum ${accent ? "is-accent" : ""}`}>
      <span className="zp-sum__kicker">{kicker}</span>
      <strong className="zp-sum__title">{title}</strong>
      <div className="zp-sum__price">
        {from != null ? (
          <>
            <span>desde</span> {usd(from)}
          </>
        ) : (
          "A cotizar"
        )}
      </div>
      <span className="zp-sum__note">{note}</span>
    </div>
  );
}

const SUMMARY = [
  {
    kicker: "Lente terminado",
    title: "DuraVision® Premium UV",
    from: 43,
    note: "Lunas ya terminadas, listas para montar",
  },
  {
    kicker: "Monofocal",
    title: "Visión Sencilla Precision",
    from: priceRange(allFamilies.find((f) => f.id === "vision-sencilla")!).min,
    note: "FreeForm con BlueGuard y UV 400 nm",
  },
  {
    kicker: "Progresivo",
    title: "Progresivos Precision",
    from: priceRange(allFamilies.find((f) => f.id === "progresivos")!).min,
    note: "Visión de lejos, intermedios y cerca",
  },
  {
    kicker: "Control de miopía",
    title: "MyoCare / DriveSafe",
    from: 254,
    note: "Especialidades ZEISS para niños y conductores",
    accent: true,
  },
];

export function ZeissPriceList() {
  const [familyId, setFamilyId] = useState<string>("progresivos");
  const [idx, setIdx] = useState<string>("1.67");

  const family: ZeissFamily = useMemo(
    () => allFamilies.find((f) => f.id === familyId) ?? allFamilies[0],
    [familyId],
  );

  const idxs = availableIndices(family);
  const activeIdx = idxs.includes(idx) ? idx : idxs[0];
  const rows = familyRows(family, activeIdx);

  const range = (() => {
    let min: number | null = null;
    let max: number | null = null;
    for (const row of rows) {
      for (const p of row.prices) {
        if (p == null) continue;
        if (min === null || p < min) min = p;
        if (max === null || p > max) max = p;
      }
    }
    return { min, max };
  })();

  return (
    <div className="zp">
      {/* Encabezado */}
      <div className="zp-head">
        <span className="eyebrow-accent">
          <span className="dot-pulse" /> LISTA OFICIAL · JUNIO 2025
        </span>
        <h2 className="section__title zp-title">
          Precios de lunas ZEISS en Loja
        </h2>
        <p className="zp-lead">
          Precios de venta sugeridos al público (PVP) en USD <strong>por par, sin IVA</strong>,
          tal como los publica ZEISS Vision Care Ecuador. Consulta el valor exacto de tu
          receta: el precio final depende del diseño, el material y el tratamiento que
          necesites.
        </p>
      </div>

      {/* Tarjetas resumen */}
      <div className="zp-sums">
        {SUMMARY.map((s) => (
          <SummaryCard key={s.title} {...s} />
        ))}
      </div>

      {/* ── Lentes a medida ── */}
      <div className="zp-block">
        <div className="zp-block__head">
          <h3 className="zp-block__title">Lentes a la medida (Made by ZEISS)</h3>
          <p className="zp-block__sub">
            Elige la familia y el material de tu receta para ver el precio por par.
          </p>
        </div>

        <div className="zp-tabs" role="tablist" aria-label="Familias de lentes ZEISS">
          {allFamilies.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={f.id === family.id}
              className={`zp-tab ${f.id === family.id ? "is-active" : ""}`}
              onClick={() => setFamilyId(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="zp-panel">
          <div className="zp-panel__top">
            <div>
              <h4 className="zp-panel__brand">{family.brand}</h4>
              <p className="zp-panel__desc">{family.desc}</p>
            </div>
            <div className="zp-range">
              <span>Rango en este material</span>
              <strong>
                {range.min != null ? usd(range.min) : "—"}
                <em>a</em>
                {range.max != null ? usd(range.max) : "—"}
              </strong>
            </div>
          </div>

          <div className="zp-filters" role="group" aria-label="Índice de material">
            <span className="zp-filters__label">Material:</span>
            {idxs.map((i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === activeIdx}
                className={`zp-chip ${i === activeIdx ? "is-active" : ""}`}
                onClick={() => setIdx(i)}
              >
                <strong>{i}</strong>
                <span>{INDEX_INFO[i]?.name}</span>
              </button>
            ))}
          </div>

          <p className="zp-hint">
            <span className="zp-hint__dot" /> {INDEX_INFO[activeIdx]?.note}
          </p>

          <div className="zp-tablewrap">
            <table className="zp-table">
              <thead>
                <tr>
                  <th scope="col" className="zp-th-color">Color del lente</th>
                  <th scope="col" className="zp-th-coat">Tratamiento</th>
                  {family.designs.map((d) => (
                    <th key={d.label} scope="col" className="zp-th-design">
                      <span>{d.label}</span>
                      {d.hint && <em>{d.hint}</em>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={`${row.color}-${row.coat}-${i}`}>
                    <th scope="row" className="zp-td-color">{row.color}</th>
                    <td className="zp-td-coat">{row.coat}</td>
                    {row.prices.map((p, k) => (
                      <td key={k} className="zp-td-price">
                        <PriceCell value={p} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="zp-panel__foot">
            <p>
              <strong>{rows.length}</strong> combinaciones disponibles en índice {activeIdx}.
              ¿No encuentras tu receta? Escríbenos y la revisamos contigo.
            </p>
            <a
              className="btn btn--primary"
              href={waLink(
                `Hola Óptica Loja, quiero cotizar lentes ${family.brand} (material ${activeIdx}). Mi receta es: `,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Cotizar {family.label}
            </a>
          </div>
        </div>
      </div>

      {/* ── Lentes terminados ── */}
      <div className="zp-block">
        <div className="zp-block__head">
          <h3 className="zp-block__title">Lentes terminados (pre-fabricados)</h3>
          <p className="zp-block__sub">
            Lunas ya fabricadas en stock: la opción más rápida y económica del portafolio ZEISS.
          </p>
        </div>

        <div className="zp-finished">
          {finishedTables.map((t) => (
            <div key={t.id} className="zp-fcard">
              <div className="zp-fcard__head">
                <h4>{t.title}</h4>
                <span>{t.subtitle}</span>
              </div>
              <div className="zp-tablewrap">
                <table className="zp-table zp-table--sm">
                  <thead>
                    <tr>
                      <th scope="col">Material</th>
                      <th scope="col">Color</th>
                      {t.coatings.map((c) => (
                        <th key={c} scope="col" className="zp-th-design">
                          <span>{c}</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.rows.map((r, i) => (
                      <tr key={i}>
                        <th scope="row" className="zp-td-idx">
                          <strong>{r.idx}</strong>
                          <span>{r.mat}</span>
                        </th>
                        <td className="zp-td-color">{r.color}</td>
                        {r.v.map((p, k) => (
                          <td key={k} className="zp-td-price">
                            <PriceCell value={p} />
                          </td>
                        ))}
                      </tr>
                    ))}
                    {t.extra && (
                      <tr className="zp-row-extra">
                        <th scope="row" className="zp-td-idx" colSpan={2}>
                          {t.extra.label}
                        </th>
                        <td className="zp-td-price" colSpan={t.coatings.length}>
                          <PriceCell value={t.extra.value} />
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Suplementos ── */}
      <div className="zp-block">
        <div className="zp-block__head">
          <h3 className="zp-block__title">Suplementos y coloraciones</h3>
          <p className="zp-block__sub">
            Valores que se suman al precio base del lente según el color o el filtro que elijas.
          </p>
        </div>

        <div className="zp-sup">
          <div className="zp-sup__card">
            <h4>Coloraciones solares</h4>
            <div className="zp-tablewrap">
              <table className="zp-table zp-table--sm">
                <thead>
                  <tr>
                    <th scope="col">Material</th>
                    {solarSupplements.colors.headers.map((h) => (
                      <th key={h} scope="col" className="zp-th-design">
                        <span>{h}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {solarSupplements.colors.rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" className="zp-td-color">{r.label}</th>
                      {r.v.map((p, k) => (
                        <td key={k} className="zp-td-price">
                          <PriceCell value={p} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="zp-sup__side">
            <div className="zp-sup__box">
              <h4>Sin costo adicional</h4>
              <ul>
                {solarSupplements.included.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="zp-sup__box">
              <h4>Otros suplementos</h4>
              <ul className="zp-sup__prices">
                {solarSupplements.extras.map((e) => (
                  <li key={e.label}>
                    <span>{e.label}</span>
                    <strong>{usd(e.value)}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="zp-sup__colors">
          <h4>Colores PhotoFusion® X incluidos en el precio</h4>
          <div className="zp-swatches">
            {solarSupplements.photoFusionColors.map((c) => (
              <span key={c} className="zp-swatch">{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Nota legal */}
      <div className="zp-note">
        <p>
          <strong>Nota:</strong> precios de venta sugeridos al público en USD por par, sin IVA,
          según la lista oficial de ZEISS Vision Care Ecuador vigente desde el 01 de mayo de 2025
          (documento de junio de 2025). No incluyen montura. En Óptica Loja el valor final incluye
          toma de medidas, biselado en taller propio y garantía oficial de adaptación ZEISS
          (90 días de satisfacción y 2 años en tratamientos DuraVision® Platinum y Gold UV).
        </p>
        <p className="zp-note__legend">
          Índices disponibles:{" "}
          {materialIndices.map((i) => (
            <span key={i}>
              <strong>{i}</strong> {INDEX_INFO[i].name}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
