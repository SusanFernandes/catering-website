// ─────────────────────────────────────────────────────────────
//  All website content lives here. Edit this one file to change
//  the business name, photos, videos, contact details, etc.
//
//  Photos: put files in /public/images and use "/images/your-file.jpg"
//  Videos: put files in /public/videos and use "/videos/your-file.mp4",
//          or give a YouTube video id in `youtubeId` instead.
// ─────────────────────────────────────────────────────────────

const u = (id: string, w = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "Chayya",
  fullName: "Chayya Caterers & Event Management",
  tagline: "Caterers & Event Management",
  phone: "+91 00000 00000", // TODO: real number
  whatsapp: "910000000000", // TODO: digits only, with country code
  email: "hello@chayyacaterers.com", // TODO
  address: "Your address, City", // TODO: also drives the map
  hours: "Mon – Sun · 9:00 AM – 9:00 PM", // TODO
  // Where enquiries are emailed (override with ENQUIRY_TO in .env.local)
  enquiryEmail: "siddhpatil3@gmail.com",
  // "" hides the button
  instagram: "",
  facebook: "",
  youtube: "",
  googleReviews: "",
  since: 2012,
};

export const heroSlides = [
  {
    image: u("photo-1555244162-803834f70033"),
    eyebrow: "Weddings · Receptions · Sangeet",
    title: "Food that becomes\nthe memory.",
    text: "Grand buffets and live counters, cooked fresh on site for 50 to 5,000 guests.",
  },
  {
    image: u("photo-1414235077428-338989a2e8c0"),
    eyebrow: "Plated dinners",
    title: "Every plate,\nan occasion.",
    text: "Multi-course menus plated and served by our own trained staff.",
  },
  {
    image: u("photo-1519225421980-715cb0215aed"),
    eyebrow: "Celebrations",
    title: "Set the table.\nWe'll do the rest.",
    text: "Décor, crockery, service and clean-up, handled end to end.",
  },
  {
    image: u("photo-1504674900247-0877df9cc836"),
    eyebrow: "Corporate & private",
    title: "Flavours from\nevery corner.",
    text: "North Indian, South Indian, Continental, Asian and more, pure veg or non-veg.",
  },
];

export const stats = [
  { value: "1,200+", label: "Events catered" },
  { value: "250k", label: "Guests served" },
  { value: "14", label: "Years in the kitchen" },
  { value: "4.9★", label: "Average rating" },
];

export const services = [
  {
    title: "Weddings",
    text: "Mehendi to reception, menus for every function with live counters and themed setups.",
    image: u("photo-1464366400600-7168b8af9bc3", 900),
  },
  {
    title: "Corporate events",
    text: "Conferences, launches and office lunches, delivered on time and to headcount.",
    image: u("photo-1517248135467-4c7edcad34c4", 900),
  },
  {
    title: "Birthdays & parties",
    text: "From kids' parties to milestone birthdays, with menus everyone can agree on.",
    image: u("photo-1530103862676-de8c9debad1d", 900),
  },
  {
    title: "Festivals & poojas",
    text: "Satvik, Jain and traditional festive spreads, prepared the way they should be.",
    image: u("photo-1585937421612-70a008356fbe", 900),
  },
];

export type GalleryItem = { src: string; alt: string; category: string; tall?: boolean };

