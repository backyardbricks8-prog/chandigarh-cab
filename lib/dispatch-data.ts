export const BUSINESS = {
  brand: 'Chandigarh Cabs',
  subline: 'Sector 17C Dispatch • Local, Airport & North India Outstation',
  address:
    'SCO 198-199, Bridge Road, Near Orra Shopping Plaza, Cabin No. 13, Seat 1-A, Sector 17C, Chandigarh 160017',
  phoneDisplay: '+91 98765 20078',
  phoneHref: 'tel:+919876520078',
  whatsappRaw: '919876520078',
  rating: '4.9 ★ across 130 Google Reviews',
  hours: 'Open 24 Hours • 7 Days',
  headlineOffer: 'Maruti Ertiga Outstation @ ₹16/km',
} as const;

export type TripType =
  | 'One-Way Drop'
  | 'Round Trip'
  | 'IXC Airport'
  | 'Wedding & Group';

export const TRIP_TYPES: TripType[] = [
  'One-Way Drop',
  'Round Trip',
  'IXC Airport',
  'Wedding & Group',
];

export interface DestinationOption {
  value: string;
  label: string;
  routeNote: string;
  sedanFare: string;
  ertigaFare: string;
  crystaFare: string;
}

export const DESTINATIONS: DestinationOption[] = [
  {
    value: 'Delhi IGI Airport (T1, T2, T3)',
    label: 'Delhi IGI Airport (T1, T2, T3)',
    routeNote: '250 km • ~4.5 hrs via NH-44',
    sedanFare: '₹2,499*',
    ertigaFare: '₹3,499*',
    crystaFare: '₹4,799*',
  },
  {
    value: 'Manali',
    label: 'Manali',
    routeNote: '310 km • ~7.5 hrs via NH-3',
    sedanFare: '₹4,499*',
    ertigaFare: '₹5,999*',
    crystaFare: '₹7,499*',
  },
  {
    value: 'Shimla',
    label: 'Shimla',
    routeNote: '115 km • ~3.5 hrs via NH-5',
    sedanFare: '₹1,999*',
    ertigaFare: '₹2,799*',
    crystaFare: '₹3,699*',
  },
  {
    value: 'Amritsar',
    label: 'Amritsar',
    routeNote: '230 km • ~4.0 hrs via NH-3',
    sedanFare: '₹2,799*',
    ertigaFare: '₹3,799*',
    crystaFare: '₹4,999*',
  },
  {
    value: 'Dharamshala',
    label: 'Dharamshala',
    routeNote: '245 km • Himachal Route',
    sedanFare: '₹3,699*',
    ertigaFare: '₹4,899*',
    crystaFare: '₹6,299*',
  },
  {
    value: 'Dalhousie',
    label: 'Dalhousie',
    routeNote: '315 km • Himachal Route',
    sedanFare: '₹4,499*',
    ertigaFare: '₹5,899*',
    crystaFare: '₹7,299*',
  },
  {
    value: 'Kasauli',
    label: 'Kasauli',
    routeNote: '60 km • ~2.0 hrs via NH-5',
    sedanFare: '₹1,599*',
    ertigaFare: '₹2,299*',
    crystaFare: '₹2,999*',
  },
  {
    value: 'Haridwar / Rishikesh',
    label: 'Haridwar / Rishikesh',
    routeNote: '215 km • Uttarakhand Route',
    sedanFare: '₹2,999*',
    ertigaFare: '₹3,999*',
    crystaFare: '₹5,199*',
  },
  {
    value: 'Jaipur / Agra',
    label: 'Jaipur / Agra',
    routeNote: '480–520 km • Rajasthan / Taj Circuit',
    sedanFare: '₹11/km',
    ertigaFare: '₹16/km',
    crystaFare: '₹20/km',
  },
  {
    value: 'Chandigarh Airport (IXC)',
    label: 'Chandigarh Airport (IXC)',
    routeNote: 'Tricity Local • Chandigarh, Mohali, PKL, Zirakpur',
    sedanFare: '₹699*',
    ertigaFare: '₹1,099*',
    crystaFare: '₹1,499*',
  },
  {
    value: 'Other Route',
    label: 'Other North India Route',
    routeNote: 'Custom outstation or local Tricity itinerary',
    sedanFare: 'From ₹11/km',
    ertigaFare: '₹16/km',
    crystaFare: '₹20/km',
  },
];

