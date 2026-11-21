export const siteConfig = {
  businessName: "Clint Portfolio",
  founderName: "Clint McPherson",
  founderTitle: "Master Healthy Hair Specialist",
  experienceYears: "20+",
  phone: "(202) 567-1190",
  phoneRaw: "+12025671190",
  whatsappNumber: "12025671190",
  email: "clintportfolio@gmail.com",
  emailAlt: "clintportfolio@yahoo.com",
  instagram: "https://instagram.com/ctosy_3h",
  instagramHandle: "@ctosy_3h",
  tiktok: "https://www.tiktok.com/@ctosy3h?lang=en",
  tiktokHandle: "@ctosy3h",
  location: "Washington, DC / DMV Area",
  serviceNote: "Serving Washington, DC & the DMV • Clients Travel Nationwide & From New York",

  taglineKicker: "The Revolution in Black Haircare is here in",
  taglineBold: "One Treatment",
  taglineFocus1: "Black Women",
  taglineFocus2: "Your Hair",
  taglineClosing: "will never be the same again.",

  poweredBy: "Powered by Glyoxylic Carbocysteine Technology + Keratin Protein, Abaco Neem Oil and multiple vitamins",

  themeColors: {
    primary: "#cda24f", // Main gold theme color
    accent: "#cda24f",  // Main gold theme color
    dark: "#18181b",    // deep charcoal text
    lightBg: "#faf9f6", // warm luxury ivory
    cardBg: "#ffffff",
    border: "#e7e5e4",
  }
};

// Exact 6 Pain Points specified by Clint in changes.txt
export const painPoints = [
  {
    number: "1",
    headline: "Humidity & Summer Heat Reversion",
    text: "After your Silk Press, your hair \"Reverts\" because of humidity, or the Summer Heat? Also, what about the symptoms of Menopause?",
    tag: "Reversion & Frizz"
  },
  {
    number: "2",
    headline: "Hair vs. Health Dilemma",
    text: "Not wanting to exercise because of your Hair, and sweating it out. And you having to choose between your Hair and your Health.",
    tag: "Workout Freedom"
  },
  {
    number: "3",
    headline: "Wash Day Exhaustion & Childhood Tears",
    text: "Think about your kids here, and you. How about manageability? The crying you and now our kids dealt with and are dealing with during Wash days. The detangling, the blow out. Etc. Isn't it time that we close this book on the difficulty of managing our hair?",
    tag: "Kids & Manageability"
  },
  {
    number: "4",
    headline: "\"The Shrinkage is Real\" Trap",
    text: "Cabinets filled with all these products that didn't work, and yet, when you do your Wash-n-Go, it still confirms that \"The Shrinkage is Real.\"",
    tag: "Wash-n-Go Shrinkage"
  },
  {
    number: "5",
    headline: "Dryness, Breakage & Stunted Growth",
    text: "Hair that's prone to breakage and dryness, that doesn't grow the long hair you desire.",
    tag: "Length Retention"
  },
  {
    number: "6",
    headline: "Damaging Braids & Default Styles",
    text: "Defaulting to braids during the Summer that can tear up your hairline. Or Wigs etc.",
    tag: "Hairline Protection"
  }
];

export const painPointsBridge = {
  question1: "Do you know anyone with these struggles?",
  question2: "Also, do you want to be free from these limitations so you can enjoy Long, Healthy, Refined, easy to manage Hair, Beautiful Hair that gives you Flexibility?"
};

