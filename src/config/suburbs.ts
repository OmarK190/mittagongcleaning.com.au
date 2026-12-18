export type Suburb = {
  slug: string;
  name: string;
  postcode: string;
  lga: string;
  nearby: string[];
  propertyTypes: string[];
  headline: string;
  intro: string;
  local: string;
  parking: string;
  servicesAngle: string;
  faqs: { question: string; answer: string }[];
};

export const SUBURBS: Suburb[] = [
  {
    slug: "mittagong",
    name: "Mittagong",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["renwick", "welby", "braemar", "bowral", "willow-vale", "balaclava"],
    propertyTypes: ["heritage cottages", "Main Street town homes", "gateway estates", "shop-top residences"],
    headline: "House, end of lease and deep cleaning at the Southern Highlands gateway",
    intro:
      "Mittagong is the Hume Highway gateway to the Southern Highlands: sandstone and weatherboard cottages on the older streets, town homes behind Main Street and the railway, and newer gateway estates as you leave toward Renwick and Braemar. It is a working town as much as a weekend stop, so the housing mix is broader than Bowral’s garden estates.",
    local:
      "A regular clean on a Main Street town home is usually kitchens, bathrooms and floors in a compact footprint. Heritage cottages around Lake Alexandra and the older grid still have picture rails, original timber and mixed old/new kitchens — deep cleans spend time on that junction. End of lease jobs here are often agent-driven rentals rather than prestige vacates. There is $0 travel loading in 2575.",
    parking:
      "Main Street and the Old Hume Highway are time-restricted near shops and the station. Side streets fill at school peak. We confirm access and parking with you the day before so the cleaner is not circling during paid time.",
    servicesAngle:
      "Cottages and town homes book regular house cleaning and end of lease. Gateway estates more often add windows, carpets and pressure washing of drives. Airbnb turnovers sit on the cottages closest to the Hume rather than on every street.",
    faqs: [
      {
        question: "Do you clean heritage cottages in Mittagong?",
        answer:
          "Yes. Heritage cottages, Main Street town homes and gateway estates are all in the Mittagong service area. Picture rails, original skirting and mixed kitchens sit in the published checklist — oven interiors and carpet steam stay optional extras.",
      },
      {
        question: "How much is a 2-bedroom house clean in Mittagong?",
        answer:
          "Regular house cleaning for 2 bedrooms starts at $360.00 incl. GST. End of lease and deep cleaning for the same size start at $480.00 incl. GST. Extras such as oven interiors and carpet steam are added at the published rates.",
      },
    ],
  },
  {
    slug: "bowral",
    name: "Bowral",
    postcode: "2576",
    lga: "Wingecarribee Shire",
    nearby: ["burradoo", "mittagong", "moss-vale", "renwick", "berrima"],
    propertyTypes: ["Federation villas", "garden estates", "Bong Bong townhouses", "CBD apartments"],
    headline: "Detailed cleaning for Bowral’s Federation homes and garden estates",
    intro:
      "Bowral is the Southern Highlands’ best-known town: Bong Bong Street, grand Federation and inter-war villas, and large garden estates toward Burradoo. Housing is not one thing — compact apartments and townhouses sit near the centre, while the tree-lined streets hold the high-ceilinged homes people picture when they say Bowral.",
    local:
      "A 3- or 4-bedroom villa here is a different job from a Mittagong town home. More rooms, more timber, more hallway, and often more glass onto gardens. Regular house cleaning is still the published size price — $450 for 3 bedrooms, $600 for 4 bedrooms incl. GST — not an invented prestige surcharge. Deep cleans and window extras are the usual add-ons because the sills and sashes are larger. We do not invent a travel loading for 2576.",
    parking:
      "Bong Bong Street is short-stay. Residential streets are quieter; we avoid blocking neighbours’ drives on the narrower garden-estate roads.",
    servicesAngle:
      "Deep cleaning, window cleaning and regular fortnightly visits for households who want the same cleaner. End of lease appears on townhouses and rentals closer to the centre more than on the largest estates.",
    faqs: [
      {
        question: "Do larger Bowral villas cost more than the size table?",
        answer:
          "The published size price is the starting price for the checklist. Homes larger than 4 bedrooms are quoted. Extra windows, ovens and carpets are added at the published extra rates after we agree them.",
      },
      {
        question: "Is Bowral 2576 covered with $0 travel loading?",
        answer:
          "Yes. Bowral and Burradoo 2576 are published suburbs with $0 travel loading, no call-out fee and no booking fee.",
      },
    ],
  },
  {
    slug: "burradoo",
    name: "Burradoo",
    postcode: "2576",
    lga: "Wingecarribee Shire",
    nearby: ["bowral", "moss-vale", "mittagong", "berrima"],
    propertyTypes: ["grand Federation homes", "large garden estates", "acreage-edge houses", "quiet residential streets"],
    headline: "Garden-estate cleaning between Bowral and Moss Vale",
    intro:
      "Burradoo sits between Bowral and Moss Vale as one of the Highlands’ prestige residential pockets: wide streets, Federation and later grand homes, and gardens that are a feature of the suburb rather than an afterthought. It is not a high-rise or shop-strip suburb.",
    local:
      "4-bedroom homes and larger are common enough that the $600 regular / $800 deep or vacate prices are the ones we quote most. Larger than 4 bedrooms is a custom quote once we see size and condition. Gardens are not part of a house clean; outdoor pressure washing is a separate $5/m² service. Original joinery and long hallways are why deep cleans get booked here more than a slightly longer regular visit.",
    parking: "Quiet streets, usually easy. Long drives are common — we use them when you say we may.",
    servicesAngle:
      "Regular and deep cleaning on larger homes; window and carpet extras; pressure washing of long drives after a wet Highlands winter.",
    faqs: [
      {
        question: "What if our Burradoo home is larger than 4 bedrooms?",
        answer:
          "Homes larger than 4 bedrooms are a custom quote after we confirm size and condition. The published 4-bedroom prices are the starting point, not a cap we invent extras on top of without agreement.",
      },
    ],
  },
  {
    slug: "moss-vale",
    name: "Moss Vale",
    postcode: "2577",
    lga: "Wingecarribee Shire",
    nearby: ["burradoo", "berrima", "sutton-forest", "exeter", "bowral"],
    propertyTypes: ["country family homes", "Argyle Street rentals", "post-war bungalows", "infill townhouses"],
    headline: "Family-home and rental cleaning in the Highlands’ working town",
    intro:
      "Moss Vale is the Southern Highlands’ working centre: Argyle Street shops, the railway, and a spread of country family homes, post-war bungalows and rental stock that is more everyday than Bowral’s garden estates. Weekends still bring visitors, but most bookings here are households and tenants rather than short-stay cottages.",
    local:
      "3- and 4-bedroom family homes are the typical booking. Regular cleaning at $450 / $600 incl. GST covers kitchens, bathrooms, floors and dusting — not the oven interior, not the carpets steamed. End of lease is more common here than in Burradoo because rental turnover on and behind Argyle Street is real. Agents still issue a full vacant checklist; carpets and ovens are extras if the outgoing inspection lists them.",
    parking: "Argyle Street is busy at school and shop peak. Most homes have drives; we use the street unless you provide one.",
    servicesAngle:
      "Regular house cleaning, end of lease for rentals, carpet steam at vacate, and pressure washing of country drives.",
    faqs: [
      {
        question: "Do you do end of lease cleaning in Moss Vale?",
        answer:
          "Yes. End of lease is priced by property size — from $300 for a studio to $800 for 4 bedrooms incl. GST. Bond-clean guarantee is subject to conditions; we do not promise the bond back.",
      },
      {
        question: "Can you clean while we are at work?",
        answer:
          "Yes. Most regular customers are out. After the first visit you can leave a key, lockbox or smart-lock PIN shared only with the assigned cleaner.",
      },
    ],
  },
  {
    slug: "berrima",
    name: "Berrima",
    postcode: "2577",
    lga: "Wingecarribee Shire",
    nearby: ["new-berrima", "moss-vale", "sutton-forest", "bowral"],
    propertyTypes: ["historic sandstone cottages", "village shop-top homes", "weekend short-stay houses", "lane-way residences"],
    headline: "Historic village cottages and weekend short-stay turnovers",
    intro:
      "Berrima is a sandstone village on the Old Hume Highway: the gaol, the surveyor general inn, and a grid of heritage cottages that read as a living museum more than a commuter suburb. Many houses are weekend and short-stay listings as well as permanent homes, which changes how often we return.",
    local:
      "Jobs are often 2-bedroom cottages — $360 regular, $480 deep or vacate, incl. GST. Original bathrooms, smaller kitchens and sandstone dust are the village-specific wrinkle; the published checklist still applies, and heavy scale or oven interiors stay extras. Airbnb turnovers are more common here than in Moss Vale proper. We need at least 24 hours’ notice and quote ongoing hosts by monthly volume.",
    parking:
      "The village fills on weekends. We confirm a park off the Old Hume Highway frontage so the cleaner is not using guest spaces during a turnover.",
    servicesAngle:
      "Airbnb / short-stay turnovers, cottage deep cleans, window tracks on original sashes, and end of lease on the handful of rentals.",
    faqs: [
      {
        question: "Do you turn over Airbnb cottages in Berrima?",
        answer:
          "Yes. Short-stay turnover cleaning starts from $121 and is quoted by monthly volume. Linen cleaned and swapped is $30 per bedroom. We need at least 24 hours’ notice.",
      },
    ],
  },
  {
    slug: "new-berrima",
    name: "New Berrima",
    postcode: "2577",
    lga: "Wingecarribee Shire",
    nearby: ["berrima", "moss-vale", "sutton-forest"],
    propertyTypes: ["modest family homes", "workers’ cottages", "industrial-village houses"],
    headline: "Straightforward house cleaning in the industrial village next to Berrima",
    intro:
      "New Berrima is the industrial village across from historic Berrima — a different housing stock, a different street pattern, and far fewer weekend listings. Homes are mostly modest family houses and workers’ cottages rather than sandstone tourist cottages.",
    local:
      "Studio, 1- and 2-bedroom published prices get used more here than in Burradoo. Regular house cleaning and end of lease are the typical bookings. We do not apply a Berrima village surcharge; New Berrima 2577 has the same $0 travel loading as every other published suburb.",
    parking: "Quiet residential streets. Industry traffic is on the through roads, not usually at the house.",
    servicesAngle: "Regular house cleaning and vacates. Pressure washing of concrete drives after winter.",
    faqs: [
      {
        question: "Is New Berrima a different price from Berrima?",
        answer:
          "No. Both are published 2577 suburbs with the same size prices and $0 travel loading. The housing is different, so the extras you add (windows, carpets, ovens) may differ — not the starting table.",
      },
    ],
  },
  {
    slug: "renwick",
    name: "Renwick",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["mittagong", "welby", "braemar", "bowral"],
    propertyTypes: ["master-planned new homes", "modern family houses", "developer lots", "two-storey builds"],
    headline: "Cleaning for Renwick’s modern master-planned homes",
    intro:
      "Renwick is the master-planned neighbourhood on Mittagong’s edge: new streets, two-storey family homes, and builder handovers that still look like a display village in places. It is the opposite housing type from Berrima’s sandstone cottages, and the cleaning jobs follow that.",
    local:
      "3- and 4-bedroom new homes are the typical booking. Hard floors, large glass and builder-clean residue are more common than picture rails. Regular house cleaning uses the published size prices. Developer and builder handovers use new-build cleaning at $5/m² of covered area, which includes windows and front, back and side pressure washing — not the standalone driveway minimum.",
    parking: "New streets are usually easy. We confirm driveway use on display-home and just-settled lots.",
    servicesAngle:
      "Regular family-home cleaning, new-build cleaning for developers, window cleaning on large glass, and pressure washing of fresh concrete.",
    faqs: [
      {
        question: "Do you do new-build cleans in Renwick?",
        answer:
          "Yes. New-build cleaning for developers is $5 per m² of covered area incl. GST, including window cleaning and pressure washing at the front, back and sides.",
      },
      {
        question: "Is Renwick included with Mittagong’s $0 travel loading?",
        answer: "Yes. Renwick 2575 is a published suburb with $0 travel loading, no call-out and no booking fee.",
      },
    ],
  },
  {
    slug: "welby",
    name: "Welby",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["mittagong", "renwick", "braemar", "willow-vale"],
    propertyTypes: ["country family homes", "rental houses", "larger blocks", "Hume-edge dwellings"],
    headline: "Country family homes and rentals on Mittagong’s western edge",
    intro:
      "Welby sits immediately west of Mittagong: larger blocks than the Main Street grid, country family homes, and a rental mix that is more everyday than Bowral. The Hume is close, but the streets themselves are residential rather than highway commercial.",
    local:
      "2- and 3-bedroom houses are the typical job — $360 / $450 regular, $480 / $600 deep or vacate, incl. GST. End of lease shows up on the rental stock. Mud and country-drive dust after rain is a real access note, not a price change; outdoor pressure washing is a separate $5/m² service if you want the drive done.",
    parking: "Most homes have drives. After wet weather we confirm a firm park so we are not chewing a lawn.",
    servicesAngle: "Regular house cleaning, end of lease, and pressure washing of country drives.",
    faqs: [
      {
        question: "Do you clean rental houses in Welby?",
        answer:
          "Yes. Regular house cleaning and end of lease both apply at the published size prices. Carpets and ovens are added only when you or the agent require them.",
      },
    ],
  },
  {
    slug: "braemar",
    name: "Braemar",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["mittagong", "welby", "willow-vale", "aylmerton"],
    propertyTypes: ["country family homes", "industrial-edge houses", "Hume Highway dwellings", "rental stock"],
    headline: "Family-home cleaning between Mittagong and the Hume",
    intro:
      "Braemar is the mixed industrial-and-residential pocket on Mittagong’s Hume Highway side. Houses sit behind the highway businesses: country family homes, rentals, and a few larger blocks rather than Federation garden estates.",
    local:
      "Bookings look like Welby more than Burradoo — 2- and 3-bedroom published prices, regular cleans and vacates. Highway noise is not a pricing factor. We still confirm the street is Braemar 2575 so we are not quoting a Mittagong town-home access note for a highway-edge lot.",
    parking: "Highway frontage is not a place to leave a van. We use the residential streets behind the Hume.",
    servicesAngle: "Regular house cleaning, end of lease, pressure washing.",
    faqs: [
      {
        question: "Is Braemar in your travel-free area?",
        answer:
          "Yes. Braemar 2575 is a published suburb with $0 travel loading, no call-out fee and no booking fee, including weekends.",
      },
    ],
  },
  {
    slug: "willow-vale",
    name: "Willow Vale",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["braemar", "colo-vale", "hill-top", "mittagong"],
    propertyTypes: ["semi-rural houses", "acreage dwellings", "bush-edge homes", "larger blocks"],
    headline: "Semi-rural and acreage cleaning north of Mittagong",
    intro:
      "Willow Vale is semi-rural: larger blocks, bush-edge houses, and acreage that sits between Braemar and Colo Vale. It is not a village high street. Access, unsealed drives and more outdoor hard surface are the local facts, not a reason to invent a travel loading.",
    local:
      "Homes are often 3- and 4-bedroom on larger footprints. Regular house cleaning is still the interior checklist at the published size price. Acreage gardens, paddocks and sheds are not included. Pressure washing of long drives is $5/m² with a $150 driveway minimum. We confirm gate codes and dogs before the visit.",
    parking: "Unsealed drives after rain need a confirmed firm park. We do not drive on lawns or paddocks.",
    servicesAngle: "Regular and deep house cleaning, window cleaning, driveway pressure washing.",
    faqs: [
      {
        question: "Do you charge extra for acreage in Willow Vale?",
        answer:
          "No travel loading. The house-clean price is still by bedroom count. Outdoor areas, sheds and long drives are quoted separately at the published pressure-washing rate if you want them done.",
      },
    ],
  },
  {
    slug: "colo-vale",
    name: "Colo Vale",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["willow-vale", "hill-top", "yerrinbool", "aylmerton"],
    propertyTypes: ["village houses", "semi-rural blocks", "family homes", "bush-edge dwellings"],
    headline: "Village and semi-rural cleaning on the Picton Road ridge",
    intro:
      "Colo Vale is a small ridge village between Mittagong and the northern Highlands: a general store, a school, and a spread of family homes and semi-rural blocks rather than a tourist strip. Trains and the old railway alignment still shape how the village sits.",
    local:
      "3-bedroom family homes are the typical booking at $450 regular / $600 deep or vacate incl. GST. Bush-edge houses collect more dust and pollen after wind; that sits in a regular or deep clean, not a surcharge. End of lease happens on the rental stock. We confirm which street is Colo Vale 2575 versus Hill Top, because the ridge villages run into each other.",
    parking: "Village streets are easy except at school drop-off. Acreage lots need a gate and drive note.",
    servicesAngle: "Regular house cleaning, deep cleans after a dry windy spell, end of lease.",
    faqs: [
      {
        question: "Do you cover Colo Vale with $0 travel loading?",
        answer: "Yes. Colo Vale, Hill Top, Willow Vale, Yerrinbool and Aylmerton are all published 2575 suburbs with $0 travel loading.",
      },
    ],
  },
  {
    slug: "hill-top",
    name: "Hill Top",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["colo-vale", "yerrinbool", "willow-vale", "balaclava"],
    propertyTypes: ["ridge village homes", "semi-rural houses", "family rentals", "bush-edge blocks"],
    headline: "Ridge-village cleaning between Colo Vale and Yerrinbool",
    intro:
      "Hill Top sits on the same northern ridge as Colo Vale: a small village, bush on the edges, and family homes that are more semi-rural than Southern Highlands garden-estate. It is a different climate pocket — windier, more bush interface — which shows in dust and in how we confirm access on fire-risk days.",
    local:
      "Jobs are typically 2- and 3-bedroom houses. Regular cleaning uses the published size prices. We do not promise attendance on days when fire authorities close access; we reschedule at $0 when we cancel. Pressure washing of drives that have taken leaf litter over autumn is a common extra, quoted at $5/m².",
    parking: "Village streets are fine. Bush-edge lots need a turning note; we do not reverse into uncleared bush.",
    servicesAngle: "Regular house cleaning, deep cleans, driveway pressure washing.",
    faqs: [
      {
        question: "What if access is closed on a high-fire day?",
        answer:
          "If we cannot reach the property safely, we cancel at $0 and reschedule. Your cancellation fee only applies if you cancel within 24 hours of the booked start time.",
      },
    ],
  },
  {
    slug: "yerrinbool",
    name: "Yerrinbool",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["hill-top", "colo-vale", "aylmerton"],
    propertyTypes: ["Hume-edge houses", "semi-rural blocks", "village homes", "bush-interface dwellings"],
    headline: "Semi-rural cleaning on the Hume at the northern Highlands edge",
    intro:
      "Yerrinbool is the northernmost village on this list, hard against the Hume Highway as you leave the Highlands toward Sydney. Housing is village homes and semi-rural blocks, with bush interface and highway-edge lots rather than Federation streetscapes.",
    local:
      "Published size prices still apply — no Hume loading. 2- and 3-bedroom homes are typical. Highway-edge glass picks up film; window cleaning as an add-on is $25 per window. We confirm the address is Yerrinbool 2575 so the cleaner is not aiming at Aylmerton by mistake.",
    parking: "Highway frontage is not a park. We use the village streets and confirmed drives.",
    servicesAngle: "Regular house cleaning, windows, pressure washing.",
    faqs: [
      {
        question: "Is Yerrinbool too far for $0 travel loading?",
        answer:
          "No. Yerrinbool 2575 is a published suburb. There is no travel loading, no call-out and no booking fee.",
      },
    ],
  },
  {
    slug: "aylmerton",
    name: "Aylmerton",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["yerrinbool", "braemar", "mittagong", "colo-vale"],
    propertyTypes: ["acreage houses", "semi-rural dwellings", "Hume-adjacent lots"],
    headline: "Acreage and semi-rural cleaning between the Hume and Mittagong",
    intro:
      "Aylmerton is a small semi-rural locality between the Hume Highway, Braemar and Yerrinbool. There is no village high street. Houses sit on larger lots, and the job is almost always a house interior plus optional drive — not a cottage-strip turnover.",
    local:
      "3- and 4-bedroom acreage homes are common. Regular house cleaning is the interior checklist. Gate codes, dogs and unsealed drives are confirmed the day before. Larger than 4 bedrooms is a custom quote. Outdoor areas are not in the house-clean price.",
    parking: "Long or unsealed drives need a firm park after rain. We do not cross paddocks.",
    servicesAngle: "Regular and deep house cleaning; driveway pressure washing.",
    faqs: [
      {
        question: "Do you clean acreage homes in Aylmerton?",
        answer:
          "Yes. The house is priced by bedroom count. Sheds, stables and paddocks are not included. Driveways can be pressure washed at $5/m² with a $150 minimum.",
      },
    ],
  },
  {
    slug: "balaclava",
    name: "Balaclava",
    postcode: "2575",
    lga: "Wingecarribee Shire",
    nearby: ["mittagong", "welby", "hill-top"],
    propertyTypes: ["small semi-rural pocket", "bush-edge houses", "Mittagong-fringe homes"],
    headline: "A small semi-rural pocket on Mittagong’s fringe",
    intro:
      "Balaclava is a small 2575 locality on Mittagong’s fringe rather than a town in its own right. Housing is bush-edge and semi-rural, with a short hop to Mittagong’s shops. We keep a dedicated page so searchers who live here are not told to pick a different suburb.",
    local:
      "Jobs look like Welby and the Mittagong fringe: 2- and 3-bedroom interiors at the published prices. We confirm the street is Balaclava so the access note matches a fringe lot rather than a Main Street town home.",
    parking: "Quiet. Fringe lots may need a drive or gate note.",
    servicesAngle: "Regular house cleaning and deep cleans. Same $0 travel loading as Mittagong.",
    faqs: [
      {
        question: "Is Balaclava covered or do I have to book as Mittagong?",
        answer:
          "Balaclava 2575 is a published suburb with its own page and $0 travel loading. You can still write Mittagong on the form if that is how your mail is addressed — we will confirm the street.",
      },
    ],
  },
  {
    slug: "sutton-forest",
    name: "Sutton Forest",
    postcode: "2577",
    lga: "Wingecarribee Shire",
    nearby: ["moss-vale", "exeter", "bundanoon", "berrima"],
    propertyTypes: ["historic homesteads", "acreage estates", "Hume-adjacent rural houses", "country cottages"],
    headline: "Historic homestead and acreage cleaning south of Moss Vale",
    intro:
      "Sutton Forest is rural Highlands country on the Hume: historic homesteads, acreage, and country cottages rather than a suburban grid. It sits between Moss Vale, Berrima and Exeter, and the houses are often larger and older than a Renwick master-planned lot.",
    local:
      "Many homes are larger than 4 bedrooms or have homestead-scale rooms — those are custom quotes after we confirm size and condition. Where the published 3- and 4-bedroom prices fit, they are the starting point, not a prestige loading. Original timber, more hallway and more glass onto gardens are why deep cleans and window extras get booked. Gardens and farm buildings are out of scope unless separately quoted.",
    parking: "Long drives and cattle grids need a confirmed approach. We do not enter paddocks.",
    servicesAngle: "Deep cleaning, windows, regular house cleaning on cottages, custom quotes on homesteads.",
    faqs: [
      {
        question: "Can you clean a homestead larger than 4 bedrooms?",
        answer:
          "Yes, as a custom quote once we verify size and condition. We do not invent a per-room prestige rate. The published 4-bedroom prices are the reference, then we quote the extra scope in writing before work starts.",
      },
    ],
  },
  {
    slug: "exeter",
    name: "Exeter",
    postcode: "2577",
    lga: "Wingecarribee Shire",
    nearby: ["sutton-forest", "bundanoon", "moss-vale", "burrawang"],
    propertyTypes: ["historic village cottages", "railway-side homes", "weekend short-stay houses", "country gardens"],
    headline: "Village cottages and weekend turnovers on the Bundanoon line",
    intro:
      "Exeter is a small historic village on the railway between Moss Vale and Bundanoon: weatherboard cottages, gardens, and a weekend population that is larger than the weekday one. It shares the short-stay pattern of Berrima and Bundanoon more than Moss Vale’s rental market.",
    local:
      "2-bedroom cottages are common — $360 regular, $480 deep or vacate. Airbnb turnovers from $121, quoted by monthly volume, with linen at $30 per bedroom. The village is quiet on weekdays and busy when the train and weekend visitors arrive; we schedule turnovers with at least 24 hours’ notice so we are not arriving as guests check in.",
    parking: "Village lanes are narrow. We confirm a park that does not block a neighbour’s gate.",
    servicesAngle: "Airbnb turnovers, cottage deep cleans, window tracks, regular cleans for permanent residents.",
    faqs: [
      {
        question: "Do you do weekend Airbnb turnovers in Exeter?",
        answer:
          "Yes, with at least 24 hours’ notice. Jobs outside 9:00 AM–9:00 PM or the agreed time attract a $50 urgent fee. Linen cleaned and swapped is $30 per bedroom.",
      },
    ],
  },
  {
    slug: "bundanoon",
    name: "Bundanoon",
    postcode: "2578",
    lga: "Wingecarribee Shire",
    nearby: ["exeter", "sutton-forest", "moss-vale"],
    propertyTypes: ["village cottages", "Morton National Park-edge houses", "weekend short-stay homes", "family houses"],
    headline: "Village and short-stay cleaning at the Morton National Park gateway",
    intro:
      "Bundanoon is the southern village on this list and the gateway to Morton National Park: a high-street village, weatherboard cottages, and a strong weekend and short-stay market. Permanent family homes sit on the same streets as listings that turn over every few days.",
    local:
      "Hosts book turnovers from $121, quoted by monthly volume. Permanent residents book regular house cleaning at the published size prices. Park-edge houses collect more leaf litter on outdoor surfaces — that is pressure washing at $5/m² if you want it, not an automatic add-on. Bundanoon is 2578; it still has $0 travel loading.",
    parking: "Church Street fills on event weekends. We confirm a park off the high street for cottage jobs.",
    servicesAngle: "Airbnb / short-stay turnovers, regular house cleaning, deep cleans, windows.",
    faqs: [
      {
        question: "Is Bundanoon 2578 included?",
        answer:
          "Yes. Bundanoon is a published suburb with $0 travel loading. It is the only 2578 locality on this list; Exeter and Sutton Forest next door are 2577.",
      },
      {
        question: "Can you turn a Bundanoon listing over between guests?",
        answer:
          "From $121 for a one-off turnover, quoted by monthly volume for ongoing hosts. Minimum 24 hours’ notice. Linen is $30 per bedroom when booked.",
      },
    ],
  },
  {
    slug: "robertson",
    name: "Robertson",
    postcode: "2577",
    lga: "Wingecarribee Shire",
    nearby: ["burrawang", "moss-vale", "exeter", "bundanoon"],
    propertyTypes: ["village cottages", "dairy-country houses", "misty-highland homes", "weekend short-stay listings"],
    headline: "Misty-highland cottages and weekend stays above the Illawarra escarpment",
    intro:
      "Robertson sits high on the escarpment: dairy country, frequent mist, the pie shop, and a village of cottages and country houses that weather differently from Bowral’s garden estates. Moisture, moss on outdoor paving and weekend visitors are the local facts.",
    local:
      "Cottages book as 2-beds more often than 4-bed villas. Deep cleans after a damp winter spend time on bathrooms and window tracks. Outdoor moss on paths is pressure washing, quoted at $5/m² — we do not treat it as part of a house clean. Short-stay listings are common; turnovers need 24 hours’ notice.",
    parking: "The Illawarra Highway through the village is not a long park. We use side streets and confirmed drives.",
    servicesAngle: "Regular and deep house cleaning, Airbnb turnovers, window tracks, path pressure washing.",
    faqs: [
      {
        question: "Do you clean short-stay cottages in Robertson?",
        answer:
          "Yes. Airbnb / short-stay turnover cleaning starts from $121 incl. GST and is quoted by monthly volume. Linen is $30 per bedroom. Minimum 24 hours’ notice.",
      },
    ],
  },
  {
    slug: "burrawang",
    name: "Burrawang",
    postcode: "2577",
    lga: "Wingecarribee Shire",
    nearby: ["robertson", "moss-vale", "exeter", "bundanoon"],
    propertyTypes: ["tiny historic village cottages", "weekend houses", "country lanes", "short-stay listings"],
    headline: "Tiny historic village cottages and weekend turnovers",
    intro:
      "Burrawang is one of the smallest published villages: a handful of streets, a historic general store, and cottages that are as often weekend houses as permanent homes. It sits between Robertson and Moss Vale and shares Robertson’s mist and Exeter’s short-stay pattern.",
    local:
      "Almost every job is a cottage-scale interior. Studio and 2-bedroom published prices are the ones that land. Weekend turnovers are the distinctive booking — from $121, 24 hours’ notice, linen $30 per bedroom. We do not invent a village-premium rate. Narrow lanes mean we confirm a park that does not block the only through street.",
    parking: "Very limited. We confirm a park before the visit, especially on event weekends.",
    servicesAngle: "Airbnb turnovers, cottage deep cleans, regular cleans for the permanent handful of residents.",
    faqs: [
      {
        question: "Is Burrawang too small to be on the list?",
        answer:
          "No. Burrawang 2577 is a published suburb with $0 travel loading. If you are on a country lane between Burrawang and Robertson, tell us the street and we will confirm which page — and which access note — applies.",
      },
    ],
  },
];

export const SUBURB_BY_SLUG: Record<string, Suburb> = Object.fromEntries(
  SUBURBS.map((suburb) => [suburb.slug, suburb]),
);

export function getSuburb(slug: string): Suburb | undefined {
  return SUBURB_BY_SLUG[slug];
}

export function suburbByName(name: string): Suburb | undefined {
  const needle = name.trim().toLowerCase();
  return SUBURBS.find((suburb) => suburb.name.toLowerCase() === needle || suburb.slug === needle);
}

export function nearbySuburbs(suburb: Suburb): Suburb[] {
  return suburb.nearby
    .map((slug) => SUBURB_BY_SLUG[slug])
    .filter((item): item is Suburb => Boolean(item));
}