export type VehicleOptionValue =
  | 'AC Sedan (Swift Dzire / Etios)'
  | 'Maruti Ertiga @ ₹16/km'
  | 'Toyota Innova Crysta'
  | '12–17 Seater Tempo Traveller';

export const VEHICLE_OPTIONS: VehicleOptionValue[] = [
  'AC Sedan (Swift Dzire / Etios)',
  'Maruti Ertiga @ ₹16/km',
  'Toyota Innova Crysta',
  '12–17 Seater Tempo Traveller',
];

export interface TariffRow {
  corridor: string;
  distanceTime: string;
  sedanFare: string;
  ertigaFare: string;
  destinationValue: string;
}

export const TARIFF_ROWS: TariffRow[] = [
  {
    corridor: 'Chandigarh → Delhi / IGI Airport (T1, T2, T3)',
    distanceTime: '250 km • ~4.5 hrs (NH-44)',
    sedanFare: '₹2,499*',
    ertigaFare: '₹3,499*',
    destinationValue: 'Delhi IGI Airport (T1, T2, T3)',
  },
  {
    corridor: 'Chandigarh → Shimla / Kasauli',
    distanceTime: '115 km • ~3.5 hrs (NH-5)',
    sedanFare: '₹1,999*',
    ertigaFare: '₹2,799*',
    destinationValue: 'Shimla',
  },
  {
    corridor: 'Chandigarh → Manali',
    distanceTime: '310 km • ~7.5 hrs (NH-3)',
    sedanFare: '₹4,499*',
    ertigaFare: '₹5,999*',
    destinationValue: 'Manali',
  },
  {
    corridor: 'Chandigarh → Amritsar',
    distanceTime: '230 km • ~4.0 hrs (NH-3)',
    sedanFare: '₹2,799*',
    ertigaFare: '₹3,799*',
    destinationValue: 'Amritsar',
  },
  {
    corridor: 'Chandigarh → Dharamshala / Dalhousie',
    distanceTime: '245 km • Himachal Route',
    sedanFare: '₹3,699*',
    ertigaFare: '₹4,899*',
    destinationValue: 'Dharamshala',
  },
  {
    corridor: 'Chandigarh → Haridwar / Rishikesh / Dehradun',
    distanceTime: '215 km • Uttarakhand Route',
    sedanFare: '₹2,999*',
    ertigaFare: '₹3,999*',
    destinationValue: 'Haridwar / Rishikesh',
  },
  {
    corridor: 'Chandigarh Airport (IXC) Local Drop/Pickup',
    distanceTime: 'Chandigarh • Mohali • PKL • Zirakpur',
    sedanFare: '₹699*',
    ertigaFare: '₹1,099*',
    destinationValue: 'Chandigarh Airport (IXC)',
  },
];

export interface PassengerNote {
  id: string;
  quote: string;
  attribution: string;
}

export const PASSENGER_NOTES: PassengerNote[] = [
  {
    id: 'note-1',
    quote:
      'Smooth driving and punctual pickup from Zirakpur. Driver Rahul ensured a safe, comfortable journey throughout our trip.',
    attribution: 'Zirakpur Pickup • Google Review',
  },
  {
    id: 'note-2',
    quote:
      'Booked Chandigarh Cabs from Sector 17 for an outstation family trip. Clean vehicle, polite driver, and fair billing without last-minute extras.',
    attribution: 'Outstation Trip • Google Review',
  },
  {
    id: 'note-3',
    quote:
      'Reliable 24/7 service for Chandigarh Airport and Delhi drops. Reached well ahead of our early morning flight.',
    attribution: 'Airport Transfer • Google Review',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export function buildDispatchMessage(params: {
  tripType: TripType;
  pickup: string;
  destination: string;
  vehicle: VehicleOptionValue;
  date: string;
}): string {
  return [
    'Chandigarh Cabs — Dispatch Request (CHD/17C)',
    `Trip Type: ${params.tripType}`,
    `Pickup Area: ${params.pickup || 'Chandigarh / Zirakpur'}`,
    `Destination: ${params.destination}`,
    `Vehicle: ${params.vehicle}`,
    `Travel Date: ${params.date || 'To be confirmed'}`,
  ].join('\n');
}
