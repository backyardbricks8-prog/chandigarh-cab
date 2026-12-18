'use client';

import Image, {type StaticImageData} from 'next/image';
import {useState} from 'react';
import dzireImg from '@/src/assets/images/fleet_dzire_1797606177379.jpg';
import ertigaImg from '@/src/assets/images/fleet_ertiga_1797606178068.jpg';
import innovaCrystaImg from '@/src/assets/images/fleet_innova_crysta_1797606177375.jpg';
import tempoTravellerImg from '@/src/assets/images/fleet_tempo_traveller_1797606178861.jpg';
import {buildWhatsAppUrl, type VehicleOptionValue} from '@/lib/dispatch-data';

interface FleetItem {
  id: string;
  name: string;
  tag: string;
  highlightOffer?: boolean;
  rateLabel: string;
  copy: string;
  ctaLabel: string;
  vehicleValue: VehicleOptionValue;
  image: StaticImageData;
  imageAlt: string;
  fallbackHeadline: string;
  fallbackCode: string;
}

const FLEET_ITEMS: FleetItem[] = [
  {
    id: 'sedan',
    name: 'AC Sedan (Swift Dzire / Etios)',
    tag: '4 PASSENGERS • 2 BAGS',
    rateLabel: 'From ₹11/km • ₹2,499* Delhi',
    copy: 'Economical, air-conditioned point-to-point comfort for solo flyers, couples, and Delhi Airport drops.',
    ctaLabel: 'Book Sedan →',
    vehicleValue: 'AC Sedan (Swift Dzire / Etios)',
    image: dzireImg,
    imageAlt:
      'White Maruti Suzuki Swift Dzire commercial cab parked along a Sector 17 Chandigarh boulevard',
    fallbackHeadline: '4 SEATS • 2 SUITCASES • DUAL-AIRBAG AC',
    fallbackCode: 'CLASS 01 / COMPACT SEDAN',
  },
  {
    id: 'ertiga',
    name: 'Maruti Ertiga (7-Seater MUV)',
    tag: '6 PASSENGERS • ₹16/KM OFFER',
    highlightOffer: true,
    rateLabel: '₹16/km Outstation Special',
    copy: 'Our most-booked family outstation MUV with dual-row AC for Himachal, Punjab, and Uttarakhand trips.',
    ctaLabel: 'Book Ertiga →',
    vehicleValue: 'Maruti Ertiga @ ₹16/km',
    image: ertigaImg,
    imageAlt:
      'White Maruti Suzuki Ertiga 7-seater MUV overlooking Himalayan pine foothills on the highway',
    fallbackHeadline: '6 PASSENGERS • DUAL-ROW AC • HILL ROUTE MUV',
    fallbackCode: 'CLASS 02 / FAMILY MUV',
  },
  {
    id: 'crysta',
    name: 'Toyota Innova Crysta',
    tag: '6–7 PASSENGERS • CAPTAIN SEATS',
    rateLabel: '₹20/km • Executive Hill Fleet',
    copy: 'Heavy-duty hill comfort and executive legroom for Manali, Dalhousie, and corporate guest movement.',
    ctaLabel: 'Book Crysta →',
    vehicleValue: 'Toyota Innova Crysta',
    image: innovaCrystaImg,
    imageAlt:
      'Pearl-white Toyota Innova Crysta parked on a stone heritage driveway in Himachal foothills',
    fallbackHeadline: '6–7 SEATS • CAPTAIN CHAIRS • LONG-HAUL MPV',
    fallbackCode: 'CLASS 03 / EXECUTIVE MPV',
  },
  {
    id: 'tempo',
    name: 'Force Tempo Traveller',
    tag: '12 TO 17 SEATER • GROUP & WEDDING',
    rateLabel: 'Custom Group & Wedding Tariff',
    copy: 'Built for joint-family yatras, Jaipur/Agra circuits, and wedding baraat or guest shuttles across Tricity.',
    ctaLabel: 'Book Tempo Traveller →',
    vehicleValue: '12–17 Seater Tempo Traveller',
    image: tempoTravellerImg,
    imageAlt:
      'White Force Tempo Traveller tourist minibus with roof carrier along a North Indian mountain pass',
    fallbackHeadline: '12–17 PUSHBACK SEATS • LUGGAGE CARRIER',
    fallbackCode: 'CLASS 04 / GROUP COACH',
  },
];

