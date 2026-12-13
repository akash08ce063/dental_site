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
  formerly: "Formerly Dr. Ian Lo & Associates",
  description:
    "Smile Hive Dental Beeton, formerly Dr. Ian Lo & Associates. Compassionate dental care for every generation of your family in Beeton, Ontario.",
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
    building: "Jackson Plaza",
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
    { day: "Friday", open: "9:00 AM", close: "4:00 PM", note: "Alternate Fridays closed" },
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
    drPatel: "/images/dr-heena-patel.jpg",
    drLo: "/images/dr-ian-lo.jpg",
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

/* Shared wording about the change of ownership (home page, story, FAQ). */
export const transitionText =
  "Formerly Dr. Ian Lo & Associates, our established family practice is now Smile Hive Dental Beeton under the ownership of Dr. Heena Patel. Dr. Lo continues to practise alongside Dr. Heena on a reduced schedule. Our familiar team remains committed to the kind of attentive service and compassionate care you have come to expect.";

export type Dentist = {
  id: string;
  name: string;
  role: string;
  photo: string;
  bio: string[];
};

export const dentists: Dentist[] = [
  {
    id: "heena-patel",
    name: "Dr. Heena Patel",
    role: "Dentist & Practice Owner",
    photo: site.photos.drPatel,
    bio: [
      "Dr. Heena has cared for patients in urban and rural communities across British Columbia and Alberta. Working with people of different backgrounds and ages has shaped her gentle approach to family dentistry. She prioritizes prevention, comprehensive treatment planning and patient education, taking time to understand individual concerns and help patients make informed choices. Continuing education is central to her professional development. A mother of two daughters, she understands how important a welcoming dental home is for families. She looks forward to raising her children in this community, building lasting relationships and carrying forward Dr. Lo’s legacy.",
    ],
  },
  {
    id: "ian-lo",
    name: "Dr. Ian Lo",
    role: "Dentist",
    photo: site.photos.drLo,
    bio: [
      "Dr. Lo has spent many years serving Beeton and neighbouring communities. His gentle approach and attention to each patient have helped build relationships across generations. He continues treating patients on a reduced schedule alongside Dr. Heena Patel, helping ensure continuity as the practice transitions to Smile Hive Dental Beeton. His experience and connection to local families remain integral to the practice. We are grateful for his continued involvement and the foundation he has built.",
    ],
  },
];

export const team = [
  /* Leave photo empty to show the default honeycomb cell. */
  { name: "Janna Jelen", role: "Administrator & Lead Dental Assistant", photo: "/images/team/janna-jelen.jpg" },
  { name: "Heidi Reichle", role: "Dental Receptionist", photo: "" },
  { name: "Jodie Sikkema", role: "Dental Hygienist", photo: "/images/team/jodie-sikkema.jpg" },
  { name: "Cara Branch", role: "Dental Hygienist", photo: "/images/team/cara-branch.jpg" },
  { name: "Muzhgan Rizaie", role: "Dental Assistant", photo: "/images/team/muzhgan-rizaie.jpg" },
  { name: "Angela Long", role: "Sterilization Assistant", photo: "" },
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
        description: "Formerly Dr. Ian Lo & Associates.",
      },
      {
        label: "Our dentists",
        href: "/about/our-dentists",
        description: "Meet Dr. Heena Patel and Dr. Ian Lo.",
      },
      {
        label: "Our team",
        href: "/about/our-team",
        description: "Our dedicated dental team.",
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
        description: "Welcome to our dental family.",
      },
      {
        label: "Insurance & payment",
        href: "/insurance",
        description: "Estimates, insurance questions and payment options.",
      },
      {
        label: "FAQ",
        href: "/faq",
        description: "Frequently asked questions.",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

/* The booking form lives on the contact page. */
export const bookHref = "/contact#request";

export function fullAddress() {
  const a = site.address;
  return `${a.building}, ${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
}
