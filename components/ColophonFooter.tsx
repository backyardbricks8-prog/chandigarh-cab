import {BUSINESS, buildWhatsAppUrl} from '@/lib/dispatch-data';

export default function ColophonFooter() {
  const deskWhatsappHref = buildWhatsAppUrl(
    'Hello Chandigarh Cabs (Sector 17C Desk), I need assistance with a cab booking.'
  );

  return (
    <footer
      id="office"
      className="border-t border-[#18181B] bg-[#18181B] text-[#F5F2EB] tracking-[0.01em] pb-20 md:pb-0"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-10 border-b border-[#52525B]/50 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium tracking-tight text-[#FBF9F5]">
              {BUSINESS.brand}
            </p>
            <p className="mt-2 font-mono text-xs text-[#D6D1C4]">
              {BUSINESS.subline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D6D1C4]">
              {BUSINESS.address}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#D6D1C4]/80">
              Dispatch Desk &amp; Hours
            </p>
            <div className="mt-3 space-y-2 text-sm">
              <p>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-mono text-base font-medium text-[#FBF9F5] underline-offset-4 hover:underline tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p className="text-[#D6D1C4]">{BUSINESS.hours}</p>
              <p className="font-mono text-xs text-[#D97706] tabular-nums">
                {BUSINESS.headlineOffer}
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#D6D1C4]/80">
              Timetable &amp; Direct Booking
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#D6D1C4]">
              <li>
                <a
                  href="#rate-sheet"
                  className="underline-offset-4 hover:text-[#FBF9F5] hover:underline"
                >
                  Highway Rate Sheet
                </a>
              </li>
              <li>
                <a
                  href="#fleet"
                  className="underline-offset-4 hover:text-[#FBF9F5] hover:underline"
                >
                  Fleet Roster
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="underline-offset-4 hover:text-[#FBF9F5] hover:underline"
                >
                  Passenger Notes
                </a>
              </li>
              <li>
                <a
                  href={deskWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-[#FBF9F5] hover:underline"
                >
                  WhatsApp Dispatch ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 font-mono text-xs text-[#D6D1C4]/80 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {BUSINESS.brand} • Sector 17C,
            Chandigarh
          </span>
          <span>Web concept by Falcon Media</span>
        </div>
      </div>
    </footer>
  );
}
