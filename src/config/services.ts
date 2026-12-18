import {
  AIRBNB,
  EXTRAS,
  HOURLY,
  NEW_BUILD,
  POLICIES,
  PRESSURE,
  PROPERTY_SIZES,
  WINDOWS,
  formatAudFromCents,
  regularHouseCents,
  type EstimatorService,
} from "./pricing";

export type LeadField =
  | "propertySize"
  | "bookingFor"
  | "carpetRooms"
  | "ovenCount"
  | "pressureArea"
  | "buildingArea";

export type ServiceFaq = { question: string; answer: string };

export type ServiceConfig = {
  slug: EstimatorService;
  label: string;
  shortLabel: string;
  formLabel: string;
  href: string;
  fromLabel: string;
  fromCents: number;
  leadField: LeadField;
  summary: string;
  intro: string;
  whoFor: string;
  checklistTitle: string;
  checklist: { heading: string; items: string[] }[];
  notIncluded: string[];
  pricingNotes: string[];
  faqs: ServiceFaq[];
};

const studio = PROPERTY_SIZES[0]!;
const twoBed = PROPERTY_SIZES[2]!;
const threeBed = PROPERTY_SIZES[3]!;

const houseChecklist = [
  {
    heading: "Kitchen",
    items: [
      "Benchtops and splashback",
      "Stovetop and sink",
      "Appliance fronts",
      "Cupboard doors spot-cleaned",
      "Floors vacuumed and mopped",
    ],
  },
  {
    heading: "Bathrooms",
    items: [
      "Shower and screen",
      "Toilet sanitised",
      "Basin and taps",
      "Mirrors streak-free",
      "Tiles wiped and floors mopped",
    ],
  },
  {
    heading: "Bedrooms and living",
    items: [
      "Dusting and surfaces",
      "Skirting boards",
      "Mirrors and glass",
      "Vacuum and mop",
      "Beds made on request",
    ],
  },
  {
    heading: "Entry, hallways and laundry",
    items: [
      "Front door and handles",
      "Light switches wiped",
      "Skirting boards",
      "Floors vacuumed and mopped",
      "Laundry benchtop, trough and machine exteriors",
    ],
  },
];

