export const _schemaVersion = 3;

export const siteConfig = {
  businessName: "Clint Portfolio",
  founderName: "Clint McPherson",
  founderTitle: "Master Healthy Hair Specialist",
  experienceYears: "20+",
  phone: "(202) 567-1190",
  phoneRaw: "+12025671190",
  whatsappNumber: "12025671190",
  email: "clintportfolio@yahoo.com",
  emailAlt: "clintportfolio@yahoo.com",
  instagram: "https://instagram.com/ctosy_3h",
  instagramHandle: "@ctosy_3h",
  tiktok: "https://www.tiktok.com/@ctosy3h?lang=en",
  tiktokHandle: "@ctosy3h",
  location: "Washington, DC / DMV Area",
  serviceNote: "Serving Washington, DC & the DMV • Clients Travel Nationwide & From New York",

  // SEO & Brand Assets
  seoTitle: "Clint Portfolio | One Treatment + Black Women's Hair Will Never Be The Same Again",
  seoDescription: "Experience healthy hair liberation with Clint Portfolio. Formaldehyde-free Glyoxylic Carbocysteine & pure Keratin treatment with exclusive Abaco Neem Oil. Humidity-proof, sweat-proof, effortless wash days.",
  logoTransparent: "/media/clint-logo-transparent.png",
  logoLight: "/media/clintportfolio-logo-light.png",
  favicon: "/media/brand-symbol.png",
  voiceoverAudio: "/media/tagline-voice.mp3",
  voiceoverLabel: "Clint's Voice",

  // PDF Page 1
  taglineKicker: "The Revolution in Black Haircare",
  taglineSubKicker: "is here",
  taglineBold: '"One Treatment"',
  taglineConnector: "&",
  taglineFocus1: 'My "Black Women,',
  taglineFocus2: 'your “HAIR”',
  taglineClosing: "will never be the same again!",

  // PDF Page 2
  formulationIntro: "This is not your typical Keratin treatments of the past.",
  formulationLead: "This is",
  poweredBy: "Powered by Glyoxylic Carbocysteine Technology, Keratin Protein, Certified Organic Neem Oil, Vitamins, Shea Butter, and so much more",
  neemOilImage: "/media/pdf_assets/page_2_img_1.jpeg",

  // PDF Page 3 (Autoplay video)
  page3Video: "/media/page3-texture-video.mp4",
  promoVideo: "/media/updated-voiced.mp4",

  // PDF Page 4
  painPointsTitle: "Ladies, can you relate to any of these struggles?",

  // PDF Page 9
  expectationsTitle: 'So, What will this "One Treatment" do for me, you ask?',

  // Testimonials Slider Headings
  testimonialsHeading: "Testimonial",
  testimonialsClosingQuote: "All these beautiful Black women can't be wrong",

  themeColors: {
    primary: "#cda24f",
    accent: "#cda24f",
    dark: "#18181b",
    lightBg: "#faf9f6",
    cardBg: "#ffffff",
    border: "#e7e5e4",
  }
};

// Exact 6 struggles from PDF Page 4
export const painPoints = [
  {
    number: "1",
    text: 'After your Silk Press, your hair “Reverts” because of humidity, or the Summer heat, or Menopausal symptoms.',
  },
  {
    number: "2",
    text: "Not choosing to exercise for fear of sweating out your style",
  },
  {
    number: "3",
    text: "Wash days can be a 2 days process for some. The experience is real: kids crying during the Shampoo, Detangling & Blowdry process.",
  },
  {
    number: "4",
    text: "The Shrinkage is Real fear: you want to wear your natural curls, it requires many heavy products, but it still Shrinks. Can be very Costly, right?",
  },
  {
    number: "5",
    text: "The frustration with trying to grow your hair long and not getting the results you desire.",
  },
  {
    number: "6",
    text: "Having to default to braids, wigs, weaves etc which can cause long-term hair issues.",
  }
];

