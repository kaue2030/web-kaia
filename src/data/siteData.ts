export const SHOWIT_ASSETS = {
  favicon: 'https://static.showit.co/200/rHrryKQ_c_NcByqWMRBuKw/118862/kleist_creative_logos_2026_5.png',
  logoDesktop: 'https://static.showit.co/1200/FBXaNaMhvJdTXCnknOL3HQ/118862/kleist_creative_logos_2026_2.png',
  logoNav: 'https://static.showit.co/400/FBXaNaMhvJdTXCnknOL3HQ/118862/kleist_creative_logos_2026_2.png',
  logoMobile: 'https://static.showit.co/1200/uJqVcENHtcnmN3NpdGAYlg/118862/kleist_creative_logos_2026_3.png',
  brollMain: 'https://static.showit.co/file/5LwrWnrPsAjP3BQpLyMdag/118862/2024_b_roll_video_selects.mp4',
  brollCol2: 'https://static.showit.co/file/ntI9ZlGtSzvPhgYo3uUsAg/118862/2024_b_roll_video_selects.mp4',
  brollCol4: 'https://static.showit.co/file/lCJ5BEBM_tUd7KzUBBz_3A/118862/2024_b_roll_video_selects.mp4',
  col1Gif: 'https://static.showit.co/file/OJRl-48oRLm2Ac2OgYBZEw/118862/kleist_creative_web_designer_1.gif',
  col3Photo: 'https://static.showit.co/800/h1OagKHlQ2ddziK_n77ueg/118862/sarah-klein-0058.jpg',
  introPortrait: 'https://static.showit.co/800/LD9I7M8S7tanwCGBs_yQ8Q/118862/sarah-klein-0073.jpg',
  websiteWeekBg: 'https://static.showit.co/1600/KCRkgtkuAehyWH7R5xJp2g/118862/gemini_generated_image_z7bfksz7bfksz7bf.png',
  bubbleLoveIt: 'https://static.showit.co/200/Pz9Rf0L3S_aYIwzxu8Ftfg/118862/4.png',
  bubbleOhShit: 'https://static.showit.co/400/Q4bTjVhaQ8qdSgmQzjs_8Q/118862/15.png',
  bubbleSoCool: 'https://static.showit.co/400/kOMNvXpySpCRnk0sYg2aoA/118862/12.png',
  bubbleNoFeedback: 'https://static.showit.co/400/OEJFT3VmQB229BMkVAWaGg/118862/3.png',
  included1: 'https://static.showit.co/800/Co7gg9zSC6JT0ozBzV4dvQ/118862/kmw-12192024-kleist-creative-brand-shoot-62.jpg',
  included2: 'https://static.showit.co/800/X05-8dm8Spql8Jokb5j9eQ/118862/screenshot_2025-11-08_at_4_48_12_pm.png',
  included3: 'https://static.showit.co/800/pNORPRCMxfNq2a0lakAFfA/118862/sarah-klein-0012.jpg',
  included4: 'https://static.showit.co/800/Gb-GIk67mEP8UZz5uqOhpA/118862/kmw-12192024-kleist-creative-brand-shoot-224.jpg',
  miniAboutPortrait: 'https://static.showit.co/1200/j3BaoHGrK0Ssy9u2yGvqpA/118862/sarah-klein-9450.jpg',
  timelineBg: 'https://static.showit.co/1600/gO4BKRW1jQoopSKQRtvQfA/118862/sarah-klein-9663.jpg',
  portfolio1Kat: 'https://static.showit.co/400/iuVmX2DPRYa_UjUuV9KPfg/118862/screencapture-kat-wolff-creates-1-showitpreview-kat-wolff-beauty-2024-02-22-08_34_57.png',
  portfolio2Jervon: 'https://static.showit.co/400/npxJ0YJWSR-fpvQj700J8g/118862/screencapture-jervonmonroe-1-showitpreview-home-2024-03-14-16_07_21.png',
  portfolio3Educator: 'https://static.showit.co/400/4eFjeUeMP5j4KvmVUMOm1g/118862/screenshot_2025-04-23_at_11_58_52_am.png',
  portfolio4Claire: 'https://static.showit.co/400/OrHnpA5rMJRwgjJRN6ETOg/118862/screenshot_2025-11-26_at_7_27_53_am.png',
  portfolio5Ashley: 'https://static.showit.co/400/l0UOevP4wEtGVres8qkhoQ/118862/screencapture-ashley-flowers-1-showitpreview-about-2024-07-05-08_33_02.png',
  socialTikTok: 'https://static.showit.co/file/gNiDz_ZTRgGwoG9aY4G26g/118862/kleist_creative_1.gif',
  socialThreads: 'https://static.showit.co/file/mTE7ctXjRrqAtS25cNxXkA/118862/kleist_creative_web_designer_3.gif',
  socialInstaVideo: 'https://static.showit.co/file/udYoHG7vdj87BMGVs0DmUQ/118862/2024_b_roll_video_selects_1.mp4',
} as const;

