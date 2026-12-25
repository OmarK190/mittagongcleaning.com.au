/**
 * Exact Cleaner at Door published prices. Amounts are integer cents, GST inclusive.
 * Ex-GST = incl ÷ 1.1, rounded to the nearest cent. Do not invent or alter prices.
 */

export const GST_RATE = 1.1;

export function inclToExGstCents(inclCents: number): number {
  return Math.round(inclCents / GST_RATE);
}

export function formatAudFromCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function formatAudPair(inclCents: number): { incl: string; ex: string } {
  return {
    incl: formatAudFromCents(inclCents),
    ex: formatAudFromCents(inclToExGstCents(inclCents)),
  };
}

export type PropertySizeKey = "studio" | "1bed" | "2bed" | "3bed" | "4bed";

export type PropertySize = {
  key: PropertySizeKey;
  label: string;
  endOfLeaseCents: number;
};

/** End of lease / deep clean starting prices. Regular house cleaning is 75% of these. */
export const PROPERTY_SIZES: PropertySize[] = [
  { key: "studio", label: "Studio apartment", endOfLeaseCents: 30000 },
  { key: "1bed", label: "1 bedroom", endOfLeaseCents: 37500 },
  { key: "2bed", label: "2 bedrooms", endOfLeaseCents: 48000 },
  { key: "3bed", label: "3 bedrooms", endOfLeaseCents: 60000 },
  { key: "4bed", label: "4 bedrooms", endOfLeaseCents: 80000 },
];

export const LARGEST_PROPERTY_SIZE = PROPERTY_SIZES[PROPERTY_SIZES.length - 1]!;
export const REGULAR_PERCENT_OF_STANDARD = 75;

export function regularHouseCents(endOfLeaseCents: number): number {
  return Math.round((endOfLeaseCents * REGULAR_PERCENT_OF_STANDARD) / 100);
}

export const HOURLY = {
  rateInclCents: 6050, // $60.50
  rateExCents: 5500, // $55.00
  minimumHours: 2,
  hourStep: 0.5,
  minimumCents: 12100, // from $121
} as const;

export const WINDOWS = {
  perWindowCents: 2500,
  slidingDoorCents: 3500,
  sillCents: 900,
  standaloneMinimumCents: 10000, // 4 windows
  upperStoreyOutsideCents: 3500,
  includes: "Inside and outside glass, frames, tracks and flyscreens",
} as const;

export const AIRBNB = {
  fromCents: 12100,
  linenPerBedroomCents: 3000,
  urgentFeeCents: 5000,
  noticeHours: 24,
} as const;

export const PRESSURE = {
  perSqmCents: 500,
  drivewayMinimumCents: 15000,
} as const;

export const NEW_BUILD = {
  perSqmCents: 500,
  includes: "Window cleaning and pressure washing at the front, back and sides",
} as const;

export type ExtraKey =
  | "carpet"
  | "oven"
  | "windows"
  | "slidingDoor"
  | "windowSill"
  | "rangeTop"
  | "fridgeSingle"
  | "fridgeDouble"
  | "showerScreen";

export type ExtraConfig = {
  key: ExtraKey;
  label: string;
  unit: string;
  /** Default unit price (cents). Carpet uses a function instead. */
  unitCents?: number;
};