// Exact 6 benefits from PDF Pages 9, 10, 11 (+ Page 14 attached), 12, 15
export const treatmentExpectations = [
  {
    number: "1",
    title: 'Effortless "Manageability" and Way easier wash days.',
    description: "In our clients own words, way easier Wash & Detangling, Blowdrying and Styling my own hair.",
  },
  {
    number: "2",
    title: '"The Shrinkage is not Real anymore"',
    description: "A more Defined Elongated Curl pattern, so Wash-n-Go styles will be easy and beautiful without the need for all the heavy costly products.",
  },
  {
    number: "3",
    title: "The Best of both Worlds",
    description: 'Go between straight styles that doesn’t revert due to weather conditions, Menopausal symptoms, and your Wash-n-Go without the shrinkage. “The Shrinkage is not Real Anymore”',
    image: "/media/pdf_assets/page_10_img_1.jpeg",
  },
  {
    number: "4",
    title: "Work out Freedom/ time freedom",
    description: "Live your life, exercise. No need to choose between your health and your hair. No more Hair bondage",
    // PDF Page 14 attached to Page 11
    image: "/media/pdf_assets/page_14_img_1.jpeg",
    attachedQuote: "Your Good morning! Okay so I wanted to get back to you with an update. This is my hair after I just finished an intense workout that including running. I also worked out outside on Tuesday and yesterday I worked out. My roots minimally swelled up and I’m dripping in sweat. I can honestly say that if I had any doubts, they're all gone! This was a great decision to allow me to freely workout. I can’t thank you enough!",
  },
  {
    number: "5",
    title: "Longer, Healthier Hair that will continue growing and being healthier.",
    description: "Break free and be happy with your own hair.",
    // PDF Page 12 testimonial attached to #5
    attachedQuote: "For me I love that my hair is growing again. I was stuck at a length for years and then the ends would split. Now, it's shiny, healthy and thriving. From wash, to blow dry to flat iron I’m done in one hour. I only pass thru the hair once with the flat iron. If my scarf falls off at night my edges are not sweated out and messy. It’s the same word for me. Easy breezy. No stress hair and I love it. I sing your praises everywhere I go.",
  },
  {
    number: "6",
    description: "Hair that's just simply Beautiful, Refined, Shiny, Healthy. You'll be complimented more on your Hair than your style.",
  }
];

// Pasted Testimonials (NOT in slideshow): PDF Pages 5, 6+7 (connected), and 8
export const pastedTestimonials = [
  {
    id: "page-5-c-nicole",
    name: "-C. Nicole",
    image: "/media/pdf_assets/page_5_img_1.jpeg",
    quote: "I loved my keratin treatment! My hair was noticeably easier to wash, blow-dry, and style on my own. But what really impressed me was the first time I wet my hair after that initial style—my natural curl pattern was popping! I got the manageability I wanted without losing my curls. Such a great result!"
  },
  {
    id: "page-6-7-india",
    title: "An 11 year old doing her own Wash-n-Go",
    image: "/media/pdf_assets/page_6_img_1.jpeg",
    quote: "So for me as a mother with India the keratin gave us freedom. No more tears detangling her hair. For the first time ever she can do her own hair and it’s consistently beautiful. Doesn’t require multiple products. It’s just made life so easy."
  },
  {
    id: "page-8-workout",
    quote: "Hey Clint! I just wanted to give you an update on my hair. I worked out three times this week. I’m so upset that you didn’t tell me about this keratin treatment sooner! 🤣🤣🤣"
  }
];

// Individual Section after Expectations: PDF Page 16 (1-Year Transformation)
export const featuredOneYearTestimonial = {
  id: "one-year-transformation",
  image: "/media/pdf_assets/page_16_img_1.jpeg",
  quote: "The keratin treatment has transformed my hair in one year. I am able to maintain growth without breakage and workout without sweat ruining my hairstyle. I have been receiving daily compliments about hair and people questioning me if I have weave or wig. No baby this long hair all mine. Thanks to Clint’s Portfolio."
};