export const IMAGES = {
  heroStudio: SHOWIT_ASSETS.websiteWeekBg,
  aboutPortrait: SHOWIT_ASSETS.introPortrait,
  websiteWeekDesk: SHOWIT_ASSETS.websiteWeekBg,
  portfolioBeauty: SHOWIT_ASSETS.portfolio1Kat,
  portfolioActor: SHOWIT_ASSETS.portfolio2Jervon,
  portfolioInterior: SHOWIT_ASSETS.portfolio5Ashley,
};

export interface IncludedItem {
  number: string;
  label: string;
  title: string;
  description: string;
  bgColor: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const INCLUDED_ITEMS: IncludedItem[] = [
  {
    number: '01',
    label: "what's included",
    title: 'A brand new ShowIt website, up to 6 pages',
    description:
      "(And more if you need them!) I start with a ShowIt website template and build custom sections where the template falls short. At the end of the week, you leave with a site that looks fully custom without the fully custom timeline.",
    bgColor: '#0E2521',
    image: SHOWIT_ASSETS.included1,
    imageAlt: 'Sarah Kleist working at her creative studio desk',
    imagePosition: '50% 35%',
  },
  {
    number: '02',
    label: "what's included",
    title: 'Unlimited revisions throughout the week',
    description:
      "I send you a walkthrough video at the end of every day showing what I designed, and you tell me what you love and what needs tweaking. You can request as many changes as you want—I just batch them into one round per day so we keep momentum instead of drowning in email threads. (This is how we get a genuinely custom result in a week instead of 3 months!)",
    bgColor: '#193D48',
    image: SHOWIT_ASSETS.included2,
    imageAlt: 'Walkthrough video preview showing daily ShowIt website progress',
    imagePosition: '50% 45%',
  },
  {
    number: '03',
    label: "what's included",
    title: 'Domain transfer, security, and basic SEO',
    description:
      "(Basically, all the technical stuff you don't wanna deal with.) Your domain gets transferred to your new website, your site gets secured, and I set up foundational SEO—page titles, meta descriptions, and text tags—so that Google understands what you do.",
    bgColor: '#016854',
    image: SHOWIT_ASSETS.included3,
    imageAlt: 'Editorial studio portrait representing launch setup and SEO',
    imagePosition: '50% 25%',
  },
  {
    number: '04',
    label: "what's included",
    title: 'Personalized tutorial videos of your site',
    description:
      "At the end of our time together, you get a custom walkthrough of your specific site (where everything lives, how to update each page, and how ShowIt works) so you can confidently change things yourself later without hiring me every time you want to swap a photo or tweak your copy.",
    bgColor: '#0E2521',
    image: SHOWIT_ASSETS.included4,
    imageAlt: 'Sarah Kleist reviewing custom ShowIt website tutorial videos',
    imagePosition: '50% 30%',
  },
];

export interface Testimonial {
  highlight: string;
  quote: string;
  author: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    highlight: 'Within a week of my website launch, I got several inquiries and an endless barrage of compliments.',
    quote:
      "More importantly, I gained a heap of confidence as a business owner just by being in Sarah's orbit. Our time together yielded both stunning deliverables and priceless personal growth.",
    author: 'Sophie Cannata-Bowman',
    role: 'Book Editor',
  },
  {
    highlight: 'Sarah Kleist changed my entire world thanks to her incredibly detailed branding and website materials.',
    quote:
      "She made my company's mission statement her mission statement by creating a clean, clear and innovative aesthetic. Thank you Sarah for taking my brand's vision and creating an entire enterprise.",
    author: 'Danny Marin',
    role: 'Theatre Producer',
  },
  {
    highlight: "I can't say enough about how incredibly talented, cool, amazing and special Sarah is.",
    quote:
      'Her work clearly speaks for itself, but I am still so blown away with the web design she created for me and my brand. She is so supportive, knowledgeable, patient, creative as all hell and just an absolute badass to work with!',
    author: 'Lindsey Kleidman',
    role: 'Wedding Planner',
  },
  {
    highlight: 'The work that Sarah was able to knock out in such a short period of time is (still) astonishing.',
    quote:
      "Working with her is an absolute dream! She's creative, talented, and knows how to translate ideas and concepts into a design that's not only engaging, but truly reflects our aesthetic and brand.",
    author: 'Tara Fust',
    role: 'Interior Designer',
  },
  {
    highlight: "Everyone says it's the most unique website they have ever seen and I agree!",
    quote:
      'Since first landing on Sarah\'s site, I knew there was no one else that could do my website. I loved how the whole process was extremely collaborative. More than anything, I wanted my website to convey a feeling and it does just that.',
    author: 'Avalon Mohns',
    role: 'Photographer',
  },
  {
    highlight: 'Sarah is so good at what she does—I hired her twice!',
    quote:
      'She is not your average web designer—she infuses strategy, psychology and marketing in a way that makes each webpage feel like it was intentionally crafted for your vision. 10/10 stars!',
    author: 'Christina Bute',
    role: 'Food Professional',
  },
  {
    highlight: "Sarah isn't just a designer—she's a guide, a creative partner, and a total pro.",
    quote:
      "She listens deeply, asks the right questions, and brings your vision to life in ways you didn't even realize were possible. I finally feel proud to send people to my site—it tells my story before I even say a word.",
    author: 'Samantha Eck',
    role: 'Bookkeeper',
  },
  {
    highlight: "This is the best investment I've made in my business.",
    quote:
      "I believe if you're charging premium prices, you need a premium-looking website. Full stop. Plus, your website will be done in a week—not 4+ weeks. NO-BRAINER!",
    author: 'Jordyn Reinhart',
    role: 'Copywriter',
  },
  {
    highlight: 'One of the best investments I’ve made.',
    quote:
      'I found Sarah after months of trying to find the right website designer, and I could not be more happy with working with her—from the seamless design process to the website itself, I am absolutely blown away.',
    author: 'Monique Took',
    role: 'Functional Health Practitioner',
  },
  {
    highlight: 'She is not only a brilliant creative strategist, but her project management skills made her a JOY to work with.',
    quote:
      'She took my disparate ideas and wishes, and turned them into something I am so proud of. She managed to adapt a template to make it look like a custom build and provided thoughtful recommendations every step of the way.',
    author: 'Alexandra Cole',
    role: 'Human Design Expert',
  },
  {
    highlight: 'How quickly she can turn around the quality of work she provides—it’s jaw dropping.',
    quote:
      "It's just pure, raw talent! The combination of her creativity, technical skill, and problem-solving mindset made working with her an absolute pleasure.",
    author: 'Alexandria Vigliotti',
    role: 'Wedding Photographer',
  },
  {
    highlight: 'She finished the site FASTER than promised, created something prettier than I ever dreamed of, and is worth every penny.',
    quote:
      "Sarah is the gift the internet gave me! As a multi-hyphenate creative, I had a lot of loose ends that needed to come together under one site. I've worked with A LOT of web designers who could never truly grasp the big picture of how I wanted my site to look, feel, and introduce me. Sarah is the genius I needed.",
    author: 'Brianna McDonnell',
    role: 'Creative Producer & More',
  },
  {
    highlight: 'Hiring Sarah was the best decision I have made for my business to date.',
    quote:
      "Sarah is THE BEST at what she does and I will sing her praises from the rooftops for years to come. She isn't a designer who copy-and-pastes the same layout onto every site. She genuinely takes the time to understand you and your vision, and the process couldn't have been smoother.",
    author: 'Maddy Bethune',
    role: 'Wedding Photographer',
  },
  {
    highlight: 'Sarah is an absolute marvel. I cannot believe how stunning it turned out. I am genuinely delighted and blown away.',
    quote:
      'I am going to shout about her everywhere. She took my chaos and turned it into something so cohesive and clear. I am so deeply grateful to her!',
    author: 'Shana Gozansky',
    role: 'Director',
  },
  {
    highlight: 'Sarah truly makes MAGIC with her designs.',
    quote:
      "She brought all of my chaotic ideas to life so seamlessly that I am completely IN LOVE. And thanks to her, I feel so much more confident in my overall vision and direction. Book a call with Sarah ASAP—it's the best decision you'll make!",
    author: 'Bridget Montes',
    role: 'Nursing Blogger',
  },
  {
    highlight: 'When I first saw her work, I was impressed. Once I hired her, my mind was completely blown.',
    quote:
      "Working with Sarah was a dream. She listened intently to every idea and thought I had and elevated it to a whole new level with her own eye. My website isn't just the embodiment of my brand's essence—it's a testament to her craft.",
    author: 'Alexandra Carter',
    role: 'Intuitive Eating Coach',
  },
  {
    highlight: 'Collaborating with Sarah was effortless and joyful, and she delivered a site I genuinely adore.',
    quote:
      "I feel like my website communicates everything I wanted about who I am professionally and who I am as a person and collaborator. I'd recommend her to anyone looking to elevate their online presence. She's the best!",
    author: 'Chloe Treat',
    role: 'Director',
  },
  {
    highlight: 'Usually fast turnarounds mean sacrificing quality—100% NOT the case with Kleist Creative.',
    quote:
      "Every time we work with Sarah, we're blown away by what she accomplishes in such a short time. You get speed, quality, and a genuinely great experience from start to finish. So… RUN and grab your spot right now! You won't regret it!",
    author: 'Duo Collective',
    role: 'Marketing Agency',
  },
  {
    highlight: 'Since launching my new Kleist Creative site last year, my income has doubled…',
    quote:
      '…my inquiries come exclusively from dream clients, my Google rankings jumped dramatically, and I get compliments on my site at least once a week. If there were an Oscar for web design, I would nominate Sarah without hesitation.',
    author: 'Sara Joelle',
    role: 'Copywriter',
  },
  {
    highlight: 'What truly made the experience exceptional was getting to build together in real time.',
    quote:
      "Sarah's expertise and guidance were invaluable while making decisions together, and I could watch my website evolve right before my eyes. The collaborative pace let me stay hands-on and feel completely confident in every choice.",
    author: 'Jakkelyn Iris',
    role: 'Floral Designer',
  },
];

