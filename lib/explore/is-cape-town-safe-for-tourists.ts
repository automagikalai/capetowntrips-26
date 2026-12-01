import type { Article } from "../articles";

const FCDO = {
  type: "source" as const,
  label: "UK FCDO: South Africa safety and security",
  href: "https://www.gov.uk/foreign-travel-advice/south-africa/safety-and-security",
  checked: "30 November 2026",
};

export const safety: Article = {
  slug: "is-cape-town-safe-for-tourists",
  author: "glen",
  topNotice: true,
  title: "Is Cape Town Safe for Tourists? Official Advice and Practical Tips",
  seoTitle: "Is Cape Town Safe for Tourists? | Cape Town Trips",
  metaDescription:
    "Is Cape Town safe for tourists? What official travel advice says, practical ways to minimise risk, and links to follow for the latest guidance.",
  excerpt:
    "What official travel advice says about staying safe in Cape Town, practical ways to minimise risk, and links so you can read the latest guidance yourself.",
  category: "Travel advice",
  published: "2026-11-28",
  updated: "2026-11-30",
  intro:
    "Cape Town is a popular destination, and a few well-informed habits could help you enjoy it with confidence. Official travel advice describes a high crime rate across South Africa and also notes that security personnel are usually present in the main tourist areas. This guide summarises that advice, suggests ways to minimise risk and links to the sources so you can follow the latest guidance yourself.",
  keyPoints: [
    "Official advice describes a high crime rate, and notes security personnel in the main tourist areas",
    "Common suggestions: keep valuables out of sight, avoid walking after dark and use licensed or app-booked transport",
    "Hiking, beaches and townships each have specific suggestions from official sources",
    "Links to the official advice are listed so you can check the latest guidance",
  ],
  sections: [
    {
      id: "the-picture",
      heading: "The big picture",
      blocks: [
        { type: "p", text: "The UK Foreign, Commonwealth & Development Office (FCDO) describes a high crime rate in South Africa, including violent muggings, snatching of valuables, carjacking and ‘smash and grab’ attacks on vehicles. It adds that violent crime can take place anywhere, including in tourist destinations and transport hubs, and that the threat is higher in the dark." },
        { type: "p", text: "The same advice notes that security personnel are usually present in the main tourist areas and can help visitors, although policing is limited. The US State Department and the Government of Canada also encourage increased or high caution." },
        { type: "p", text: "None of this has to be a reason to stay away. It could be a reason to plan. The sections below follow the official suggestions, with a few local ideas marked as ours." },
        FCDO,
      ],
    },
    {
      id: "minimise-risk",
      heading: "What visitors report, and how to minimise the risk",
      blocks: [
        { type: "h3", text: "Valuables and belongings" },
        { type: "p", text: "The FCDO suggests not displaying valuables, considering whether expensive-looking jewellery is needed, staying alert to people who approach you, and keeping in mind that resisting a robbery can bring a violent response." },
        { type: "h3", text: "After dark" },
        { type: "p", text: "The FCDO suggests not walking around after dark, travelling with others where possible and making sure someone knows your plans." },
        { type: "h3", text: "Cars and driving" },
        { type: "p", text: "The FCDO describes carjacking and robbery as a risk, particularly after dark and around traffic lights, junctions, petrol stations and driveways. Its suggestions include keeping valuables out of sight (ideally in the boot), keeping windows closed, always locking the car, staying on main roads and parking in well-lit areas. It also suggests asking your hire company about window film that makes ‘smash and grab’ attacks harder." },
        { type: "h3", text: "Airport roads" },
        { type: "p", text: "The FCDO notes violent crime on routes to and from Cape Town airport, including incidents involving visitors in hire cars. It suggests staying on the M3 and N2 rather than the R300, using the airport approach road from the N2 rather than Borcherd’s Quarry Road, planning your journey in advance and not following GPS routes that leave the main roads. It also suggests arranging for your hotel or tour operator to meet you if possible." },
        { type: "h3", text: "ATMs and money" },
        { type: "p", text: "The FCDO notes crime around ATMs and money exchanges and suggests hiding your PIN, being wary of strangers who offer help, and changing large sums only in banks or secure shopping centres." },
        { type: "h3", text: "Taxis and ride-hailing apps" },
        { type: "p", text: "The FCDO suggests using a licensed taxi or an established ride-hailing service, booking through the official app, waiting in a place of safety rather than the street, and checking that the vehicle registration and driver details match the app. It also suggests being wary of unregulated drivers posing as taxi or app drivers, especially at airports. It lists the MyCiTi bus in the city centre and along the Atlantic seaboard among the safer public transport options, and advises against using it to reach townships." },
        { type: "tip", title: "Our suggestion", text: "Keeping your phone out of sight on busy streets and leaving nothing visible in a parked car are simple habits that match the official advice above." },
        FCDO,
      ],
    },
    {
      id: "outdoors",
      heading: "Hiking, beaches and the ocean",
      blocks: [
        { type: "h3", text: "Table Mountain National Park" },
        { type: "p", text: "The FCDO notes violent attacks and muggings against hikers and tourists in Table Mountain National Park, including on Lion’s Head and Signal Hill. Its suggestions include avoiding quieter areas, especially early mornings and evenings, staying on busy marked trails, hiking in groups of four or more, starting early and finishing before dark, and checking SANParks for hazards such as wildfires. For emergencies it lists Wilderness Search and Rescue on +27 21 937 0300." },
        { type: "p", text: "If you would rather skip the trail, the cable car is another way up, although it closes in strong wind." },
        { type: "h3", text: "Beaches and the sea" },
        { type: "p", text: "The FCDO suggests swimming only between the red and yellow flags on busier beaches, following lifeguards’ instructions, asking locals about conditions where there are no signs, and avoiding isolated beaches. It also notes that seals can bite, and suggests taking care around them. The NSRI publishes information about rip currents." },
        FCDO,
      ],
    },
    {
      id: "townships",
      heading: "Townships and heritage visits",
      blocks: [
        { type: "p", text: "The FCDO suggests only visiting a township with a responsible and reliable tour guide, and advises against travelling there by MyCiTi bus. It also suggests checking with the local tourism office for licensed operators." },
        { type: "p", text: "A visit with a local guide could be one of the most memorable parts of a trip, as well as the approach official advice points to. Robben Island is visited only on guided ferry tours." },
        { type: "help", title: "One option", text: "[[tour:robben-island-township-tour]] combines Robben Island with a township visit led by a local guide.", tour: "robben-island-township-tour" },
        FCDO,
      ],
    },
    {
      id: "weather-power",
      heading: "Weather, wildfires and power cuts",
      blocks: [
        { type: "p", text: "The FCDO notes that wildfires can occur in and around Cape Town, including Table Mountain National Park, and suggests following evacuation instructions. It also notes that power cuts can still happen and may affect ATMs, traffic lights and card machines, so a power bank and torch could be handy." },
        FCDO,
      ],
    },
    {
      id: "help-numbers",
      heading: "If you need help",
      blocks: [
        {
          type: "ul",
          items: [
            "**112** for emergency services, from a mobile phone.",
            "**10111** for the police.",
            "**+27 21 937 0300** for Wilderness Search and Rescue.",
            "**+27 87 094 9774** for the NSRI’s emergency line.",
          ],
        },
        { type: "p", text: "Your accommodation could also help with calls, a doctor or a police report, and keeping your travel insurance details on your phone might save time." },
        FCDO,
      ],
    },
    {
      id: "official-links",
      heading: "Official advice you can follow yourself",
      blocks: [
        {
          type: "ul",
          items: [
            "[UK FCDO: South Africa safety and security](https://www.gov.uk/foreign-travel-advice/south-africa/safety-and-security)",
            "[US State Department: South Africa travel advisory](https://travel.state.gov/en/international-travel/travel-advisories/south-africa.html)",
            "[Government of Canada: South Africa travel advice](https://travel.gc.ca/destinations/South-Africa)",
            "[SANParks: Table Mountain National Park](https://www.sanparks.org/parks/table-mountain)",
            "[Cape Town Tourism: safety tips](https://capetown.travel/accommodation/safety-tips)",
            "[Wilderness Search and Rescue](https://wsar.org.za)",
            "[NSRI: all about rip currents](https://www.nsri.org.za/water-safety/all-about-rip-currents)",
          ],
        },
        { type: "p", text: "Your own government’s travel advice is also worth reading, as conditions change. Last checked: 30 November 2026." },
      ],
    },
    {
      id: "local-guide",
      heading: "When a local guide could help",
      blocks: [
        { type: "p", text: "Much of the official advice comes down to local knowledge: where to park, which routes to use, when to go and who to trust. A local guide could take care of the driving, the timing and the route, so you can focus on the experience." },
        { type: "help", title: "If you would like company on the day", text: "[[tour:cape-town-city-tour]] covers Table Mountain and the city with a local guide, with hotel pick-up and drop-off.", tour: "cape-town-city-tour", cta: { label: "Ask us a question", href: "/contact" } },
      ],
    },
  ],
  faqs: [
    { q: "Is Cape Town safe at night?", a: "The UK FCDO notes that the threat of violent crime is higher in the dark and suggests not walking around after dark. Among its suggestions are using a licensed taxi or an established ride-hailing service booked through the official app." },
    { q: "Is it safe to walk around Cape Town?", a: "The FCDO notes that security personnel are usually present in the main tourist areas, but that policing is limited. It suggests staying alert, keeping valuables out of sight and avoiding isolated areas and deserted beaches." },
    { q: "Is it safe to drive a hire car in Cape Town?", a: "The FCDO describes vehicle crime as a risk, especially after dark and around junctions. Its suggestions include keeping valuables out of sight, windows closed and doors locked, parking in well-lit areas and staying on the main routes to and from the airport." },
    { q: "Is Uber safe in Cape Town?", a: "The FCDO notes scams involving taxis and ride-hailing apps in major cities and suggests booking through the official app, checking the vehicle registration and driver details, and waiting in a place of safety until the car arrives." },
    { q: "Is it safe to visit the townships?", a: "The FCDO suggests only visiting a township with a responsible and reliable tour guide." },
    { q: "Is it safe to hike Table Mountain?", a: "The FCDO notes attacks and muggings on some trails and suggests hiking in groups of four or more, staying on busy marked trails and finishing before dark. The cable car is another way up, subject to the weather." },
  ],
  tourSlugs: ["cape-town-city-tour", "robben-island-township-tour", "cape-point-penguins-tour"],
  related: ["3-days-in-cape-town-itinerary", "cape-town-long-weekend-for-south-africans"],
  theme: "sea",
  imageAlt: "Visitors on the Cape Town waterfront with Table Mountain behind",
  inlineImages: [
    { after: "minimise-risk", idea: "A guide with guests beside a tour vehicle, or a busy, well-lit Cape Town street", alt: "A guide with visitors beside a tour vehicle in Cape Town" },
    { after: "townships", idea: "A guided township visit, or the Robben Island ferry at the V&A Waterfront", alt: "A local guide leading visitors through a Cape Town township" },
  ],
};
