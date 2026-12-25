export type ParkId =
  | 'yala'
  | 'wilpattu'
  | 'udawalawe'
  | 'minneriya'
  | 'kumana'
  | 'galoya';

export type TrackKind = 'leopard' | 'elephant' | 'bird';

export const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const FULL_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export interface ParkInfo {
  id: ParkId;
  name: string;
  shortSubtitle: string;
  tagline: string;
  description: string;
  themeColor: string;
  trackKind: TrackKind;
  comeFor: string;
  stayIn: string;
  giveIt: string;
  company: string;
  image: string;
  mapPos: { x: number; y: number };
  labelAlign: 'left' | 'right' | 'bottom' | 'top';
  /** Rating 0 (closed) to 5 (peak) for each month Jan..Dec */
  months: number[];
  primarySafaris: string[]; // safari slugs
}

export const PARKS: ParkInfo[] = [
  {
    id: 'yala',
    name: 'Yala',
    shortSubtitle: 'leopard, sloth bear',
    tagline: 'The famous one',
    description:
      'Dry scrub, round granite rocks and a beach at the end of the road. Leopards live closer together here than almost anywhere else, and everybody knows it, so we go early and we go deep.',
    themeColor: '#7A4326',
    trackKind: 'leopard',
    comeFor: 'Leopard, sloth bear, elephant',
    stayIn: 'Tissamaharama or Kirinda',
    giveIt: 'A morning, better a full day',
    company: 'The busiest park on the island',
    image: '/images/yala-leopard.jpg',
    mapPos: { x: 256, y: 392 },
    labelAlign: 'bottom',
    months: [4, 5, 5, 4, 4, 4, 3, 2, 1, 1, 3, 3],
    primarySafaris: ['yala-first-light', 'yala-gate-to-gate'],
  },
  {
    id: 'wilpattu',
    name: 'Wilpattu',
    shortSubtitle: 'leopard, few jeeps',
    tagline: 'The quiet giant',
    description:
      'The largest national park in the country: tall forest, white sand roads and dozens of natural lakes called villus. You may drive for an hour and meet nobody. Then a leopard sits in the road.',
    themeColor: '#1E3F2C',
    trackKind: 'leopard',
    comeFor: 'Leopard, sloth bear, spotted deer',
    stayIn: 'Nochchiyagama or Anuradhapura',
    giveIt: 'A full day, the park is huge',
    company: 'Very few other jeeps',
    image: '/images/wilpattu-villu.jpg',
    mapPos: { x: 118, y: 158 },
    labelAlign: 'top',
    months: [3, 4, 4, 4, 5, 5, 5, 5, 4, 3, 2, 2],
    primarySafaris: ['wilpattu-lake-to-lake'],
  },
  {
    id: 'udawalawe',
    name: 'Udawalawe',
    shortSubtitle: 'elephants, all year',
    tagline: 'The easy one',
    description:
      'Open grassland around a wide reservoir where elephant families wander from sunrise to dusk. Almost no guesswork, huge skies, and a calm morning drive that works in nearly any month.',
    themeColor: '#A87A24',
    trackKind: 'elephant',
    comeFor: 'Elephants, water buffalo, raptors',
    stayIn: 'Udawalawe town or Embilipitiya',
    giveIt: 'One unhurried morning',
    company: 'Moderate, plenty of room',
    image: '/images/udawalawe-elephants.jpg',
    mapPos: { x: 192, y: 374 },
    labelAlign: 'left',
    months: [5, 5, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5],
    primarySafaris: ['udawalawe-before-breakfast'],
  },
  {
    id: 'minneriya',
    name: 'Minneriya',
    shortSubtitle: 'the great Gathering',
    tagline: 'The meeting place',
    description:
      'A king built this reservoir about seventeen hundred years ago. Every dry season its water sinks, fresh grass grows on the bed, and elephants from the whole region walk here to eat it. People call it the Gathering.',
    themeColor: '#4F6B28',
    trackKind: 'elephant',
    comeFor: 'Elephants, by the hundred',
    stayIn: 'Habarana or Sigiriya',
    giveIt: 'One long afternoon',
    company: 'Busy at the height of the season',
    image: '/images/minneriya-gathering.jpg',
    mapPos: { x: 204, y: 190 },
    labelAlign: 'right',
    months: [1, 1, 1, 1, 2, 3, 4, 5, 5, 4, 2, 1],
    primarySafaris: ['the-gathering'],
  },
  {
    id: 'kumana',
    name: 'Kumana',
    shortSubtitle: 'nesting water birds',
    tagline: 'The noisy one',
    description:
      'A quiet coastal sanctuary of reed-lined lagoons and mangroved swamps just east of Yala. Every spring thousands of painted storks, pelicans, and spoonbills crowd into the same nesting trees.',
    themeColor: '#2B5952',
    trackKind: 'bird',
    comeFor: 'Painted storks, spoonbills, pelicans',
    stayIn: 'Arugam Bay or Panama',
    giveIt: 'One slow morning with binoculars',
    company: 'Quiet, mostly birders',
    image: '/images/kumana-birds.jpg',
    mapPos: { x: 292, y: 354 },
    labelAlign: 'right',
    months: [2, 3, 4, 5, 5, 5, 4, 3, 2, 1, 1, 2],
    primarySafaris: ['kumana-nest-trees'],
  },
  {
    id: 'galoya',
    name: 'Gal Oya',
    shortSubtitle: 'elephants by boat',
    tagline: 'The one without a road',
    description:
      'The biggest reservoir on the island, with steep green hills around it and forest standing in the water. You go on safari by boat, and in the right months you share the lake with swimming elephants.',
    themeColor: '#1D4D6B',
    trackKind: 'elephant',
    comeFor: 'Swimming elephants, fish eagles',
    stayIn: 'Inginiyagala',
    giveIt: 'One early morning',
    company: 'Usually one or two boats',
    image: '/images/galoya-boat.jpg',
    mapPos: { x: 274, y: 292 },
    labelAlign: 'right',
    months: [3, 4, 5, 4, 4, 3, 2, 2, 2, 2, 2, 2],
    primarySafaris: ['gal-oya-by-boat'],
  },
];