export interface TimelineStep {
  timing: string;
  title: string;
  description: string;
  cta?: boolean;
  isFinale?: boolean;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    timing: 'before we begin',
    title: 'Gather Your Content',
    description:
      "After you book, I'll set you up with a custom project dashboard in Notion—a beautiful, organized home for all your photos, copy, links, and assets. (If you're the kind of person who gets a little thrill from a well-designed workspace, you're going to love this part.) I'll also send you a curated list of my favorite ShowIt website template shops to help you pick your starting point.",
  },
  {
    timing: 'monday',
    title: 'The Kickoff Call',
    description:
      "We get on a Zoom and you tell me everything about your business, your story, your audience, your taste, your goals, the version of your business you're growing into, all of it. I ask a lot of questions, you talk, and by the end I have everything I need to make smart creative decisions for the rest of the week.",
  },
  {
    timing: 'tuesday',
    title: 'Homepage Design',
    description:
      "I always start with the homepage because it's where we establish everything, from layout, to imagery, page structure, navigation, hierarchy, and the whole creative direction. At the end of the day, I send you a video and you send me your thoughts by morning. (And this becomes our rhythm for the rest of the week!)",
  },
  {
    timing: 'wednesday & thursday',
    title: 'Core Pages',
    description:
      "As the week progresses, I work through your core pages (services, contact, blog, portfolio, or whatever else we've scoped) customizing layouts, building sections from scratch where needed, and weaving in your copy (or adding copy prompts if you plan to write your copy afterwards).",
    cta: true,
  },
  {
    timing: 'friday',
    title: 'About Page & Final Touches',
    description:
      "I always save the About page for last because it's the page you're most likely to have a crisis about, and it's helpful to see how the rest of the site takes shape first. By end of day Friday, your entire site is designed and you can take the weekend to marinate on any final revisions before…",
  },
  {
    timing: 'the following week',
    title: 'Final Edits & Launch Prep',
    description:
      'You send over any last revision requests and finalize your copy while I hook up your contact forms, embed your email opt-ins, set up your SEO, and make sure every button and link actually goes to the right places.',
  },
  {
    timing: 'launch time!',
    title: 'Take Your Bow!',
    description:
      "Curtain up, you're live bb! You finally have a digital home that matches the level you've been operating at all along. One that backs you up when you raise your rates or pitch yourself for bigger things. (And you can start sending people there and making your investment back immediately!)",
    isFinale: true,
  },
];