export const EXTRAS = {
  carpet: {
    key: "carpet" as const,
    label: "Carpet steam cleaning",
    unit: "room",
    smallJobMaxRooms: 3,
    perRoomSmallCents: 7000,
    perRoomLargeCents: 6000,
    minimumCents: 14000,
  },
  oven: { key: "oven" as const, label: "Two-stage oven cleaning", unit: "oven", unitCents: 8000 },
  windows: { key: "windows" as const, label: "Window cleaning (add-on)", unit: "window", unitCents: 2500 },
  slidingDoor: {
    key: "slidingDoor" as const,
    label: "Sliding glass door cleaning",
    unit: "sliding glass door",
    unitCents: 3500,
  },
  windowSill: { key: "windowSill" as const, label: "Window sill cleaning", unit: "window sill", unitCents: 900 },
  rangeTop: { key: "rangeTop" as const, label: "Range top degreasing", unit: "range top", unitCents: 5000 },
  fridgeSingle: {
    key: "fridgeSingle" as const,
    label: "Single-door fridge cleaning",
    unit: "fridge",
    unitCents: 7000,
  },
  fridgeDouble: {
    key: "fridgeDouble" as const,
    label: "Two-door fridge cleaning",
    unit: "fridge",
    unitCents: 10000,
  },
  showerScreen: {
    key: "showerScreen" as const,
    label: "Shower screen soap scum and hard-water mark removal",
    unit: "shower screen",
    unitCents: 5000,
  },
} as const;

export function carpetCents(rooms: number): number {
  if (rooms <= 0) return 0;
  if (rooms >= 4) return rooms * EXTRAS.carpet.perRoomLargeCents;
  return Math.max(rooms * EXTRAS.carpet.perRoomSmallCents, EXTRAS.carpet.minimumCents);
}

export function windowStandaloneCents(windows: number, upperStorey = 0): number {
  const standard = Math.max(0, windows - upperStorey);
  const total =
    standard * WINDOWS.perWindowCents + upperStorey * WINDOWS.upperStoreyOutsideCents;
  return total === 0 ? 0 : Math.max(total, WINDOWS.standaloneMinimumCents);
}

export function pressureCents(sqm: number, isDriveway: boolean): number {
  if (sqm <= 0) return 0;
  const raw = sqm * PRESSURE.perSqmCents;
  return isDriveway ? Math.max(raw, PRESSURE.drivewayMinimumCents) : raw;
}

export function newBuildCents(sqm: number): number {
  return sqm <= 0 ? 0 : sqm * NEW_BUILD.perSqmCents;
}

export function agedCareCents(hours: number): number {
  const stepped = Math.max(HOURLY.minimumHours, Math.round(hours / HOURLY.hourStep) * HOURLY.hourStep);
  return Math.round(stepped * HOURLY.rateInclCents);
}

export type EstimatorService =
  | "house-cleaning"
  | "deep-cleaning"
  | "end-of-lease-cleaning"
  | "aged-care-cleaning"
  | "window-cleaning"
  | "airbnb-cleaning"
  | "carpet-steam-cleaning"
  | "oven-cleaning"
  | "pressure-washing"
  | "new-build-cleaning";

export type EstimatorInput = {
  service: EstimatorService;
  propertySize: PropertySizeKey | "larger";
  agedCareHours: number;
  windows: number;
  upperStoreyWindows: number;
  airbnbBedrooms: number;
  airbnbUrgent: boolean;
  carpetRooms: number;
  ovens: number;
  pressureSqm: number;
  pressureDriveway: boolean;
  newBuildSqm: number;
  extras: Partial<Record<Exclude<ExtraKey, "carpet" | "oven" | "windows">, number>> & {
    carpet?: number;
    oven?: number;
    windows?: number;
  };
};

export type LineItem = { label: string; inclCents: number; note?: string };

export type Estimate = {
  customQuote: boolean;
  customReason?: string;
  lines: LineItem[];
  extrasCents: number;
  totalCents: number;
};

export function propertySizeByKey(key: PropertySizeKey): PropertySize {
  return PROPERTY_SIZES.find((p) => p.key === key)!;
}

