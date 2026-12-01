// Single source of truth for scheduled group departures.
// Add ONE object to `tours` and it powers the homepage hero (when featured),
// Upcoming Departures, its /tours/{slug} page, WhatsApp enquiry, SEO and status.
// Only add confirmed departures — never placeholder dates, prices or itineraries.
import { whatsappLink } from "./site";
import andamanCover from "@/assets/andaman-tour-cover.jpg";
import gujaratCover from "@/assets/gujarat-divine-tour-2026.png.asset.json";
import manaliCover from "@/assets/manali-tour-cover.jpg.asset.json";
import kashmirCover from "@/assets/kashmir-tour-cover.jpg.asset.json";

export type TourStatus = "booking-open" | "few-seats" | "booking-closed" | "sold-out" | "completed";
export type TourCategory = "group-india" | "group-odisha";

export type TourItineraryDay = {
  day: number;
  title: string;
  description?: string;
  places?: string[];
  nightStay?: string;
};

export type TourPricing = {
  priceUnit?: "person" | "adult";
  regularPrice?: number;
  offerPrice?: number;
  offerLabel?: string;
  advanceAmount?: number;
  /** Use `amount` for a fixed rupee figure or `value` for text like "Full Package Price". */
  childPricing?: { label: string; amount?: number; value?: string }[];
};

export type Tour = {
  id: string;
  /** Readable, stable URL slug, e.g. "andaman-group-tour-november-2026". */
  slug: string;
  title: string;
  destination: string;
  stateOrRegion?: string;
  category: TourCategory;
  /** ISO date, e.g. "2026-11-02". */
  startDate?: string;
  endDate?: string;
  duration?: string;
  departureFrom?: string;
  status: TourStatus;
  featured?: boolean;
  /** Keep the tour page and archive live but remove it from Upcoming Tours displays. */
  hidden?: boolean;
  /** Show this departure in the first Upcoming Tours card position. */
  pinnedFirst?: boolean;
  shortDescription?: string;
  description?: string;
  /** Leave unset until authentic destination media exists; UI falls back to the site hero. */
  coverImage?: string;
  gallery?: string[];
  price?: { amount?: number; currency?: "INR"; label?: string };
  pricing?: TourPricing;
  route?: string[];
  placesCovered?: string[];
  itinerary?: TourItineraryDay[];
  inclusions?: string[];
  exclusions?: string[];
  cancellationPolicy?: { title: string; description: string }[];
  /** Tour-specific booking contact. Only set whatsappNumber when confirmed. */
  bookingContact?: { name: string; phone: string; phoneHref?: string; whatsappNumber?: string };
  notes?: string[];
  seoTitle?: string;
  seoDescription?: string;
  contactMessage?: string;
  /** Set when a completed tour has a published album at /gallery/{slug}. */
  hasAlbum?: boolean;
};