// Exact 5 Expectations after treatment specified by Clint in changes.txt
export const treatmentExpectations = [
  {
    number: "1",
    title: "Effortless Manageability & Tear-Free Wash Days",
    quote: "\"Shrinkage is not Real anymore\"",
    description: "In our clients' own words: way easier to Wash, Comb through, Blowdry & Style their own Hair. Resulting in Soft, Smooth, Shiny and Refined looking Healthy Hair that's Humidity & Heat Resistant. Even kids 10+ years are doing their own Wash-n-Go with ease and believe me the \"Shrinkage is not Real anymore.\"",
    benefit: "Humidity & Heat Resistant"
  },
  {
    number: "2",
    title: "Elongated Defined Curl Pattern",
    quote: "\"No Heavy Costly Products\"",
    description: "It will bring out your Elongated Defined Curl Pattern so your Wash-n-Go styles will be easy and Beautiful without the need for all the Heavy Costly Products. And, the \"Shrinkage is Not Real anymore.\"",
    benefit: "Weightless Definition"
  },
  {
    number: "3",
    title: "Best of Both Worlds",
    quote: "\"Enjoy the best of Both worlds\"",
    description: "Therefore, you can go between Wash-n-Go styles without the Shrinkage, and your Straighter styles without the fear of \"Reverting\" in Sweltering Summer Heat or Humid weather conditions, and Menopausal symptoms.",
    benefit: "Dual Styling Freedom"
  },
  {
    number: "4",
    title: "Workout Freedom Without Fear",
    quote: "\"Live your life not being bound by your Hair\"",
    description: "You'll have the confidence to Workout/Exercise without the fear of your Hair reverting. \"No more Stressing between your Hair and your Health.\" \"Live your life not being bound by your Hair.\"",
    benefit: "Sweat-Proof Results"
  },
  {
    number: "5",
    title: "Longer, Healthier Hair That Thrives",
    quote: "\"Break Free and be Happy with your own Hair\"",
    description: "Hair that's growing Long, Refined Healthy that gets Healthier and Healthier. Break free and be happy with your own natural hair.",
    benefit: "Continuous Growth"
  }
];

// New Client Video & Multi-Angle Photo Transformations from _temp_assets
export const newClientShowcases = [
  {
    id: "client-1",
    label: "Client Transformation 1",
    tagline: "4-Angle Progressive Transformation & Flow",
    description: "Multi-step visual documentation of healthy hair elasticity, sleek silk-press flow, and weightless density.",
    video: "/media/vdo11.mp4",
    videoPoster: "/media/vdo11-thumb.jpg",
    photos: [
      { src: "/media/prr11.jpeg", label: "Length & Density View" },
      { src: "/media/prr12.jpeg", label: "Silk Press Reflection" },
      { src: "/media/prr13.jpeg", label: "Full Movement Profile" },
      { src: "/media/prr14.jpeg", label: "Precision Sealed Ends" },
    ]
  },
  {
    id: "client-2",
    label: "Client Transformation 2",
    tagline: "Bouncy Voluminous Layers & Sheen",
    description: "Silky bounce and movement that resists humidity and stays flowing throughout the day.",
    video: "/media/vdo21.mp4",
    videoPoster: "/media/vdo21-thumb.jpg",
    photos: [
      { src: "/media/prr21.jpeg", label: "Bouncy Layers & Volume" }
    ]
  },
  {
    id: "client-3",
    label: "Client Transformation 3",
    tagline: "Weightless Silk Texture & Mirror Shine",
    description: "Complete elimination of frizz with natural healthy cuticle alignment from roots to ends.",
    video: "/media/vdo31.mp4",
    videoPoster: "/media/vdo31-thumb.jpg",
    photos: [
      { src: "/media/prr31.jpeg", label: "Mirror Shine Finish" }
    ]
  }
];