export interface AdditionalOffering {
  title: string;
  price: string;
  description: string;
  serviceKey: string;
}

export const ADDITIONAL_OFFERINGS: AdditionalOffering[] = [
  {
    title: 'Branding or Brand Refresh',
    price: 'add-on quoted',
    description:
      "If you're entering a new era and want your visuals to match, we can add new branding (or a brand refresh) to any website project. Full logo suite, color palette, type system, and brand guide.",
    serviceKey: 'Branding or Brand Refresh',
  },
  {
    title: 'Need More Than 6 Pages?',
    price: 'custom quoted',
    description:
      'Ah yes, my fellow maximalists! We can definitely make that work. Depending on your needs, we can even add extra days to the process.',
    serviceKey: 'Extended Multi-Page Website Week',
  },
  {
    title: 'The Website Day',
    price: '$2,200',
    description:
      'The power-sprint version for smaller sites, sales pages, or those who want to stay true to a template with minimal layout customization. (The Website Day is also great for actors and performing artists.)',
    serviceKey: 'The Website Day ($2,200)',
  },
  {
    title: 'Fully Custom Web Design',
    price: 'Starting at $9,400',
    description:
      "For the rare few who need (or honestly just want) to commission a true start-from-scratch, ground-up build. I take these projects sparingly, only 1 or 2 per year. If that's you, reach out and we'll chat.",
    serviceKey: 'Fully Custom Web Design ($9,400+)',
  },
];