// Add only confirmed departures here.
export const tours: Tour[] = [
  {
    id: "andaman-nov-2026",
    slug: "andaman-group-tour-november-2026",
    title: "Andaman Group Tour",
    destination: "Andaman",
    category: "group-india",
    startDate: "2026-11-02",
    endDate: "2026-11-08",
    duration: "7 Days / 6 Nights",
    departureFrom: "Bhubaneswar",
    status: "booking-closed",
    featured: true,
    // Removed from Upcoming Tours on request; itinerary page stays live as an archive.
    hidden: true,
    shortDescription: "A 7-day group journey from Bhubaneswar through Port Blair, Havelock and Neil Island, covering Andaman's major beaches, islands and historic attractions.",
    coverImage: andamanCover,
    seoTitle: "Andaman Group Tour — 2–8 November 2026 | Adventure Holiday",
    seoDescription: "7-day Andaman group tour from Bhubaneswar covering Port Blair, Havelock, Neil Island, North Bay and Ross Island with Adventure Holiday.",
    route: ["Bhubaneswar", "Port Blair", "Havelock", "Neil Island", "Port Blair", "Bhubaneswar"],
    pricing: {
      regularPrice: 60500,
      offerPrice: 55500,
      offerLabel: "Special price for the first 20 bookings",
      advanceAmount: 30000,
      childPricing: [
        { label: "0–2 Years", amount: 6000 },
        { label: "2–7 Years", amount: 40000 },
        { label: "Above 7 Years", value: "Full Package Price" },
      ],
    },
    placesCovered: [
      "Cellular Jail",
      "Corbyn's Cove Beach",
      "Radhanagar Beach — Havelock",
      "Elephant Beach — Havelock",
      "Bharatpur Beach — Neil Island",
      "Natural Rock Bridge / Howrah Bridge — Neil Island",
      "Laxmanpur Beach — Neil Island",
      "North Bay Island",
      "Ross Island",
      "Aberdeen Bazaar / Sagarika Emporium",
    ],
    itinerary: [
      { day: 1, title: "Bhubaneswar → Port Blair", description: "Arrival at Port Blair, hotel check-in, Cellular Jail, Corbyn's Cove Beach and the Cellular Jail Light & Sound Show.", places: ["Cellular Jail", "Corbyn's Cove Beach"], nightStay: "Port Blair" },
      { day: 2, title: "Port Blair → Havelock", description: "Ferry to Havelock, hotel check-in, visit Radhanagar Beach and enjoy the sunset.", places: ["Radhanagar Beach"], nightStay: "Havelock" },
      { day: 3, title: "Havelock — Elephant Beach", description: "Visit Elephant Beach. Snorkelling, glass-bottom boat rides and other water sports are optional and are not included in the package price.", places: ["Elephant Beach"], nightStay: "Havelock" },
      { day: 4, title: "Havelock → Neil Island", description: "Ferry to Neil Island followed by Bharatpur Beach, Natural Rock Bridge / Howrah Bridge and Laxmanpur Beach for sunset.", places: ["Bharatpur Beach", "Natural Rock Bridge / Howrah Bridge", "Laxmanpur Beach"], nightStay: "Neil Island" },
      { day: 5, title: "Neil Island → Port Blair", description: "Morning beach visit, ferry to Port Blair, hotel check-in and evening shopping at Aberdeen Bazaar / Sagarika Emporium.", places: ["Aberdeen Bazaar", "Sagarika Emporium"], nightStay: "Port Blair" },
      { day: 6, title: "North Bay + Ross Island", description: "Visit North Bay Island and Ross Island. Scuba diving, sea walk, snorkelling, glass-bottom boat rides and other water sports are optional and are not included in the package price.", places: ["North Bay Island", "Ross Island"], nightStay: "Port Blair" },
      { day: 7, title: "Port Blair → Bhubaneswar", description: "Breakfast, airport transfer and return flight to Bhubaneswar." },
    ],
    inclusions: [
      "Two-way flight tickets: Bhubaneswar → Port Blair → Bhubaneswar",
      "6 nights hotel accommodation: 3 nights Port Blair, 2 nights Havelock, 1 night Neil Island",
      "Breakfast and dinner throughout the tour",
      "Airport / hotel / jetty pick-up and drop",
      "Point-to-point vehicle service for sightseeing",
      "Inter-island ferry tickets",
      "All applicable entry fees",
      "Cellular Jail Light & Sound Show",
    ],
    exclusions: [
      "Lunch meals",
      "Water sports and adventure activities: scuba diving, sea walk, snorkelling, parasailing, jet ski, glass-bottom boat and other optional activities",
      "Anything not specifically mentioned under Package Inclusions",
    ],
    cancellationPolicy: [
      { title: "More than 10 days before the tour", description: "50% of the advance amount will be deducted. The remaining advance amount will be refunded." },
      { title: "Within 10 days of the tour", description: "No refund will be applicable." },
    ],
    bookingContact: { name: "Amiya Mishra", phone: "63708 99039", phoneHref: "tel:+916370899039" },
  },
  {
    id: "gujarat-divine-dec-2026",
    slug: "gujarat-divine-tour-december-2026",
    title: "Gujarat Divine Tour 2026",
    destination: "Gujarat",
    stateOrRegion: "Gujarat",
    category: "group-india",
    startDate: "2026-12-21",
    endDate: "2026-12-30",
    duration: "10 Days / 9 Nights",
    departureFrom: "Bhubaneswar",
    status: "booking-open",
    featured: false,
    shortDescription: "A 10-day group journey from Bhubaneswar covering Ahmedabad, Dwarka, Somnath, Diu, Vadodara and the Statue of Unity.",
    // Temporary cover from Adventure Holiday's own completed Gujarat tour archive.
    coverImage: gujaratCover.url,
    seoTitle: "Gujarat Divine Tour — 21–30 December 2026 | Adventure Holiday",
    seoDescription: "10-day Gujarat group tour from Bhubaneswar covering Ahmedabad, Dwarka, Somnath, Diu, Vadodara and the Statue of Unity with Adventure Holiday.",
    route: ["Bhubaneswar", "Ahmedabad", "Dwarka", "Somnath", "Diu", "Vadodara", "Bhubaneswar"],
    pricing: {
      regularPrice: 25500,
      advanceAmount: 12000,
      childPricing: [
        { label: "0–3 Years", value: "No Cost" },
        { label: "3–5 Years", value: "50% of package price — no train ticket, no extra bed" },
        { label: "5–9 Years", value: "80% of package price — train ticket included, no extra bed" },
        { label: "9 Years & Above", value: "Full Package Price — facilities as per one adult" },
      ],
    },
    placesCovered: ["Ahmedabad", "Dwarka", "Dwarkadhish Temple", "Bet Dwarka", "Somnath", "Somnath Temple", "Diu", "Vadodara", "Statue of Unity"],
    itinerary: [
      { day: 1, title: "Bhubaneswar — Departure", description: "Departure from Bhubaneswar at 12:25 AM by train." },
      { day: 2, title: "Arrival in Ahmedabad", description: "Arrival in Ahmedabad at 9:30 AM followed by local sightseeing.", nightStay: "Ahmedabad" },
      { day: 3, title: "Ahmedabad → Dwarka", description: "Travel from Ahmedabad to Dwarka, approximately 450 km / 8 hours, followed by Dwarkadhish Temple darshan.", places: ["Dwarkadhish Temple"], nightStay: "Dwarka" },
      { day: 4, title: "Bet Dwarka Sightseeing", description: "Sightseeing around Bet Dwarka and the surrounding area.", places: ["Bet Dwarka"], nightStay: "Dwarka" },
      { day: 5, title: "Dwarka → Somnath", description: "Travel from Dwarka to Somnath, approximately 240 km / 4 hours, followed by Somnath darshan.", places: ["Somnath Temple"], nightStay: "Somnath" },
      { day: 6, title: "Somnath → Diu", description: "Travel from Somnath to Diu, approximately 85 km / 2 hours, followed by Diu sightseeing.", places: ["Diu"], nightStay: "Diu" },
      { day: 7, title: "Diu → Vadodara", description: "Travel from Diu to Vadodara, approximately 405 km / 7 hours.", nightStay: "Vadodara" },
      { day: 8, title: "Statue of Unity", description: "Visit the Statue of Unity and return to Vadodara.", places: ["Statue of Unity"], nightStay: "Vadodara" },
      { day: 9, title: "Vadodara — Departure", description: "Departure from Vadodara at 5:00 AM by train for Bhubaneswar." },
      { day: 10, title: "Arrival in Bhubaneswar", description: "Arrival in Bhubaneswar at approximately 1:00 PM." },
    ],
    inclusions: ["3AC train tickets both ways", "7 nights hotel accommodation", "7 breakfasts and 7 dinners", "Private vehicle service for 7 days"],
    exclusions: ["Meals during train travel", "Lunch during the tour", "Entry fees", "Personal expenses", "Anything not specifically mentioned under Package Inclusions"],
    cancellationPolicy: [
      { title: "15 or more days before departure", description: "70% of the applicable amount will be refunded." },
      { title: "Within 15 days to 48 hours before departure", description: "30% of the applicable amount will be refunded." },
      { title: "Within 48 hours of departure", description: "No refund will be applicable." },
    ],
    notes: ["Limited availability — enquire for current seat status"],
    bookingContact: { name: "Gujarat Tour Booking", phone: "63703 87260", phoneHref: "tel:+916370387260" },
  },
  {
    id: "manali-jan-2027",
    slug: "manali-group-tour-january-2027",
    title: "Manali Group Tour 2027",
    destination: "Manali",
    stateOrRegion: "Himachal Pradesh",
    category: "group-india",
    startDate: "2027-01-04",
    departureFrom: "Bhubaneswar",
    status: "booking-open",
    shortDescription: "A group journey from Bhubaneswar to snowy Manali with 3rd AC train travel, hotel stay, meals and sightseeing vehicle.",
    // Snowy Manali valley, Wikimedia Commons (CC BY 4.0).
    coverImage: manaliCover.url,
    seoTitle: "Manali Group Tour — 4 January 2027 | Adventure Holiday",
    seoDescription: "Manali group tour from Bhubaneswar departing 4 January 2027 with 3rd AC train, hotel stay, breakfast and dinner, and sightseeing vehicle. Booking open, limited seats.",
    pricing: { regularPrice: 25500 },
    inclusions: ["3rd AC train tickets", "Hotel stay", "Breakfast and dinner", "Sightseeing vehicle"],
    notes: ["Limited seats — enquire for current seat status", "Detailed day-wise itinerary available on request"],
    bookingContact: { name: "Manali Tour Booking", phone: "63708 99039", phoneHref: "tel:+916370899039", whatsappNumber: "916370899039" },
  },
  {
    id: "kashmir-vaishno-devi-feb-2027",
    slug: "kashmir-vaishno-devi-group-tour-february-2027",
    title: "Kashmir & Vaishno Devi Group Tour",
    destination: "Kashmir",
    stateOrRegion: "Jammu & Kashmir",
    category: "group-india",
    startDate: "2027-02-05",
    endDate: "2027-02-16",
    duration: "12 Days / 11 Nights",
    departureFrom: "Bhubaneswar",
    status: "booking-open",
    pinnedFirst: true,
    shortDescription: "A 12-day group journey from Bhubaneswar combining Vaishno Devi darshan with Srinagar, Gulmarg, Sonmarg, Pahalgam, Aru Valley and Betaab Valley.",
    description: "Experience the divine blessings of Mata Vaishno Devi and the breathtaking beauty of Kashmir with Adventure Holiday. Travel from Bhubaneswar via Delhi and Katra, then explore the Kashmir valley before returning via Jammu and Delhi.",
    // Dal Lake, Srinagar, Wikimedia Commons (CC BY-SA 3.0).
    coverImage: kashmirCover.url,
    seoTitle: "Kashmir & Vaishno Devi Group Tour — 5–16 February 2027 | Adventure Holiday",
    seoDescription: "12-day Kashmir and Vaishno Devi group tour from Bhubaneswar, 5–16 February 2027. ₹33,500 per adult, ₹17,500 booking amount. Contact Amiya Mishra for booking.",
    pricing: { regularPrice: 33500, advanceAmount: 17500, priceUnit: "adult" },
    route: ["Bhubaneswar", "Delhi", "Katra", "Srinagar", "Pahalgam", "Jammu", "Delhi", "Bhubaneswar"],
    placesCovered: ["Delhi", "Katra", "Vaishno Devi", "Srinagar", "Gulmarg", "Sonmarg", "Pahalgam", "Aru Valley", "Betaab Valley"],
    itinerary: [
      { day: 1, title: "5 February — Bhubaneswar → Delhi", description: "Departure from Bhubaneswar to Delhi by Rajdhani Express.", nightStay: "Train" },
      { day: 2, title: "6 February — Arrival in Delhi", description: "Arrival in Delhi and rest.", nightStay: "Delhi" },
      { day: 3, title: "7 February — Delhi → Katra", description: "Travel to Katra by Vande Bharat, followed by a local market visit.", places: ["Katra Local Market"], nightStay: "Katra" },
      { day: 4, title: "8 February — Vaishno Devi Darshan", description: "Darshan of Mata Vaishno Devi.", places: ["Vaishno Devi"], nightStay: "Katra" },
      { day: 5, title: "9 February — Katra → Srinagar", description: "Travel from Katra to Srinagar.", nightStay: "Srinagar" },
      { day: 6, title: "10 February — Gulmarg Day Tour", description: "Day tour to Gulmarg and return to Srinagar.", places: ["Gulmarg"], nightStay: "Srinagar" },
      { day: 7, title: "11 February — Srinagar Local Sightseeing", description: "Local sightseeing in Srinagar.", places: ["Srinagar"], nightStay: "Srinagar" },
      { day: 8, title: "12 February — Sonmarg Day Tour", description: "Day tour to Sonmarg and return to Srinagar.", places: ["Sonmarg"], nightStay: "Srinagar" },
      { day: 9, title: "13 February — Srinagar → Pahalgam", description: "Travel to Pahalgam followed by local sightseeing.", places: ["Pahalgam"], nightStay: "Pahalgam" },
      { day: 10, title: "14 February — Aru Valley, Betaab Valley → Jammu", description: "Visit Aru Valley and Betaab Valley, then travel from Pahalgam to Jammu for the overnight train at 1 AM.", places: ["Aru Valley", "Betaab Valley"], nightStay: "Train" },
      { day: 11, title: "15 February — Delhi → Bhubaneswar", description: "Arrival in Delhi at 10 AM, rest, then Rajdhani departure at 5 PM.", nightStay: "Train" },
      { day: 12, title: "16 February — Arrival in Bhubaneswar", description: "Arrival in Bhubaneswar at 5 PM." },
    ],
    bookingContact: { name: "Amiya Mishra", phone: "63708 99039", phoneHref: "tel:+916370899039", whatsappNumber: "916370899039" },
  },
];