export const SERVICES: ServiceConfig[] = [
  {
    slug: "house-cleaning",
    label: "Regular house cleaning",
    shortLabel: "House cleaning",
    formLabel: "House cleaning",
    href: "/services/house-cleaning",
    fromLabel: `From ${formatAudFromCents(regularHouseCents(studio.endOfLeaseCents))}`,
    fromCents: regularHouseCents(studio.endOfLeaseCents),
    leadField: "propertySize",
    summary:
      "Weekly or fortnightly upkeep of your home — kitchen, bathrooms, floors and dusting — priced by property size. No re-clean guarantee.",
    intro:
      "Regular house cleaning in Mittagong and the Southern Highlands is priced by property size, not by a hidden hourly total. A studio starts at $225 incl. GST; a 2-bedroom is $360; a 3-bedroom is $450. The published checklist is the job. Anything extra is quoted and agreed before we start.",
    whoFor:
      "Households in Mittagong, Bowral, Burradoo, Moss Vale and nearby Highlands suburbs who want a consistent clean of kitchens, bathrooms, floors and dusting — weekly, fortnightly, or as a one-off.",
    checklistTitle: "What a regular house clean includes",
    checklist: houseChecklist,
    notIncluded: [
      "Oven interiors, fridge interiors, range-top degreasing and shower-screen scale (priced as extras)",
      "Inside cupboards, behind heavy furniture, and rubbish beyond your bins",
      "A re-clean guarantee — regular house cleaning does not include one",
    ],
    pricingNotes: [
      `Studio from ${formatAudFromCents(regularHouseCents(studio.endOfLeaseCents))} incl. GST (${formatAudFromCents(Math.round(regularHouseCents(studio.endOfLeaseCents) / 1.1))} ex GST).`,
      `2 bedrooms ${formatAudFromCents(regularHouseCents(twoBed.endOfLeaseCents))} incl. GST. 3 bedrooms ${formatAudFromCents(regularHouseCents(threeBed.endOfLeaseCents))} incl. GST.`,
      "Regular house cleaning is 75% of the end-of-lease / deep-clean rate for the same size.",
      "Homes larger than 4 bedrooms are quoted.",
      POLICIES.noFrequencyDiscount,
    ],
    faqs: [
      {
        question: "How much is regular house cleaning in Mittagong?",
        answer:
          "Starting prices incl. GST: studio $225.00 ($204.55 ex GST), 1 bedroom $281.25, 2 bedrooms $360.00, 3 bedrooms $450.00, 4 bedrooms $600.00. We confirm the final quote once we verify the property’s actual size and condition.",
      },
      {
        question: "Do you discount weekly or fortnightly visits?",
        answer: "No. We do not publish a weekly or fortnightly frequency discount. The published size price is the price.",
      },
      {
        question: "Is there a re-clean guarantee on regular house cleaning?",
        answer: "No. Regular house cleaning does not include a re-clean guarantee.",
      },
    ],
  },
  {
    slug: "deep-cleaning",
    label: "Deep cleaning",
    shortLabel: "Deep cleaning",
    formLabel: "Deep cleaning",
    href: "/services/deep-cleaning",
    fromLabel: `From ${formatAudFromCents(studio.endOfLeaseCents)}`,
    fromCents: studio.endOfLeaseCents,
    leadField: "propertySize",
    summary:
      "A top-to-bottom reset of the whole home, with the same standard scope and prices as our end of lease clean.",
    intro:
      "Deep cleaning in Mittagong and the Southern Highlands uses the same published size prices as end of lease: $300 for a studio, $480 for 2 bedrooms, $600 for 3 bedrooms, all incl. GST. It is the full standard checklist, not a slightly longer regular visit.",
    whoFor:
      "Homes that have gone longer between cleans, move-in resets, and properties in Mittagong, Bowral and Moss Vale where kitchens and bathrooms need more than a maintenance wipe.",
    checklistTitle: "Deep clean standard scope",
    checklist: [
      ...houseChecklist,
      {
        heading: "Detail work in the standard deep-clean scope",
        items: [
          "Build-up on kitchen splashbacks and around the cooktop",
          "Bathroom soap film on tiles and screens (heavy scale is an extra)",
          "Skirting, switches, door frames and reachable high dusting",
          "Floors vacuumed and mopped throughout",
        ],
      },
    ],
    notIncluded: [
      "Two-stage oven interiors, fridge interiors, range-top degreasing and shower-screen hard-water removal unless added",
      "Carpet steam cleaning unless added at the published per-room rate",
      "Rubbish removal beyond your bins, pest control, repairs and gardening",
    ],
    pricingNotes: [
      "Same starting prices as end of lease, by property size, GST inclusive.",
      "Studio $300.00 · 1 bed $375.00 · 2 bed $480.00 · 3 bed $600.00 · 4 bed $800.00.",
      POLICIES.reclean,
    ],
    faqs: [
      {
        question: "Is a deep clean the same price as end of lease?",
        answer:
          "Yes. End of lease and deep cleaning share the same published starting prices and standard inclusions. A studio is $300.00 incl. GST.",
      },
      {
        question: "Does a deep clean include the oven?",
        answer:
          "Oven interiors are a two-stage extra at $80 per oven incl. GST. Appliance fronts are in the standard checklist.",
      },
    ],
  },
  {
    slug: "end-of-lease-cleaning",
    label: "End of lease cleaning",
    shortLabel: "End of lease",
    formLabel: "End of lease",
    href: "/services/end-of-lease-cleaning",
    fromLabel: `From ${formatAudFromCents(studio.endOfLeaseCents)}`,
    fromCents: studio.endOfLeaseCents,
    leadField: "propertySize",
    summary:
      "A bond clean worked against your agent’s exit checklist, priced by property size. Bond-clean guarantee subject to conditions.",
    intro:
      "End of lease cleaning across Mittagong, Bowral, Moss Vale and Welby is priced by property size. We work to the published checklist and to the cleaning items on your outgoing inspection. We do not promise the bond back — only that cleaning is not a reason to withhold it, subject to conditions.",
    whoFor:
      "Tenants, property managers and owners vacating town homes in Mittagong, cottages in Welby and Braemar, and family homes in Moss Vale, Bowral and Renwick.",
    checklistTitle: "End of lease standard scope",
    checklist: [
      ...houseChecklist,
      {
        heading: "Vacate-specific work",
        items: [
          "Kitchen and bathroom detailing to a vacant-home standard",
          "Internal windows, sills and tracks as listed in the standard scope",
          "Skirting, switches, doors and reachable joinery",
          "Floors throughout, including edges",
        ],
      },
    ],
    notIncluded: [
      "A guaranteed bond refund — the bond-clean guarantee is subject to conditions",
      "Carpet steam, oven interiors, fridge interiors and shower-screen scale unless added",
      "Repairs, painting, gardening and rubbish beyond your bins",
    ],
    pricingNotes: [
      "Studio $300.00 · 1 bed $375.00 · 2 bed $480.00 · 3 bed $600.00 · 4 bed $800.00 incl. GST.",
      POLICIES.endOfLease,
      POLICIES.reclean,
    ],
    faqs: [
      {
        question: "Will an end of lease clean get my bond back?",
        answer:
          "It removes cleaning as a reason to withhold it, the part a cleaner controls. If cleaning items appear on your outgoing inspection, tell us within 24 hours with photos and we re-clean them at no charge. We do not promise the bond back.",
      },
      {
        question: "Do I need carpets steamed for a vacate in Mittagong?",
        answer:
          "Only if your lease or agent requires it. Carpet steam cleaning is $70 per room for 1–3 rooms ($140 minimum) and $60 per room when booking 4 or more rooms. Add it when you request the quote.",
      },
    ],
  },
  {
    slug: "aged-care-cleaning",
    label: "Aged care cleaning",
    shortLabel: "Aged care",
    formLabel: "Aged care cleaning",
    href: "/services/aged-care-cleaning",
    fromLabel: `From ${formatAudFromCents(HOURLY.minimumCents)}`,
    fromCents: HOURLY.minimumCents,
    leadField: "bookingFor",
    summary:
      "In-home cleaning for older residents, booked privately or by family. Charged hourly at $60.50 incl. GST, 2-hour minimum.",
    intro:
      "Aged care and home-care cleaning is the only service we charge hourly. The rate is $60.50/hr incl. GST ($55.00/hr ex GST), with a 2-hour minimum (from $121) and bookings in 0.5-hour increments. Same cleaner where possible.",
    whoFor:
      "Older residents and families in Mittagong, Bowral, Burradoo, Moss Vale and Exeter who want a police-checked cleaner in the home, booked privately rather than as a package promise we cannot make.",
    checklistTitle: "Typical aged-care visit",
    checklist: [
      {
        heading: "Agreed rooms and tasks",
        items: [
          "Kitchen benches, sink and floors",
          "Bathroom and toilet hygiene",
          "Living areas dusted and floors done",
          "High-touch points wiped",
          "Time spent on the rooms you nominate",
        ],
      },
    ],
    notIncluded: [
      "Personal care, nursing, or NDIS plan management — this is a cleaning visit",
      "A published size price; hours are agreed before the visit",
    ],
    pricingNotes: [
      "$60.50/hr incl. GST ($55.00/hr ex GST).",
      "Minimum 2 hours (from $121), booked in 0.5-hour increments.",
      "Only aged care / home care cleaning is charged hourly.",
    ],
    faqs: [
      {
        question: "Why is aged care hourly when house cleaning is a size price?",
        answer:
          "Condition and access vary too much for a flat size rate. Hours are agreed in writing before the clean, at the published hourly rate with a 2-hour minimum.",
      },
      {
        question: "Can family book for a parent in Mittagong?",
        answer: "Yes. Use the form and choose “A family member” so we know who to call and who will be home.",
      },
    ],
  },
  {
    slug: "window-cleaning",
    label: "Window cleaning",
    shortLabel: "Windows",
    formLabel: "Window cleaning",
    href: "/services/window-cleaning",
    fromLabel: `${formatAudFromCents(WINDOWS.perWindowCents)} per window`,
    fromCents: WINDOWS.standaloneMinimumCents,
    leadField: "propertySize",
    summary:
      "Inside and outside glass, frames, tracks and flyscreens. $25 per standard window, $100 minimum. Upper-storey outside glass $35 per window.",
    intro:
      "Standalone window cleaning is $25 per standard window incl. GST, with a $100 minimum (4 windows). The price covers inside and outside glass, frames, tracks and flyscreens. Upper-storey outside glass is $35 per window. As an add-on to a house or vacate clean, windows are $25 each, sliding glass doors $35, and sills $9.",
    whoFor:
      "Heritage cottages in Mittagong and Berrima, Federation villas in Bowral and Burradoo, and two-storey master-planned homes in Renwick that need flyscreens and tracks done properly.",
    checklistTitle: "What is included per standard window",
    checklist: [
      {
        heading: "Each standard window",
        items: ["Inside glass", "Outside glass", "Frames", "Tracks", "Flyscreens"],
      },
    ],
    notIncluded: [
      "Broken glass, failed seals, or repairs",
      "High work that needs specialised access beyond an upper-storey outside rate",
    ],
    pricingNotes: [
      "$25 per standard window; $100 minimum for a standalone booking.",
      "Upper-storey outside glass $35 per window.",
      "Add-on sliding glass doors $35; window sills $9.",
    ],
    faqs: [
      {
        question: "What is the minimum for window cleaning?",
        answer:
          "$100 incl. GST for a standalone booking, which covers 4 standard windows. Extra windows are $25 each.",
      },
      {
        question: "Do you do second-storey glass in Bowral and Renwick?",
        answer:
          "Upper-storey outside glass is $35 per window. We confirm access when we quote so we do not promise a ladder job we cannot complete safely.",
      },
    ],
  },
  {
    slug: "airbnb-cleaning",
    label: "Airbnb / short-stay cleaning",
    shortLabel: "Airbnb",
    formLabel: "Airbnb cleaning",
    href: "/services/airbnb-cleaning",
    fromLabel: `From ${formatAudFromCents(AIRBNB.fromCents)}`,
    fromCents: AIRBNB.fromCents,
    leadField: "propertySize",
    summary:
      "Short-stay turnover cleaning from $121, quoted by monthly turnover volume. Linen cleaned and swapped $30 per bedroom. Minimum 24 hours’ notice.",
    intro:
      "Airbnb and short-stay turnover cleaning in the Southern Highlands starts at $121 for a one-off turnover and is quoted by monthly volume. Linen cleaned and swapped is $30 per bedroom. Urgent jobs outside the agreed time or outside 9:00 AM–9:00 PM are +$50. Request a quote at least 24 hours ahead.",
    whoFor:
      "Hosts with historic cottages in Berrima, Exeter, Bundanoon, Robertson and Burrawang, and town homes listed in Mittagong or Bowral who need a consistent turnover rather than a one-off house clean.",
    checklistTitle: "Turnover scope (agreed per listing)",
    checklist: [
      {
        heading: "Guest-ready reset",
        items: [
          "Kitchen, bathrooms and living reset",
          "Beds stripped; linen swapped when booked",
          "Floors, benches and bathrooms",
          "Rubbish out and surfaces guest-ready",
        ],
      },
    ],
    notIncluded: [
      "Same-day turnovers requested with less than 24 hours’ notice",
      "Linen unless the $30 per bedroom extra is booked",
    ],
    pricingNotes: [
      `From ${formatAudFromCents(AIRBNB.fromCents)} for a one-off turnover; monthly volume quoted.`,
      `Linen cleaned and swapped ${formatAudFromCents(AIRBNB.linenPerBedroomCents)} per bedroom.`,
      `Urgent job outside agreed time or 9 AM–9 PM ${formatAudFromCents(AIRBNB.urgentFeeCents)} extra.`,
      "Minimum 24 hours’ notice.",
    ],
    faqs: [
      {
        question: "How much is Airbnb cleaning in Mittagong?",
        answer:
          "From $121 incl. GST for a one-off turnover. We quote ongoing hosts by monthly turnover volume. Linen is $30 per bedroom.",
      },
      {
        question: "Can you turn a listing over the same day?",
        answer:
          "Only with at least 24 hours’ notice. Jobs outside 9:00 AM–9:00 PM or the agreed time attract a $50 urgent fee.",
      },
    ],
  },
  {
    slug: "carpet-steam-cleaning",
    label: "Carpet steam cleaning",
    shortLabel: "Carpets",
    formLabel: "Carpet steam cleaning",
    href: "/services/carpet-steam-cleaning",
    fromLabel: `From ${formatAudFromCents(EXTRAS.carpet.minimumCents)}`,
    fromCents: EXTRAS.carpet.minimumCents,
    leadField: "carpetRooms",
    summary:
      "In-house carpet steam cleaning at $70 per room, $140 minimum; 4 or more rooms $60 per room for all rooms.",
    intro:
      "Carpet steam cleaning is priced per room, not per square metre guess. 1–3 rooms are $70 per room with a $140 minimum. Book 4 or more rooms and every room is $60. It can be a standalone visit or an add-on to a house, deep or end-of-lease clean.",
    whoFor:
      "Rentals that require steamed carpets at vacate, family homes in Moss Vale, Welby and Braemar, and cottages in Mittagong with living-room and bedroom carpet.",
    checklistTitle: "Carpet steam cleaning",
    checklist: [
      {
        heading: "Per room",
        items: [
          "Vacuum before steam",
          "Hot-water extraction",
          "Traffic-lane attention",
          "Drying guidance before furniture goes back",
        ],
      },
    ],
    notIncluded: [
      "Upholstery, mattresses or rugs unless separately quoted",
      "Stain guarantee on every mark — some dyes and pet damage will not fully lift",
    ],
    pricingNotes: [
      "1–3 rooms: $70 per room, $140 minimum.",
      "4 or more rooms: $60 per room for all rooms.",
    ],
    faqs: [
      {
        question: "How much to steam two rooms?",
        answer: "Two rooms at $70 each would be $140, which is also the minimum. You pay $140 incl. GST.",
      },
      {
        question: "How much for a whole 4-bedroom house?",
        answer:
          "If you book 4 or more rooms, every room is $60. Four rooms is $240 incl. GST. Confirm the room count on the quote.",
      },
    ],
  },
  {
    slug: "oven-cleaning",
    label: "Oven cleaning",
    shortLabel: "Ovens",
    formLabel: "Oven cleaning",
    href: "/services/oven-cleaning",
    fromLabel: `From ${formatAudFromCents(EXTRAS.oven.unitCents)}`,
    fromCents: EXTRAS.oven.unitCents,
    leadField: "ovenCount",
    summary: "Two-stage oven cleaning at $80 per oven incl. GST. Range-top degreasing is $50 extra.",
    intro:
      "Two-stage oven cleaning is $80 per oven incl. GST. It is the interior job — racks, trays, door glass and cavity — not a wipe of the door front (that sits in a regular or deep clean). Range-top degreasing is $50.",
    whoFor:
      "Vacating tenants, deep-clean bookings, and kitchens in Mittagong cottages and Bowral family homes where the oven has been used hard.",
    checklistTitle: "Two-stage oven clean",
    checklist: [
      {
        heading: "Per oven",
        items: ["Interior cavity", "Racks and trays", "Door glass", "Seals wiped", "Exterior of the oven door"],
      },
    ],
    notIncluded: [
      "Self-cleaning cycle faults or spare parts",
      "Range-top degreasing unless the $50 extra is added",
    ],
    pricingNotes: ["$80 per oven incl. GST.", "Range top degreasing $50.", "Fridge interiors are a separate extra."],
    faqs: [
      {
        question: "Is the oven included in end of lease?",
        answer:
          "Appliance fronts are. A two-stage interior oven clean is $80 per oven and should be added if your agent’s list requires the inside.",
      },
    ],
  },
  {
    slug: "pressure-washing",
    label: "Pressure washing",
    shortLabel: "Pressure washing",
    formLabel: "Pressure washing",
    href: "/services/pressure-washing",
    fromLabel: `${formatAudFromCents(PRESSURE.perSqmCents)} per m²`,
    fromCents: PRESSURE.drivewayMinimumCents,
    leadField: "pressureArea",
    summary: "Standalone pressure washing at $5 per m², with a $150 minimum for driveways.",
    intro:
      "Pressure washing is $5/m² incl. GST. Driveways have a $150 minimum. Patios, paths and other outdoor areas are quoted from the same per-square-metre rate. New-build packages include front, back and side pressure washing in the $5/m² covered-area rate instead of this standalone driveway minimum.",
    whoFor:
      "Homes in Bowral, Burradoo and Moss Vale with concrete drives, country blocks in Willow Vale, Colo Vale and Sutton Forest, and village cottages in Robertson where paving has greened over a wet Highlands winter.",
    checklistTitle: "Pressure washing",
    checklist: [
      {
        heading: "Typical areas",
        items: ["Driveways", "Paths", "Patios and paving", "Agreed outdoor hard surfaces"],
      },
    ],
    notIncluded: [
      "Painted surfaces we have not agreed to wash",
      "The new-build package driveway minimum — that product uses the covered-area rate",
    ],
    pricingNotes: ["$5 per m² incl. GST.", "$150 minimum for driveways."],
    faqs: [
      {
        question: "What does a small driveway cost?",
        answer:
          "At $5/m², a 20 m² driveway would be $100, so the $150 driveway minimum applies. Larger drives are $5/m² once they pass $150.",
      },
    ],
  },
  {
    slug: "new-build-cleaning",
    label: "New build cleaning (developers)",
    shortLabel: "New build",
    formLabel: "New build cleaning (developers)",
    href: "/services/new-build-cleaning",
    fromLabel: `${formatAudFromCents(NEW_BUILD.perSqmCents)} per m²`,
    fromCents: NEW_BUILD.perSqmCents,
    leadField: "buildingArea",
    summary:
      "For developers and builders: $5 per m² of covered building area, with window cleaning and front, back and side pressure washing included.",
    intro:
      "New-build cleaning is quoted at $5/m² of covered area. The published scope includes window cleaning and pressure washing at the front, back and sides. The standalone driveway minimum does not apply to this package. Multiple dwellings are quoted.",
    whoFor:
      "Builders and developers handing over master-planned homes in Renwick, infill dwellings in Mittagong and Moss Vale, and new country houses across Wingecarribee Shire.",
    checklistTitle: "Included in the covered-area rate",
    checklist: [
      {
        heading: "Handover clean",
        items: [
          "Internal clean of the covered building area",
          "Window cleaning",
          "Pressure washing at the front, back and sides",
        ],
      },
    ],
    notIncluded: [
      "Construction defects, silicon, paint overspray beyond a cleaning scope, and builders’ rubbish beyond a tidy",
      "The standalone $150 driveway minimum — it does not apply to this package",
    ],
    pricingNotes: [
      "$5 per m² of covered area incl. GST.",
      NEW_BUILD.includes,
      "Multiple dwellings and sites over a single dwelling are quoted.",
    ],
    faqs: [
      {
        question: "Does new-build cleaning include windows?",
        answer: "Yes. Window cleaning and front, back and side pressure washing are in the $5/m² covered-area rate.",
      },
    ],
  },
];

