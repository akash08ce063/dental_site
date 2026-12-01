import {
  Baby,
  HeartPulse,
  ShieldCheck,
  Siren,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  /* Card text on the homepage. */
  homeSummary: string;
  /* Card text on the services overview page. */
  summary: string;
  exploreLabel: string;
  /* Service page. */
  eyebrow: string;
  heading: string;
  intro: string[];
  treatments: { name: string; detail: string[] }[];
  /* Bullet list shown before the treatments (emergency page). */
  list?: { title: string; items: string[] };
  faqs: { q: string; a: string }[];
  closing: string;
  ctaLabel: string;
  seoTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "preventive",
    title: "General & Preventive Dentistry",
    icon: ShieldCheck,
    // TODO: the source copy for this card was cut off after "personalized";
    // confirm the ending of this sentence.
    homeSummary:
      "A healthy smile begins with prevention. Regular dental examinations, professional cleanings and personalized preventive care help protect your oral health for years to come.",
    summary:
      "Maintain healthy teeth and gums through regular examinations, professional dental cleanings and personalized preventive care.",
    exploreLabel: "Explore preventive dentistry",
    eyebrow: "Building healthy habits. Protecting healthy smiles.",
    heading: "A lifetime of oral health begins with prevention.",
    intro: [
      "Preventive dentistry focuses on maintaining the health of your teeth and gums, identifying potential concerns early and reducing the risk of more complex dental problems.",
      "At Smile Hive Dental Beeton, we believe that regular dental care and personalized oral health education are essential components of a healthy smile.",
    ],
    treatments: [
      {
        name: "Comprehensive Dental Examinations",
        detail: [
          "Regular dental examinations allow your dentist to assess your teeth, gums and overall oral health.",
          "During your examination, we discuss any concerns you may have, evaluate changes in your oral health and recommend appropriate preventive or restorative care.",
        ],
      },
      {
        name: "Professional Dental Cleanings",
        detail: [
          "Even with regular brushing and flossing, plaque and hardened tartar can accumulate in areas that are difficult to reach at home.",
          "Professional dental cleanings help remove these deposits and support healthy teeth and gums.",
          "Our dental hygienists also provide personalized guidance to help you maintain your oral health between appointments.",
        ],
      },
      {
        name: "Dental X-Rays",
        detail: [
          "Dental X-rays help identify concerns that may not be visible during a routine examination, including decay between teeth, changes in supporting bone and certain dental infections.",
          "The need for X-rays is determined according to your individual oral health and clinical requirements.",
        ],
      },
      {
        name: "Oral Cancer Screening",
        detail: [
          "An examination of the oral tissues can help identify unusual changes that may require further assessment.",
          "Early identification and appropriate follow-up are important aspects of comprehensive oral health care.",
        ],
      },
      {
        name: "Fluoride Treatments",
        detail: [
          "Fluoride helps strengthen tooth enamel and reduce the risk of dental decay.",
          "Professional fluoride treatments may be recommended depending on your age, oral health and individual risk of developing cavities.",
        ],
      },
      {
        name: "Dental Sealants",
        detail: [
          "Dental sealants provide a protective barrier over the grooves of certain back teeth, where food particles and bacteria can accumulate.",
          "They may be particularly beneficial for children and individuals with an increased risk of dental decay.",
        ],
      },
      {
        name: "Night Guards & Sports Guards",
        detail: [
          "Protective dental appliances may help reduce the effects of teeth grinding or protect teeth during sporting activities.",
          "Your dentist can assess your needs and discuss appropriate options.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I visit the dentist?",
        a: "The recommended interval between dental visits depends on your oral health, medical history and individual risk factors.",
      },
      {
        q: "Why do my gums bleed when brushing?",
        a: "Bleeding gums may be associated with inflammation or gum disease. A dental assessment can help identify the cause.",
      },
      {
        q: "Do I need dental X-rays at every visit?",
        a: "Not necessarily. X-rays are recommended according to your individual clinical needs.",
      },
    ],
    closing: "Prevention today. Healthier smiles tomorrow.",
    ctaLabel: "Book your dental examination",
    seoTitle: "Dental Exams & Cleanings in Beeton | Smile Hive Dental Beeton",
    metaDescription:
      "Personalized preventive dentistry, dental examinations and professional cleanings near Beeton, Alliston, Tottenham, Cookstown and Bond Head.",
  },
  {
    slug: "restorative",
    title: "Restorative Dentistry",
    icon: Wrench,
    homeSummary:
      "Rediscover the comfort and function of your smile through restorative treatment options designed to preserve your natural teeth whenever possible.",
    summary:
      "Address damaged, decayed or missing teeth through treatment options focused on restoring comfort, function and oral health.",
    exploreLabel: "Explore restorative dentistry",
    eyebrow: "Restoring comfort. Preserving your smile.",
    heading: "Helping your smile feel and function its best.",
    intro: [
      "Dental decay, injuries, wear and missing teeth can affect your ability to eat comfortably, speak confidently and maintain your oral health.",
      "Restorative dentistry focuses on addressing these concerns while preserving your natural teeth whenever possible.",
    ],
    treatments: [
      {
        name: "Tooth-Coloured Fillings",
        detail: [
          "Dental fillings restore areas of a tooth affected by decay or minor damage.",
          "Tooth-coloured restorative materials can provide a natural-looking appearance while restoring the structure and function of the tooth.",
        ],
      },
      {
        name: "Dental Crowns",
        detail: [
          "A dental crown covers and protects a tooth that has been significantly weakened or damaged.",
          "Crowns may be recommended following extensive decay, fractures or certain restorative procedures.",
        ],
      },
      {
        name: "Dental Bridges",
        detail: [
          "A dental bridge is a fixed restorative option used to replace one or more missing teeth in appropriate circumstances.",
          "Replacing missing teeth may help restore chewing function and maintain the alignment of surrounding teeth.",
        ],
      },
      {
        name: "Root Canal Treatment",
        detail: [
          "Root canal treatment may help preserve a natural tooth when the tissue inside it becomes inflamed or infected.",
          "Treatment involves addressing the affected tissue and sealing the internal space of the tooth. Further restoration may be recommended to protect its remaining structure.",
        ],
      },
      {
        name: "Dentures",
        detail: [
          "Dentures are removable dental appliances designed to replace missing teeth.",
          "Partial or complete dentures may be considered depending on the number of missing teeth, oral health and individual needs.",
        ],
      },
      {
        name: "Dental Implant Restorations",
        detail: [
          "Dental implants can provide support for replacement teeth in suitable patients.",
          "An implant-supported restoration may be considered as part of a personalized treatment plan, following assessment of your oral health and clinical suitability.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a damaged tooth always be saved?",
        a: "This depends on the extent of the damage, the condition of the supporting structures and other clinical factors.",
      },
      {
        q: "What is the difference between a filling and a crown?",
        a: "A filling restores a localized area of damage, while a crown covers a larger portion of the tooth to provide protection and support.",
      },
      {
        q: "What are my options for replacing a missing tooth?",
        a: "Depending on your individual circumstances, options may include a bridge, denture or implant-supported restoration.",
      },
    ],
    closing: "Rediscover the comfort of a healthy smile.",
    ctaLabel: "Book a consultation",
    seoTitle: "Restorative Dentistry in Beeton & New Tecumseth | Smile Hive Dental Beeton",
    metaDescription:
      "Explore restorative dental treatment options for damaged, decayed and missing teeth near Beeton, Alliston, Tottenham, Cookstown and surrounding communities.",
  },
  {
    slug: "cosmetic",
    title: "Cosmetic Dentistry",
    icon: Sparkles,
    homeSummary:
      "Your smile is uniquely yours. Explore personalized cosmetic treatment options that complement your natural appearance and individual goals.",
    summary:
      "Explore personalized treatment options designed to enhance the natural appearance of your smile.",
    exploreLabel: "Explore cosmetic dentistry",
    eyebrow: "Naturally yours.",
    heading: "A smile that reflects who you are.",
    intro: [
      "Your smile is a personal expression of who you are.",
      "Cosmetic dentistry focuses on enhancing the appearance of your teeth while considering your overall oral health, facial features and individual preferences.",
      "We believe that cosmetic treatment should begin with a thoughtful conversation about your goals and realistic expectations.",
    ],
    treatments: [
      {
        name: "Professional Teeth Whitening",
        detail: [
          "Teeth can become discoloured over time due to dietary habits, ageing and other factors.",
          "Professional whitening may help improve the appearance of certain types of tooth discolouration.",
          "Your dentist can assess whether whitening is appropriate for your smile.",
        ],
      },
      {
        name: "Cosmetic Dental Bonding",
        detail: [
          "Dental bonding uses tooth-coloured restorative material to address certain minor chips, irregularities, spaces or discolouration.",
          "It may offer a conservative approach to enhancing the appearance of selected teeth.",
        ],
      },
      {
        name: "Porcelain Veneers",
        detail: [
          "Veneers are thin restorations placed over the front surfaces of teeth to address certain concerns involving shape, colour or appearance.",
          "Suitability depends on your oral health, bite, tooth structure and cosmetic goals.",
        ],
      },
      {
        name: "Personalized Smile Assessment",
        detail: [
          "Every cosmetic dental treatment begins with an assessment of your oral health.",
          "We take the time to understand what you would like to achieve and discuss the benefits, limitations and maintenance requirements of appropriate treatment options.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is teeth whitening suitable for everyone?",
        a: "No. Existing restorations, sensitivity, gum health and the cause of discolouration can influence suitability.",
      },
      {
        q: "Will cosmetic treatment look natural?",
        a: "Treatment planning considers the shape, colour and proportions of your natural teeth. Individual results vary.",
      },
      {
        q: "Do I need to address dental problems before cosmetic treatment?",
        a: "Existing decay, gum disease and other oral health concerns may need to be addressed before cosmetic treatment.",
      },
    ],
    closing: "Your smile. Your preferences. Your possibilities.",
    ctaLabel: "Book a cosmetic consultation",
    seoTitle: "Cosmetic Dentistry in Beeton | Smile Hive Dental Beeton",
    metaDescription:
      "Explore personalized cosmetic dental treatment options near Beeton, Alliston, Tottenham, Cookstown, Bradford and Schomberg.",
  },
  {
    slug: "childrens",
    title: "Children's Dentistry",
    icon: Baby,
    homeSummary:
      "We believe that positive dental experiences during childhood lay the foundation for lifelong oral health. Our gentle, age-appropriate approach helps growing smiles feel comfortable and confident.",
    summary:
      "Support your child's developing smile through gentle, age-appropriate dental care and positive early dental experiences.",
    exploreLabel: "Explore children's dentistry",
    eyebrow: "Little smiles. Lifelong health.",
    heading: "Creating positive dental experiences from the beginning.",
    intro: [
      "A child's early dental experiences can influence how they feel about dentistry throughout their life.",
      "At Smile Hive Dental Beeton, we strive to create a welcoming environment where children feel comfortable, supported and encouraged.",
      "As a mother of two daughters, Dr. Heena Patel understands the importance of patience, reassurance and age-appropriate communication when caring for young patients.",
    ],
    treatments: [
      {
        name: "Your Child's First Dental Visit",
        detail: [
          "A child's first dental visit is an opportunity to become familiar with the dental environment and establish healthy oral care habits.",
          "A first dental assessment is generally recommended within six months of the eruption of the first tooth or by one year of age.",
        ],
      },
      {
        name: "Routine Examinations & Cleanings",
        detail: [
          "Regular dental visits help monitor the development of your child's teeth, gums and bite while identifying potential concerns early.",
        ],
      },
      {
        name: "Fluoride & Dental Sealants",
        detail: [
          "Preventive treatments may help strengthen developing teeth and reduce the risk of cavities.",
          "Recommendations are based on your child's individual oral health needs.",
        ],
      },
      {
        name: "Children's Dental Fillings",
        detail: [
          "Baby teeth play an important role in eating, speaking and maintaining space for developing permanent teeth.",
          "When decay occurs, appropriate treatment may help preserve the health and function of these teeth.",
        ],
      },
      {
        name: "Oral Health Education for Families",
        detail: [
          "We provide age-appropriate guidance on brushing, flossing, nutrition and developing healthy habits at home.",
          "Parents are encouraged to ask questions and participate in their child's oral health journey.",
        ],
      },
      {
        name: "Caring for Growing Smiles",
        detail: [
          "As children grow into teenagers, their oral health needs continue to change.",
          "Regular dental visits allow us to monitor these changes and provide guidance appropriate to their stage of development.",
        ],
      },
    ],
    faqs: [
      {
        q: "When should my child first see a dentist?",
        a: "Generally, within six months of their first tooth appearing or by their first birthday.",
      },
      {
        q: "What if my child is nervous?",
        a: "Please let our team know about your child's concerns. We aim to provide a supportive experience suited to their comfort level.",
      },
      {
        q: "Why are baby teeth important?",
        a: "Baby teeth support chewing, speech development and the positioning of permanent teeth.",
      },
    ],
    closing: "Healthy habits begin with little smiles.",
    ctaLabel: "Book your child's dental visit",
    seoTitle: "Children's Dentist in Beeton & New Tecumseth | Smile Hive Dental Beeton",
    metaDescription:
      "Gentle, age-appropriate children's dental care for families in Beeton, Alliston, Tottenham, Cookstown, Bond Head and surrounding communities.",
  },
  {
    slug: "gum-and-surgical",
    title: "Gum Health & Oral Surgery",
    icon: HeartPulse,
    homeSummary:
      "Healthy gums are the foundation of a healthy smile. We provide personalized care focused on maintaining your oral health and addressing concerns that may require surgical treatment.",
    summary:
      "Maintain the health of the supporting structures of your teeth and explore appropriate treatment options for more complex dental concerns.",
    exploreLabel: "Explore gum health & oral surgery",
    eyebrow: "A healthy foundation for your smile",
    heading: "Caring for more than just your teeth.",
    intro: [
      "Healthy gums and supporting bone are essential to maintaining a healthy smile.",
      "Our approach focuses on identifying oral health concerns, discussing appropriate treatment options and supporting the long-term health of your teeth and surrounding tissues.",
    ],
    treatments: [
      {
        name: "Periodontal Assessment",
        detail: [
          "A periodontal assessment evaluates the health of your gums and the supporting structures of your teeth.",
          "Signs such as bleeding, inflammation, gum recession or changes in tooth stability may indicate the need for further assessment.",
        ],
      },
      {
        name: "Gum Disease Management",
        detail: [
          "Gum disease can develop when bacteria and plaque accumulate around the teeth and beneath the gumline.",
          "Treatment recommendations depend on the severity of the condition and may involve professional cleaning, additional periodontal treatment and improved home care.",
        ],
      },
      {
        name: "Scaling & Root Planing",
        detail: [
          "Scaling and root planing may be recommended to remove deposits beneath the gumline and address certain forms of periodontal disease.",
          "Ongoing maintenance is important in managing gum health.",
        ],
      },
      {
        name: "Tooth Extractions",
        detail: [
          "Preserving natural teeth is an important consideration in dental care.",
          "However, an extraction may be recommended when a tooth cannot be predictably restored or when removal is appropriate for your overall oral health.",
        ],
      },
      {
        name: "Wisdom Teeth Assessment",
        detail: [
          "Wisdom teeth can sometimes cause discomfort, inflammation or difficulties with cleaning.",
          "A clinical assessment and appropriate imaging can help determine whether monitoring, treatment or referral is recommended.",
        ],
      },
      {
        name: "Specialized Care & Referrals",
        detail: [
          "Some periodontal and surgical procedures may require the expertise of a dental specialist.",
          "When appropriate, we discuss referral options to support your treatment needs.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are common signs of gum disease?",
        a: "Bleeding gums, persistent bad breath, swelling, recession and loose teeth may be signs of gum disease.",
      },
      {
        q: "Can gum disease occur without pain?",
        a: "Yes. Gum disease may progress without noticeable discomfort, which is why regular assessments are important.",
      },
      {
        q: "Do all wisdom teeth need to be removed?",
        a: "No. Treatment recommendations depend on their position, health and associated risks.",
      },
    ],
    closing: "A healthier foundation. A healthier smile.",
    ctaLabel: "Book an assessment",
    seoTitle: "Gum Disease Treatment & Dental Extractions in Beeton | Smile Hive Dental Beeton",
    metaDescription:
      "Explore gum health assessments, periodontal care and oral surgery treatment options near Beeton, Alliston, Tottenham and New Tecumseth.",
  },
  {
    slug: "emergencies",
    title: "Emergency Dentistry",
    icon: Siren,
    homeSummary:
      "Dental concerns can arise unexpectedly. Our team is here to provide compassionate assistance, assess your needs and discuss appropriate treatment options.",
    summary:
      "Receive guidance and assessment when unexpected dental pain, injury or other urgent concerns arise.",
    exploreLabel: "Explore emergency dentistry",
    eyebrow: "When your smile needs immediate attention",
    heading: "Here to help when the unexpected happens.",
    intro: [
      "Dental pain and injuries can occur unexpectedly and disrupt your daily life.",
      "At Smile Hive Dental Beeton, we understand the importance of timely assessment and appropriate care when urgent dental concerns arise.",
      "If you are experiencing a dental emergency, please contact our practice so our team can help determine the appropriate next steps.",
    ],
    list: {
      title: "Common Dental Emergencies",
      items: [
        "Persistent or severe toothache",
        "Broken or fractured teeth",
        "Dental infections and swelling",
        "Knocked-out permanent teeth",
        "Lost fillings or crowns",
        "Dental injuries",
        "Pain when biting or chewing",
        "Unexpected discomfort following dental treatment",
      ],
    },
    treatments: [
      {
        name: "Toothaches & Dental Pain",
        detail: [
          "Dental pain can have several causes, including decay, inflammation, infection or damage to a tooth.",
          "An examination helps identify the underlying cause and determine appropriate treatment.",
        ],
      },
      {
        name: "Broken or Chipped Teeth",
        detail: [
          "A damaged tooth may require assessment to determine whether the inner structures of the tooth have been affected.",
          "Treatment options depend on the location and extent of the damage.",
        ],
      },
      {
        name: "Dental Infections",
        detail: [
          "Swelling, persistent pain or other signs of infection should be assessed promptly.",
          "If you experience difficulty breathing or swallowing, rapidly spreading facial or neck swelling, or uncontrolled bleeding, seek immediate emergency medical care.",
        ],
      },
      {
        name: "Knocked-Out Permanent Teeth",
        detail: [
          "A knocked-out permanent tooth requires urgent attention.",
          "Handle the tooth by its crown rather than its root. If it cannot be safely repositioned, keep it moist in milk and seek immediate dental care.",
          "Do not attempt to reinsert a knocked-out baby tooth.",
        ],
      },
      {
        name: "Emergency Appointments",
        detail: [
          "Please call our practice to discuss your concerns and appointment availability.",
          "Our team will help guide you regarding appropriate next steps based on your symptoms and the urgency of your situation.",
        ],
      },
    ],
    faqs: [],
    closing:
      "Welcoming patients from Beeton, Alliston, Tottenham, Cookstown, Bond Head, Loretto, Everett, Bradford, Schomberg and surrounding communities.",
    ctaLabel: "Call 905-729-2222",
    seoTitle: "Emergency Dentist in Beeton & New Tecumseth | Smile Hive Dental Beeton",
    metaDescription:
      "Experiencing dental pain, a broken tooth or swelling? Contact Smile Hive Dental Beeton at 905-729-2222 for emergency appointment availability.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