// Testimonials Slider: Leftover PDF Testimonials (Pages 13, 17, 19, 20, 21, 22, 26, 27)
export const testimonials = [
  {
    id: "six-month-growth",
    quote: "My hair would only grow so long and then it needed to be cut due to split ends. Clint recommended and then gave me a keratin treatment approximately 6 months ago. Since then my hair has grown longer than it ever has in my life. It is way past my shoulders and has exceeded my expectations in this short time period. It is longer, thicker, and so lustrous. I often receive compliments from both friends and strangers on the bounciness and texture of my hair. The keratin treatments have been a game changer in my hair care and growth journey and I am so grateful and excited to see how much longer it will grow."
  },
  {
    id: "detangling-wash-n-go",
    image: "/media/pdf_assets/page_17_img_1.jpeg",
    quote: "I tried this keratin treatment and my hair feels super soft, smooth, and much easier to detangle now. It made brushing so much quicker and way less frustrating.\n\nFrom Mom: I noticed it was easier to manage even while she was swimming a lot. And it made it so much easier for her to handle and do her own hair."
  },
  {
    id: "summer-heat",
    video: "/media/adia-testimonial.mp4",
    poster: "/media/adia-testimonial-thumb.jpg",
    quote: "My hair has stayed looking fabulous all summer even throughout the swiltering heat. I'm still able to workout and be outside without it reverting."
  },
  {
    id: "track-athlete",
    quote: "Clint did an amazing job. I’ve been wanting to get Keratin for a while but my mom hesitated until talking to Clint who’s done her hair for over 20 years. He’s knowledgeable and professional so she trusted his opinion. Plus his Keratin doesn’t use formaldehyde which is safer. As a track athlete I have practice 6 days a week and meets almost every week. Before the Keratin my hair wouldn’t grow and was difficult to style with my schedule. But now it’s super soft and manageable. I can easily style it on my own and it’s starting to grow again because I don’t have to put as much heat on it anymore."
  },
  {
    id: "nyc-traveler",
    quote: "I just want to give Clint raving reviews. He is knowledgeable, professional, and I wouldn’t let anyone else touch my hair. Getting the keratin treatment was the best decision I ever made. I don’t like to put harsh chemicals in my hair and using the flat iron didn’t really last because my hair would actually sweat thank you Clint. It has been wonderful. I recommend a keratin treatment for anyone who doesn’t want to use harsh chemicals, but wants beautiful easy to manage hair, and nobody will do it like Clint. I travel to him from New York! Trust me he is the best."
  },
  {
    id: "4c-hair",
    quote: "I have tried multiple chemical treatments to manage my dense, fine stranded 4c hair all resulted in breakage. I had been interested in a keratin treatment, but was weary of other products with harsh chemicals like formaldehyde. Clint reassured me his product is formaldehyde-free & since my treatment, my hair is silky and my wash & styling time has decreased from days to a couple hours. Through each wash and flat iron my hair has stayed silky soft. I’m excited to see my hair thriving and would absolutely recommend this service."
  },
  {
    id: "racquel",
    quote: "I am Racquel Hammonds-Miller. My hair has been significantly easier to manage since I started my keratin treatment journey. My hair remains soft and straight for a longer duration than it did before I started keratin treatments. My hair is able to endure steam from the shower and moisture from sweat without reverting. As a result, I am able to focus on life’s daily activities, without worrying about my hair. I love going to my hairstylist! But, I have the freedom to go less frequently. If I am unable to see him, there is no pressure, because my hair maintains its style and texture for a longer time .\n\nAlso, my sister told me, “Racquel, your hair is growing. Your ponytail is ponytailing”. Life gets so busy that I didn’t even notice my hair growth. However that is the exciting bonus of using the keratin treatment!"
  },
  {
    id: "sharon",
    title: "Sharon’s testimony:",
    quote: "My keratin treatment has been really remarkable for me because it helped me to manage my gray hair, making it look neat and allowing me to feel confident with my gray hair.\n\nAlso, when I shampoo and condition my hair, I can literally comb through it, without it tangling. up on me. I can freely wear any style I want without it reverting due to heat or humidity, and I can manage my hair on my own if needed, without relying on a hairdresser, because it's that manageable. This was very difficult to do before the keratin treatment.\n\nI truly believe that the sky is the limit for me.\n\nThe keratin treatment has changed the feel of my hair. It feels different—plump and full. Right now, even though it’s a rainy and cloudy day, my curls are still locked in, and my hair remains bouncy and well-behaved.\n\nI would suggest to anyone give it a chance because it will do remarkable things for you and with any type of hair.\n\nLastly, I’m so, so glad that I trusted Clint whom I’ve been going to for more than 15 years to do this keratin treatment on my hair. What a success story this is.\n\nthanks, Clint for giving me this opportunity to tell my story 😋"
  },
  {
    id: "adia-full",
    title: "Adia's Testimonial",
    quote: "The results of the keratin treatment have completely exceeded my expectations. My hair is dramatically softer, shinier, and easier to manage while still feeling healthy and full. Wash days and blow dries are so much faster now, detangling is easier, and I’ve noticed significantly less shedding overall. My curls have retained most of their coils, surprisingly. The treatment didn't overstretch my curls to the point of them being too straight.\n\nThe treatment also completely elevated my styling results. My silk presses have so much movement and shine without feeling stiff or heavy, and my flexi rod sets come out incredibly smooth, bouncy, and defined with amazing hold. The curls last longer, stay soft, and look polished without needing a ton of product.\n\nOverall, the keratin treatment made my hair more manageable, healthier-looking, and much easier to style while still maintaining body and versatility!"
  },
  {
    id: "jackie-c",
    title: "Jackie C., Client, Los Angeles, CA",
    quote: "Before my keratin treatment, my hair grew but was prone to breakage and brittleness. It struggled to absorb moisture properly. After my keratin treatment, my hair became noticeably stronger, grew faster, and retained its length. It now stays moisturized, feels thicker, and has improved significantly within just six months after a single treatment. I plan to continue keratin treatments every six months, as my hair remains manageable with minimal shedding or breakage even after five months."
  },
  {
    id: "patricia",
    title: "Patricia's Testimonial",
    quote: "My name is Patricia, I’m a client of Clint’s. Prior to getting a keratin treatment I was always challenged with what to do with my hair in the summer heat. Like any woman I want my hair to look nice and attractive in all seasons. Perms worked for a while but eventually resulted in hair damage, breakage and concern about absorption of chemicals through my scalp. So I tried braids, knotless braids. Both caused damage to my hairline even though I did my best Caring for my braided hair. Then my daughter suggested asking Clint about keratin, So I did. I have had two treatments. My hair feels soft, it’s flowing, does not look dry and is manageable. I can workout in the gym and go to an event the later that night and my hair looks great! In between seeing Clint it is much easier for me to do my own hair and it looks so nice. I don’t have to worry about traveling and having my hair only look nice for a few days, this is such a relief!\n\nI recommend keratin to all black women, we finally have an answer to beautiful healthy hair no matter what the weather or activity."
  },
  {
    id: "transformed-curls",
    quote: "I can honestly say this keratin treatment has completely transformed my hair in the best way! Before getting it done, my curls were very tight and tangled very easily no matter how careful and gentle I was. I tried so many different products and moisturizers, hoping something would make my hair more manageable but nothing really worked. Since getting the treatment I have noticed a huge difference my hair is so much smoother, softer, and easier to manage on a daily basis.\n\nThis treatment truly gave me the results I had been searching for all along. It’s made my routine easier and my hair so much more enjoyable to wear. I couldn’t be happier with the results."
  },
  {
    id: "loving-hair",
    images: [
      "/media/loving-hair-1.jpg",
      "/media/loving-hair-2.jpg",
      "/media/loving-hair-3.jpg"
    ],
    quote: "I’ve been loving my hair since getting the keratin treatment! It’s so much more manageable & doesn’t frizz or puff up nearly as easily as it used to. It’s made taking care of my hair so much easier. I’ve also noticed that both my hair & my daughter’s have been growing, which makes me even happier! Thank you, Clint, for taking such good care of our hair 🥰"
  }
];

