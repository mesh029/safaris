export type Destination = {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  summary: string;
  bestSeason: string;
  wildlife: string[];
  image: string;
  gallery: string[];
  staySlugs: string[];
  journeySlugs: string[];
};

export type Journey = {
  slug: string;
  title: string;
  duration: string;
  pace: string;
  summary: string;
  highlight: string;
  inclusions: string[];
  days: { day: string; title: string; detail: string }[];
  image: string;
  destinationSlugs: string[];
  staySlugs: string[];
};

export type Stay = {
  slug: string;
  name: string;
  destinationSlug: string;
  style: string;
  summary: string;
  rooms: string;
  amenities: string[];
  image: string;
  gallery: string[];
};

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  image: string;
};

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const destinations: Destination[] = [
  {
    slug: "ruma",
    name: "Ruma",
    region: "Nyanza · Kenya",
    tagline: "Roan antelope country by the lake",
    summary:
      "Kenya’s best-kept park near Lake Victoria, rolling grasslands, rare roan antelope, and quiet game drives without the convoy traffic. Ideal for guests who want wilderness with space to breathe.",
    bestSeason: "Jun - Oct & Dec - Feb (dry, clearer tracks)",
    wildlife: ["Roan antelope", "Oribi", "Giraffe", "Buffalo", "Leopard"],
    image: img("photo-1516426122078-c23e76319801"),
    gallery: [
      img("photo-1516426122078-c23e76319801"),
      img("photo-1546182990-dffeafbe841d"),
      img("photo-1489392191049-fc10c97e64b8"),
    ],
    staySlugs: ["ruma-ridge-camp"],
    journeySlugs: ["lake-victoria-loop", "western-kenya-escape"],
  },
  {
    slug: "kisumu",
    name: "Kisumu",
    region: "Nyanza · Kenya",
    tagline: "Lake city, soft evenings, easy launches",
    summary:
      "Your lakeside hub for western Kenya, Impala Sanctuary walks, boat time on Victoria, markets, and the gateway to Ruma and the islands. We host the city nights so the bush days feel effortless.",
    bestSeason: "Year-round; Jul - Sep for cooler evenings",
    wildlife: ["Hippo", "Waterbirds", "Vervet monkey", "Monitor lizard"],
    image: img("photo-1547471080-7cc2caa01a7e"),
    gallery: [
      img("photo-1547471080-7cc2caa01a7e"),
      img("photo-1552410260-0fd5b615480b"),
      img("photo-1566073771259-6a8506099945"),
    ],
    staySlugs: ["victoria-shore-house"],
    journeySlugs: ["lake-victoria-loop", "family-kenya-circuit"],
  },
  {
    slug: "maasai-mara",
    name: "Maasai Mara",
    region: "Rift · Kenya",
    tagline: "Where the grass runs forever",
    summary:
      "Open plains, big cats on the hunt, and migration thunder when the herds cross. Our Mara camps put you on the edge of the action with guides who read the land like a map.",
    bestSeason: "Jul - Oct for migration; year-round for Big Five",
    wildlife: ["Lion", "Cheetah", "Elephant", "Wildebeest", "Leopard"],
    image: img("photo-1534567110243-8875d64ac8ff"),
    gallery: [
      img("photo-1534567110243-8875d64ac8ff"),
      img("photo-1546182990-dffeafbe841d"),
      img("photo-1516426122078-c23e76319801"),
    ],
    staySlugs: ["mara-ridge-camp", "savannah-house"],
    journeySlugs: ["mara-classic", "family-kenya-circuit"],
  },
  {
    slug: "amboseli",
    name: "Amboseli",
    region: "South · Kenya",
    tagline: "Elephants under Kilimanjaro",
    summary:
      "Iconic herds against the mountain, swamp-edge game drives, and lodges with views that stop conversations mid-sentence.",
    bestSeason: "Jun - Oct & Jan - Feb",
    wildlife: ["Elephant", "Lion", "Cheetah", "Hippo", "Flamingo"],
    image: img("photo-1564760055775-d63b17a55c44"),
    gallery: [
      img("photo-1564760055775-d63b17a55c44"),
      img("photo-1552410260-0fd5b615480b"),
      img("photo-1516426122078-c23e76319801"),
    ],
    staySlugs: ["kilima-view-camp"],
    journeySlugs: ["family-kenya-circuit", "southern-icons"],
  },
  {
    slug: "nakuru",
    name: "Lake Nakuru",
    region: "Rift · Kenya",
    tagline: "Soda shores and rhino country",
    summary:
      "A compact park with big rewards, rhino, both black and white, flamingo-lined shores when the lake is kind, and easy pairing with Naivasha or the Mara.",
    bestSeason: "Jun - Mar (water levels vary)",
    wildlife: ["Rhino", "Flamingo", "Lion", "Rothschild giraffe", "Pelican"],
    image: img("photo-1504173010664-32509aeebb62"),
    gallery: [
      img("photo-1504173010664-32509aeebb62"),
      img("photo-1489392191049-fc10c97e64b8"),
      img("photo-1547471080-7cc2caa01a7e"),
    ],
    staySlugs: ["rift-lake-lodge"],
    journeySlugs: ["rift-valley-run", "family-kenya-circuit"],
  },
  {
    slug: "samburu",
    name: "Samburu",
    region: "North · Kenya",
    tagline: "Dry-country specialists",
    summary:
      "Northern specials, reticulated giraffe, grevy’s zebra, gerenuk, along the Ewaso Nyiro. Dramatic light, quiet camps, and a different Kenya from the southern circuit.",
    bestSeason: "Jun - Oct & Dec - Mar",
    wildlife: [
      "Grevy’s zebra",
      "Reticulated giraffe",
      "Gerenuk",
      "Elephant",
      "Lion",
    ],
    image: img("photo-1509316975850-ff9c5deb0cd9"),
    gallery: [
      img("photo-1509316975850-ff9c5deb0cd9"),
      img("photo-1469854523086-cc02fe5d8800"),
      img("photo-1518709268805-4e9042af9f23"),
    ],
    staySlugs: ["ewaso-bank-camp"],
    journeySlugs: ["northern-specials"],
  },
];