export const SERVICE_BY_SLUG: Record<string, ServiceConfig> = Object.fromEntries(
  SERVICES.map((service) => [service.slug, service]),
);

export const QUOTE_SERVICE_LABELS = SERVICES.map((service) => service.formLabel);

export const LEAD_FIELD_OPTIONS: Record<LeadField, { label: string; name: string; options: string[] }> = {
  propertySize: {
    label: "Property size",
    name: "property_size",
    options: [...PROPERTY_SIZES.map((p) => p.label), "Larger than 4 bedrooms"],
  },
  bookingFor: {
    label: "Who is the booking for?",
    name: "booking_for",
    options: ["Myself", "A family member"],
  },
  carpetRooms: {
    label: "Number of rooms",
    name: "carpet_rooms",
    options: ["1 room", "2 rooms", "3 rooms", "4 rooms", "5 rooms", "6+ rooms"],
  },
  ovenCount: {
    label: "Number of ovens",
    name: "oven_count",
    options: ["1 oven", "2 ovens", "3 or more ovens"],
  },
  pressureArea: {
    label: "What needs washing?",
    name: "pressure_area",
    options: ["Driveway", "Driveway and paths", "Patio or paving", "Other outdoor area"],
  },
  buildingArea: {
    label: "Covered building area",
    name: "building_area",
    options: ["Under 150 m²", "150–250 m²", "250–400 m²", "Over 400 m²", "Multiple dwellings"],
  },
};

