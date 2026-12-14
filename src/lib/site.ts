export const site = {
  name: "SUPERHUMAN",
  tagline: "BUILT FOR WAR",
  fullName: "Superhuman Program",
  founder: "Omar Zoromba",
  founderLegal: "Omar Kamal Hussein",
  location: "New Cairo, Egypt",
  online: "Programs available worldwide",
  email: "omarkamal98.ok@gmail.com",
  formEmail: "info.superhumaneg@gmail.com",
  formCopies: ["omarkamal98.ok@gmail.com", "bido.nader@gmail.com"],
  whatsappDisplay: "01055307057",
  whatsappIntl: "201055307057",
  instapayName: "Omar Kamal hussein",
  instapayDisplay: "01003974565",
  instagramPersonal: "omarzoromba_",
  instagramBrand: "superhumanprogram",
  year: 2026,
  prices: {
    label: "EGP 5,000",
    note: "per 12 weeks. Every Superhuman program uses this price.",
  },
} as const;

export const camp = {
  name: "90-Day Lock-in Camp",
  fullName: "Superhuman 90-Day Lock-in Camp with Omar Zoromba",
  href: "/camp",
  applyHref: "/camp#apply",
  // Day 1 at midnight Cairo time. The countdown on the site reads this.
  startDate: "2027-01-01T00:00:00+02:00",
  startLabel: "1 January 2027",
  endLabel: "31 March 2027",
  datesShort: "1 Jan – 31 Mar 2027",
  price: "EGP 5,999",
  priceNote: "First-round price for the full 90 days",
  format: "Hybrid: online program + in-person sessions",
  includes: [
    { title: "Training program", text: "Your 90-day Superhuman program, built around your goal and your week." },
    { title: "Nutrition plan", text: "A diet plan from Coach Omar, customized for your goal." },
    { title: "Weekly check-ins", text: "Every week Omar reviews your progress and adjusts the plan." },
    { title: "Group workouts", text: "In-person gatherings and sessions with the Superhuman crew." },
    { title: "Travel camp", text: "A Superhuman training trip together during the 90 days." },
    { title: "The Superhuman culture", text: "Like-minded people, each chasing their own goal, pushing each other." },
  ],
  tracks: ["Fat loss", "Hybrid performance", "Life transformation", "Event prep"],
  whatsappText:
    "Hello Coach Omar, I want to join the Superhuman 90-Day Lock-in Camp (1 Jan – 31 Mar 2027). My main goal is ________.",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/camp", label: "90-Day Camp" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/quiz", label: "Find Your Program" },
  { href: "/results", label: "Results" },
  { href: "/start", label: "Apply" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/programs", label: "Programs" },
  { href: "/about", label: "About Omar" },
  { href: "/quiz", label: "Find Your Program" },
  { href: "/process", label: "The Process" },
  { href: "/start", label: "Apply" },
  { href: "/pricing", label: "Pricing" },
  { href: "/payment", label: "Payment" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/disclaimer", label: "Disclaimer" },
] as const;

export function whatsappHref(text?: string) {
  const defaultText =
    "Hello Coach Omar, I am interested in joining the Superhuman Program. My main goal is ________, and I would like help choosing the right program.";
  return `https://wa.me/${site.whatsappIntl}?text=${encodeURIComponent(text ?? defaultText)}`;
}

export function instagramHref(handle: string) {
  return `https://www.instagram.com/${handle}/`;
}