// Slideshow Transformations from PDF Pages 10, 17, 18, 23, 24, 25
export const transformationSlides = [
  {
    id: "page-10",
    type: "image",
    src: "/media/pdf_assets/page_10_img_1.jpeg",
  },
  {
    id: "page-18",
    type: "image",
    src: "/media/pdf_assets/page_18_img_1.jpeg",
  },
  {
    id: "page-23",
    type: "gallery",
    images: [
      "/media/pdf_assets/page_23_img_1.jpeg",
      "/media/pdf_assets/page_23_img_2.jpeg",
      "/media/pdf_assets/page_23_img_3.jpeg"
    ],
  },
  {
    id: "page-24",
    type: "image",
    src: "/media/pdf_assets/page_24_img_1.jpeg",
    caption: "Beautiful elongated curls created through my Keratin Texturing System"
  },
  {
    id: "page-25",
    type: "image",
    src: "/media/pdf_assets/page_25_img_1.jpeg",
    caption: "Your Clint’s keratin treatment transforms your hair—leaving it softer, stronger, and easy to style. It resists humidity and sweat, helping your sleek look last longer without the frizz. Experience the upgrade for yourself."
  },
  {
    id: "page-17",
    type: "image",
    src: "/media/pdf_assets/page_17_img_1.jpeg",
  },
  {
    id: "short-hair-split-1",
    type: "image",
    src: "/media/short-hair-split-1.jpg",
  },
  {
    id: "short-hair-split-2",
    type: "image",
    src: "/media/short-hair-split-2.jpg",
  },
  {
    id: "slide-11-12",
    type: "gallery",
    images: [
      "/media/slide-11.jpg",
      "/media/slide-12.jpg"
    ],
  },
  {
    id: "slide-21",
    type: "image",
    src: "/media/slide-21.jpg",
  },
  {
    id: "slide-31",
    type: "image",
    src: "/media/slide-31.jpg",
  },
  {
    id: "slide-41",
    type: "image",
    src: "/media/slide-41.jpg",
  }
];

