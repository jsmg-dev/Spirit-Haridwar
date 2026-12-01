export const CAMP_IMAGES = {
  twilightCamp: '/assets/aistudio/9e6c5e7c-abe9-48d6-916f-f9f5d7a38f66_d7da1941.jpg',
  daylightCamp: '/assets/aistudio/09a37c8d-8e1d-49eb-8da9-b984440823ff_a3171b9e.jpg',
  tentSuiteWide: '/assets/aistudio/1e6d03ff-5aea-4bdf-9a76-3d870873eeae_19d6df29.JPG',
  tentSuiteBed: '/assets/aistudio/32bc869c-e248-4cce-bbda-72923ce05a50_01c48b06.JPG',
  ensuiteBath: '/assets/aistudio/6e338b3e-1229-47fb-b5fd-eeb052909da1_bba5d1df.jpg',
} as const;

export type StayPlanId = 'cp' | 'map' | 'retreat';

export interface StayPlan {
  id: StayPlanId;
  index: string;
  name: string;
  subtitle: string;
  pricePerNight: number;
  occupancy: string;
  inclusions: string[];
  note: string;
}

export const STAY_PLANS: StayPlan[] = [
  {
    id: 'cp',
    index: '01',
    name: 'Luxury Swiss Tent · Bed & Breakfast',
    subtitle: 'Ideal for Har Ki Pauri darshan & short Haridwar getaways',
    pricePerNight: 4200,
    occupancy: 'Up to 2 Adults',
    inclusions: [
      'Double-layered weatherproof Swiss canvas tent (280 sq. ft.)',
      'Attached en-suite modern bathroom with hot & cold water',
      'Private wooden veranda deck with folding lounge chairs',
      'Freshly prepared morning breakfast & welcome herbal tea',
    ],
    note: 'Extra guest mattress available at ₹950 / night',
  },
  {
    id: 'map',
    index: '02',
    name: 'Luxury Swiss Tent · Half-Board Stay',
    subtitle: 'Most preferred by families & evening Ganga Aarti visitors',
    pricePerNight: 5400,
    occupancy: 'Up to 2 Adults',
    inclusions: [
      'Front-courtyard Swiss tent with starry-canopy inner lining',
      'Morning breakfast & Sattvic pure-veg buffet dinner included',
      'Evening tea & snacks served on your private tent veranda',
      'Dedicated travel desk assistance for Har Ki Pauri & Rishikesh',
    ],
    note: 'Jain & non-onion-garlic Sattvic meals prepared on request',
  },
  {
    id: 'retreat',
    index: '03',
    name: 'Family & Yatra Group Enclosure',
    subtitle: 'Adjacent row of tents for families, Kumbh yatris & retreats',
    pricePerNight: 4900,
    occupancy: 'Per Tent · Min. 3 Tents',
    inclusions: [
      'Consecutive side-by-side Swiss tents along the main courtyard',
      'Morning breakfast & pure-veg evening dinner for all guests',
      'Reserved sandy courtyard seating for evening family gatherings',
      'Early check-in priority & complimentary on-site coach parking',
    ],
    note: 'Custom itineraries available for spiritual & yoga groups',
  },
];

