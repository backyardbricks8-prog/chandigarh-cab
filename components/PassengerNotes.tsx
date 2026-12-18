import {BUSINESS, PASSENGER_NOTES} from '@/lib/dispatch-data';

export default function PassengerNotes() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-[#18181B] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 3 Columns: Editorial Rating Score */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs tracking-[0.06em] text-[#52525B] uppercase">
              03. Passenger Notes
            </p>
            <h2 id="reviews-heading" className="sr-only">
              Verified Google Reviews for Chandigarh Cabs
            </h2>
            <p className="mt-4 font-serif text-5xl font-medium tracking-tight text-[#18181B] tabular-nums sm:text-6xl">
              4.9 <span className="text-2xl text-[#52525B]">/ 5.0</span>
            </p>
            <p className="mt-3 text-sm font-medium text-[#18181B] tabular-nums">
              130 Verified Google Reviews
            </p>
            <p className="mt-1.5 font-mono text-xs text-[#52525B]">
              {BUSINESS.subline}
            </p>
          </div>

          {/* Right 9 Columns: Plain-Text Quotes Separated by Hairline Rules */}
          <div className="divide-y divide-[#D6D1C4] border-t border-b border-[#D6D1C4] lg:col-span-9">
            {PASSENGER_NOTES.map((note) => (
              <blockquote key={note.id} className="py-6 first:pt-5 last:pb-5">
                <p className="max-w-3xl font-serif text-lg leading-relaxed text-[#18181B] sm:text-xl">
                  “{note.quote}”
                </p>
                <footer className="mt-3 font-mono text-xs tracking-[0.04em] text-[#52525B]">
                  — {note.attribution}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