export interface PortfolioProject {
  id: string;
  client: string;
  category: string;
  format: string;
  year: string;
  image?: string;
  themeBg: string;
  themeInk: string;
  themeAccent: string;
  headline: string;
  tagline: string;
  description: string;
  pages: string[];
  outcome: string;
  type: 'image' | 'editorial-card';
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kat-wolff',
    client: 'Kat Wolff Beauty',
    category: 'Luxury Beauty & Editorial Direction',
    format: 'Website Week · ShowIt',
    year: '2025',
    image: SHOWIT_ASSETS.portfolio1Kat,
    themeBg: '#F4F0EA',
    themeInk: '#141414',
    themeAccent: '#9A7D56',
    headline: 'Effortless Beauty, Art-Directed.',
    tagline: 'Editorial campaign portfolio & luxury booking experience for NYC beauty director.',
    description:
      'Transformed a classic editorial ShowIt template into a serene, magazine-grade beauty monograph with custom gallery spreads, press archives, and a frictionless talent inquiry flow.',
    pages: ['Home', 'Portfolio', 'Bridal & Editorial', 'About', 'Press', 'Inquire'],
    outcome: 'Booked out Q2 & Q3 editorial calendar within 14 days of launch.',
    type: 'image',
  },
  {
    id: 'jervon-monroe',
    client: 'Jervon Monroe',
    category: 'Performing Arts & Directing',
    format: 'The Website Day · ShowIt',
    year: '2025',
    image: SHOWIT_ASSETS.portfolio2Jervon,
    themeBg: '#0B0B0B',
    themeInk: '#F2F6FC',
    themeAccent: '#D2DE63',
    headline: 'Presence That Holds The Room.',
    tagline: 'High-contrast digital stage & press kit for Broadway performer and director.',
    description:
      'Stripped away noisy theatre clichés in favor of dramatic chiaroscuro portraits, instant reel embeds, downloadable one-sheets, and razor-sharp typography built for casting directors.',
    pages: ['Home', 'Reel & Media', 'Resume', 'About', 'Contact'],
    outcome: '3x increase in direct agent & casting director press-kit views.',
    type: 'image',
  },
  {
    id: 'wedding-educator',
    client: 'Editorial Photo Education',
    category: 'Wedding Photography & Education',
    format: 'Website Week · ShowIt',
    year: '2025',
    image: SHOWIT_ASSETS.portfolio3Educator,
    themeBg: '#EFEBE3',
    themeInk: '#1E1D1B',
    themeAccent: '#465242',
    headline: 'Timeless Storytelling, Taught Clearly.',
    tagline: 'Multi-offer educational hub and editorial portfolio for a luxury wedding educator.',
    description:
      'Organized workshops, presets, coaching offers, and destination wedding galleries into an intuitive editorial flow that converts both brides and photography students effortlessly.',
    pages: ['Home', 'Weddings', 'Education', 'Shop', 'About', 'Inquire'],
    outcome: 'Sold out fall workshop cohort within 72 hours of relaunch.',
    type: 'image',
  },
  {
    id: 'claire-ripkin',
    client: 'Claire Ripkin',
    category: 'Creative Direction & Branding',
    format: 'Website Week + Refresh · ShowIt',
    year: '2025',
    image: SHOWIT_ASSETS.portfolio4Claire,
    themeBg: '#12221E',
    themeInk: '#F2F6FC',
    themeAccent: '#D2DE63',
    headline: 'Bold Personality, Sharp Strategy.',
    tagline: 'Conversion-focused ShowIt site tailored to stand out in a crowded creative market.',
    description:
      'Built custom asymmetrical editorial sections, dynamic typography pairings, and streamlined inquiry routing so every visitor instantly understands the caliber of her work.',
    pages: ['Home', 'Services', 'Portfolio', 'About', 'Contact'],
    outcome: '41% lift in inquiry form completion during launch quarter.',
    type: 'image',
  },
  {
    id: 'ashley-flowers',
    client: 'Ashley Flowers / audiochuck',
    category: 'Media & True Crime Network',
    format: 'Fully Custom Build · ShowIt',
    year: '2024',
    image: SHOWIT_ASSETS.portfolio5Ashley,
    themeBg: '#161618',
    themeInk: '#F2F6FC',
    themeAccent: '#D8E274',
    headline: 'Built For Millions Of Listeners.',
    tagline: 'Editorial personal brand hub and press archive for a chart-topping host & founder.',
    description:
      'Crafted an authoritative, atmospheric digital home bringing together podcasts, live tours, press features, and publishing releases in one cohesive scroll experience.',
    pages: ['Home', 'About', 'Shows', 'Books', 'Press', 'Contact'],
    outcome: 'Unified press, speaking, and book-launch traffic under one destination.',
    type: 'image',
  },
];