export const gallery: GalleryItem[] = [
  { src: u("photo-1555244162-803834f70033", 1200), alt: "Wedding buffet setup", category: "Weddings", tall: true },
  { src: u("photo-1546069901-ba9599a7e63c", 1200), alt: "Fresh salad bowl", category: "Food" },
  { src: u("photo-1414235077428-338989a2e8c0", 1200), alt: "Plated fine dining", category: "Food" },
  { src: u("photo-1519225421980-715cb0215aed", 1200), alt: "Reception table décor", category: "Weddings" },
  { src: u("photo-1517248135467-4c7edcad34c4", 1200), alt: "Corporate dinner hall", category: "Corporate", tall: true },
  { src: u("photo-1540189549336-e6e99c3679fe", 1200), alt: "Colourful platter", category: "Food" },
  { src: u("photo-1585937421612-70a008356fbe", 1200), alt: "Indian curry spread", category: "Food", tall: true },
  { src: u("photo-1464366400600-7168b8af9bc3", 1200), alt: "Celebration dessert table", category: "Parties" },
  { src: u("photo-1530103862676-de8c9debad1d", 1200), alt: "Party celebration", category: "Parties" },
  { src: u("photo-1504674900247-0877df9cc836", 1200), alt: "Grilled specialties", category: "Food" },
  { src: u("photo-1565299624946-b28f40a0ae38", 1200), alt: "Live pizza counter", category: "Corporate" },
  { src: u("photo-1567620905732-2d1ec7ab7445", 1200), alt: "Brunch spread", category: "Parties", tall: true },
];

export type VideoItem = { title: string; caption: string; poster: string; src?: string; youtubeId?: string };

export const videos: VideoItem[] = [
  {
    title: "A 1,500-guest wedding, behind the scenes",
    caption: "Prep to plating in 3 minutes",
    poster: u("photo-1555244162-803834f70033", 1400),
    src: "/videos/wedding.mp4",
  },
  {
    title: "Live counters in action",
    caption: "Chaat, dosa and tandoor stations",
    poster: u("photo-1565299624946-b28f40a0ae38", 1000),
    src: "/videos/live-counters.mp4",
  },
  {
    title: "Corporate gala dinner",
    caption: "Five courses for 400",
    poster: u("photo-1517248135467-4c7edcad34c4", 1000),
    src: "/videos/corporate.mp4",
  },
];

export const cuisines = [
  "Maharashtrian",
  "North Indian",
  "South Indian",
  "Gujarati / Rajasthani",
  "Punjabi / Mughlai",
  "Bengali / East Indian",
  "Hyderabadi",
  "Goan / Coastal",
  "Indian Street Food",
  "Chinese / Indo-Chinese",
  "Italian",
  "Mexican",
  "Continental / Mediterranean",
  "Thai / Pan-Asian",
  "Custom",
];

export const steps = [
  { title: "Tell us about it", text: "Share the date, guest count and what you're celebrating." },
  { title: "Taste the menu", text: "We design a menu around you and invite you for a tasting." },
  { title: "We cook on site", text: "Our chefs set up, cook fresh and serve with our own staff." },
  { title: "You enjoy it", text: "We clear up after. You just remember the night." },
];

export type Review = { name: string; text: string; rating: number; sample?: boolean };

// TODO: replace with real Google reviews and remove `sample: true`.
// An empty list hides the reviews section.
export const reviews: Review[] = [
  { name: "Customer name", text: "Paste a real customer review here. Keep it short: two or three sentences reads best.", rating: 5, sample: true },
  { name: "Customer name", text: "Paste a real customer review here. Reviews that mention a specific event or dish feel most genuine.", rating: 5, sample: true },
  { name: "Customer name", text: "Paste a real customer review here. Six cards fill the grid nicely; three works too.", rating: 5, sample: true },
];

export const eventTypes = ["Wedding", "Reception", "Engagement / Sangeet", "Corporate", "Birthday", "Pooja / Religious", "Other"];
export const menuParts = ["Welcome Drinks", "Starters", "Main Course", "Live Counters", "Desserts", "Paan Counter"];
export const addons = ["Theme Décor", "Venue Booking", "Stage & Lighting", "DJ / Entertainment", "Photography", "Event Coordinator"];
export const styleOptions = [
  { id: "Buffet", desc: "Elegant self-service spread" },
  { id: "Plated / Sit-down", desc: "Course-by-course table service" },
  { id: "Live-counter led", desc: "Interactive cooking stations" },
  { id: "Packed meals", desc: "Boxes for offices & poojas" },
  { id: "Traditional seated meals", desc: "Traditional table service or sitting on the floor" },
];
export const eventPoints = [
  "Theme décor & floral design",
  "Venue sourcing & booking",
  "Stage, lighting & sound",
  "On-day coordination team",
];