export interface MonthRecommendation {
  monthIndex: number;
  bestPark: ParkId;
  secondChoice: ParkId;
  rainLabel: string;
  blurb: string;
  /** Visual wet-zone overlay direction */
  wetMode: 'north-east' | 'leaving' | 'inter' | 'south-west' | 'island';
  rainIntensity: number; // 0 to 1
}

export const MONTH_RECOMMENDATIONS: MonthRecommendation[] = [
  {
    monthIndex: 0,
    bestPark: 'udawalawe',
    secondChoice: 'yala',
    rainLabel: 'Rain easing in the north-east',
    blurb:
      'Wet in the east, clearing in the south. Udawalawe stays open and lush with elephant herds from first light.',
    wetMode: 'north-east',
    rainIntensity: 0.45,
  },
  {
    monthIndex: 1,
    bestPark: 'yala',
    secondChoice: 'wilpattu',
    rainLabel: 'The rain is leaving',
    blurb:
      "The pools begin to shrink, so the leopards come back to the same few places. Yala's best months start now.",
    wetMode: 'leaving',
    rainIntensity: 0.2,
  },
  {
    monthIndex: 2,
    bestPark: 'yala',
    secondChoice: 'galoya',
    rainLabel: 'Dry across most of the island',
    blurb:
      'Golden light, low waterholes, and crisp early mornings. Yala is peaking while Gal Oya glides quietly across glassy water.',
    wetMode: 'leaving',
    rainIntensity: 0.12,
  },
  {
    monthIndex: 3,
    bestPark: 'yala',
    secondChoice: 'kumana',
    rainLabel: 'Brief evening showers inland',
    blurb:
      'Warm mornings and dramatic dusk skies. Birds begin arriving at Kumana while Yala tracks stay active at dawn.',
    wetMode: 'inter',
    rainIntensity: 0.35,
  },
  {
    monthIndex: 4,
    bestPark: 'kumana',
    secondChoice: 'galoya',
    rainLabel: 'Rain in the south-west',
    blurb:
      'Painted storks, pelicans and spoonbills crowd into the same trees to nest. Bring the long lens.',
    wetMode: 'south-west',
    rainIntensity: 0.72,
  },
  {
    monthIndex: 5,
    bestPark: 'wilpattu',
    secondChoice: 'kumana',
    rainLabel: 'Rain in the south-west',
    blurb:
      'The dry zone opens wide. Wilpattu lakes shrink to sandy edges where deer, bears and leopards drink without crowds.',
    wetMode: 'south-west',
    rainIntensity: 0.65,
  },
  {
    monthIndex: 6,
    bestPark: 'wilpattu',
    secondChoice: 'minneriya',
    rainLabel: 'Rain in the south-west',
    blurb:
      'Peak dry season across the north-west and north-central plains. Early herds start gathering around Minneriya.',
    wetMode: 'south-west',
    rainIntensity: 0.55,
  },
  {
    monthIndex: 7,
    bestPark: 'minneriya',
    secondChoice: 'wilpattu',
    rainLabel: 'Rain in the south-west',
    blurb:
      'The Gathering. Hundreds of elephants come down to the last green grass on the bed of the old reservoir.',
    wetMode: 'south-west',
    rainIntensity: 0.45,
  },
  {
    monthIndex: 8,
    bestPark: 'minneriya',
    secondChoice: 'wilpattu',
    rainLabel: 'Inter-monsoon building',
    blurb:
      'Elephants still pack the grassy lakebed every afternoon. Parts of Yala close for quiet recovery.',
    wetMode: 'inter',
    rainIntensity: 0.42,
  },
  {
    monthIndex: 9,
    bestPark: 'wilpattu',
    secondChoice: 'udawalawe',
    rainLabel: 'Rain over the whole island',
    blurb:
      'Yala is often still closed early in the month. Wilpattu is dry, open and at its best before the rain.',
    wetMode: 'island',
    rainIntensity: 0.85,
  },
  {
    monthIndex: 10,
    bestPark: 'udawalawe',
    secondChoice: 'yala',
    rainLabel: 'North-east monsoon arriving',
    blurb:
      'Fresh green grass spreads everywhere. Udawalawe stays reliable every morning while Yala reopens freshly washed.',
    wetMode: 'north-east',
    rainIntensity: 0.78,
  },
  {
    monthIndex: 11,
    bestPark: 'udawalawe',
    secondChoice: 'yala',
    rainLabel: 'North-east rain easing',
    blurb:
      'Wet in the north and the east. Udawalawe still gives you herds before breakfast, and Yala is green and quiet.',
    wetMode: 'north-east',
    rainIntensity: 0.65,
  },
];