// Sarai's Transformation (The Special Canva & Last Testimony Set from changes.txt lines 51-54)
export const saraiCaseStudy = {
  clientName: "Sarai",
  badge: "Featured Client Spotlight",
  headline: "Sarai's Hair in Straight Style & Wash-n-Go Definition",
  description: "This keratin treatment is not your typical Keratin treatment. It transforms your hair—leaving it softer, stronger, and easy to style. It resists humidity and sweat, helping your sleek look last longer without the frizz. Experience the upgrade for yourself.",
  photos: [
    {
      src: "/media/This is her hair in a straight style. Sarai is her name.jpeg",
      title: "Sarai's Hair in Straight Style",
      caption: "Glass-like silk press with natural body, flowing movement, and zero frizz."
    },
    {
      src: "/media/This go with the last testimony.jpeg",
      title: "Curls & Wash-n-Go Softness",
      caption: "Soft, defined curl formation without heavy gels or crunch."
    },
    {
      src: "/media/This one too.jpeg",
      title: "Healthy Density & Length",
      caption: "Retaining full density and moisture with sealed cuticle protection."
    }
  ]
};

// Verified Authentic Testimonies & Stories
export const testimonials = [
  {
    name: "Adia",
    badge: "Verified Video Review",
    tag: "Silk Press & Curls",
    video: "/media/adia-testimonial.mp4",
    quote: "The results of the keratin treatment have completely exceeded my expectations. My hair is dramatically softer, shinier, and easier to manage while still feeling healthy and full. Wash days and blow dries are so much faster now, detangling is easier, and I’ve noticed significantly less shedding overall.",
    quoteExtra: "My silk presses have so much movement and shine without feeling stiff or heavy, and my flexi rod sets come out incredibly smooth, bouncy, and defined with amazing hold. The curls last longer, stay soft, and look polished without needing a ton of product!"
  },
  {
    name: "Collegiate Track Athlete",
    badge: "Trains 6 Days A Week",
    tag: "Sweat & Workout Proof",
    quote: "Clint did an amazing job. I’ve been wanting to get Keratin for a while but my mom hesitated until talking to Clint who’s done her hair for over 20 years. He’s knowledgeable and professional so she trusted his opinion. Plus his Keratin doesn’t use formaldehyde which is safer.",
    quoteExtra: "As a track athlete I have practice 6 days a week and meets almost every week. Before the Keratin my hair wouldn’t grow and was difficult to style with my schedule. But now it’s super soft and manageable. I can easily style it on my own and it’s starting to grow again because I don’t have to put as much heat on it anymore!"
  },
  {
    name: "Patricia",
    badge: "Loyal Client",
    tag: "Transitioned from Perms & Braids",
    quote: "Prior to getting a keratin treatment I was always challenged with what to do with my hair in the summer heat. Perms worked for a while but eventually resulted in hair damage, breakage and concern about chemical absorption through my scalp. So I tried braids, knotless braids — both caused damage to my hairline.",
    quoteExtra: "Then my daughter suggested asking Clint about keratin. I have had two treatments. My hair feels soft, it’s flowing, does not look dry and is manageable. I can workout in the gym and go to an event later that night and my hair looks great! I recommend keratin to all black women, we finally have an answer to beautiful healthy hair."
  },
  {
    name: "Veronica Sintrell",
    badge: "Growth Milestone",
    tag: "Past-Shoulder Growth",
    quote: "My hair would only grow so long and then it needed to be cut due to split ends. Clint recommended and then gave me a keratin treatment approximately 6 months ago. Since then my hair has grown longer than it ever has in my life. It is way past my shoulders and has exceeded my expectations.",
    quoteExtra: "It is longer, thicker, and so lustrous. I often receive compliments from both friends and strangers on the bounciness and texture of my hair. The keratin treatments have been a game changer in my hair growth journey."
  },
  {
    name: "Sharon",
    badge: "15+ Year Loyal Client",
    tag: "Gray Hair & Rainy Days",
    quote: "My keratin treatment has been really remarkable for me because it helped me to manage my gray hair, making it look neat and allowing me to feel confident. When I shampoo and condition my hair, I can literally comb through it, without it tangling up on me.",
    quoteExtra: "Right now, even though it’s a rainy and cloudy day, my curls are still locked in, and my hair remains bouncy and well-behaved. I’m so glad that I trusted Clint whom I’ve been going to for more than 15 years to do this treatment."
  },
  {
    name: "Madison & Mother",
    badge: "Kids & Wash-n-Go",
    tag: "Tear-Free Detangling",
    quote: "I tried this keratin treatment and my hair feels super soft, smooth, and much easier to detangle now. It made brushing so much quicker and way less frustrating.",
    quoteExtra: "Mom's note: 'I’ve also noticed that both my hair & my daughter’s have been growing, which makes me even happier! Thank you, Clint, for taking such good care of our hair 🥰'"
  },
  {
    name: "4C Home Wash Test",
    badge: "Real Home Wash Result",
    tag: "4C Coils Elongated",
    quote: "After the initial treatment, my hair felt amazing. That’s to be expected. The real test came when I had to wash it myself at home. After the wash my hair felt just as amazing and the comb just glided through even before I added conditioner! My 4C tight curls became loose and elongated. It's now a month and my hair still looks healthy."
  },
  {
    name: "Dedicated NYC Traveler",
    badge: "Travels From New York",
    tag: "Master Artistry",
    quote: "I just want to give Clint raving reviews. He is knowledgeable, professional, and I wouldn’t let anyone else touch my hair. Getting the keratin treatment was the best decision I ever made.",
    quoteExtra: "I don’t like to put harsh chemicals in my hair and flat ironing didn't last because my hair would sweat. Nobody will do it like Clint. I travel to him from New York! Trust me he is the best."
  }
];