const SERVICE_ALIASES: Record<string, EstimatorService> = {
  house: "house-cleaning",
  "house-cleaning": "house-cleaning",
  "regular-house-cleaning": "house-cleaning",
  "regular house cleaning": "house-cleaning",
  housecleaning: "house-cleaning",
  deep: "deep-cleaning",
  "deep-cleaning": "deep-cleaning",
  "deep cleaning": "deep-cleaning",
  "end-of-lease": "end-of-lease-cleaning",
  "end-of-lease-cleaning": "end-of-lease-cleaning",
  "end of lease": "end-of-lease-cleaning",
  bond: "end-of-lease-cleaning",
  "aged-care": "aged-care-cleaning",
  "aged-care-cleaning": "aged-care-cleaning",
  "aged care cleaning": "aged-care-cleaning",
  windows: "window-cleaning",
  "window-cleaning": "window-cleaning",
  "window cleaning": "window-cleaning",
  airbnb: "airbnb-cleaning",
  "airbnb-cleaning": "airbnb-cleaning",
  "airbnb cleaning": "airbnb-cleaning",
  carpet: "carpet-steam-cleaning",
  "carpet-steam-cleaning": "carpet-steam-cleaning",
  "carpet steam cleaning": "carpet-steam-cleaning",
  oven: "oven-cleaning",
  "oven-cleaning": "oven-cleaning",
  "oven cleaning": "oven-cleaning",
  pressure: "pressure-washing",
  "pressure-washing": "pressure-washing",
  "pressure washing": "pressure-washing",
  "new-build": "new-build-cleaning",
  "new-build-cleaning": "new-build-cleaning",
  "new build cleaning (developers)": "new-build-cleaning",
  "new build cleaning": "new-build-cleaning",
};

export function resolveServiceQuery(value: string | null | undefined): ServiceConfig | undefined {
  if (!value) return undefined;
  const key = value.trim().toLowerCase();
  const slug = SERVICE_ALIASES[key] ?? SERVICE_ALIASES[key.replace(/\s+/g, "-")];
  if (slug) return SERVICE_BY_SLUG[slug];
  return SERVICES.find((service) => service.formLabel.toLowerCase() === key || service.label.toLowerCase() === key);
}

export function getService(slug: string): ServiceConfig | undefined {
  return SERVICE_BY_SLUG[slug];
}
