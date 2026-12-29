export interface ActivityImage {
  src: string;
  alt: string;
}

export interface ActivityHighlight {
  title: string;
  description?: string;
  icon:
    | "sunrise"
    | "mountain"
    | "palm"
    | "camera"
    | "certificate"
    | "breakfast"
    | "safety"
    | "transport"
    | "pilot"
    | "group"
    | "landmark"
    | "map"
    | "walk"
    | "culture"
    | "camel"
    | "sunset";
}


export interface ActivityItineraryStep {
  title: string;
  description: string;
}

export interface ActivityCard {
  id: number;
  slug: string;
  title: string;
  badge: string;
  shortDescription: string;
  heroImage: ActivityImage;
  duration: string;
  activityType: string;
  pickup: string;
}

export interface ActivityFaq {
  question: string;
  answer: string;
}

export interface ActivitySeo {
  title: string;
  description: string;
  keywords: string[];
}

export interface ActivityGuideSection {
  title: string;
  intro?: string;
  items?: { name: string; text: string }[];
  links?: { label: string; href: string }[];
}

export interface Activity {
  id: number;

  slug: string;
  title: string;
  badge: string;
  shortDescription: string;

  seo: ActivitySeo;

  heroImage: ActivityImage;
  contentImage: ActivityImage;

  duration: string;
  activityType: string;
  pickup: string;
  languages: string[];

  highlights: ActivityHighlight[];

  overviewTitle: string;
  overview: string[];

  itineraryTitle: string;
  itinerary: ActivityItineraryStep[];

  included: string[];
  excluded: string[];

  guideSections?: ActivityGuideSection[];

  faq: ActivityFaq[];
}