// Authentic WhatsApp text receipts
export const textReceipts = [
  {
    src: "/media/testi-1.jpeg",
    title: "Summer Heat & Workout Update",
    caption: "Client reports hair stayed looking fabulous throughout sweltering summer heat and gym sessions."
  },
  {
    src: "/media/testi-2.jpeg",
    title: "1-Year Hair Growth Praise",
    caption: "'People questioning if I have weave or wig. No baby, this long hair is all mine!'"
  },
  {
    src: "/media/testi-3.jpeg",
    title: "Mother & Daughter Growth Update",
    caption: "'Both my hair and my daughter's have been growing! Thank you, Clint.'"
  },
  {
    src: "/media/mor-testies.jpeg",
    title: "Direct WhatsApp Message Flow",
    caption: "Real messages sent to Clint after workouts, travel, and rainy days."
  }
];

// Documented Before & After Case Studies from Clint McPherson
export const clientCaseSlides = [
  {
    id: 1,
    title: "Complete 4-Step Hair Freedom Progression",
    subtitle: "From severe shrinkage to straight flow, wet detangling, and weightless natural wash-n-go",
    image: "/media/canva/0001.png",
    highlight: "Full Treatment Cycle"
  },
  {
    id: 2,
    title: "Young Client: Wash-n-Go Shrinkage vs. Sleek Straight Style",
    subtitle: "Left: Extreme shrinkage before treatment. Right: Silky straight style with natural bounce and zero heat reversion.",
    image: "/media/canva/0002.png",
    highlight: "Zero Reversion"
  },
  {
    id: 3,
    title: "Wash-n-Go Redefined: Zero Heavy Products Needed",
    subtitle: "Left: During wash-n-go. Right: Dry defined elongated coils without heavy oils or creams.",
    image: "/media/canva/0003.png",
    highlight: "\"Shrinkage is not Real anymore\""
  },
  {
    id: 4,
    title: "Natural Wash-n-Go vs. Polished Salon Style",
    subtitle: "Left: 'The Shrinkage is Real Ha!' before treatment. Right: Polished finish with effortless movement.",
    image: "/media/canva/0004.png",
    highlight: "Effortless Detangling"
  },
  {
    id: 5,
    title: "Wash-n-Go Definition: Just Lightweight Mousse",
    subtitle: "Wash-n-Go after treatment without heavy butters or buildup — pure weightless coil definition.",
    image: "/media/canva/0005.png",
    highlight: "Just Mousse Needed"
  },
  {
    id: 6,
    title: "Dual Styling Freedom: Glass Straight & Weightless Curls",
    subtitle: "Seamlessly switch between glass straight styles and wash-n-go with just mousse.",
    image: "/media/canva/0006.png",
    highlight: "Dual Styling"
  },
  {
    id: 7,
    title: "Straight Hair Flow vs. Defined Wash-n-Go Curls",
    subtitle: "Switch effortlessly between high-gloss sleek straight hair and natural curl pattern without fear of humidity reversion.",
    image: "/media/canva/0007.png",
    highlight: "Best of Both Worlds"
  },
  {
    id: 8,
    title: "Severe Shrinkage Before vs. Defined Elongation with Just Mousse",
    subtitle: "Left: 'The Shrinkage is Real Ha!' before treatment. Right: Wash-n-Go with just mousse — shrinkage completely eliminated.",
    image: "/media/canva/0008.png",
    highlight: "Shrinkage Eliminated"
  },
  {
    id: 9,
    title: "Coil Elongation & Soft Texture Transformation",
    subtitle: "Dramatic visual difference in natural coil elongation, moisture balance, and easy comb-through.",
    image: "/media/canva/0010.png",
    highlight: "Coil Elongation"
  },
  {
    id: 10,
    title: "Long-Term Growth Tracking: April to November",
    subtitle: "Documented length retention past shoulders with healthy, sealed ends over 7+ months.",
    image: "/media/canva/0012.png",
    highlight: "Documented Length Growth"
  },
  {
    id: 11,
    title: "Healthy Density & Length Retention Milestone",
    subtitle: "Ongoing visual tracking of full cuticle sealing, elasticity, and visible hair retention.",
    image: "/media/canva/0014.png",
    highlight: "Retention Milestone"
  }
];

