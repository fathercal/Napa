export interface NapaLandmark {
  name: string;
  category: string;
  distance: string;
  description: string;
}

export const STORE_INFO = {
  name: 'Napa Valley Wine & Cigar',
  address: '161 Silverado Trail',
  cityStateZip: 'Napa, CA 94559',
  country: 'United States',
  phone: '707-253-8696',
  email: 'concierge@napavalleywineandcigar.com',
  hours: [
    { days: 'Monday – Thursday', time: '10:00 AM – 7:00 PM' },
    { days: 'Friday – Saturday', time: '10:00 AM – 9:00 PM' },
    { days: 'Sunday', time: '11:00 AM – 6:00 PM' },
  ],
  amenities: [
    'Private Cigar & Wine Tasting Patio',
    'Walk-in Spanish Cedar Humidor',
    'Sommelier & Master Tobacconist On-Site',
    'Custom Engraving & Gift Packaging Station',
    'Climate-Controlled Wine Storage Lockers',
    'Complimentary Espresso & Sparkling Water',
  ],
};

export const NEARBY_LANDMARKS: NapaLandmark[] = [
  {
    name: 'Downtown Napa Riverfront',
    category: 'Sightseeing & Dining',
    distance: '0.8 miles (3 mins)',
    description: 'Picturesque walking promenade with world-class restaurants, boutique shopping, and craft cocktail bars.',
  },
  {
    name: 'Silverado Trail Wine Route',
    category: 'Scenic Highway',
    distance: 'Right on Silverado Trail',
    description: 'The historic scenic bypass running parallel to Highway 29, linking legendary wineries like Stag\'s Leap, Clos Du Val, and Joseph Phelps.',
  },
  {
    name: 'Oxbow Public Market',
    category: 'Artisanal Food Market',
    distance: '0.6 miles (2 mins)',
    description: 'Vibrant local food hall offering artisanal cheeses, fresh oysters, charcuterie, and specialty chocolate pairings.',
  },
  {
    name: 'Napa Valley Wine Train Depot',
    category: 'Historic Attraction',
    distance: '1.1 miles (4 mins)',
    description: 'Board vintage Pullman rail cars for a gourmet dining journey through the heart of Napa Valley vineyards.',
  },
];