export const journeys: Journey[] = [
  {
    slug: "lake-victoria-loop",
    title: "Lake Victoria Loop",
    duration: "5 days",
    pace: "Easy / cultural + park",
    summary:
      "Kisumu lakeside nights, Impala Sanctuary, and a full immersion in Ruma, western Kenya without the rush.",
    highlight: "Quiet park days bookended by lake-city hosting.",
    inclusions: [
      "Lisa Safaris host",
      "Private vehicle & guide",
      "Ruma park fees",
      "Boat or sanctuary visit",
      "Full-board at camps",
    ],
    days: [
      {
        day: "01",
        title: "Arrive Kisumu",
        detail: "Meet your host, lakeside dinner, settle in.",
      },
      {
        day: "02-03",
        title: "Ruma National Park",
        detail: "Game drives for roan, oribi, and open views.",
      },
      {
        day: "04",
        title: "Lake & city",
        detail: "Optional boat, markets, soft afternoon.",
      },
      {
        day: "05",
        title: "Depart",
        detail: "Transfer to airport or onward Kenya.",
      },
    ],
    image: img("photo-1547471080-7cc2caa01a7e"),
    destinationSlugs: ["kisumu", "ruma"],
    staySlugs: ["victoria-shore-house", "ruma-ridge-camp"],
  },
  {
    slug: "western-kenya-escape",
    title: "Western Kenya Escape",
    duration: "4 days",
    pace: "Soft adventure",
    summary:
      "A long weekend shaped around Ruma’s grasslands, for Nairobi guests who want something different from the usual southern parks.",
    highlight: "Rare antelope and empty tracks, close to home.",
    inclusions: [
      "Return road or flight transfer",
      "Private guide",
      "All park fees",
      "Full board",
      "Host check-ins",
    ],
    days: [
      {
        day: "01",
        title: "To Ruma",
        detail: "Travel in, sunset drive.",
      },
      {
        day: "02-03",
        title: "Park immersion",
        detail: "Dawn and dusk drives, picnic in the bush.",
      },
      {
        day: "04",
        title: "Homeward",
        detail: "Final morning, then return.",
      },
    ],
    image: img("photo-1516426122078-c23e76319801"),
    destinationSlugs: ["ruma"],
    staySlugs: ["ruma-ridge-camp"],
  },
  {
    slug: "mara-classic",
    title: "Mara Classic",
    duration: "6 days",
    pace: "Classic / active mornings",
    summary:
      "Private Mara days with a host who times river corridors and pride territories, migration season or big-cat season, your call.",
    highlight: "River crossings timed with local intelligence, not luck.",
    inclusions: [
      "Private game drives",
      "Domestic flights option",
      "Full-board lodging",
      "Park fees",
      "Lisa Safaris host",
    ],
    days: [
      {
        day: "01-02",
        title: "Arrive Mara",
        detail: "Settle into camp, sunset drive.",
      },
      {
        day: "03-05",
        title: "Plains days",
        detail: "Follow cats and herds with flexible pacing.",
      },
      {
        day: "06",
        title: "Departure",
        detail: "Dawn drive, then flights home.",
      },
    ],
    image: img("photo-1534567110243-8875d64ac8ff"),
    destinationSlugs: ["maasai-mara"],
    staySlugs: ["mara-ridge-camp", "savannah-house"],
  },
  {
    slug: "family-kenya-circuit",
    title: "Family Kenya Circuit",
    duration: "8 days",
    pace: "Family-friendly",
    summary:
      "Kisumu lake time, Nakuru rhinos, and Mara big cats, paced for kids without watering down the wild.",
    highlight: "Junior ranger energy with proper wilderness.",
    inclusions: [
      "Family rooms where possible",
      "Flexible drive times",
      "Child-friendly menus",
      "Park fees",
      "Dedicated host",
    ],
    days: [
      {
        day: "01-02",
        title: "Kisumu",
        detail: "Sanctuary walks and lake evenings.",
      },
      {
        day: "03-04",
        title: "Nakuru",
        detail: "Rhino and shoreline birdlife.",
      },
      {
        day: "05-07",
        title: "Mara",
        detail: "Big cats, picnic breakfasts, campfire stories.",
      },
      {
        day: "08",
        title: "Depart",
        detail: "Last footprints and connections.",
      },
    ],
    image: img("photo-1546182990-dffeafbe841d"),
    destinationSlugs: ["kisumu", "nakuru", "maasai-mara"],
    staySlugs: ["victoria-shore-house", "rift-lake-lodge", "savannah-house"],
  },
  {
    slug: "rift-valley-run",
    title: "Rift Valley Run",
    duration: "5 days",
    pace: "Scenic / unhurried",
    summary:
      "Nakuru’s rhino country with optional Naivasha boat time, a soft Rift introduction before or after the Mara.",
    highlight: "Soda lake light and easy wildlife density.",
    inclusions: [
      "Private vehicle",
      "Park fees",
      "Boat option",
      "Full board",
      "Host support",
    ],
    days: [
      {
        day: "01-03",
        title: "Lake Nakuru",
        detail: "Rhino, giraffe, and shoreline drives.",
      },
      {
        day: "04-05",
        title: "Rift pause",
        detail: "Optional lake day, then onward.",
      },
    ],
    image: img("photo-1504173010664-32509aeebb62"),
    destinationSlugs: ["nakuru"],
    staySlugs: ["rift-lake-lodge"],
  },
  {
    slug: "southern-icons",
    title: "Southern Icons",
    duration: "6 days",
    pace: "Photographic",
    summary:
      "Amboseli elephants and Kilimanjaro light, built for guests who want the postcard and the real herd behaviour behind it.",
    highlight: "Swamp-edge herds when the mountain shows.",
    inclusions: [
      "Private guide & vehicle",
      "Park fees",
      "Full board",
      "Photography pacing",
      "Lisa Safaris host",
    ],
    days: [
      {
        day: "01-05",
        title: "Amboseli",
        detail: "Dawn swamp drives, dust-hour silhouettes.",
      },
      {
        day: "06",
        title: "Depart",
        detail: "Final light, then road or air out.",
      },
    ],
    image: img("photo-1564760055775-d63b17a55c44"),
    destinationSlugs: ["amboseli"],
    staySlugs: ["kilima-view-camp"],
  },
  {
    slug: "northern-specials",
    title: "Northern Specials",
    duration: "5 days",
    pace: "Adventurous",
    summary:
      "Samburu’s dry-country cast, grevy’s zebra, reticulated giraffe, gerenuk, along the Ewaso with intimate camp hosting.",
    highlight: "A different Kenya, same Lisa Safaris care.",
    inclusions: [
      "Charter or road transfer",
      "Private drives",
      "Park fees",
      "Full board",
      "Host on ground",
    ],
    days: [
      {
        day: "01-04",
        title: "Samburu",
        detail: "Riverine game, cultural visit optional.",
      },
      {
        day: "05",
        title: "Fly or drive out",
        detail: "Dawn farewell, then connections.",
      },
    ],
    image: img("photo-1509316975850-ff9c5deb0cd9"),
    destinationSlugs: ["samburu"],
    staySlugs: ["ewaso-bank-camp"],
  },
];