interface FleetRosterProps {
  onSelectVehicle: (vehicle: VehicleOptionValue) => void;
}

export default function FleetRoster({onSelectVehicle}: FleetRosterProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="border-t border-[#18181B] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.06em] text-[#52525B] uppercase">
              02. Fleet Roster
            </p>
            <h2
              id="fleet-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#18181B] sm:text-4xl text-balance"
            >
              Road-Inspected Tricity &amp; Hill Vehicles
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
            Commercial yellow-plate permits, working AC on every row, and
            full-time Sector 17 drivers familiar with NH-44 and Himachal passes.
          </p>
        </div>

        {/* Horizontal Editorial Rows (no 3-column vertical card grid) */}
        <div className="divide-y divide-[#18181B] border-t border-b border-[#18181B]">
          {FLEET_ITEMS.map((item) => {
            const whatsappHref = buildWhatsAppUrl(
              `Hello Chandigarh Cabs, I would like to book the ${item.name} (${item.rateLabel}). Please share availability.`
            );
            const showFallback = Boolean(failedImages[item.id]);

            return (
              <article
                key={item.id}
                className="grid grid-cols-1 items-center gap-6 py-7 md:grid-cols-12 md:gap-8"
              >
                {/* Left: 16:10 Editorial Image Frame or Architectural Blueprint Fallback */}
                <div className="md:col-span-4">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#18181B] bg-[#FBF9F5]">
                    {showFallback ? (
                      <div className="flex h-full w-full flex-col justify-between bg-[#FBF9F5] p-4">
                        <div className="flex items-center justify-between border-b border-[#D6D1C4] pb-2 font-mono text-[10px] tracking-[0.08em] text-[#52525B]">
                          <span>{item.fallbackCode}</span>
                          <span>CHD-17C</span>
                        </div>
                        <div className="my-auto py-3">
                          <p className="font-mono text-xs font-medium leading-snug tracking-wide text-[#18181B]">
                            {item.fallbackHeadline}
                          </p>
                        </div>
                        <div className="border-t border-[#D6D1C4] pt-2 font-mono text-[10px] text-[#52525B]">
                          COMMERCIAL PERMIT • ALL INDIA TOURIST
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        referrerPolicy="no-referrer"
                        onError={() => markFailed(item.id)}
                        className="object-cover"
                      />
                    )}
                  </div>
                </div>

                {/* Middle: Model Name, Unboxed Mono Specs, Real-World Copy */}
                <div className="md:col-span-5">
                  <p
                    className={`font-mono text-xs tracking-[0.06em] uppercase ${
                      item.highlightOffer
                        ? 'font-semibold text-[#D97706]'
                        : 'text-[#52525B]'
                    }`}
                  >
                    {item.tag}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#18181B] sm:text-[26px]">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-[15px]">
                    {item.copy}
                  </p>
                </div>

                {/* Right: Rate Tag + Direct WhatsApp CTA & Load-in-Slip Option */}
                <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
                  <p className="font-mono text-sm font-medium text-[#18181B] tabular-nums md:text-right">
                    {item.rateLabel}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 md:justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(item.vehicleValue)}
                      className="font-mono text-xs text-[#52525B] underline underline-offset-4 transition-colors duration-150 hover:text-[#18181B] whitespace-nowrap cursor-pointer"
                    >
                      Fill Slip
                    </button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#18181B] bg-[#166534] px-4 py-2.5 text-xs font-medium text-[#FBF9F5] transition-colors duration-150 hover:bg-[#14532D] whitespace-nowrap sm:text-sm"
                    >
                      {item.ctaLabel}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
