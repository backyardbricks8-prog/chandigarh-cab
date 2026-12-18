import type {Metadata} from 'next';
import {Fraunces, IBM_Plex_Mono, Plus_Jakarta_Sans} from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-fraunces',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Chandigarh Cabs — Sector 17C Taxi Service, Airport & Outstation',
  description:
    'Chandigarh Cabs Sector 17 taxi service: Delhi Airport cab, Manali, Shimla, Amritsar, Maruti Ertiga 16/km & Tempo Traveller Chandigarh. Open 24 hours.',
  keywords: [
    'Chandigarh Cabs',
    'Sector 17 taxi service',
    'Maruti Ertiga 16/km',
    'Delhi Airport cab',
    'Manali cab from Chandigarh',
    'Shimla cab from Chandigarh',
    'Amritsar taxi Chandigarh',
    'Tempo Traveller Chandigarh',
  ],
  openGraph: {
    title: 'Chandigarh Cabs — Sector 17C Dispatch',
    description:
      'Outstation, Delhi Airport & Wedding Cabs Dispatched Directly From Sector 17, Chandigarh. 4.9 ★ Google (130 Reviews).',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chandigarh Cabs — Sector 17C Dispatch',
    description:
      'Direct Sector 17C cab dispatch for Delhi Airport cab, Shimla, Manali, Amritsar & Tempo Traveller Chandigarh.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'TaxiService'],
  name: 'Chandigarh Cabs',
  description:
    'Sector 17 taxi service in Chandigarh for Delhi Airport cab drops, Manali, Shimla, Amritsar outstation trips, Maruti Ertiga 16/km, and Tempo Traveller Chandigarh.',
  telephone: '+919876520078',
  priceRange: '₹699 - ₹16/km+',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'SCO 198-199, Bridge Road, Near Orra Shopping Plaza, Cabin No. 13, Seat 1-A, Sector 17C',
    addressLocality: 'Chandigarh',
    addressRegion: 'CH',
    postalCode: '160017',
    addressCountry: 'IN',
  },
  areaServed: [
    'Chandigarh',
    'Mohali',
    'Panchkula',
    'Zirakpur',
    'Delhi IGI Airport',
    'Shimla',
    'Manali',
    'Amritsar',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '130',
    bestRating: '5',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F5F2EB] text-[#18181B] font-sans antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
        />
        {children}
      </body>
    </html>
  );
}