export const canvaComparisons = clientCaseSlides;

// Additional authentic portfolio pictures
export const additionalPortfolio = [
  { src: "/media/portfolio-1.jpeg", title: "Glass Silk Press Flow" },
  { src: "/media/portfolio-2.jpeg", title: "Bouncy Layers & Full Movement" },
  { src: "/media/portfolio-3.jpeg", title: "Lustrous Length Past Shoulders" },
  { src: "/media/portfolio-4.jpeg", title: "Sealed Healthy Ends & Sheen" },
  { src: "/media/portfolio-5.jpeg", title: "Natural Full Density Growth" },
  { src: "/media/portfolio-6.jpeg", title: "Featherweight Soft Detangle" },
  { src: "/media/portfolio-split-1a.jpg", title: "Precision Cut Profile" },
  { src: "/media/portfolio-split-2a.jpg", title: "Textured Bob & Color Tone" },
  { src: "/media/portfolio-split-3a.jpg", title: "Layered Texture & Silkiness" },
  { src: "/media/portfolio-split-4a.jpg", title: "Elongated Soft Natural Waves" },
];

// Frequently Asked Questions
export const faqs = [
  {
    q: "Does this keratin treatment contain harsh formaldehyde or toxic fumes?",
    a: "No. Clint strictly uses advanced Glyoxylic Carbocysteine technology paired with pure keratin protein and rare Abaco Neem Oil. There is zero formaldehyde, zero burning lye, and no stinging fumes. It is completely gentle, safe, and nourishing for your scalp and hair."
  },
  {
    q: "Will I lose my natural curl pattern permanently?",
    a: "Never. Unlike permanent chemical relaxers that dissolve your hair bonds forever, Clint's treatment gently softens tight curl tension. When you wash your hair, your natural coils remain healthy, bouncy, and defined. You get the best of both worlds: effortless wash-n-go curls OR silky bouncy flat-iron styles."
  },
  {
    q: "Can I workout, sweat at the gym, and shower without my hair puffing up?",
    a: "Yes! This is the #1 freedom Black women love about Clint's treatment. His clients include competitive track athletes training 6 days a week, daily gym-goers, and women experiencing hot flashes. Your hair resists humidity and sweat without reverting into an unmanageable state."
  },
  {
    q: "How much time will this save on my wash days?",
    a: "Our clients consistently report cutting 2-day wash days down to under 2 hours. Because the hair cuticle is sealed from within, wet detangling takes just minutes — wide-tooth combs slide right through before conditioner is even applied."
  },
  {
    q: "Is this safe for young girls / kids?",
    a: "Yes! Because the formula is formaldehyde-free and non-caustic, Clint treats young girls with tender scalps (such as Madison). Mothers praise the tear-free detangling, painless morning brushing, and healthy ongoing growth."
  },
  {
    q: "How long does one treatment last?",
    a: "One treatment typically lasts between 3 to 6 months depending on how often you wash your hair and your home care routine. Clint provides simple, gentle recommendations to keep your hair looking fresh month after month."
  },
  {
    q: "How do I book an appointment with Clint?",
    a: "You can complete the quick questionnaire on this page, send Clint a direct message on WhatsApp (+1 202-567-1190), or call him directly at (202) 567-1190. Appointments are scheduled with personal care."
  }
];

