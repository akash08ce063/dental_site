/*
  Single source of truth for clinic details.
  Everything marked TODO is a placeholder. Replace it with the real
  detail and it updates everywhere: header, footer, contact page,
  booking form, and the structured data search engines read.
*/

export type DayHours = {
  day: string;
  open: string | null;
  close: string | null;
  note?: string;
};

export const site = {
  name: "Smile Hive Dental Beeton",
  shortName: "Smile Hive",
  formerly: "Formerly Dr. Ian Lo’s Dental Practice",
  tagline: "Rooted in community. Dedicated to your smile.",
  description:
    "Smile Hive Dental Beeton, formerly Dr. Ian Lo’s dental practice. Dr. Heena Patel and Dr. Ian Lo welcome families from Beeton, Alliston and Tottenham.",
  keywords: [
    "Dentist in Beeton",
    "Family dentist in Beeton",
    "Dentist in New Tecumseth",
    "Family dentist near Alliston",
    "Dentist near Tottenham",
    "Dental clinic in Beeton",
    "Smile Hive Dental Beeton",
    "Dr. Heena Patel",
    "Dr. Ian Lo",
  ],

  // TODO: confirm the live domain, with no trailing slash.
  url: "https://www.smilehivedental.ca",

  phone: "905-729-2222",
  phoneHref: "tel:+19057292222",
  email: "info@smilehivedental.ca",

  address: {
    street: "9–50 Main Street East",
    city: "Beeton",
    region: "Ontario",
    regionCode: "ON",
    postalCode: "L0G 1A0",
    country: "CA",
    countryName: "Canada",
  },

  // TODO: paste the "Embed a map" URL from Google Maps (starts with
  // https://www.google.com/maps/embed?...). Leave empty to show the
  // address card without a map.
  mapEmbedUrl: "",
  // TODO: the "Share" link from Google Maps, used for "Get directions".
  // While empty, directions search for the street address.
  mapLinkUrl: "",

  // Use null for closed days. `note` shows under the day's hours.
  hours: [
    { day: "Monday", open: "9:30 AM", close: "6:30 PM" },
    { day: "Tuesday", open: "8:30 AM", close: "6:30 PM" },
    { day: "Wednesday", open: "9:00 AM", close: "5:00 PM" },
    { day: "Thursday", open: "9:00 AM", close: "5:00 PM" },
    { day: "Friday", open: "9:00 AM", close: "4:00 PM", note: "Closed alternate Fridays" },
    { day: "Saturday", open: null, close: null },
    { day: "Sunday", open: null, close: null },
  ] as DayHours[],

  // TODO: add profile links, or leave empty to hide the icons.
  social: {
    instagram: "",
    facebook: "",
  },

  /*
    Photos. Drop files in /public/images and put the path here, for
    example "/images/dr-patel.jpg". While a path is empty the site
    shows a tinted honeycomb cell in its place.
  */
  photos: {
    heroClinic: "",
    heroPatient: "",
    heroTeam: "",
    drPatel: "",
    drLo: "",
    reception: "",
    team: "",
  },

  /*
    Where the booking form sends to. Set NEXT_PUBLIC_FORM_ENDPOINT in
    .env.local to a form service URL (Formspree, Basin, your own API
    route...). When it's empty the form opens the visitor's email app
    with the request filled in.
  */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
} as const;

export type Dentist = {
  id: string;
  name: string;
  role: string;
  photo: string;
  /* Shortened bio for cards. */
  summary: string;
  bio: string[];
};