export const activities: Activity[] = [
  {
    id: 1,

    slug: "air-balloon-ride-marrakech",

    title: "Hot Air Balloon Marrakech",

    badge: "HOT AIR BALLOON",

    shortDescription:
      "Fly in a hot air balloon near Marrakech at sunrise. See the Atlas Mountains, palm groves and villages from above for about 1 hour, then enjoy a Moroccan breakfast.",

    seo: {
      title: "Hot Air Balloon Marrakech | Sunrise Flight & Breakfast",

      description:
        "Hot air balloon Marrakech: about 1 hour in the air at sunrise, Atlas Mountains views, hotel pick-up and Moroccan breakfast. See who can fly and what to wear.",

      keywords: [
        "hot air balloon marrakech",
        "air balloon ride marrakech",
        "marrakech balloon ride",
        "morocco hot air balloon",
      ],
    },

    heroImage: {
      src: "/activities/ballon1.webp",
      alt: "Hot air balloon near Marrakech at sunrise with the Atlas Mountains behind",
    },

    contentImage: {
      src: "/activities/gallon2.webp",
      alt: "Hot air balloon flight above the Marrakech countryside",
    },

    duration: "3–4 Hours",

    activityType: "Shared / Private",

    pickup: "Hotel Pick-up & Drop-off",

    languages: ["English", "French", "Spanish"],

    highlights: [
      {
        title: "Sunrise Balloon Flight",
        icon: "sunrise",
      },
      {
        title: "Atlas Mountains Views",
        icon: "mountain",
      },
      {
        title: "Palm Groves & Villages",
        icon: "palm",
      },
      {
        title: "Photo Opportunities",
        icon: "camera",
      },
      {
        title: "Flight Certificate",
        icon: "certificate",
      },
      {
        title: "Moroccan Breakfast",
        icon: "breakfast",
      },
      {
        title: "Safety First",
        icon: "safety",
      },
      {
        title: "Hotel Transportation",
        icon: "transport",
      },
    ],

    overviewTitle: "About This Experience",

    overview: [
      "A hot air balloon in Marrakech flies very early, when the air is cool and calm. You leave your hotel before the sun is up and see the first light from the sky, with the Atlas Mountains on one side and palm groves and villages below you.",

      "We pick you up in Marrakech and drive you to the launch area outside the city. The team explains the safety rules, and you can watch how they fill the balloon with hot air.",

      "The flight takes about 1 hour. Nobody can choose the direction, because the balloon goes where the wind goes. This is why every flight is different.",

      "After the landing you have a Moroccan breakfast and tea and receive a flight certificate. Then we drive you back. You are free for the rest of the day, because the whole morning takes only 3 to 4 hours.",
    ],

    itineraryTitle: "How the Morning Goes",

    itinerary: [
      {
        title: "Hotel Pick-up",
        description:
          "Early morning pickup from your hotel, riad or the nearest accessible meeting point in Marrakech.",
      },
      {
        title: "Transfer to the Launch Area",
        description:
          "Travel outside Marrakech toward the balloon take-off area while the flight team prepares for departure.",
      },
      {
        title: "Pre-flight Briefing",
        description:
          "Meet the pilot, receive the necessary safety instructions and watch the balloon being prepared for flight.",
      },
      {
        title: "Hot Air Balloon Flight",
        description:
          "Fly above the Marrakech countryside with views of palm groves, villages, open landscapes and the Atlas Mountains.",
      },
      {
        title: "Landing & Moroccan Breakfast",
        description:
          "After landing, return with the flight team and enjoy a traditional Moroccan breakfast.",
      },
      {
        title: "Return to Marrakech",
        description:
          "Travel back to Marrakech for drop-off at your accommodation or agreed meeting point.",
      },
    ],

    included: [
      "Hotel pick-up and drop-off",
      "Transportation to the balloon launch area",
      "Hot air balloon flight",
      "Professional pilot",
      "Pre-flight safety briefing",
      "Traditional Moroccan breakfast",
      "Moroccan tea",
      "Flight certificate",
    ],

    excluded: [
      "Personal expenses",
      "Tips and gratuities",
      "Optional extras",
      "Services not mentioned in the included section",
    ],

    guideSections: [
      {
        title: "Can Everybody Fly?",
        intro:
          "Most people can. You stand in the basket for the whole flight and climb over its side to get in, so you need to feel well that day. Some guests must ask first.",
        items: [
          {
            name: "Children",
            text: "Tell us their age and height before you book. The balloon team decides if they can fly.",
          },
          {
            name: "Pregnant guests",
            text: "Balloon flights are normally not advised during pregnancy, because a landing can be bumpy.",
          },
          {
            name: "Back, knee or heart problems",
            text: "Ask your doctor first and tell us, so we can check with the team.",
          },
          {
            name: "Fear of heights",
            text: "The balloon moves slowly and the basket has high sides, but only you know how you feel. Tell us if you are not sure.",
          },
        ],
      },
      {
        title: "What to Wear and Bring",
        items: [
          {
            name: "Warm clothes",
            text: "It is cold before sunrise, also in spring. Wear layers that you can take off later.",
          },
          {
            name: "Flat, closed shoes",
            text: "You walk on open ground before and after the flight, and the basket is not a place for heels or sandals.",
          },
          {
            name: "A phone or a small camera",
            text: "Leave big bags at the hotel, because there is not much space in the basket.",
          },
        ],
      },
      {
        title: "Good to Know Before You Book",
        items: [
          {
            name: "Choose an early day of your trip",
            text: "If the wind is too strong, the flight does not go. With free days after it, you can try again.",
          },
          {
            name: "Don't plan a long trip for the same morning",
            text: "The exact end depends on where the balloon lands. The afternoon is a better time for your next plan.",
          },
        ],
        links: [
          {
            label: "Marrakech guided tour in the Medina",
            href: "/activities/marrakech-tour-guide",
          },
          {
            label: "Day trips from Marrakech",
            href: "/day-trips",
          },
          {
            label: "3-day desert tour from Marrakech",
            href: "/tours/3-day-sahara-desert-tour-from-marrakech-to-merzouga",
          },
        ],
      },
    ],

    faq: [
      {
        question:
          "How long does the hot air balloon experience in Marrakech take?",
        answer:
          "The complete experience generally lasts around 3 to 4 hours, including pickup, transfer, flight preparation, the balloon ride, breakfast and return transportation.",
      },
      {
        question: "What time does the balloon flight start?",
        answer:
          "Pickup takes place early in the morning before sunrise. The exact departure time varies according to the season and is confirmed before the activity.",
      },
      {
        question: "Is hotel pickup included?",
        answer:
          "Yes. Transportation from Marrakech to the launch area and return transportation after the activity are included according to the confirmed pickup arrangements.",
      },
      {
        question: "How long is the actual balloon flight?",
        answer:
          "The flight lasts about 1 hour. The exact time depends on the weather and the wind.",
      },
      {
        question: "What happens if the weather is unsuitable?",
        answer:
          "Hot air balloon flights require suitable weather conditions and may be delayed, rescheduled or cancelled when conditions are considered unsafe.",
      },
      {
        question: "Is breakfast included?",
        answer:
          "Yes. A traditional Moroccan breakfast is included after the balloon flight.",
      },
      {
        question: "Who should ask before booking a balloon flight?",
        answer:
          "Please tell us before you book if you are pregnant, travel with small children or have a health problem. We check with the balloon team if you can fly.",
      },
    ],
  },

  {
    id: 2,

    slug: "marrakech-tour-guide",

    title: "Marrakech Guided Tour",

    badge: "GUIDED CITY TOUR",

    shortDescription:
      "See the old city with a local guide who knows the way. This private Marrakech guided tour takes 3 to 4 hours on foot, through the souks, the palaces and the small streets of the Medina.",

    seo: {
      title: "Marrakech Guided Tour | Private Walking Tour of the Medina",

      description:
        "Private Marrakech guided tour on foot: souks, Ben Youssef Madrasa, Bahia Palace and Jemaa el-Fna in 3 to 4 hours, in English, French or Spanish.",

      keywords: [
        "marrakech guided tour",
        "guided tour of marrakech",
        "marrakech guided tours",
        "marrakech tour guide",
        "marrakech private tour guide",
        "marrakech city tour",
        "private guide marrakech",
        "marrakech walking tour",
        "marrakech medina tour",
      ],
    },

    heroImage: {
      src: "/activities/guide1.webp",
      alt: "Marrakech tour guide walking through the historic Medina",
    },

    contentImage: {
      src: "/activities/guide2.webp",
      alt: "Guided Marrakech city tour through traditional souks and historic streets",
    },

    duration: "3–4 Hours",

    activityType: "Private",

    pickup: "Hotel / Riad Meeting Point",

    languages: ["English", "French", "Spanish"],

    highlights: [
      {
        title: "Local Marrakech Guide",
        icon: "group",
      },
      {
        title: "Historic Medina",
        icon: "landmark",
      },
      {
        title: "Traditional Souks",
        icon: "culture",
      },
      {
        title: "Historic Landmarks",
        icon: "map",
      },
      {
        title: "Walking Experience",
        icon: "walk",
      },
      {
        title: "Local Culture",
        icon: "culture",
      },
      {
        title: "Photo Opportunities",
        icon: "camera",
      },
      {
        title: "Private Experience",
        icon: "group",
      },
    ],

    overviewTitle: "About the Marrakech Guided Tour",

    overview: [
      "The Medina of Marrakech has hundreds of small streets, and most of them have no sign. On this Marrakech guided tour you don't look at a map. Your guide shows you the way, explains what you see and helps you in the shops if you want to buy something.",

      "It is a private walking tour, so only your group takes part. You walk slowly or fast, stop for photos or mint tea, and stay longer in the places you like.",

      "The tour stays inside Marrakech. The guide meets you at your riad, your hotel or a place in the center that is easy to find.",
    ],

    itineraryTitle: "Your Walk, Step by Step",

    itinerary: [
      {
        title: "Start: Meet Your Guide",
        description:
          "Your guide comes to your riad or hotel, or waits for you at the place we agreed. Tell him what you like: history, food, shopping or photos.",
      },
      {
        title: "Koutoubia and Jemaa el-Fna (about 30 minutes)",
        description:
          "You see the Koutoubia minaret from outside and walk over the main square, where the old city begins.",
      },
      {
        title: "The Souks (about 1 hour)",
        description:
          "Each street has its own work: leather, metal, wood, carpets and spices. You see people making things by hand.",
      },
      {
        title: "Ben Youssef Madrasa (about 40 minutes)",
        description:
          "An old Quran school with carved cedar wood and colorful tiles. It is one of the most beautiful buildings in the city.",
      },
      {
        title: "The Mellah (about 20 minutes)",
        description:
          "You walk through the old Jewish quarter, with its high houses and its market.",
      },
      {
        title: "Bahia Palace (about 45 minutes)",
        description:
          "Painted ceilings, quiet courtyards and gardens. The guide tells you who lived here and how.",
      },
      {
        title: "End of the Tour",
        description:
          "You finish near the palace, on the main square or close to your hotel. The guide can also show you a good place for lunch.",
      },
    ],

    included: [
      "Professional local Marrakech guide",
      "Private guided walking tour",
      "Visit to traditional souks",
      "Historical and cultural explanations",
      "Flexible walking pace",
    ],

    excluded: [
      "Entrance tickets to monuments",
      "Food and drinks",
      "Transportation unless arranged",
      "Personal expenses",
      "Tips and gratuities",
    ],

    guideSections: [
      {
        title: "What You Can See on a Guided Tour of Marrakech",
        intro:
          "Three to four hours is not enough for every monument. The walk above is an example, and your guide can change it for you. These are the places you can choose from.",
        items: [
          {
            name: "The souks",
            text: "Covered market streets for leather, metal, wood, carpets and spices, each with its own craft.",
          },
          {
            name: "Ben Youssef Madrasa",
            text: "A former Quran school with a courtyard of carved cedar, plaster and colorful tiles.",
          },
          {
            name: "Bahia Palace",
            text: "A 19th-century palace with painted ceilings, courtyards and gardens.",
          },
          {
            name: "The Mellah",
            text: "The old Jewish quarter, close to Bahia Palace, with its own streets and markets.",
          },
          {
            name: "Koutoubia Mosque",
            text: "The best-known minaret in the city. Visitors who are not Muslim see it from the outside and from the gardens.",
          },
          {
            name: "Jemaa el-Fna",
            text: "The main square, and a good place to end the tour before lunch or sunset.",
          },
        ],
      },
      {
        title: "Morning or Afternoon Tour?",
        items: [
          {
            name: "Morning",
            text: "Cooler and quieter, and the best time for the monuments. We recommend it in summer.",
          },
          {
            name: "Afternoon",
            text: "The souks are livelier, and you can finish near Jemaa el-Fna as the square fills up for the evening.",
          },
          {
            name: "Friday",
            text: "Some shops in the souks close for part of the day, so choose another day if shopping matters to you.",
          },
        ],
      },
      {
        title: "Good to Know Before the Tour",
        items: [
          {
            name: "Tickets",
            text: "Bahia Palace and Ben Youssef Madrasa have an entrance ticket. It is not in the price of the tour, and you pay it at the door.",
          },
          {
            name: "Clothes",
            text: "Wear flat shoes, because the streets are not even. Clothes that cover shoulders and knees are more comfortable in the old city.",
          },
          {
            name: "Shopping",
            text: "You don't have to buy anything. If you don't want to visit shops, tell your guide at the start.",
          },
          {
            name: "Heat",
            text: "From June to September, start in the morning and bring water and a hat.",
          },
        ],
      },
      {
        title: "Plan the Rest of Your Stay",
        links: [
          {
            label: "10 best things to do in Marrakech, with ticket prices and opening times",
            href: "/blog/10-best-things-to-do-in-marrakech",
          },
          {
            label: "3-day Marrakech itinerary",
            href: "/blog/the-ultimate-3-day-marrakech-itinerary-complete-travel-guide",
          },
          {
            label: "Day trips from Marrakech",
            href: "/day-trips",
          },
        ],
      },
    ],

    faq: [
      {
        question: "Do I need a guide in Marrakech?",
        answer:
          "You can visit the Medina alone, but the streets are easy to get lost in and most monuments have few explanations. A guide saves you time and tells you the stories behind the places, which is most useful on your first day.",
      },
      {
        question: "How long does a guided tour of Marrakech take?",
        answer:
          "It takes 3 to 4 hours. It depends on how fast you walk and how many monuments you go into.",
      },
      {
        question: "Is the Marrakech guided tour private?",
        answer:
          "Yes. The tour is private, so only the people in your booking take part.",
      },
      {
        question: "Where does the Marrakech city tour start?",
        answer:
          "At your riad or hotel, or at a place in the center that is easy to find. We agree on it when you book.",
      },
      {
        question: "Do we visit the souks?",
        answer:
          "Yes. You walk through the souks for about 1 hour. If you like shopping, you can stay longer.",
      },
      {
        question: "Are monument entrance tickets included?",
        answer:
          "No. You pay the tickets at the door of each monument. Our guide to the best things to do in Marrakech shows the ticket prices.",
      },
      {
        question: "What should I wear for the walking tour?",
        answer:
          "Flat, closed shoes and light clothes. In winter, bring a jacket, because mornings are cold.",
      },
      {
        question: "Which languages do the guides speak?",
        answer:
          "Guided tours are available in English, French and Spanish. Tell us your language when you book.",
      },
      {
        question: "Is the tour suitable for children?",
        answer:
          "Yes. Because the tour is private, your guide can walk more slowly, take breaks and choose a shorter route for families.",
      },
      {
        question: "How do I book a guided tour in Marrakech?",
        answer:
          "Send us a WhatsApp message with your date, the number of people and your hotel or riad. We confirm the guide, the meeting point and the price before you decide.",
      },
    ],
  },

  {
    id: 3,

    slug: "agafay-desert-experience",

    title: "Agafay Desert Tour from Marrakech",

    badge: "AGAFAY DESERT",

    shortDescription:
      "Go to the desert without a long drive. Agafay is about 45 minutes from Marrakech. You ride a camel, drink mint tea, watch the sunset over the hills and have dinner in the desert before we bring you back to your hotel.",

    seo: {
      title: "Agafay Desert Tour from Marrakech | Camel Ride & Dinner",

      description:
        "Agafay desert tour from Marrakech with hotel pickup, camel ride, mint tea and dinner included. Morning or evening, private or shared. Quads are extra.",

      keywords: [
        "agafay desert",
        "agafay desert tour from marrakech",
        "agafay desert from marrakech",
        "agafay desert dinner",
        "agafay desert marrakech",
        "agafay camel ride",
        "agafay quad",
      ],
    },

    heroImage: {
      src: "/activities/agafy1.webp",
      alt: "Agafay Desert landscape near Marrakech with Atlas Mountains views",
    },

    contentImage: {
      src: "/activities/agafy2.webp",
      alt: "Camel experience in the Agafay Desert near Marrakech",
    },

    duration: "4–6 Hours",

    activityType: "Shared / Private",

    pickup: "Hotel Pick-up & Drop-off",

    languages: ["English", "French", "Spanish"],

    highlights: [
      {
        title: "45 Minutes from Marrakech",
        icon: "map",
      },
      {
        title: "Camel Ride Included",
        icon: "camel",
      },
      {
        title: "Dinner Included",
        icon: "breakfast",
      },
      {
        title: "Desert Sunset",
        icon: "sunset",
      },
      {
        title: "Atlas Mountain Views",
        icon: "mountain",
      },
      {
        title: "Moroccan Mint Tea",
        icon: "culture",
      },
      {
        title: "Hotel Pickup and Return",
        icon: "transport",
      },
      {
        title: "Private or Shared",
        icon: "group",
      },
    ],

    overviewTitle: "About the Agafay Desert",

    overview: [
      "Agafay is a stone desert about 30 to 40 km southwest of Marrakech. You see open hills in brown and gold colors, with the Atlas Mountains behind them. In winter there is often snow on the mountains.",

      "It is a good choice if you have only a few days in Marrakech. You leave the city, feel the quiet of the desert and sleep in your own hotel the same night.",

      "Agafay has no big sand dunes. If you dream of high orange dunes, you need Merzouga in the Sahara, and at least 2 days. We tell you this before you book, so you choose the right desert.",
    ],

    itineraryTitle: "Your Evening in Agafay, Step by Step",

    itinerary: [
      {
        title: "Pickup in Marrakech",
        description:
          "We pick you up in the afternoon at your hotel or riad. If your riad is inside the medina, we meet you at the nearest place a car can reach. The time changes with the season, so that you are there for the sunset.",
      },
      {
        title: "Drive to Agafay (about 45 minutes)",
        description:
          "You leave the city and drive southwest, until the houses stop and the stone hills begin.",
      },
      {
        title: "Mint Tea",
        description:
          "You arrive in the desert, drink a Moroccan tea and have time for the first photos.",
      },
      {
        title: "Camel Ride",
        description:
          "You ride slowly over the hills. The people who take care of the camels help you to get on and off. If you booked a quad or a buggy, you do it at this time of the day too.",
      },
      {
        title: "Sunset",
        description:
          "The hills change color and the Atlas Mountains are in front of you. This is the best moment for photos.",
      },
      {
        title: "Dinner in the Desert",
        description:
          "You have a Moroccan dinner in Agafay. Tell us before if you are vegetarian or cannot eat something.",
      },
      {
        title: "Back to Marrakech",
        description:
          "We drive you back to your hotel or riad, or to the nearest place a car can reach.",
      },
    ],

    included: [
      "Pickup and return in Marrakech",
      "Transport to Agafay and back",
      "Camel ride",
      "Moroccan mint tea",
      "Dinner in the desert",
      "Time for the sunset and photos",
    ],

    excluded: [
      "Quad or buggy ride (extra)",
      "Personal expenses",
      "Tips",
    ],

    guideSections: [
      {
        title: "Morning or Evening?",
        intro:
          "You can go to Agafay in the morning or in the evening. The camel ride and the drive are the same.",
        items: [
          {
            name: "Evening",
            text: "The most popular choice. You see the sunset and have dinner in the desert. In summer it is also cooler than the middle of the day.",
          },
          {
            name: "Morning",
            text: "Quiet, with soft light and clear views of the mountains. It is good for families with small children, or if you have other plans in the evening.",
          },
        ],
      },
      {
        title: "Quads and Buggies in Agafay",
        intro:
          "You can add a quad or a buggy ride to your trip. It is extra, so tell us when you book and we give you the price.",
        items: [
          {
            name: "Quad",
            text: "You drive over the stone hills behind a guide. You don't need to have done it before.",
          },
          {
            name: "Buggy",
            text: "You sit next to each other, with a belt. It is a good choice for two people who want to go together.",
          },
          {
            name: "Children",
            text: "Tell us how old they are, and we tell you what they can do.",
          },
        ],
      },
      {
        title: "Agafay or Merzouga?",
        intro: "Both are called desert, but they are very different.",
        items: [
          {
            name: "Agafay",
            text: "Stone hills, about 45 minutes from Marrakech, 4 to 6 hours in total. You sleep in Marrakech.",
          },
          {
            name: "Merzouga",
            text: "High sand dunes in the Sahara, about 9 to 10 hours by car from Marrakech. You need 2 days or more, with a night in a desert camp.",
          },
        ],
        links: [
          {
            label: "3 day desert tour to Merzouga",
            href: "/tours/3-day-sahara-desert-tour-from-marrakech-to-merzouga",
          },
          {
            label: "All tours from Marrakech",
            href: "/marrakech-tours",
          },
        ],
      },
      {
        title: "What to Wear and Bring",
        items: [
          {
            name: "Clothes",
            text: "Long trousers are best for the camel ride, with closed shoes.",
          },
          {
            name: "For the evening",
            text: "Bring a jacket. The desert gets cold after sunset, also in spring and autumn. In winter bring a warm one.",
          },
          {
            name: "For the day",
            text: "Bring sun cream, sunglasses and a hat or a scarf against the dust.",
          },
        ],
      },
    ],

    faq: [
      {
        question: "How far is the Agafay Desert from Marrakech?",
        answer:
          "About 30 to 40 km. The drive takes about 45 minutes, a little more when there is a lot of traffic.",
      },
      {
        question: "How long does the Agafay tour take?",
        answer:
          "4 to 6 hours in total, with the drive from Marrakech and back.",
      },
      {
        question: "Is dinner included?",
        answer:
          "Yes. A Moroccan dinner in the desert is included in the evening trip. If you go in the morning, ask us about the food when you book.",
      },
      {
        question: "Is the camel ride included?",
        answer: "Yes. The camel ride is always included.",
      },
      {
        question: "Can I ride a quad or a buggy in Agafay?",
        answer:
          "Yes. It is extra. Tell us when you book, and we send you the price and prepare it for you.",
      },
      {
        question: "Are there sand dunes in Agafay?",
        answer:
          "No. Agafay is a stone desert with hills. For high sand dunes, choose a tour of 2 days or more to Merzouga.",
      },
      {
        question: "Can we go in the morning?",
        answer:
          "Yes. We pick you up in the morning or in the afternoon for the evening trip. Tell us what you prefer.",
      },
      {
        question: "Is it a private or a shared tour?",
        answer:
          "You can choose. In a private tour only your group is in the car. In a shared tour you travel with other guests.",
      },
      {
        question: "Can we sleep in Agafay?",
        answer:
          "This tour is a day trip, so you sleep in Marrakech. If you want a night in a desert camp, look at our tours to Merzouga or Zagora.",
      },
      {
        question: "How do I book?",
        answer:
          "Send us your date, the number of people and the name of your hotel on WhatsApp. We answer you with the pickup time and the price.",
      },
    ],
  },
];


export function getActivityBySlug(slug: string): Activity | undefined {
  return activities.find((activity) => activity.slug === slug);
}

export function getActivitySlugs(): string[] {
  return activities.map((activity) => activity.slug);
}

export function getActivitiesCards(): ActivityCard[] {
  return activities.map((activity) => ({
    id: activity.id,
    slug: activity.slug,
    title: activity.title,
    badge: activity.badge,
    shortDescription: activity.shortDescription,
    heroImage: activity.heroImage,
    duration: activity.duration,
    activityType: activity.activityType,
    pickup: activity.pickup,
  }));
}