export const headerConfig = {
  announcement: "100% Formaldehyde-Free Glyoxylic Keratin • Washington, DC",
  promoBadge: "🎉 $50 OFF First 100 Clients",
  phone: "(202) 567-1190",
  whatsappText: "WhatsApp",
  digitalCardBtn: "Digital Card",
  questionnaireBtn: "Take Questionnaire"
};

export const bookingConfig = {
  kicker: "Connect With Clint",
  promo: "🎁 $50 OFF First 100 Clients",
  title: "Schedule Your Consultation",
  subtitle: "Have questions or ready to book? Clint McPherson personally consults with each client to ensure complete safety and results. Lock in $50 OFF when you schedule now.",
  phoneTitle: "Direct Phone / Call",
  whatsappTitle: "WhatsApp Chat Directly",
  specialistTitle: "Clint McPherson",
  specialistSub: "Master Healthy Hair Specialist • 20+ Years"
};

export const footerConfig = {
  quote: "\"One Treatment & Black Women, Your Hair will never be the same again.\"",
  description: "Master Healthy Hair Care by Clint McPherson. Over 20 years dedicated to the crown of Black women. Powered by Glyoxylic Carbocysteine Technology, Keratin Protein, and Abaco Neem Oil.",
  cardButton: "Save Clint's Digital Business Card",
  copyright: "© 2026 Clint Portfolio • Clint McPherson. All Rights Reserved."
};

export const sectionStyles = {
  announcementBar: {
    bg: "#1c1917",
    textColor: "#f5f5f4",
    paddingY: "py-2",
    borderColor: "#000000",
    borderWidth: "1px"
  },
  navbar: {
    bg: "#ffffff",
    textColor: "#1c1917",
    paddingY: "py-2.5",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  hero: {
    bg: "#faf9f6",
    textColor: "#1c1917",
    paddingY: "py-16 sm:py-24",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  struggles: {
    bg: "#faf9f6",
    textColor: "#1c1917",
    paddingY: "py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  transformations: {
    bg: "#faf9f6",
    textColor: "#1c1917",
    paddingY: "py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  questionnaire: {
    bg: "#ffffff",
    textColor: "#1c1917",
    paddingY: "py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  expectations: {
    bg: "#faf9f6",
    textColor: "#1c1917",
    paddingY: "py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  booking: {
    bg: "#ffffff",
    textColor: "#1c1917",
    paddingY: "py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  faq: {
    bg: "#faf9f6",
    textColor: "#1c1917",
    paddingY: "py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  footer: {
    bg: "#1c1917",
    textColor: "#d6d3d1",
    paddingY: "pt-16 pb-24",
    borderColor: "#292524",
    borderWidth: "1px"
  }
};

