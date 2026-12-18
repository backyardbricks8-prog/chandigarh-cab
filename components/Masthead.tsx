import {BUSINESS, buildWhatsAppUrl} from '@/lib/dispatch-data';

export default function Masthead() {
  const deskWhatsappHref = buildWhatsAppUrl(
    'Hello Chandigarh Cabs (Sector 17C Desk), I would like to enquire about a cab booking.'
  );

  return (
    <div id="top" className="w-full bg-[#F5F2EB]">
      {/* Top newspaper dateline strip */}
      <div className="border-b border-[#D6D1C4]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-[#52525B] sm:px-8">
          <span className="uppercase">
            Sector 17C, Chandigarh (Est. Tricity Dispatch)
          </span>
          <span className="hidden uppercase sm:inline">Open 24 Hours</span>
          <a
            href={BUSINESS.phoneHref}
            className="uppercase text-[#18181B] underline-offset-4 hover:underline tabular-nums"
          >
            Direct Desk: {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main Masthead Header — strict 3-zone contract */}
      <header className="border-b border-[#18181B]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-4 py-4 sm:px-8 sm:py-5">
          {/* Zone 1: Single-line display wordmark */}
          <a
            href="#top"
            className="font-serif text-2xl font-medium tracking-tight text-[#18181B] whitespace-nowrap shrink-0 sm:text-[32px]"
          >
            {BUSINESS.brand}
          </a>

          {/* Zone 2: 4 concise single-line text links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-[#52525B] md:flex"
          >
            <a
              href="#rate-sheet"
              className="transition-colors duration-150 hover:text-[#18181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Rate Sheet
            </a>
            <a
              href="#fleet"
              className="transition-colors duration-150 hover:text-[#18181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Fleet
            </a>
            <a
              href="#reviews"
              className="transition-colors duration-150 hover:text-[#18181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Passenger Notes
            </a>
            <a
              href="#office"
              className="transition-colors duration-150 hover:text-[#18181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Office
            </a>
          </nav>

          {/* Zone 3: Single sharp 1px-bordered primary action */}
          <a
            href={deskWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#18181B] bg-[#FBF9F5] px-4 py-2 text-xs font-medium text-[#18181B] transition-colors duration-150 hover:bg-[#18181B] hover:text-[#FBF9F5] whitespace-nowrap shrink-0 sm:text-sm"
          >
            WhatsApp Desk ↗
          </a>
        </div>
      </header>
    </div>
  );
}