export const dentists: Dentist[] = [
  {
    id: "heena-patel",
    name: "Dr. Heena Patel",
    role: "Dentist & Practice Owner",
    photo: site.photos.drPatel,
    summary:
      "Dr. Heena Patel brings many years of clinical experience from urban and rural communities across British Columbia and Alberta, and a gentle, compassionate, patient-centred approach to care.",
    bio: [
      "Dr. Heena Patel brings many years of clinical experience, having practised dentistry in both urban and rural communities across British Columbia and Alberta.",
      "Her journey through dentistry has given her the opportunity to care for patients of diverse backgrounds and all stages of life, shaping her gentle, compassionate and patient-centred approach to dental care.",
      "She believes that dentistry is about more than creating healthy smiles. It is about building meaningful relationships, understanding each patient's individual needs and helping people feel comfortable and confident in their care.",
      "Dr. Heena Patel has a strong appreciation for preventive and comprehensive dentistry, patient education and personalized treatment planning. She is committed to continuing professional development and thoughtfully embracing advancements in modern dentistry.",
      "Beyond dentistry, Dr. Heena Patel is a proud mother of two daughters. Having now made this wonderful community her home, she looks forward to raising her family here, becoming an active part of the community and building lasting connections with the families she serves.",
      "As both a mother and a dentist, she understands the importance of finding a dental practice where every member of the family feels welcomed, understood and cared for.",
      "She is honoured to continue the legacy of Dr. Ian Lo and looks forward to serving the community she now calls home for many years to come.",
    ],
  },
  {
    id: "ian-lo",
    name: "Dr. Ian Lo",
    role: "Dentist",
    photo: site.photos.drLo,
    summary:
      "Dr. Ian Lo has dedicated many rewarding years to caring for the families of Beeton, and continues to practise alongside Dr. Heena Patel on a reduced schedule.",
    bio: [
      "Dr. Ian Lo has dedicated many rewarding years to caring for the individuals and families of Beeton and the surrounding communities.",
      "Throughout his career, his commitment to gentle dentistry, personalized attention and meaningful patient relationships has earned the trust of generations of local families.",
      "As the practice enters its next chapter as Smile Hive Dental Beeton, Dr. Ian Lo continues to provide dental care on a reduced schedule, working alongside Dr. Heena Patel to support continuity of care for his patients.",
      "His experience, dedication and longstanding connection to the community remain an important part of our practice.",
      "We are grateful to have Dr. Ian Lo continue this journey with us and look forward to building upon the wonderful foundation he has established.",
    ],
  },
];

export const team = [
  { name: "Janna Jelen", role: "Administrator & Lead Dental Assistant" },
  { name: "Heidi Reichle", role: "Dental Receptionist" },
  { name: "Jodie Sikkema", role: "Dental Hygienist" },
  { name: "Cara Branch", role: "Dental Hygienist" },
  { name: "Muzhgan Rizaie", role: "Dental Assistant" },
  { name: "Angela Long", role: "Sterilization Assistant" },
] as const;

/* Short list shown on the homepage. */
export const communities = [
  "Beeton",
  "Alliston",
  "Tottenham",
  "Bond Head",
  "Cookstown",
  "Schomberg",
  "Loretto",
  "Everett",
  "Hockley",
  "Bradford",
  "Adjala-Tosorontio",
] as const;

export const nav = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about/our-story",
    children: [
      {
        label: "Our story",
        href: "/about/our-story",
        description: "Formerly Dr. Ian Lo’s practice, now a new chapter.",
      },
      {
        label: "Our dentists",
        href: "/about/our-dentists",
        description: "Meet Dr. Heena Patel and Dr. Ian Lo.",
      },
      {
        label: "Our team",
        href: "/about/our-team",
        description: "The familiar faces you'll meet at your visit.",
      },
    ],
  },
  { label: "Services", href: "/services" },
  {
    label: "Patients",
    href: "/new-patients",
    children: [
      {
        label: "New patients",
        href: "/new-patients",
        description: "What to bring and what to expect.",
      },
      {
        label: "Insurance & payment",
        href: "/insurance",
        description: "Estimates, coverage and payment questions.",
      },
      {
        label: "FAQ",
        href: "/faq",
        description: "Your questions, thoughtful answers.",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

/* The booking form lives on the contact page. */
export const bookHref = "/contact#request";

export function fullAddress() {
  const a = site.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
}