export interface TentSpaceView {
  id: string;
  label: string;
  number: string;
  title: string;
  dimensions: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

export const TENT_SPACE_VIEWS: TentSpaceView[] = [
  {
    id: 'suite',
    label: 'Canopy Suite',
    number: '01',
    title: 'Starry Canopy Sleeping Quarters',
    dimensions: '280 sq. ft. · Double-Layer Swiss Canvas',
    description:
      'Step inside a spacious, insulated canvas sanctuary finished with hand-printed starburst ceiling drapery and warm ochre-striped cotton walls. Each tent pairs a sturdy teak-finish double bed with crisp white linens, a handwoven kilim rug, warm bedside lamp, and cooling air circulation.',
    highlights: [
      'Weather-insulated double-roof Swiss tent architecture',
      'Full-size wooden double bed with fresh cotton bedding',
      'Handwoven floor rug, reading lamp & wooden seating nook',
      'Secure zippered privacy flaps & ventilated mesh windows',
    ],
    image: CAMP_IMAGES.tentSuiteWide,
    alt: 'Spacious Spirit Desert Camp Swiss tent interior with starry canopy ceiling, striped canvas walls, double bed with folded towel swans, and woven kilim rug',
  },
  {
    id: 'bedding',
    label: 'Bedding & Detail',
    number: '02',
    title: 'Thoughtful Hospitality in Every Corner',
    dimensions: 'King / Twin Configuration · Private Veranda',
    description:
      'Prepared fresh before every arrival with quilted cocoa bed runners, gold-trimmed cushions, and artisan towel folds. Beyond the entrance flap sits your own raised wooden veranda with two classic camp chairs facing the open sandy courtyard.',
    highlights: [
      'Freshly pressed cotton linens & quilted thermal runner',
      'Complimentary packaged drinking water & welcome guide',
      'Wooden writing table, luggage stand & power sockets',
      'Raised front veranda deck with twin lounge chairs',
    ],
    image: CAMP_IMAGES.tentSuiteBed,
    alt: 'Close view of luxury Swiss tent bedding with Spirit Desert Camp welcome booklet on pillows, folded towel swan, and warm bedside lamp',
  },
  {
    id: 'bath',
    label: 'En-Suite Bath',
    number: '03',
    title: 'Private Attached Canvas Bathroom',
    dimensions: 'Full En-Suite · 24-Hour Running Water',
    description:
      'Enjoy the outdoor serenity of Haridwar without compromising on hygiene or convenience. Every Swiss tent features a generously sized attached bathroom lined in palm-motif cotton canvas, fitted with a solid wood mirror vanity, modern western sanitaryware, and dedicated bathing enclosure.',
    highlights: [
      'Solid wood vanity console with ceramic basin & full mirror',
      'Modern western commode & dedicated bathing tray with shower',
      'Hot water availability for early morning Ganga snan routines',
      'Vintage lantern lighting & fresh bath towels stocked daily',
    ],
    image: CAMP_IMAGES.ensuiteBath,
    alt: 'Attached en-suite tent bathroom featuring palm-print canvas walls, wooden mirror vanity with ceramic sink, shower enclosure, and western sanitaryware',
  },
];

export type GalleryCategory = 'all' | 'exterior' | 'interior' | 'bath';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  aspectClass: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'twilight-row',
    src: CAMP_IMAGES.twilightCamp,
    alt: 'Twilight view of Spirit Desert Camp Haridwar with illuminated white Swiss tents and warm pathway lanterns along the sandy courtyard',
    title: 'Lantern-Lit Evening Courtyard',
    caption: 'Warm amber pathway lights and glowing tent verandas across the open riverfront sand after dusk.',
    category: 'exterior',
    categoryLabel: 'Camp Grounds',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'suite-wide',
    src: CAMP_IMAGES.tentSuiteWide,
    alt: 'Interior of Spirit Desert Camp luxury Swiss tent with starburst ceiling, striped canvas walls, double bed, and woven rug',
    title: 'Starburst Canopy Suite',
    caption: 'Generously proportioned Swiss tent interior with striped drapery, woven kilim carpet, and warm bedside lighting.',
    category: 'interior',
    categoryLabel: 'Tent Interiors',
    aspectClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'daylight-row',
    src: CAMP_IMAGES.daylightCamp,
    alt: 'Daytime view of aligned crisp white Swiss luxury tents with scalloped eaves and wooden decks at Spirit Desert Camp Haridwar',
    title: 'Morning Light Along the Swiss Row',
    caption: 'Crisp white scalloped canvas canopies and individual wooden veranda decks lined up across serene sandy grounds.',
    category: 'exterior',
    categoryLabel: 'Camp Grounds',
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'suite-detail',
    src: CAMP_IMAGES.tentSuiteBed,
    alt: 'Luxury tent bedding detail with Spirit Desert Camp welcome cards, towel swan, and cozy seating corner',
    title: 'Heritage Linens & Seating Corner',
    caption: 'Fresh white cotton linens, quilted bed runner, and wooden sitting corner prepared for every guest arrival.',
    category: 'interior',
    categoryLabel: 'Tent Interiors',
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'ensuite-bath',
    src: CAMP_IMAGES.ensuiteBath,
    alt: 'Attached en-suite bathroom inside the Swiss tent with palm-print canvas walls, wooden vanity mirror, shower area, and western toilet',
    title: 'Private Attached En-Suite Bath',
    caption: 'Palm-print canvas walls, handcrafted wooden washstand vanity, shower area, and modern western fittings inside every tent.',
    category: 'bath',
    categoryLabel: 'En-Suite Bath',
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
];

export interface CampExperience {
  number: string;
  title: string;
  timing: string;
  description: string;
}

export const CAMP_EXPERIENCES: CampExperience[] = [
  {
    number: '01',
    title: 'Evening Ganga Aarti at Har Ki Pauri',
    timing: 'Daily Sunset · 15 min drive',
    description:
      'Witness the timeless lamps and chants along Brahma Kund. Our camp desk arranges punctual private cabs and local guidance so you return effortlessly to a quiet lantern-lit courtyard.',
  },
  {
    number: '02',
    title: 'Sattvic Dining & Courtyard Evenings',
    timing: '7:30 PM – 10:00 PM · On-Site Dining',
    description:
      'Unwind under open skies after a day of temple visits with freshly cooked pure-vegetarian North Indian and Garhwali meals served warm in our dining pavilion.',
  },
  {
    number: '03',
    title: 'Quiet Riverfront Mornings & Tea',
    timing: '6:00 AM – 8:30 AM · Private Veranda',
    description:
      'Wake to cool Himalayan foothills breeze across the sandy grounds. Step onto your wooden veranda deck for morning chai or unhurried meditation before the city stirs.',
  },
  {
    number: '04',
    title: 'Rishikesh, Chandi Devi & Rajaji Excursions',
    timing: 'Half-Day & Full-Day Circuits',
    description:
      'Use Spirit Desert Camp as a calm base for Mansa Devi and Chandi Devi ropeways, Parmarth Niketan in Rishikesh, or early-morning wildlife safaris into Rajaji National Park.',
  },
];

export interface LandmarkDistance {
  place: string;
  category: string;
  distance: string;
  driveTime: string;
}

export const HARIDWAR_DISTANCES: LandmarkDistance[] = [
  { place: 'Har Ki Pauri & Brahma Kund', category: 'Sacred Ghat', distance: '6.5 km', driveTime: '15 min' },
  { place: 'Chandi Devi & Mansa Devi Ropeway', category: 'Shakti Peeth', distance: '7.5 km', driveTime: '20 min' },
  { place: 'Haridwar Junction Railway Station', category: 'Rail Access', distance: '8.0 km', driveTime: '18 min' },
  { place: 'Rajaji National Park (Chilla Gate)', category: 'Wildlife Safari', distance: '12.0 km', driveTime: '25 min' },
  { place: 'Rishikesh (Triveni Ghat & Ram Jhula)', category: 'Day Trip', distance: '26.0 km', driveTime: '45 min' },
  { place: 'Jolly Grant Airport, Dehradun (DED)', category: 'Air Access', distance: '38.0 km', driveTime: '55 min' },
];