export const headerConfig = {
  announcement: "100% Formaldehyde-Free Glyoxylic Keratin • Washington, DC",
  promoBadgeMobile: "🎉 $50 OFF",
  promoBadgeDesktop: "🎉 $50 OFF • First 100 Clients",
  whatsappPrefill: "Hi Clint, I'd like to claim the $50 OFF discount for first 100 customers",
  phone: "(202) 567-1190",
  whatsappText: "WhatsApp",
  digitalCardBtn: "Digital Card",
  ctaBtn: "Book Now",
  mobileSlideshowBtn: "View Results Slideshow",
  navLinks: [
    { name: "The Struggles", href: "#struggles" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Slideshow", href: "#transformations" },
    { name: "What to Expect", href: "#expectations" },
    { name: "Questionnaire", href: "#questionnaire" },
  ],
};

export const promoVideoConfig = {
  badge: "🎉 $50 Discount for First 100 Clients",
  heading: "See How One Treatment Evens & Transforms Two-Textured Hair",
  description: "Watch Clint demonstrate the curl pattern created from root to ends—so you can wear your natural Wash-n-Go curls without puffing at the root, or wear your hair straight and work out without worrying about sweating it out or reverting.",
  audioHint: "Tap the speaker icon on the video to hear Clint explain",
};

export const contactIntervalConfig = {
  badge: "🎉 $50 Discount for First 100 Clients",
  title: "Your next step to Beautiful, Healthy Hair",
  whatsappBtn: "WhatsApp",
  bookBtn: "Book Now",
};

export const questionnaireConfig = {
  kicker: "Quick Consultation Questionnaire",
  promoBadge: "🎉 $50 OFF First 100 Customers Special",
  title: "Tell Clint About Your Hair",
  subtitle: "Answer these 3 quick questions so Master Specialist Clint McPherson can understand your struggles, current routine, and hair lifestyle goals — and claim your $50 OFF discount.",
  q1Title: "What are your Hair struggles?",
  q1Subtitle: "Select all that apply to you:",
  q1OtherPlaceholder: "Other struggles (optional)...",
  struggleOptions: [
    "Silk press reverts from humidity or summer heat",
    "Not wanting to workout / sweat because of reverting hair",
    "Painful, exhausting wash days & detangling tears (you or kids)",
    'Wash-n-Go confirms extreme shrinkage ("Shrinkage is real")',
    "Dryness, breakage, hair never seems to grow past shoulders",
    "Defaulting to tight braids or wigs that tear up hairline",
    "Menopause hot flashes & heat sensitivity",
  ],
  q2Title: "What services do you currently and consistently do to your Hair?",
  q2Subtitle: "Select your regular maintenance styles:",
  q2OtherPlaceholder: "Other services you currently do...",
  serviceOptions: [
    "Silk Press / Thermal Flat Ironing",
    "Wash-n-Go with heavy creams & gels",
    "Box Braids / Knotless / Protective Styles",
    "Wigs / Weaves / Lace Fronts",
    "Relaxers / Texturizers / Perms",
    "Coloring / Highlights / Bleach",
    "Strict DIY Natural Hair Care",
  ],
  q3Title: "If you had to fit your Perfect Hair into your lifestyle, what would that be and look like?",
  q3Subtitle: "PS: You can describe your dream everyday styling freedom, gym workouts, or hair goals:",
  q3Placeholder: "e.g., I want to exercise 4 days a week, wash my hair in 30 minutes without crying or heavy creams, and rock defined curls or silky straight styles without summer frizz...",
  contactHeading: "Where should Clint reply to you?",
  submitBtn: "Submit Questionnaire via WhatsApp",
  thankYouTitle: "Thank You! Your Answers Are Ready",
  thankYouSubtitle: "Clint looks forward to connecting with you. If your WhatsApp did not open automatically, click the button below to send your responses directly.",
};

export const bookingConfig = {
  promoBadge: "🎉 $50 Discount for First 100 Clients",
  kicker: "Your next step to Beautiful, Healthy Hair",
  title: "Book Your Consultation",
  subtitle: "Send your details directly to Clint McPherson on WhatsApp to schedule your appointment.",
  specialistTitle: "Clint McPherson",
  specialistSub: "Master Healthy Hair Specialist • 20+ Years",
  digitalCardBtn: "Save Digital Business Card",
  submitBtn: "Book via WhatsApp",
  hairTypeOptions: [
    "Natural / Coily (4A-4C)",
    "Curly / Wavy (3A-3C)",
    "Two-Textured / Transitioning",
    "Gray / Coarse Hair",
    "Child / Teen Hair (10+)",
  ],
  goalOptions: [
    "Silk Press & Wash-n-Go Freedom",
    "Workout / Sweat-Proof Hair",
    "Eliminate Shrinkage & Heavy Products",
    "Easier Wash Days & Length Growth",
  ],
};

export const digitalCardConfig = {
  badge: "Digital Business Card",
  locationSuffix: "(Serving DC & Nationwide)",
  tagline: '"One Treatment + Black Women\'s Hair Will Never Be The Same Again"',
  subTagline: "Formaldehyde-Free Glyoxylic Keratin & Abaco Neem Oil",
  websiteUrl: "https://ctosy.com",
  vcardNote: "One Treatment & Black Women's Hair Will Never Be The Same Again. Formaldehyde-Free Keratin Transformation Specialist.",
};

export const footerConfig = {
  quote: '"One Treatment" & My "Black Women, your “HAIR” will never be the same again!"',
  description: "Powered by Glyoxylic Carbocysteine Technology, Keratin Protein, Certified Organic Neem Oil, Vitamins, Shea Butter, and so much more.",
  cardButton: "Save Clint's Digital Business Card",
  quickNavHeading: "Quick Navigation",
  quickLinks: [
    { name: "Ladies, Do You Identify With These?", href: "#struggles" },
    { name: "Client Testimonials", href: "#testimonials" },
    { name: "Transformations Slideshow", href: "#transformations" },
    { name: "What You Can Expect", href: "#expectations" },
  ],
  inquiriesHeading: "Direct Inquiries",
  copyright: "© 2026 Clint Portfolio • Clint McPherson. All Rights Reserved.",
  bottomLocation: "Washington, DC",
  bottomLinkText: "Client Testimonials",
};

export const floatingBarConfig = {
  callLabel: "Call",
  whatsappLabel: "WhatsApp",
  cardLabel: "Card",
  bookLabel: "Book",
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
    paddingY: "pt-28 pb-14 sm:pt-36 sm:pb-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  struggles: {
    bg: "#ffffff",
    textColor: "#1c1917",
    paddingY: "py-16 sm:py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  transformations: {
    bg: "#faf9f6",
    textColor: "#1c1917",
    paddingY: "py-16 sm:py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  expectations: {
    bg: "#ffffff",
    textColor: "#1c1917",
    paddingY: "py-16 sm:py-20",
    borderColor: "#e7e5e4",
    borderWidth: "1px"
  },
  booking: {
    bg: "#faf9f6",
    textColor: "#1c1917",
    paddingY: "py-16 sm:py-20",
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