export interface SafariHourStep {
  time: string;
  title: string;
  description: string;
  tone: 'night' | 'dawn' | 'sunrise' | 'morning' | 'midday' | 'afternoon' | 'sunset';
}

export interface SafariPackage {
  slug: string;
  parkId: ParkId;
  title: string;
  shortDesc: string;
  timeRange: string;
  startHour: number; // e.g. 5.25 for 05:15
  endHour: number;   // e.g. 11.0 for 11:00
  jeepPrice: number; // total USD for the whole jeep (up to 6)
  image: string;
  heroSummary: string;
  wildlife: string;
  timeline: SafariHourStep[];
  included: string[];
  excluded: string[];
  faqs: { q: string; a: string }[];
}

export const SAFARIS: SafariPackage[] = [
  {
    slug: 'yala-first-light',
    parkId: 'yala',
    title: 'Yala, first light',
    shortDesc: 'First in the queue at the gate, back at your hotel before the heat.',
    timeRange: '05:15 to 11:00',
    startHour: 5.25,
    endHour: 11.0,
    jeepPrice: 90,
    image: '/images/yala-leopard.jpg',
    heroSummary:
      'Our earliest morning drive inside Block 1 or Block 5, timed to reach waterholes and fresh pugmarks before convoys arrive.',
    wildlife: 'Leopard, sloth bear, elephant, mugger crocodile and peacock.',
    timeline: [
      {
        time: '04:45',
        title: 'Tea at your hotel',
        description:
          'The jeep is outside. Blankets are on the seats, because the first hour is cold.',
        tone: 'night',
      },
      {
        time: '05:30',
        title: 'The queue at the gate',
        description:
          'Your driver sorts the tickets while the tracker reads the tracks of the night.',
        tone: 'dawn',
      },
      {
        time: '06:00',
        title: 'Through the gate',
        description:
          'While most jeeps race to the first radio call, we turn the other way.',
        tone: 'sunrise',
      },
      {
        time: '07:30',
        title: 'Engine off',
        description:
          'Half an hour at a waterhole. This is when things walk out of the bush.',
        tone: 'morning',
      },
      {
        time: '10:00',
        title: 'Last loop and breakfast',
        description:
          'Egg hoppers, fruit and coffee under a big tree outside the gate.',
        tone: 'midday',
      },
    ],
    included: [
      'The whole jeep, for you alone',
      'Driver and tracker',
      'Pick-up and drop-off at your hotel near the park',
      'Binoculars for every guest',
      'Breakfast or tea, fruit and drinking water',
      'Rain covers and blankets for cold mornings',
    ],
    excluded: [
      'Park tickets, paid at the government price',
      'Transport from other towns',
      'Tips, if you want to give one',
    ],
    faqs: [
      {
        q: 'Will we see a leopard?',
        a: 'Nobody honest can promise it. Yala has one of the highest densities in the world, and going quietly at first light gives you the best chance.',
      },
      {
        q: 'Can children come?',
        a: 'Yes. Every seat has good sightlines and we carry extra cushions and blankets for cold early mornings. We recommend ages four and up.',
      },
      {
        q: 'What if the park closes?',
        a: 'Block 1 typically closes for a month during the dry recovery period (September–October). We reroute to quieter blocks or Wilpattu at no extra charge, or refund in full.',
      },
    ],
  },
  {
    slug: 'yala-gate-to-gate',
    parkId: 'yala',
    title: 'Yala, gate to gate',
    shortDesc: 'The whole day inside. At noon the park is almost empty, and the leopards know it.',
    timeRange: '05:15 to 18:30',
    startHour: 5.25,
    endHour: 18.5,
    jeepPrice: 156,
    image: '/images/hero-rock.jpg',
    heroSummary:
      'From cold predawn darkness to the last amber dusk on the red-earth tracks, including the quiet midday lull when half-day jeeps leave.',
    wildlife: 'Leopard, sloth bear, elephant herds, sambar deer and sea eagles.',
    timeline: [
      {
        time: '04:45',
        title: 'Early pick-up',
        description: 'Flask of coffee, woven blankets, and quiet roads to Palatupana or Katagamuwa.',
        tone: 'night',
      },
      {
        time: '06:00',
        title: 'First tracks',
        description: 'We sweep the sandy corridors looking for overnight leopard drags and pawprints.',
        tone: 'sunrise',
      },
      {
        time: '12:00',
        title: 'Picnic under shade',
        description: 'Rice and curry lunch in the designated coastal rest area while the heat peaks.',
        tone: 'midday',
      },
      {
        time: '15:30',
        title: 'Second light',
        description: 'Shadows lengthen across granite boulders and bears step out toward palu trees.',
        tone: 'afternoon',
      },
      {
        time: '18:00',
        title: 'Last dusk run',
        description: 'Slow drive back toward the gate as nightjars settle on the dusty track.',
        tone: 'sunset',
      },
    ],
    included: [
      'Private full-day open Toyota Land Cruiser',
      'Senior driver and wildlife tracker',
      'Hotel pick-up and drop-off near Yala',
      'Breakfast, picnic lunch, coffee and cold water',
      'Binoculars for every guest',
      'Blankets and weather tarps',
    ],
    excluded: [
      'Park tickets, paid at the government price',
      'Transport from distant towns',
      'Optional gratuities',
    ],
    faqs: [
      {
        q: 'Is twelve hours tiring?',
        a: 'We pace the day gently with a shaded midday break near the coast, padded seats, and zero rushing from sighting to sighting.',
      },
      {
        q: 'Why stay through noon?',
        a: 'Morning jeeps exit before 11:30 and afternoon jeeps arrive after 14:30. Those quiet middle hours belong almost solely to you.',
      },
    ],
  },
  {
    slug: 'wilpattu-lake-to-lake',
    parkId: 'wilpattu',
    title: 'Wilpattu, lake to lake',
    shortDesc: 'White sand tracks from one natural lake to another. Very few other jeeps.',
    timeRange: '05:30 to 18:30',
    startHour: 5.5,
    endHour: 18.5,
    jeepPrice: 168,
    image: '/images/wilpattu-villu.jpg',
    heroSummary:
      'A long, tranquil circuit across Sri Lanka’s largest and oldest national park, moving between silent sand-rimmed villus deep in primary forest.',
    wildlife: 'Leopard, sloth bear, spotted deer, bark deer, hornbills and crocodiles.',
    timeline: [
      {
        time: '05:15',
        title: 'Meet at Hunuwilagama gate',
        description: 'Mist clings to the tall forest trees as the jeep pulls up.',
        tone: 'dawn',
      },
      {
        time: '06:30',
        title: 'First villu',
        description: 'Silent mirror water where spotted deer watch every ripple.',
        tone: 'sunrise',
      },
      {
        time: '11:30',
        title: 'Deep interior lakes',
        description: 'Miles of pale copper sand track with not another vehicle in sight.',
        tone: 'midday',
      },
      {
        time: '16:00',
        title: 'Afternoon stillness',
        description: 'Engine off beneath dense canopy waiting for leopards to step out.',
        tone: 'afternoon',
      },
      {
        time: '18:00',
        title: 'Exit under amber sky',
        description: 'Return to Nochchiyagama before park curfew.',
        tone: 'sunset',
      },
    ],
    included: [
      'Private full-day safari jeep',
      'Specialist Wilpattu tracker and driver',
      'Pick-up near Hunuwilagama or Eluwankulam',
      'Fresh breakfast, lunch picnic, tea and water',
      'Binoculars for every guest',
    ],
    excluded: [
      'Park tickets, paid at the government price',
      'Transfers from Colombo or Kandy',
      'Tips',
    ],
    faqs: [
      {
        q: 'How is Wilpattu different from Yala?',
        a: 'It is denser, taller forest with far fewer jeeps. You see fewer crowds and more silence; sightings feel like discoveries rather than queues.',
      },
    ],
  },
  {
    slug: 'udawalawe-before-breakfast',
    parkId: 'udawalawe',
    title: 'Udawalawe before breakfast',
    shortDesc: 'Elephant families in open grass, and almost always a calf.',
    timeRange: '05:45 to 10:00',
    startHour: 5.75,
    endHour: 10.0,
    jeepPrice: 72,
    image: '/images/udawalawe-elephants.jpg',
    heroSummary:
      'Golden savanna light, distant mountain haze, and relaxed herds of Asian elephants grazing right across the open plain.',
    wildlife: 'Asian elephants, water buffalo, jackals, bee-eaters and serpent eagles.',
    timeline: [
      {
        time: '05:30',
        title: 'Departure before sun-up',
        description: 'Cool morning breeze along the reservoir embankment.',
        tone: 'dawn',
      },
      {
        time: '06:15',
        title: 'Open savanna',
        description: 'Low amber sun lights herds moving slowly out from the scrub.',
        tone: 'sunrise',
      },
      {
        time: '08:00',
        title: 'Reservoir shoreline',
        description: 'Elephants pause to drink and spray dusty calves beside the water.',
        tone: 'morning',
      },
      {
        time: '09:45',
        title: 'Back for breakfast',
        description: 'Returned to your guesthouse in time for a slow morning.',
        tone: 'midday',
      },
    ],
    included: [
      'Private open safari jeep',
      'Driver and naturalist tracker',
      'Local hotel pick-up and drop-off',
      'Drinking water, king coconut or coffee',
      'Binoculars for every guest',
    ],
    excluded: [
      'Park tickets, paid at the government price',
      'Elephant Transit Home tickets',
      'Tips',
    ],
    faqs: [
      {
        q: 'Is it good for families?',
        a: 'It is our single best safari for children and first-time visitors—elephants are visible almost every morning with short driving times.',
      },
    ],
  },
  {
    slug: 'the-gathering',
    parkId: 'minneriya',
    title: 'The Gathering',
    shortDesc: 'Hundreds of elephants on one green plain, in the last good light of the day.',
    timeRange: '14:30 to 18:30',
    startHour: 14.5,
    endHour: 18.5,
    jeepPrice: 78,
    image: '/images/minneriya-gathering.jpg',
    heroSummary:
      'One of Asia’s greatest wildlife spectacles: family clans walking out onto the fresh green bed of an ancient reservoir as afternoon cools.',
    wildlife: 'Hundreds of elephants, painted storks, pelicans, spotted deer and macaques.',
    timeline: [
      {
        time: '14:15',
        title: 'Leave Habarana or Sigiriya',
        description: 'Quiet backroads to the tank entrance away from midday heat.',
        tone: 'afternoon',
      },
      {
        time: '15:15',
        title: 'Through the forest belt',
        description: 'Emerging onto the wide emerald shoreline of Minneriya tank.',
        tone: 'afternoon',
      },
      {
        time: '16:45',
        title: 'The Gathering builds',
        description: 'Engine off along the outer edge as clans meet, play and bathe.',
        tone: 'sunset',
      },
      {
        time: '18:15',
        title: 'Dusk exit',
        description: 'Driving out softly as mist rises over the distant hills.',
        tone: 'sunset',
      },
    ],
    included: [
      'Private afternoon safari jeep',
      'Local elephant tracker and driver',
      'Pick-up from Habarana or Sigiriya area',
      'Water, fresh fruit and binoculars',
    ],
    excluded: [
      'Park tickets, paid at the government price',
      'Transfers from outside the Cultural Triangle',
      'Tips',
    ],
    faqs: [
      {
        q: 'Which park runs the Gathering?',
        a: 'Elephants shift between Minneriya, Kaudulla and Hurulu Eco Park depending on water level. We always confirm the right gate the afternoon before.',
      },
    ],
  },
  {
    slug: 'kumana-nest-trees',
    parkId: 'kumana',
    title: 'Kumana, the nest trees',
    shortDesc: 'A slow morning for bird people. Storks, spoonbills and pelicans in the same trees.',
    timeRange: '05:30 to 12:00',
    startHour: 5.5,
    endHour: 12.0,
    jeepPrice: 120,
    image: '/images/kumana-birds.jpg',
    heroSummary:
      'Long lens light over tranquil lagoons alive with nesting colonies of painted storks, black-necked storks, spoonbills and egrets.',
    wildlife: 'Painted storks, spoonbills, pelicans, black-necked storks and occasional leopards.',
    timeline: [
      {
        time: '05:15',
        title: 'Early start from Arugam Bay',
        description: 'Heading south toward Okanda and the quiet park gate.',
        tone: 'dawn',
      },
      {
        time: '06:30',
        title: 'Kumana Villu',
        description: 'First flights crossing calm reflective water lined with green reeds.',
        tone: 'sunrise',
      },
      {
        time: '09:00',
        title: 'Swamp hide and coffee',
        description: 'Unrushed observation near the nesting mangroves.',
        tone: 'morning',
      },
      {
        time: '11:45',
        title: 'Slow return',
        description: 'Back past coastal lagoons before midday glare.',
        tone: 'midday',
      },
    ],
    included: [
      'Private morning safari jeep',
      'Birder tracker and driver',
      'Hotel pick-up near Arugam Bay or Panama',
      'Packed breakfast, tea, coffee and water',
      'Binoculars and bird checklist',
    ],
    excluded: [
      'Park tickets, paid at the government price',
      'Tips',
    ],
    faqs: [
      {
        q: 'When do birds nest?',
        a: 'Peak nesting activity runs from April through July, with vibrant dawn chorus and steady flights across the lagoon.',
      },
    ],
  },
  {
    slug: 'gal-oya-by-boat',
    parkId: 'galoya',
    title: 'Gal Oya by boat',
    shortDesc: 'No wheels at all. Follow the elephants while they swim from island to island.',
    timeRange: '06:00 to 10:30',
    startHour: 6.0,
    endHour: 10.5,
    jeepPrice: 138,
    image: '/images/galoya-boat.jpg',
    heroSummary:
      'Glide across the vast calm reservoir of Senanayake Samudraya in a quiet open boat framed by misty mountain silhouettes and flooded deadwood.',
    wildlife: 'Swimming elephants, grey-headed fish eagles, cormorants and marsh crocodiles.',
    timeline: [
      {
        time: '05:45',
        title: 'Jetty in the mist',
        description: 'Boarding a private flat-bottom safari boat at the dam shore.',
        tone: 'dawn',
      },
      {
        time: '06:45',
        title: 'Island channels',
        description: 'Cutting the outboard motor to listen for fish eagles and distant splashes.',
        tone: 'sunrise',
      },
      {
        time: '08:15',
        title: 'Mid-lake crossing',
        description: 'Quiet drift watching elephants feed on island grasses or swim between shores.',
        tone: 'morning',
      },
      {
        time: '10:15',
        title: 'Return to shore',
        description: 'Hot coffee and fresh hoppers waiting by the jetty.',
        tone: 'midday',
      },
    ],
    included: [
      'Private boat with captain and naturalist tracker',
      'Life jackets and binoculars for every guest',
      'Fresh breakfast picnic, tea, coffee and water',
      'Pick-up from Inginiyagala lodges',
    ],
    excluded: [
      'Park tickets, paid at the government price',
      'Transfer from Ella or Arugam Bay',
      'Tips',
    ],
    faqs: [
      {
        q: 'Do elephants swim every day?',
        a: 'Swim crossings happen most frequently in the dry months (February to April), when fresh grass stands on the outer islands. Even without a swim, the lake morning is unforgettable.',
      },
    ],
  },
];