export function estimatePrice(input: EstimatorInput): Estimate {
  const lines: LineItem[] = [];
  let customQuote = false;
  let customReason: string | undefined;

  const size = input.propertySize === "larger" ? null : propertySizeByKey(input.propertySize);

  switch (input.service) {
    case "house-cleaning": {
      if (!size) {
        customQuote = true;
        customReason = "Homes larger than 4 bedrooms are quoted after we confirm size and condition.";
      } else {
        lines.push({
          label: `Regular house cleaning · ${size.label}`,
          inclCents: regularHouseCents(size.endOfLeaseCents),
        });
      }
      break;
    }
    case "deep-cleaning":
    case "end-of-lease-cleaning": {
      const label = input.service === "deep-cleaning" ? "Deep cleaning" : "End of lease cleaning";
      if (!size) {
        customQuote = true;
        customReason = "Homes larger than 4 bedrooms are quoted after we confirm size and condition.";
      } else {
        lines.push({ label: `${label} · ${size.label}`, inclCents: size.endOfLeaseCents });
      }
      break;
    }
    case "aged-care-cleaning": {
      const hours = Math.max(HOURLY.minimumHours, input.agedCareHours || HOURLY.minimumHours);
      lines.push({
        label: `Aged care cleaning · ${hours} hours`,
        inclCents: agedCareCents(hours),
        note: `${formatAudFromCents(HOURLY.rateInclCents)}/hr incl. GST, minimum ${HOURLY.minimumHours} hours`,
      });
      break;
    }
    case "window-cleaning": {
      const windows = Math.max(0, input.windows);
      const upper = Math.min(Math.max(0, input.upperStoreyWindows), windows);
      lines.push({
        label: `Standalone window cleaning · ${windows} window${windows === 1 ? "" : "s"}`,
        inclCents: windowStandaloneCents(windows, upper),
        note: `${formatAudFromCents(WINDOWS.perWindowCents)} per standard window, ${formatAudFromCents(WINDOWS.standaloneMinimumCents)} minimum`,
      });
      break;
    }
    case "airbnb-cleaning": {
      lines.push({
        label: "Airbnb / short-stay turnover (from price)",
        inclCents: AIRBNB.fromCents,
        note: "Quoted by monthly turnover volume",
      });
      if (input.airbnbBedrooms > 0) {
        lines.push({
          label: `Linen cleaned & swapped · ${input.airbnbBedrooms} bedroom${input.airbnbBedrooms === 1 ? "" : "s"}`,
          inclCents: input.airbnbBedrooms * AIRBNB.linenPerBedroomCents,
        });
      }
      if (input.airbnbUrgent) {
        lines.push({
          label: "Urgent job outside agreed time or 9 AM–9 PM",
          inclCents: AIRBNB.urgentFeeCents,
        });
      }
      break;
    }
    case "carpet-steam-cleaning": {
      const rooms = Math.max(1, input.carpetRooms);
      lines.push({
        label: `Carpet steam cleaning · ${rooms} room${rooms === 1 ? "" : "s"}`,
        inclCents: carpetCents(rooms),
      });
      break;
    }
    case "oven-cleaning": {
      const ovens = Math.max(1, input.ovens);
      lines.push({
        label: `Two-stage oven cleaning · ${ovens} oven${ovens === 1 ? "" : "s"}`,
        inclCents: ovens * EXTRAS.oven.unitCents,
      });
      break;
    }
    case "pressure-washing": {
      const sqm = Math.max(1, input.pressureSqm);
      lines.push({
        label: `Pressure washing · ${sqm} m²${input.pressureDriveway ? " (driveway)" : ""}`,
        inclCents: pressureCents(sqm, input.pressureDriveway),
        note: input.pressureDriveway
          ? `${formatAudFromCents(PRESSURE.perSqmCents)}/m², ${formatAudFromCents(PRESSURE.drivewayMinimumCents)} minimum for driveways`
          : `${formatAudFromCents(PRESSURE.perSqmCents)}/m²`,
      });
      break;
    }
    case "new-build-cleaning": {
      const sqm = Math.max(1, input.newBuildSqm);
      lines.push({
        label: `New build cleaning · ${sqm} m² covered area`,
        inclCents: newBuildCents(sqm),
        note: NEW_BUILD.includes,
      });
      break;
    }
  }

  const extraLines: LineItem[] = [];
  const extras = input.extras ?? {};

  if (input.service !== "carpet-steam-cleaning" && extras.carpet && extras.carpet > 0) {
    extraLines.push({
      label: `Add-on: carpet steam cleaning · ${extras.carpet} room${extras.carpet === 1 ? "" : "s"}`,
      inclCents: carpetCents(extras.carpet),
    });
  }
  if (input.service !== "oven-cleaning" && extras.oven && extras.oven > 0) {
    extraLines.push({
      label: `Add-on: two-stage oven cleaning · ${extras.oven}`,
      inclCents: extras.oven * EXTRAS.oven.unitCents,
    });
  }
  if (input.service !== "window-cleaning" && extras.windows && extras.windows > 0) {
    extraLines.push({
      label: `Add-on: windows · ${extras.windows}`,
      inclCents: extras.windows * EXTRAS.windows.unitCents,
    });
  }
  if (extras.slidingDoor && extras.slidingDoor > 0) {
    extraLines.push({
      label: `Add-on: sliding glass doors · ${extras.slidingDoor}`,
      inclCents: extras.slidingDoor * EXTRAS.slidingDoor.unitCents,
    });
  }
  if (extras.windowSill && extras.windowSill > 0) {
    extraLines.push({
      label: `Add-on: window sills · ${extras.windowSill}`,
      inclCents: extras.windowSill * EXTRAS.windowSill.unitCents,
    });
  }
  if (extras.rangeTop && extras.rangeTop > 0) {
    extraLines.push({
      label: `Add-on: range top degreasing · ${extras.rangeTop}`,
      inclCents: extras.rangeTop * EXTRAS.rangeTop.unitCents,
    });
  }
  if (extras.fridgeSingle && extras.fridgeSingle > 0) {
    extraLines.push({
      label: `Add-on: single-door fridge · ${extras.fridgeSingle}`,
      inclCents: extras.fridgeSingle * EXTRAS.fridgeSingle.unitCents,
    });
  }
  if (extras.fridgeDouble && extras.fridgeDouble > 0) {
    extraLines.push({
      label: `Add-on: two-door fridge · ${extras.fridgeDouble}`,
      inclCents: extras.fridgeDouble * EXTRAS.fridgeDouble.unitCents,
    });
  }
  if (extras.showerScreen && extras.showerScreen > 0) {
    extraLines.push({
      label: `Add-on: shower screens · ${extras.showerScreen}`,
      inclCents: extras.showerScreen * EXTRAS.showerScreen.unitCents,
    });
  }

  const extrasCents = extraLines.reduce((sum, line) => sum + line.inclCents, 0);
  const allLines = [...lines, ...extraLines];
  const totalCents = allLines.reduce((sum, line) => sum + line.inclCents, 0);

  return { customQuote, customReason, lines: allLines, extrasCents, totalCents };
}

export const POLICIES = {
  fixedPrice:
    "Fixed price for the published checklist. Anything extra is quoted and agreed before work starts.",
  noFrequencyDiscount: "We do not publish a weekly or fortnightly frequency discount.",
  travel:
    "$0 travel loading across all published suburbs. No call-out or booking fee. Weekends and public holidays are charged at the published rate.",
  payment:
    "Get a free quote with no card needed. Pay upfront or after the clean via Card (Stripe), Klarna, Afterpay, Zip, or bank transfer. No refund if a job finishes early.",
  reclean:
    "Report issues within 24 hours with photos, via email or phone. We respond within 48 hours and re-clean those areas at no cost. If you are still unhappy after the re-clean, a full refund is paid via Stripe within 15 days. Regular house cleaning does not include a re-clean guarantee.",
  endOfLease: "Bond-clean guarantee subject to conditions. We never promise a guaranteed bond refund.",
  cancellations:
    "Free cancellation with more than 24 hours' notice. A 50% fee applies within 24 hours of start time. $0 if we cancel.",
} as const;
