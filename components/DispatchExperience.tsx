'use client';

import {MotionConfig, motion} from 'motion/react';
import {useState} from 'react';
import DispatchSlip from '@/components/DispatchSlip';
import FleetRoster from '@/components/FleetRoster';
import TariffLedger from '@/components/TariffLedger';
import {
  BUSINESS,
  type TripType,
  type VehicleOptionValue,
} from '@/lib/dispatch-data';

export default function DispatchExperience() {
  const [tripType, setTripType] = useState<TripType>('One-Way Drop');
  const [pickup, setPickup] = useState<string>('Chandigarh / Zirakpur');
  const [destination, setDestination] = useState<string>(
    'Delhi IGI Airport (T1, T2, T3)'
  );
  const [vehicle, setVehicle] = useState<VehicleOptionValue>(
    'Maruti Ertiga @ ₹16/km'
  );
  const [travelDate, setTravelDate] = useState<string>('2026-12-19');

  const scrollToSlip = () => {
    const el = document.getElementById('dispatch-slip');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'center'});
    }
  };

  const handleSelectCorridor = (destinationValue: string) => {
    setDestination(destinationValue);
    if (destinationValue === 'Chandigarh Airport (IXC)') {
      setTripType('IXC Airport');
    } else {
      setTripType('One-Way Drop');
    }
    scrollToSlip();
  };

  const handleSelectVehicle = (selectedVehicle: VehicleOptionValue) => {
    setVehicle(selectedVehicle);
    if (selectedVehicle === '12–17 Seater Tempo Traveller') {
      setTripType('Wedding & Group');
    }
    scrollToSlip();
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Section 2: Asymmetric Editorial Hero (7/5 Split with Full-Height 1px Rule) */}
      <section aria-label="Chandigarh Cabs Dispatch Hero" className="w-full">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column (7 cols) */}
            <motion.div
              initial={{opacity: 0.94, y: 6}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-between py-10 lg:col-span-7 lg:border-r lg:border-[#18181B] lg:py-14 lg:pr-10"
            >
              <div>
                <p className="font-mono text-xs tracking-[0.08em] text-[#52525B] uppercase">
                  Chandigarh <span className="text-[#D97706]">•</span> Mohali{' '}
                  <span className="text-[#D97706]">•</span> Panchkula{' '}
                  <span className="text-[#D97706]">•</span> Zirakpur
                </p>

                <h1 className="mt-5 max-w-2xl font-serif text-[clamp(2.5rem,4.3vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#18181B] text-balance">
                  Outstation, Airport &amp; Wedding Cabs Dispatched Directly
                  From Sector 17.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-[1.65] text-[#52525B] sm:text-[17px]">
                  Whether it is a 4 AM drop to Delhi Terminal 3, a family run up
                  to Manali, or guest cars for a Tricity wedding—you deal
                  directly with our Sector 17 desk. No middleman markups, clean
                  AC vehicles, and drivers who know every hill curve.
                </p>
              </div>

              {/* Inline typographic stats separated by vertical rules */}
              <div className="mt-10 border-t border-[#D6D1C4] pt-6">
                <dl className="flex flex-wrap items-center gap-y-3 font-mono text-xs text-[#18181B] tabular-nums sm:text-[13px]">
                  <div className="pr-5 sm:border-r sm:border-[#18181B]">
                    <dt className="sr-only">Google Rating</dt>
                    <dd>
                      <span className="text-[#D97706]">4.9 ★</span> Google (130
                      Reviews)
                    </dd>
                  </div>
                  <div className="pr-5 sm:border-r sm:border-[#18181B] sm:pl-5">
                    <dt className="sr-only">Outstation Ertiga Rate</dt>
                    <dd>
                      Ertiga Special{' '}
                      <span className="font-semibold text-[#D97706]">
                        ₹16/km
                      </span>
                    </dd>
                  </div>
                  <div className="sm:pl-5">
                    <dt className="sr-only">Availability</dt>
                    <dd>
                      24/7 Tricity Pickup •{' '}
                      <a
                        href={BUSINESS.phoneHref}
                        className="underline underline-offset-4 hover:text-[#166534]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.div>

            {/* Right Column (5 cols): Physical Dispatch Slip */}
            <motion.div
              initial={{opacity: 0.94, y: 6}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.2, delay: 0.04, ease: [0.16, 1, 0.3, 1]}}
              className="pb-12 lg:col-span-5 lg:py-14 lg:pl-10"
            >
              <DispatchSlip
                tripType={tripType}
                onTripTypeChange={setTripType}
                pickup={pickup}
                onPickupChange={setPickup}
                destination={destination}
                onDestinationChange={setDestination}
                vehicle={vehicle}
                onVehicleChange={setVehicle}
                travelDate={travelDate}
                onTravelDateChange={setTravelDate}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Ruled Highway Tariff Ledger */}
      <TariffLedger onSelectCorridor={handleSelectCorridor} />

      {/* Section 4: Horizontal Editorial Fleet Roster */}
      <FleetRoster onSelectVehicle={handleSelectVehicle} />
    </MotionConfig>
  );
}