export const statusLabel: Record<TourStatus, string> = {
  "booking-open": "Booking Open",
  "few-seats": "Few Seats",
  "booking-closed": "Booking Closed",
  "sold-out": "Sold Out",
  completed: "Completed",
};

export const categoryLabel: Record<TourCategory, string> = {
  "group-india": "Group Tour",
  "group-odisha": "Odisha Group Tour",
};

/** Parse an ISO date as a local calendar day (avoids timezone shifts). */
function parseISO(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y ?? NaN, (m ?? 1) - 1, day ?? 1);
}

export function formatTourDate(d?: string) {
  if (!d) return undefined;
  const date = parseISO(d);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function formatTourDateRange(t: Pick<Tour, "startDate" | "endDate">) {
  const s = formatTourDate(t.startDate);
  const e = formatTourDate(t.endDate);
  return s && e ? `${s} – ${e}` : s;
}

export const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export function formatPrice(p?: Tour["price"]) {
  if (!p) return undefined;
  if (typeof p.amount === "number") {
    const amt = new Intl.NumberFormat("en-IN", { style: "currency", currency: p.currency ?? "INR", maximumFractionDigits: 0 }).format(p.amount);
    return p.label ? `${amt} ${p.label}` : amt;
  }
  return p.label;
}

const byStart = (a: Tour, b: Tour) => {
  if (!a.startDate) return b.startDate ? 1 : 0;
  if (!b.startDate) return -1;
  return parseISO(a.startDate).getTime() - parseISO(b.startDate).getTime();
};

const byPinThenStart = (a: Tour, b: Tour) => {
  if (!!a.pinnedFirst !== !!b.pinnedFirst) return a.pinnedFirst ? -1 : 1;
  return byStart(a, b);
};

export const isBookable = (t: Tour) => t.status === "booking-open" || t.status === "few-seats";

// `status` is authoritative: a tour leaves "upcoming" when marked completed or hidden.
export function getUpcomingTours(list: Tour[] = tours) {
  return list.filter((t) => t.status !== "completed" && !t.hidden).sort(byPinThenStart);
}

export function getFeaturedUpcomingTour(list: Tour[] = tours) {
  const upcoming = getUpcomingTours(list);
  return upcoming.find((t) => t.featured) ?? upcoming[0];
}

export function getTourBySlug(slug: string, list: Tour[] = tours) {
  return list.find((t) => t.slug === slug);
}

export const getIndiaGroupTours = (list: Tour[] = tours) => getUpcomingTours(list).filter((t) => t.category === "group-india");
export const getOdishaGroupTours = (list: Tour[] = tours) => getUpcomingTours(list).filter((t) => t.category === "group-odisha");
export const getCompletedTours = (list: Tour[] = tours) => list.filter((t) => t.status === "completed").sort((a, b) => byStart(b, a));

export function tourEnquiryText(t: Tour) {
  if (t.status === "sold-out" || t.status === "booking-closed") {
    return [
      "Hello Adventure Holiday,",
      "",
      `I saw the ${t.title} tour, but ${t.status === "booking-closed" ? "bookings for this departure are closed" : "this departure is sold out"}.`,
      "Please let me know about the next available departure.",
    ].join("\n");
  }
  if (t.contactMessage) return t.contactMessage;
  const date = formatTourDateRange(t);
  const offer = t.pricing?.offerPrice ?? t.pricing?.regularPrice;
  return [
    "Hello Adventure Holiday,",
    "",
    "I would like to enquire about:",
    "",
    `Tour: ${t.title}`,
    `Destination: ${t.destination}`,
    ...(date ? [`Travel Date: ${date}`] : []),
    ...(offer ? [`${t.pricing?.offerPrice ? "Special " : ""}Package Price: ${inr(offer)} per ${t.pricing?.priceUnit ?? "person"}`] : []),
    ...(t.pricing?.advanceAmount ? [`Booking Amount: ${inr(t.pricing.advanceAmount)}`] : []),
    "",
    "Name:",
    "Number of Travellers:",
    "",
    "Please share the booking details.",
  ].join("\n");
}

/** WhatsApp link for a tour — routes to its confirmed booking contact when one is set. */
export function tourWhatsappLink(t: Tour, text: string) {
  const number = t.bookingContact?.whatsappNumber;
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : whatsappLink(text);
}

export const tourWhatsappHref = (t: Tour) => tourWhatsappLink(t, tourEnquiryText(t));

// Editorial reminder only — never shown to customers.
if (import.meta.env.DEV) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (const t of tours) {
    if (isBookable(t) && t.startDate && parseISO(t.startDate) < today) {
      console.warn(`[tours] "${t.slug}" is ${t.status} but its start date ${t.startDate} has passed. Update its status.`);
    }
  }
}