export const stays: Stay[] = [
  {
    slug: "ruma-ridge-camp",
    name: "Ruma Ridge Camp",
    destinationSlug: "ruma",
    style: "Tented camp",
    summary:
      "Canvas on the park edge, lantern dinners, early starts for roan, and nights that stay properly quiet.",
    rooms: "6 luxury tents",
    amenities: [
      "Private verandah",
      "Hot shower",
      "Bush dinner",
      "Guided walks",
    ],
    image: img("photo-1523805328068-ba0c4c0f0c1c"),
    gallery: [
      img("photo-1523805328068-ba0c4c0f0c1c"),
      img("photo-1516426122078-c23e76319801"),
    ],
  },
  {
    slug: "victoria-shore-house",
    name: "Victoria Shore House",
    destinationSlug: "kisumu",
    style: "Lakeside lodge",
    summary:
      "A calm Kisumu base with lake views, easy access to the sanctuary, and hosting that makes western Kenya feel simple.",
    rooms: "10 rooms & suites",
    amenities: ["Lake-view deck", "Restaurant", "Airport transfers", "Wi‑Fi"],
    image: img("photo-1566073771259-6a8506099945"),
    gallery: [
      img("photo-1566073771259-6a8506099945"),
      img("photo-1547471080-7cc2caa01a7e"),
    ],
  },
  {
    slug: "mara-ridge-camp",
    name: "Mara Ridge Camp",
    destinationSlug: "maasai-mara",
    style: "Classic tented camp",
    summary:
      "Canvas suites on a ridge above the plains. Mess tent with brass and lantern light. Guides who grew up on these grasslands.",
    rooms: "8 luxury tents",
    amenities: [
      "Private verandah",
      "Hot bucket shower",
      "Bush dinner",
      "Wi‑Fi lounge",
    ],
    image: img("photo-1523805328068-ba0c4c0f0c1c"),
    gallery: [
      img("photo-1523805328068-ba0c4c0f0c1c"),
      img("photo-1516426122078-c23e76319801"),
    ],
  },
  {
    slug: "savannah-house",
    name: "Savannah House",
    destinationSlug: "maasai-mara",
    style: "Family lodge",
    summary:
      "Stone-and-thatch lodge with connecting family suites, a pool looking onto the reserve, and soft adventure for all ages.",
    rooms: "12 suites",
    amenities: ["Pool", "Kids hours", "Spa tent", "Private dining"],
    image: img("photo-1571896349842-33c89424de2d"),
    gallery: [
      img("photo-1571896349842-33c89424de2d"),
      img("photo-1546182990-dffeafbe841d"),
    ],
  },
  {
    slug: "kilima-view-camp",
    name: "Kilima View Camp",
    destinationSlug: "amboseli",
    style: "View lodge",
    summary:
      "Wake to Kilimanjaro when the weather allows, and elephants when it doesn’t. Either way, you win.",
    rooms: "9 view cottages",
    amenities: [
      "Mountain-facing decks",
      "Swamp walks",
      "Cultural visit",
      "Library",
    ],
    image: img("photo-1551882547-ff40c63fe5fa"),
    gallery: [
      img("photo-1551882547-ff40c63fe5fa"),
      img("photo-1564760055775-d63b17a55c44"),
    ],
  },
  {
    slug: "rift-lake-lodge",
    name: "Rift Lake Lodge",
    destinationSlug: "nakuru",
    style: "Park-edge lodge",
    summary:
      "Close to the gate, strong for early rhino drives, with a terrace that catches Rift light in the evening.",
    rooms: "14 rooms",
    amenities: ["Terrace bar", "Guided drives", "Bird hide access", "Wi‑Fi"],
    image: img("photo-1582719508461-905c673771fd"),
    gallery: [
      img("photo-1582719508461-905c673771fd"),
      img("photo-1504173010664-32509aeebb62"),
    ],
  },
  {
    slug: "ewaso-bank-camp",
    name: "Ewaso Bank Camp",
    destinationSlug: "samburu",
    style: "River camp",
    summary:
      "Along the Ewaso Nyiro, shade, northern specials, and nights that sound like the dry country.",
    rooms: "7 river tents",
    amenities: ["River views", "Private guide", "Cultural visit", "Star beds"],
    image: img("photo-1493246507139-91e8fff33464"),
    gallery: [
      img("photo-1493246507139-91e8fff33464"),
      img("photo-1509316975850-ff9c5deb0cd9"),
    ],
  },
];