export interface WaterholeMoment {
  id: string;
  time: string;
  minutes: number; // minutes from midnight (04:45 = 285, 10:30 = 630)
  arcProgress: number; // 0 to 1 along sun arc
  image: string;
  filter: string;
  skyTint: string;
  callout: string;
  calloutPos: { left: string; top: string };
  pointerHeight: number;
  note: string;
}

export const WATERHOLE_MOMENTS: WaterholeMoment[] = [
  {
    id: '0445',
    time: '04:45',
    minutes: 285,
    arcProgress: 0.04,
    image: '/images/hero-rock.jpg',
    filter: 'brightness(0.42) contrast(1.18) saturate(0.75) hue-rotate(-14deg)',
    skyTint: 'linear-gradient(180deg, rgba(8,14,34,0.88) 0%, rgba(16,28,54,0.52) 55%, rgba(8,12,20,0.45) 100%)',
    callout: 'A leopard drinks first, before the deer dare to.',
    calloutPos: { left: '34%', top: '42%' },
    pointerHeight: 68,
    note: 'Tea in the dark at your hotel. The jeep is already outside.',
  },
  {
    id: '0550',
    time: '05:50',
    minutes: 350,
    arcProgress: 0.27,
    image: '/images/waterhole-sambar.jpg',
    filter: 'brightness(0.84) contrast(1.04) saturate(0.9)',
    skyTint: 'linear-gradient(180deg, rgba(72,96,138,0.42) 0%, rgba(214,158,126,0.22) 55%, rgba(24,28,36,0.18) 100%)',
    callout: 'A sambar stag tests the wind before his hind drinks.',
    calloutPos: { left: '42%', top: '34%' },
    pointerHeight: 78,
    note: 'Third jeep in the queue at the gate. Engine off coffee from the flask.',
  },
  {
    id: '0620',
    time: '06:20',
    minutes: 380,
    arcProgress: 0.45,
    image: '/images/waterhole-spotted.jpg',
    filter: 'brightness(0.98) contrast(1.06) saturate(1.12) sepia(0.08)',
    skyTint: 'linear-gradient(180deg, rgba(245,190,110,0.26) 0%, rgba(255,214,150,0.12) 50%, rgba(20,16,10,0.12) 100%)',
    callout: 'Spotted deer come down together. The peacock is their alarm bell.',
    calloutPos: { left: '26%', top: '38%' },
    pointerHeight: 72,
    note: 'Through the gate. The others race to a radio call; you turn the other way.',
  },
  {
    id: '0800',
    time: '08:00',
    minutes: 480,
    arcProgress: 0.72,
    image: '/images/waterhole-elephants.jpg',
    filter: 'brightness(1.04) contrast(1.04) saturate(1.06)',
    skyTint: 'linear-gradient(180deg, rgba(190,224,248,0.2) 0%, rgba(255,255,255,0.04) 55%, rgba(16,20,14,0.12) 100%)',
    callout: 'The elephants take the whole pool.',
    calloutPos: { left: '25%', top: '42%' },
    pointerHeight: 76,
    note: 'Engine off for half an hour. Nobody says a word.',
  },
  {
    id: '1030',
    time: '10:30',
    minutes: 630,
    arcProgress: 0.96,
    image: '/images/waterhole-croc.jpg',
    filter: 'brightness(1.08) contrast(1.08) saturate(1.05)',
    skyTint: 'linear-gradient(180deg, rgba(220,240,255,0.22) 0%, rgba(255,248,225,0.08) 50%, rgba(20,18,12,0.1) 100%)',
    callout: 'A mugger crocodile takes the warm bank for itself.',
    calloutPos: { left: '54%', top: '38%' },
    pointerHeight: 68,
    note: 'Breakfast under a big tree outside the gate. Egg hoppers, fruit, more coffee.',
  },
];

export interface HiddenAnimal {
  id: string;
  sinhala: string;
  english: string;
  x: number; // percent 0..100
  y: number; // percent 0..100
  radius: number; // hit radius in percent
}

export const BINOCULAR_ANIMALS: HiddenAnimal[] = [
  { id: 'elephant', sinhala: 'Aliya!', english: 'elephant', x: 30.8, y: 49.0, radius: 6.5 },
  { id: 'leopard', sinhala: 'Diviya!', english: 'leopard', x: 64.5, y: 42.3, radius: 6.0 },
  { id: 'sloth-bear', sinhala: 'Walasa!', english: 'sloth bear', x: 85.8, y: 69.2, radius: 6.5 },
  { id: 'spotted-deer', sinhala: 'Tith muwa!', english: 'spotted deer', x: 41.5, y: 46.8, radius: 5.5 },
  { id: 'peacock', sinhala: 'Monara!', english: 'peacock', x: 40.2, y: 58.6, radius: 5.5 },
  { id: 'crocodile', sinhala: 'Kimbula!', english: 'crocodile', x: 11.2, y: 69.5, radius: 6.5 },
];
