/* ============================================================
   MOROKOLO SERVICES — SITE CONFIG
   ============================================================
   This is the ONE file you edit for the "small details":
   contact info, service areas, business hours, services, prices,
   testimonials, FAQ and social links.

   HOW TO EDIT
   • Change the text between the quotes ( " " ) or [ ] brackets.
   • Keep the commas between entries.
   • Do NOT change the words on the left of the colon ( : ).
   • A short ✏️ comment marks the spots you'll usually change.

   Every change here updates the whole site automatically.
   ============================================================ */

window.MOROKOLO = {

  /* ---------------------------------------------------------
     BRAND
     --------------------------------------------------------- */
  brand: {
    name: "Morokolo Services",
    shortName: "Morokolo",
    tagline: "Reliable Service. Done Properly.",
    intro: "Morokolo Services is your dependable local team for electrical work, plumbing, repairs and property maintenance — for homes and businesses across Johannesburg & surrounds.",
  },

  /* ---------------------------------------------------------
     CONTACT  (✏️ edit these)
     --------------------------------------------------------- */
  contact: {
    // ✏️ Who runs the business (shown on the Contact page)
    names: "Kaonafatso & Prince Morokolo",
    primaryName: "Kaonafatso",

    // ✏️ Phone — display version (with spaces) and full version for tel: links
    phoneDisplay: "071 000 0000",
    phoneTel: "+27000000000",

    // ✏️ WhatsApp — international format, digits ONLY (no +, no spaces)
    whatsappNumber: "27000000000",
    whatsappDisplay: "071 000 0000",

    // ✏️ Email
    email: "hello@morokoloservices.co.za",

    // ✏️ Service area + list of suburbs/towns (used on Contact page)
    areaLabel: "Johannesburg & surrounds",
    areas: ["Johannesburg", "Sandton", "Randburg", "Soweto", "Midrand"],

    // ✏️ Google Maps link (no API key needed — just a search link)
    mapLink: "https://www.google.com/maps/search/?api=1&query=Johannesburg",

    // ✏️ Default message when someone taps a WhatsApp button
    waGreeting: "Hi Morokolo Services, I'd like a quote please.",
  },

  /* ---------------------------------------------------------
     BUSINESS HOURS  (✏️ edit these)
     --------------------------------------------------------- */
  hours: [
    { day: "Monday – Friday",  time: "07:00 – 18:00" },
    { day: "Saturday",         time: "08:00 – 14:00" },
    { day: "Sunday & Public Holidays", time: "By arrangement" },
  ],

  /* ---------------------------------------------------------
     TRAVEL CHARGES  (✏️ edit these)
     Travel is free within `freeKm` km of our base. Beyond
     that, a fee of `surcharge` Rands applies for every extra
     `blockKm` km. The site shows these numbers automatically.
     --------------------------------------------------------- */
  travel: {
    freeKm: 7,        // free travel within this radius (km)
    blockKm: 5,       // fee charged per extra block (km)
    surcharge: 50,    // fee per extra block (Rands)
    short: "Travel is free within 7 km of our base — a small travel fee applies for jobs further out.",
    note: "Distances are measured from our base. We always confirm the exact travel fee before you agree to anything.",
  },

  /* ---------------------------------------------------------
     SERVICES  (✏️ edit these)
     To add a photo for a service, set `img` to a file in the
     resources/images folder, e.g. "resources/images/electrical.jpg".
     Leave `img: ""` and a branded placeholder is shown instead.
     --------------------------------------------------------- */
  services: [
    {
      icon: "zap",
      title: "Electrical Services",
      short: "Installations, fault finding and repairs — done safely.",
      desc: "Safe, professional electrical work, from a faulty plug point to a full rewire. We fix trips and faults, install lighting and fittings, and make sure everything is done to standard.",
      inclusions: [
        "Installations & upgrades",
        "Fault finding & repairs",
        "Distribution boards & trips",
        "Lighting, plugs & switches",
        "Safety checks & certificates",
      ],
      price: "From R450",
      img: "",
    },
    {
      icon: "droplet",
      title: "Plumbing & Maintenance",
      short: "Geysers, leaks, blockages and everyday plumbing, fixed properly.",
      desc: "From a dripping tap to a burst geyser, we sort out leaks, blockages and fittings — and fix it properly the first time, so you don't have to call us twice for the same job.",
      inclusions: [
        "Geyser installation & repairs",
        "Leak detection & repairs",
        "Drains & blockages",
        "Taps, mixers & toilets",
        "Bathroom renovations",
      ],
      price: "From R350",
      img: "",
    },
    {
      icon: "wrench",
      title: "Repairs & Installations",
      short: "We fix it or fit it — appliances, fittings, mounting and more.",
      desc: "Handyman-style repairs and installations for all the small jobs that pile up — from a wobbly shelf to a wall-mounted TV. Quick, tidy and done right.",
      inclusions: [
        "Appliance repairs & installs",
        "TV wall mounting",
        "Shelves, rails & fittings",
        "Doors, locks & handles",
        "General handyman work",
      ],
      price: "Request a quote",
      img: "",
    },
    {
      icon: "home",
      title: "Property Maintenance",
      short: "Ongoing care that keeps homes and offices in good shape.",
      desc: "A simple maintenance plan that keeps your property tidy, safe and well looked after all year — ideal for homeowners, landlords and estate agents.",
      inclusions: [
        "Regular maintenance plans",
        "Home & office upkeep",
        "Small projects & repairs",
        "Tenant move-in / move-out inspections",
        "Annual property checks",
      ],
      price: "Request a quote",
      img: "",
    },
    {
      icon: "alert",
      title: "Emergency Call-Outs",
      short: "When a job can't wait, we respond fast and sort it out.",
      desc: "Burst geyser? Power fault? Locked out? For urgent jobs we move quickly, often the same day, so you're back up and running with minimum disruption.",
      inclusions: [
        "Same-day emergency response",
        "Geyser & plumbing emergencies",
        "Electrical faults & outages",
        "Lockouts & urgent repairs",
        "Out-of-hours availability",
      ],
      price: "From R600",
      img: "",
    },
    {
      icon: "briefcase",
      title: "Commercial Services",
      short: "Reliable service for shops, offices, complexes and landlords.",
      desc: "We keep your business running — fit-outs, lighting, signage, power points and general maintenance — with priority response so you never lose trading time.",
      inclusions: [
        "Shop & office fit-outs",
        "Complex maintenance",
        "Landlord & tenant repairs",
        "Lighting, signage & power",
        "Priority business response",
      ],
      price: "Request a quote",
      img: "",
    },
  ],

  /* ---------------------------------------------------------
     TESTIMONIALS  (✏️ edit these — use real reviews, with
     the customer's permission, before going live)
     --------------------------------------------------------- */
  testimonials: [
    {
      text: "They came out on a Saturday morning for a burst geyser and had it sorted the same day. Fair price, tidy work, and they explained everything as they went.",
      name: "Thabo M.",
      meta: "Johannesburg",
    },
    {
      text: "Morokolo Services rewired our shop over a weekend so we didn't lose a single day of trading. Professional from start to finish.",
      name: "Lerato K.",
      meta: "Sandton",
    },
    {
      text: "We've used them for maintenance at our complex for two years. Always on time, always honest about price. Highly recommend.",
      name: "Johan v.d.M.",
      meta: "Randburg",
    },
  ],

  /* ---------------------------------------------------------
     FAQ  (✏️ edit these)
     --------------------------------------------------------- */
  faq: [
    {
      q: "Do you provide free quotes?",
      a: "Yes. Send us a message with a few details about the job and we'll send you a free, no-obligation quote — usually the same day.",
    },
    {
      q: "What areas do you service?",
      a: "We work across Johannesburg & surrounds, including Sandton, Randburg, Soweto and Midrand. Travel is free within 7 km of our base — for jobs further out a small travel fee applies (see the travel policy).",
    },
    {
      q: "How quickly can you respond?",
      a: "We usually reply within a few hours during business hours — and often much sooner. Urgent jobs get priority.",
    },
    {
      q: "Do you work with businesses?",
      a: "Yes. We help shops, offices, complexes and landlords, and offer priority response so you never lose trading time.",
    },
    {
      q: "Do you offer emergency call-outs?",
      a: "Yes — for urgent jobs like burst geysers, serious leaks, electrical faults and lockouts, we move fast and can often get to you the same day.",
    },
    {
      q: "How can I book a service?",
      a: "WhatsApp, call or send an enquiry using the form — tell us what you need and we'll take it from there.",
    },
    {
      q: "Do you charge for travel?",
      a: "Travel is free within 7 km of our base. For jobs further out, a small travel fee of R50 applies for every extra 5 km — we always confirm the total before you agree to anything.",
    },
  ],

  /* ---------------------------------------------------------
     SOCIAL LINKS  (✏️ add real links before going live)
     --------------------------------------------------------- */
  socials: [
    { label: "Facebook",   icon: "facebook",   url: "#" },
    { label: "Instagram",  icon: "instagram",  url: "#" },
  ],
};
