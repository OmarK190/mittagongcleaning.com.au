"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AIRBNB,
  EXTRAS,
  HOURLY,
  PROPERTY_SIZES,
  estimatePrice,
  formatAudFromCents,
  formatAudPair,
  type EstimatorService,
  type PropertySizeKey,
} from "@/config/pricing";
import { SERVICES } from "@/config/services";

const SERVICE_OPTIONS: { value: EstimatorService; label: string }[] = SERVICES.map((s) => ({
  value: s.slug,
  label: s.label,
}));

export function PriceEstimator({ compact = false }: { compact?: boolean }) {
  const [service, setService] = useState<EstimatorService>("house-cleaning");
  const [propertySize, setPropertySize] = useState<PropertySizeKey | "larger">("2bed");
  const [agedCareHours, setAgedCareHours] = useState(2);
  const [windows, setWindows] = useState(4);
  const [upperStoreyWindows, setUpperStoreyWindows] = useState(0);
  const [airbnbBedrooms, setAirbnbBedrooms] = useState(1);
  const [airbnbUrgent, setAirbnbUrgent] = useState(false);
  const [carpetRooms, setCarpetRooms] = useState(2);
  const [ovens, setOvens] = useState(1);
  const [pressureSqm, setPressureSqm] = useState(30);
  const [pressureDriveway, setPressureDriveway] = useState(true);
  const [newBuildSqm, setNewBuildSqm] = useState(150);
  const [extraCarpet, setExtraCarpet] = useState(0);
  const [extraOven, setExtraOven] = useState(0);
  const [extraWindows, setExtraWindows] = useState(0);
  const [slidingDoor, setSlidingDoor] = useState(0);
  const [windowSill, setWindowSill] = useState(0);
  const [rangeTop, setRangeTop] = useState(0);
  const [fridgeSingle, setFridgeSingle] = useState(0);
  const [fridgeDouble, setFridgeDouble] = useState(0);
  const [showerScreen, setShowerScreen] = useState(0);
  const [showEx, setShowEx] = useState(false);

  const estimate = useMemo(
    () =>
      estimatePrice({
        service,
        propertySize,
        agedCareHours,
        windows,
        upperStoreyWindows,
        airbnbBedrooms,
        airbnbUrgent,
        carpetRooms,
        ovens,
        pressureSqm,
        pressureDriveway,
        newBuildSqm,
        extras: {
          carpet: extraCarpet,
          oven: extraOven,
          windows: extraWindows,
          slidingDoor,
          windowSill,
          rangeTop,
          fridgeSingle,
          fridgeDouble,
          showerScreen,
        },
      }),
    [
      service,
      propertySize,
      agedCareHours,
      windows,
      upperStoreyWindows,
      airbnbBedrooms,
      airbnbUrgent,
      carpetRooms,
      ovens,
      pressureSqm,
      pressureDriveway,
      newBuildSqm,
      extraCarpet,
      extraOven,
      extraWindows,
      slidingDoor,
      windowSill,
      rangeTop,
      fridgeSingle,
      fridgeDouble,
      showerScreen,
    ],
  );

  const quoteHref = `/get-a-quote?service=${encodeURIComponent(service)}`;
  const sizeServices = service === "house-cleaning" || service === "deep-cleaning" || service === "end-of-lease-cleaning";

  return (
    <div className="card overflow-hidden">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 p-5 sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-parade">Instant price estimator</p>
            <h2 className="mt-1 font-display text-3xl text-olive">See the published price before you enquire</h2>
            <p className="mt-2 text-sm text-muted">
              Figures are GST inclusive. Toggle ex-GST on the summary. Anything extra is quoted and agreed before we
              start.
            </p>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-[12.5px] font-semibold">Service</span>
            <select className="input" value={service} onChange={(e) => setService(e.target.value as EstimatorService)}>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          {sizeServices && (
            <label className="block">
              <span className="mb-1.5 block text-[12.5px] font-semibold">Property size</span>
              <select
                className="input"
                value={propertySize}
                onChange={(e) => setPropertySize(e.target.value as PropertySizeKey | "larger")}
              >
                {PROPERTY_SIZES.map((size) => (
                  <option key={size.key} value={size.key}>
                    {size.label}
                  </option>
                ))}
                <option value="larger">Larger than 4 bedrooms</option>
              </select>
            </label>
          )}

          {service === "aged-care-cleaning" && (
            <label className="block">
              <span className="mb-1.5 block text-[12.5px] font-semibold">
                Hours (minimum {HOURLY.minimumHours}, steps of {HOURLY.hourStep})
              </span>
              <input
                className="input"
                type="number"
                min={2}
                step={0.5}
                value={agedCareHours}
                onChange={(e) => setAgedCareHours(Number(e.target.value))}
              />
            </label>
          )}

          {service === "window-cleaning" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[12.5px] font-semibold">Windows</span>
                <input className="input" type="number" min={1} value={windows} onChange={(e) => setWindows(Number(e.target.value))} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[12.5px] font-semibold">Upper-storey outside</span>
                <input
                  className="input"
                  type="number"
                  min={0}
                  value={upperStoreyWindows}
                  onChange={(e) => setUpperStoreyWindows(Number(e.target.value))}
                />
              </label>
            </div>
          )}

          {service === "airbnb-cleaning" && (
            <div className="space-y-3">
              <label className="block">
                <span className="mb-1.5 block text-[12.5px] font-semibold">Bedrooms for linen swap</span>
                <input
                  className="input"
                  type="number"
                  min={0}
                  value={airbnbBedrooms}
                  onChange={(e) => setAirbnbBedrooms(Number(e.target.value))}
                />
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={airbnbUrgent} onChange={(e) => setAirbnbUrgent(e.target.checked)} />
                Urgent job outside 9 AM–9 PM or agreed time (+{formatAudFromCents(AIRBNB.urgentFeeCents)})
              </label>
            </div>
          )}

          {service === "carpet-steam-cleaning" && (
            <label className="block">
              <span className="mb-1.5 block text-[12.5px] font-semibold">Carpet rooms</span>
              <input className="input" type="number" min={1} max={12} value={carpetRooms} onChange={(e) => setCarpetRooms(Number(e.target.value))} />
            </label>
          )}

          {service === "oven-cleaning" && (
            <label className="block">
              <span className="mb-1.5 block text-[12.5px] font-semibold">Ovens</span>
              <input className="input" type="number" min={1} value={ovens} onChange={(e) => setOvens(Number(e.target.value))} />
            </label>
          )}

          {service === "pressure-washing" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[12.5px] font-semibold">Area m²</span>
                <input className="input" type="number" min={1} value={pressureSqm} onChange={(e) => setPressureSqm(Number(e.target.value))} />
              </label>
              <label className="flex items-center gap-2 pt-7 text-sm">
                <input type="checkbox" checked={pressureDriveway} onChange={(e) => setPressureDriveway(e.target.checked)} />
                Driveway ($150 minimum)
              </label>
            </div>
          )}

          {service === "new-build-cleaning" && (
            <label className="block">
              <span className="mb-1.5 block text-[12.5px] font-semibold">Covered building area m²</span>
              <input className="input" type="number" min={1} value={newBuildSqm} onChange={(e) => setNewBuildSqm(Number(e.target.value))} />
            </label>
          )}

          {!compact && (
            <details className="rounded-xl border border-line p-4">
              <summary className="cursor-pointer font-semibold">Add extras</summary>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {service !== "carpet-steam-cleaning" && (
                  <NumberField label="Carpet rooms" value={extraCarpet} onChange={setExtraCarpet} />
                )}
                {service !== "oven-cleaning" && <NumberField label="Ovens" value={extraOven} onChange={setExtraOven} />}
                {service !== "window-cleaning" && (
                  <NumberField label="Windows (add-on)" value={extraWindows} onChange={setExtraWindows} />
                )}
                <NumberField label="Sliding doors" value={slidingDoor} onChange={setSlidingDoor} />
                <NumberField label="Window sills" value={windowSill} onChange={setWindowSill} />
                <NumberField label="Range tops" value={rangeTop} onChange={setRangeTop} />
                <NumberField label="Single-door fridges" value={fridgeSingle} onChange={setFridgeSingle} />
                <NumberField label="Two-door fridges" value={fridgeDouble} onChange={setFridgeDouble} />
                <NumberField label="Shower screens" value={showerScreen} onChange={setShowerScreen} />
              </div>
              <p className="mt-3 text-xs text-muted">
                Carpet 1–3 rooms {formatAudFromCents(EXTRAS.carpet.perRoomSmallCents)}/room ({formatAudFromCents(EXTRAS.carpet.minimumCents)}{" "}
                min); 4+ rooms {formatAudFromCents(EXTRAS.carpet.perRoomLargeCents)}/room.
              </p>
            </details>
          )}
        </div>

        <aside className="bg-olive p-5 text-cream sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-gold">Your estimate</p>
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" checked={showEx} onChange={(e) => setShowEx(e.target.checked)} />
              Show ex GST
            </label>
          </div>
          {estimate.customQuote ? (
            <p className="mt-6 font-display text-3xl">Custom quote</p>
          ) : (
            <p className="mt-6 font-display text-5xl">{formatAudFromCents(estimate.totalCents)}</p>
          )}
          <p className="mt-1 text-sm text-sand">
            {estimate.customQuote
              ? estimate.customReason
              : showEx
                ? `${formatAudPair(estimate.totalCents).ex} ex GST · GST inclusive figure is what you pay`
                : "Incl. GST · the figure you pay"}
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {estimate.lines.map((line) => {
              const pair = formatAudPair(line.inclCents);
              return (
                <li key={line.label} className="flex justify-between gap-3 border-b border-olive-mid pb-2">
                  <span>
                    {line.label}
                    {line.note && <span className="mt-1 block text-xs text-sand">{line.note}</span>}
                  </span>
                  <span className="shrink-0 font-semibold">{showEx ? pair.ex : pair.incl}</span>
                </li>
              );
            })}
          </ul>
          <Link href={quoteHref} className="btn btn-primary mt-8 w-full">
            Request this quote
          </Link>
          <p className="mt-3 text-xs text-sand">
            Estimate uses published prices. We confirm the final quote once we verify size and condition.
          </p>
        </aside>
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold">{label}</span>
      <input className="input" type="number" min={0} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}