export const gallery: GalleryItem[] = [
  {
    id: "1",
    title: "Dawn drive",
    caption: "Ruma grasslands",
    image: img("photo-1516426122078-c23e76319801", 900),
  },
  {
    id: "2",
    title: "Matriarchs",
    caption: "Amboseli elephants",
    image: img("photo-1564760055775-d63b17a55c44", 900),
  },
  {
    id: "3",
    title: "Golden stare",
    caption: "Mara lioness",
    image: img("photo-1546182990-dffeafbe841d", 900),
  },
  {
    id: "4",
    title: "Crossing season",
    caption: "Mara migration",
    image: img("photo-1534567110243-8875d64ac8ff", 900),
  },
  {
    id: "5",
    title: "Lake light",
    caption: "Kisumu evenings",
    image: img("photo-1547471080-7cc2caa01a7e", 900),
  },
  {
    id: "6",
    title: "Northern dust",
    caption: "Samburu country",
    image: img("photo-1509316975850-ff9c5deb0cd9", 900),
  },
  {
    id: "7",
    title: "Campfire hour",
    caption: "After the drive",
    image: img("photo-1523805328068-ba0c4c0f0c1c", 900),
  },
  {
    id: "8",
    title: "Rift shore",
    caption: "Lake Nakuru",
    image: img("photo-1504173010664-32509aeebb62", 900),
  },
];

export const stats = [
  { value: "6", label: "Kenya destinations" },
  { value: "12+", label: "Partner camps & lodges" },
  { value: "10+", label: "Years hosting guests" },
  { value: "1:1", label: "Host for every journey" },
];

export const aboutFacts = [
  { label: "Hosting style", value: "Private & small-group" },
  { label: "Footprint", value: "Across Kenya, west to north" },
  { label: "Guests", value: "Couples, families, weekenders" },
  { label: "Promise", value: "Wild days. Thoughtful nights." },
];

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

export function getJourney(slug: string) {
  return journeys.find((j) => j.slug === slug);
}

export function getStay(slug: string) {
  return stays.find((s) => s.slug === slug);
}

export function staysForDestination(slug: string) {
  return stays.filter((s) => s.destinationSlug === slug);
}

export function journeysForDestination(slug: string) {
  return journeys.filter((j) => j.destinationSlugs.includes(slug));
}
