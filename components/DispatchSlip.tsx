'use client';

import {useState} from 'react';
import {
  DESTINATIONS,
  TRIP_TYPES,
  VEHICLE_OPTIONS,
  buildDispatchMessage,
  buildWhatsAppUrl,
  type TripType,
  type VehicleOptionValue,
} from '@/lib/dispatch-data';

interface DispatchSlipProps {
  tripType: TripType;
  onTripTypeChange: (next: TripType) => void;
  pickup: string;
  onPickupChange: (next: string) => void;
  destination: string;
  onDestinationChange: (next: string) => void;
  vehicle: VehicleOptionValue;
  onVehicleChange: (next: VehicleOptionValue) => void;
  travelDate: string;
  onTravelDateChange: (next: string) => void;
}

export default function DispatchSlip({
  tripType,
  onTripTypeChange,
  pickup,
  onPickupChange,
  destination,
  onDestinationChange,
  vehicle,
  onVehicleChange,
  travelDate,
  onTravelDateChange,
}: DispatchSlipProps) {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [slipPrepared, setSlipPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeDest =
    DESTINATIONS.find((d) => d.value === destination) ?? DESTINATIONS[0];

  const getIndicativeRate = () => {
    if (tripType === 'Wedding & Group') {
      return 'Custom Wedding & Group Tariff';
    }
    if (vehicle === 'AC Sedan (Swift Dzire / Etios)') {
      return tripType === 'Round Trip'
        ? '₹11/km (min 250 km/day)'
        : `${activeDest.sedanFare} starting`;
    }
    if (vehicle === 'Maruti Ertiga @ ₹16/km') {
      return tripType === 'Round Trip'
        ? '₹16/km Outstation Special'
        : `${activeDest.ertigaFare} or ₹16/km`;
    }
    if (vehicle === 'Toyota Innova Crysta') {
      return tripType === 'Round Trip'
        ? '₹20/km Outstation'
        : `${activeDest.crystaFare} starting`;
    }
    return 'Custom 12–17 Seater Quote';
  };

  const dispatchMessage = buildDispatchMessage({
    tripType,
    pickup: pickup.trim(),
    destination,
    vehicle,
    date: travelDate,
  });

  const whatsappHref = buildWhatsAppUrl(dispatchMessage);

  const handleTripTypeSelect = (nextType: TripType) => {
    onTripTypeChange(nextType);
    setSlipPrepared(false);
    if (nextType === 'IXC Airport') {
      onDestinationChange('Chandigarh Airport (IXC)');
    } else if (nextType === 'Wedding & Group') {
      onVehicleChange('12–17 Seater Tempo Traveller');
    }
  };

  const handleSendClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!pickup.trim()) {
      e.preventDefault();
      setValidationError('Enter a pickup sector or city in Tricity.');
      setSlipPrepared(false);
      return;
    }
    if (!travelDate) {
      e.preventDefault();
      setValidationError('Select your pickup date.');
      setSlipPrepared(false);
      return;
    }
    setValidationError(null);
    setSlipPrepared(true);
  };

  const handleCopySlip = async () => {
    try {
      await navigator.clipboard.writeText(dispatchMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside
      id="dispatch-slip"
      aria-label="Direct Cab Dispatch Slip"
      className="bg-[#FBF9F5] border border-[#18181B]"
    >
      {/* Signature double-line printed transport slip top bar */}
      <div className="border-b border-[#18181B] px-5 pt-3 pb-2.5 sm:px-6">
        <div className="mb-2.5 h-[3px] w-full border-t border-b border-[#18181B]" />
        <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.08em] text-[#52525B] uppercase">
          <span className="text-[#18181B] font-medium">
            Dispatch Slip — CHD/17C
          </span>
          <span className="tabular-nums">24h Desk</span>
        </div>
      </div>

      {/* Trip Type Text-Tab Switcher */}
      <div
        role="tablist"
        aria-label="Trip Type"
        className="grid grid-cols-2 border-b border-[#D6D1C4] bg-[#F5F2EB]/60 sm:grid-cols-4"
      >
        {TRIP_TYPES.map((type) => {
          const isActive = tripType === type;
          return (
            <button
              key={type}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTripTypeSelect(type)}
              className={`border-b-2 px-2 py-2.5 text-center text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'border-[#18181B] bg-[#FBF9F5] text-[#18181B]'
                  : 'border-transparent text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

      {/* Form Fields */}
      <div className="space-y-4 p-5 sm:p-6">
        <div>
          <label
            htmlFor="pickup-area"
            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B]"
          >
            Pickup Area (Tricity)
          </label>
          <input
            id="pickup-area"
            type="text"
            value={pickup}
            onChange={(e) => {
              onPickupChange(e.target.value);
              if (validationError) setValidationError(null);
              setSlipPrepared(false);
            }}
            placeholder="Sector 17, Mohali, Panchkula or Zirakpur"
            className="mt-1.5 w-full border-b border-[#18181B] bg-transparent py-2 text-sm font-medium text-[#18181B] placeholder:text-[#52525B]/60 focus:border-[#D97706] focus:outline-none rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="destination-select"
            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B]"
          >
            Destination
          </label>
          <select
            id="destination-select"
            value={destination}
            onChange={(e) => {
              onDestinationChange(e.target.value);
              setSlipPrepared(false);
            }}
            className="mt-1.5 w-full border-b border-[#18181B] bg-transparent py-2 pr-6 text-sm font-medium text-[#18181B] focus:border-[#D97706] focus:outline-none rounded-none cursor-pointer"
          >
            {DESTINATIONS.map((dest) => (
              <option key={dest.value} value={dest.value}>
                {dest.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="vehicle-select"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B]"
            >
              Car Selection
            </label>
            <select
              id="vehicle-select"
              value={vehicle}
              onChange={(e) => {
                onVehicleChange(e.target.value as VehicleOptionValue);
                setSlipPrepared(false);
              }}
              className="mt-1.5 w-full border-b border-[#18181B] bg-transparent py-2 pr-4 text-sm font-medium text-[#18181B] focus:border-[#D97706] focus:outline-none rounded-none cursor-pointer"
            >
              {VEHICLE_OPTIONS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="travel-date"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B]"
            >
              Pickup Date
            </label>
            <input
              id="travel-date"
              type="date"
              value={travelDate}
              onChange={(e) => {
                onTravelDateChange(e.target.value);
                if (validationError) setValidationError(null);
                setSlipPrepared(false);
              }}
              className="mt-1.5 w-full border-b border-[#18181B] bg-transparent py-2 font-mono text-sm text-[#18181B] tabular-nums focus:border-[#D97706] focus:outline-none rounded-none"
            />
          </div>
        </div>

        {/* Live Indicative Rate Strip */}
        <div className="border-t border-b border-[#D6D1C4] py-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs tabular-nums">
            <span className="text-[#52525B]">{activeDest.routeNote}</span>
            <span className="font-semibold text-[#18181B]">
              {getIndicativeRate()}
            </span>
          </div>
        </div>

        {validationError && (
          <p role="alert" className="font-mono text-xs text-[#9A3412]">
            {validationError}
          </p>
        )}

        {/* Primary Forest Green WhatsApp CTA */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleSendClick}
          className="flex w-full items-center justify-center gap-2 bg-[#166534] px-5 py-3.5 text-sm font-medium text-[#FBF9F5] transition-colors duration-150 hover:bg-[#14532D] whitespace-nowrap"
        >
          Send Trip Details to WhatsApp →
        </a>

        {slipPrepared ? (
          <div className="flex items-center justify-between gap-3 border border-[#D6D1C4] bg-[#F5F2EB] px-3 py-2 font-mono text-[11px] text-[#18181B]">
            <span>Slip ready for Sector 17C Desk (+91 98765 20078).</span>
            <button
              type="button"
              onClick={handleCopySlip}
              className="underline underline-offset-2 hover:text-[#166534] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? 'Copied' : 'Copy text'}
            </button>
          </div>
        ) : (
          <p className="font-mono text-[11px] leading-relaxed text-[#52525B]">
            Direct reply from Cabin No. 13, Sector 17C. No aggregator surge or
            hidden booking fee.
          </p>
        )}
      </div>
    </aside>
  );
}