export interface FaqItem {
  question: string;
  answer: string[];
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What website platform do you design on?',
    answer: [
      'ShowIt!',
      "It's the platform all the cool creatives are using, and once you start using it too, you’ll totally see why. Drag-and-drop, endlessly flexible, and easy to update yourself. (I always say, if you can get around Canva, you can definitely handle ShowIt.)",
    ],
  },
  {
    question: 'Do you do SEO?',
    answer: [
      "I handle the foundational SEO stuff on every site—proper heading structure, SEO-friendly page titles, clean meta descriptions, and proper slugs. Basically, everything your site needs to get indexed cleanly and not work against you. What I don't do is advanced keyword research, SEO copywriting, or long-term SEO strategy, because that's a different skill set entirely.",
      "(That said, I've got a killer referral list if you want someone to handle the deeper SEO stuff before and/or after we work together on your beautiful new website!)",
    ],
  },
  {
    question: 'Do you write the copy for my site too?',
    answer: [
      "I don't, but you've got 2 options.",
      "1.) You can hire a professional copywriter to write your website copy before we begin—I always love that and I’ve got some amazing copywriter referrals.",
      "OR! 2.) You can DIY your copy with my guidance. I won't write your copy for you, but after 260+ published websites, I also know a thing or two about copy, so I can absolutely help you structure it. As I’m designing, I’ll build sections with placeholder prompts, make suggestions, and guide you on what needs to go where. (Most of my clients who are DIY-ing their copy say it's way easier to write it into their design than into a blank Google doc.)",
    ],
  },
  {
    question: 'I see a lot of service providers in your portfolio, but do you do any e-commerce?',
    answer: [
      "Depends on what you mean by e-commerce! If you're a service provider who also sells digital products, courses, or templates, we can totally set that up. I'll connect checkout pages from Thrivecart, Flodesk Checkout, or whatever other checkout software you use to your ShowIt site.",
      "But if you have a fully product-based business (like, you're selling clothes or candles or skincare with 10+ products), ShowIt isn't the best platform for that, Shopify is! And in that case, I can't help.",
    ],
  },
  {
    question: 'How custom can the customizations actually be?',
    answer: [
      'Very. I always build custom sections wherever the design calls for it, which means most of my sites end up being essentially half-custom anyway. I treat all templates as a starting point.',
    ],
  },
  {
    question: 'What if my website has a lot more pages?',
    answer: [
      'Totally doable, we’ll just extend the timeline to accommodate. Same process, just a slightly longer runway.',
    ],
  },
  {
    question: 'Do you ever do fully custom projects?',
    answer: [
      "Sparingly. Because of how much I truly customize website templates, most businesses don't need a from-scratch build (no matter how established you are or how weird your business is). But some people just want that, and I get it. I take 1–2 fully custom projects a year for folks who want to commission something completely ground-up. If that's you, reach out.",
    ],
  },
  {
    question: 'How available do I need to be during our week?',
    answer: [
      "You don't need to clear your calendar, but you do need to be responsive. I send you a video walkthrough at the end of each day, and I need your feedback by the next morning so we can keep momentum.",
    ],
  },
  {
    question: 'Will you teach me how to keep the site updated myself?',
    answer: [
      "Yes! At the end of your project, you'll get personalized tutorial videos walking you through your specific site, how to update each page, where everything lives, and how ShowIt works. The goal is for you to feel confident making updates yourself without needing to hire me every time you want to change a sentence or image.",
      "That said, some people just don't want to do their own updates, and that's fine too! A lot of my clients hire me once or twice a year for refresh days where we can do new sales pages, design updates, seasonal tweaks, whatever you need. Once we've already worked together, you get a discounted day rate to bring me back in.",
    ],
  },
  {
    question: 'Is this really possible in a week? How?!',
    answer: [
      "Templates! Starting with a solid template instead of a blank canvas gives us structure and momentum so I can focus on the identity-driven, creative, custom parts instead of reinventing foundational layouts that already work beautifully.",
      "And honestly, I'm just fast. I've done hundreds of these!",
    ],
  },
];

export const CLIENT_TEXTS = [
  '“Oh my god I literally teared up opening the homepage link!!”',
  '“How did you turn my rambling Zoom notes into THIS in 4 days?!”',
  '“Just raised my prices by $2k and booked the very next inquiry.”',
  '“Sending this link to literally everyone I’ve ever met in my life.”',
  '“Best investment I’ve made in my business. Zero hesitation.”',
];
