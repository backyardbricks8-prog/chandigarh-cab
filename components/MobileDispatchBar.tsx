import {BUSINESS, buildWhatsAppUrl} from '@/lib/dispatch-data';

export default function MobileDispatchBar() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Chandigarh Cabs (Sector 17C Desk), I would like to book a cab.'
  );

  return (
    <div
      aria-label="Mobile Quick Dispatch"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#18181B] bg-[#FBF9F5] md:hidden"
    >
      <a
        href={BUSINESS.phoneHref}
        className="flex min-h-[48px] items-center justify-center border-r border-[#18181B] bg-[#FBF9F5] px-3 py-3 font-mono text-xs font-medium tracking-[0.04em] text-[#18181B] uppercase tabular-nums whitespace-nowrap"
      >
        Call {BUSINESS.phoneDisplay}
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[48px] items-center justify-center bg-[#166534] px-3 py-3 font-mono text-xs font-medium tracking-[0.04em] text-[#FBF9F5] uppercase whitespace-nowrap"
      >
        WhatsApp Desk ↗
      </a>
    </div>
  );
}
