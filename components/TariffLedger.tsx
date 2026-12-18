'use client';

import {
  TARIFF_ROWS,
  buildWhatsAppUrl,
  type TariffRow,
} from '@/lib/dispatch-data';

interface TariffLedgerProps {
  onSelectCorridor: (destinationValue: string) => void;
}

export default function TariffLedger({onSelectCorridor}: TariffLedgerProps) {
  const buildRowWhatsapp = (row: TariffRow) =>
    buildWhatsAppUrl(
      `Hello Chandigarh Cabs, I want to book: ${row.corridor} (${row.distanceTime}). Sedan: ${row.sedanFare} / Ertiga: ${row.ertigaFare}.`
    );

  return (
    <section
      id="rate-sheet"
      aria-labelledby="rate-sheet-heading"
      className="border-t border-[#18181B] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#D6D1C4] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.06em] text-[#52525B] uppercase">
              01. Highway Tariff Ledger
            </p>
            <h2
              id="rate-sheet-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#18181B] sm:text-4xl text-balance"
            >
              Fixed One-Way Corridors From Tricity
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
            Select any corridor to load it into the dispatch slip, or book
            directly on WhatsApp with our Sector 17C desk.
          </p>
        </div>

        {/* Mobile Stacked Ruled Ledger (360px–767px, zero horizontal scroll) */}
        <div className="divide-y divide-[#D6D1C4] border-t border-[#18181B] md:hidden">
          {TARIFF_ROWS.map((row) => (
            <div key={row.corridor} className="py-4">
              <button
                type="button"
                onClick={() => onSelectCorridor(row.destinationValue)}
                className="text-left text-[15px] font-medium leading-snug text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
              >
                {row.corridor}
              </button>
              <p className="mt-1 font-mono text-xs text-[#52525B] tabular-nums">
                {row.distanceTime}
              </p>
              <div className="mt-3 flex items-center justify-between gap-4 border-t border-[#D6D1C4]/70 pt-3">
                <div className="flex items-center gap-5 font-mono text-xs tabular-nums">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.06em] text-[#52525B]">
                      Sedan
                    </span>
                    <span className="font-medium text-[#18181B]">
                      {row.sedanFare}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.06em] text-[#52525B]">
                      Ertiga / SUV
                    </span>
                    <span className="font-semibold text-[#18181B]">
                      {row.ertigaFare}
                    </span>
                  </div>
                </div>
                <a
                  href={buildRowWhatsapp(row)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-[#18181B] bg-[#FBF9F5] px-3 py-2 font-mono text-xs font-medium text-[#18181B] transition-colors duration-150 hover:bg-[#166534] hover:border-[#166534] hover:text-[#FBF9F5] whitespace-nowrap shrink-0"
                >
                  Book ↗
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Full-Width Horizontal-Ruled Ledger Table */}
        <div className="hidden md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#18181B] font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B]">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Corridor &amp; Highway
                </th>
                <th scope="col" className="py-3 px-4 font-medium">
                  Distance / Est. Time
                </th>
                <th scope="col" className="py-3 px-4 font-medium text-right">
                  Sedan (Dzire/Etios)
                </th>
                <th scope="col" className="py-3 px-4 font-medium text-right">
                  Ertiga / SUV
                </th>
                <th scope="col" className="py-3 pl-4 font-medium text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6D1C4]">
              {TARIFF_ROWS.map((row) => (
                <tr
                  key={row.corridor}
                  className="transition-colors duration-150 hover:bg-[#FBF9F5]"
                >
                  <td className="py-4 pr-4 align-middle">
                    <button
                      type="button"
                      onClick={() => onSelectCorridor(row.destinationValue)}
                      className="text-left text-[15px] font-medium text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
                    >
                      {row.corridor}
                    </button>
                  </td>
                  <td className="py-4 px-4 align-middle font-mono text-xs text-[#52525B] tabular-nums">
                    {row.distanceTime}
                  </td>
                  <td className="py-4 px-4 align-middle text-right font-mono text-sm font-medium text-[#18181B] tabular-nums">
                    {row.sedanFare}
                  </td>
                  <td className="py-4 px-4 align-middle text-right font-mono text-sm font-semibold text-[#18181B] tabular-nums">
                    {row.ertigaFare}
                  </td>
                  <td className="py-4 pl-4 align-middle text-right">
                    <a
                      href={buildRowWhatsapp(row)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border border-[#18181B] bg-[#FBF9F5] px-3 py-1.5 font-mono text-xs font-medium text-[#18181B] transition-colors duration-150 hover:bg-[#166534] hover:border-[#166534] hover:text-[#FBF9F5] whitespace-nowrap"
                    >
                      Book ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 border-t border-[#18181B] pt-4 font-mono text-xs leading-relaxed text-[#52525B] tabular-nums">
          *Starting one-way fares. Outstation Maruti Ertiga also available on
          per-km billing at ₹16/km. State tax, highway toll &amp; parking at
          actuals.
        </p>
      </div>
    </section>
  );
}
