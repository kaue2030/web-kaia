export type PortfolioCategoryId =
  | 'kleist-picks'
  | 'minimal-and-modern'
  | 'edgy'
  | 'chic-and-elegant'
  | 'bright-and-colorful'
  | 'website-design-brand'
  | 'website-design-only'
  | 'branding';

export interface PortfolioWebsiteCard {
  id: string;
  image: string;
  caption: string;
  objectPosition: string;
  alt: string;
}

export interface BrandingGallery {
  id: string;
  caption: string;
  images: string[];
}

export interface PortfolioCategoryMeta {
  id: PortfolioCategoryId;
  group: 'explore' | 'style' | 'type';
  label: string;
  headingBefore: string;
  headingBold: string;
  headingAfter?: string;
}

export interface PortfolioTestimonial {
  quote: string;
  author: string;
  variant: 'bordered' | 'alt' | 'photo';
  bgImage?: string;
  initials: string;
}

const showit800 = (key: string) => `https://static.showit.co/800/${key}`;

export const PORTFOLIO_ASSETS = {
  heroVideo:
    'https://static.showit.co/file/lCJ5BEBM_tUd7KzUBBz_3A/118862/2024_b_roll_video_selects.mp4',
  sidebarAvatar:
    'https://static.showit.co/200/xEW4-NA53Gd_I4MWN_Pg1w/118862/sarah-klein-0127.jpg',
  mobileFilterMark:
    'https://static.showit.co/200/23dIN72JRW2NjD5awJQ-Wg/118862/kleist_creative_2.png',
  collageBack:
    'https://static.showit.co/800/nCEwI7VNme19zgLVppxVYQ/118862/sarah-klein-0010.jpg',
  collageFront:
    'https://static.showit.co/800/aD-r-C1Po8demZ5JN6UHVw/118862/sarah-klein-0044.jpg',
  collageStrip:
    'https://static.showit.co/1200/vOjVaewp6-kNzf2u-Ks0zA/118862/12.png',
  finalCtaBg:
    'https://static.showit.co/1600/CPvrGXZfKUbqP_7h4Q-tJA/118862/sarah-klein-9567.jpg',
} as const;

export const PORTFOLIO_CATEGORIES: PortfolioCategoryMeta[] = [
  {
    id: 'kleist-picks',
    group: 'explore',
    label: "Kleist's Top 8",
    headingBefore: "Kleist's",
    headingBold: 'Top 8',
  },
  {
    id: 'minimal-and-modern',
    group: 'style',
    label: 'Minimal & Modern',
    headingBefore: 'Minimal &',
    headingBold: 'Modern',
  },
  {
    id: 'edgy',
    group: 'style',
    label: 'Edgy & Rebellious',
    headingBefore: 'Edgy &',
    headingBold: 'Rebellious',
  },
  {
    id: 'chic-and-elegant',
    group: 'style',
    label: 'Chic & Elegant',
    headingBefore: 'Chic &',
    headingBold: 'Elegant',
  },
  {
    id: 'bright-and-colorful',
    group: 'style',
    label: 'Fun & Colorful',
    headingBefore: 'Fun &',
    headingBold: 'Colorful',
  },
  {
    id: 'website-design-brand',
    group: 'type',
    label: 'Brand Design + Web Design',
    headingBefore: 'Web Design +',
    headingBold: 'Brand',
    headingAfter: '(Faves)',
  },
  {
    id: 'website-design-only',
    group: 'type',
    label: 'Web Design (Only)',
    headingBefore: 'Web Design',
    headingBold: '(Only)',
  },
  {
    id: 'branding',
    group: 'type',
    label: 'Favorite Brands',
    headingBefore: 'Favorite',
    headingBold: 'Brand Designs',
  },
];

export const PORTFOLIO_WEBSITE_ITEMS: Record<
  Exclude<PortfolioCategoryId, 'branding'>,
  PortfolioWebsiteCard[]
> = {
  'kleist-picks': [
    {
      id: 'kp-1',
      image: showit800(
        'iuVmX2DPRYa_UjUuV9KPfg/118862/screencapture-kat-wolff-creates-1-showitpreview-kat-wolff-beauty-2024-02-22-08_34_57.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '50% 0%',
      alt: 'Kat Wolff Beauty ShowIt website portfolio screenshot',
    },
    {
      id: 'kp-2',
      image: showit800('QL_EssySSzWnjCcD9-CVvg/118862/4.png'),
      caption: 'Custom Website + Branding',
      objectPosition: '0% 0%',
      alt: 'Kimzin Creative custom website and branding screenshot',
    },
    {
      id: 'kp-3',
      image: showit800(
        '588spfrafl0jzaL5BFZc0g/118862/screenshot_2025-11-26_at_7_33_15_am.png'
      ),
      caption: 'Custom Website + Branding (no logo)',
      objectPosition: '66.7% 0%',
      alt: 'Copywriting services custom website screenshot',
    },
    {
      id: 'kp-4',
      image: showit800(
        'x1gghHarTKK03ljERPD3XQ/118862/screencapture-kerri-george-2-showitpreview-kerri-george-studio-2023-11-14-08_07_16.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '50% 0%',
      alt: 'Kerri George Vocal Studio website screenshot',
    },
    {
      id: 'kp-5',
      image: showit800('JJ4I3GIySAfAmxUgkp2yCA/118862/legalzine_part_1.png'),
      caption: 'Template Customization + Rebrand',
      objectPosition: '50% 35.05%',
      alt: 'The Legalzine website screenshot',
    },
    {
      id: 'kp-6',
      image: showit800(
        'npxJ0YJWSR-fpvQj700J8g/118862/screencapture-jervonmonroe-1-showitpreview-home-2024-03-14-16_07_21.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '0% 0%',
      alt: 'Jervon Monroe performer website screenshot',
    },
    {
      id: 'kp-7',
      image: showit800(
        '4eFjeUeMP5j4KvmVUMOm1g/118862/screenshot_2025-04-23_at_11_58_52_am.png'
      ),
      caption: 'Template Customization',
      objectPosition: '50% 10%',
      alt: 'Alora Rachelle business coach website screenshot',
    },
    {
      id: 'kp-8',
      image: showit800(
        'OrHnpA5rMJRwgjJRN6ETOg/118862/screenshot_2025-11-26_at_7_27_53_am.png'
      ),
      caption: 'Custom Website + Branding (no logo)',
      objectPosition: '50% 18.97%',
      alt: 'Claire Rifkin dietitian website screenshot',
    },
  ],
  'minimal-and-modern': [
    {
      id: 'mm-1',
      image: showit800(
        '8zqxNV7mE9ADRpori0uiiw/118862/screencapture-good-chemistry-1-showitpreview-home-2024-07-11-11_24_58.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '50% 37.42%',
      alt: 'Good Chemistry med spa website screenshot',
    },
    {
      id: 'mm-2',
      image: showit800('mFGravU-TfmVgPRbLoyxzQ/118862/2.png'),
      caption: 'Template Customization',
      objectPosition: '0% 0%',
      alt: 'Minimal and modern ShowIt template customization screenshot',
    },
    {
      id: 'mm-3',
      image: showit800(
        'l0UOevP4wEtGVres8qkhoQ/118862/screencapture-ashley-flowers-1-showitpreview-about-2024-07-05-08_33_02.png'
      ),
      caption: 'Custom Website',
      objectPosition: '50% 71.1%',
      alt: 'Ashley Flowers custom website screenshot',
    },
    {
      id: 'mm-4',
      image: showit800(
        'SZQuws5MQpyA57e9w3yA6A/118862/screenshot_2024-04-12_at_7_54_59_am.png'
      ),
      caption: 'Custom Website + Branding',
      objectPosition: '0% 0%',
      alt: 'Modern custom website and branding screenshot',
    },
    {
      id: 'mm-5',
      image: showit800(
        'OrHnpA5rMJRwgjJRN6ETOg/118862/screenshot_2025-11-26_at_7_27_53_am.png'
      ),
      caption: 'Custom Website + Branding',
      objectPosition: '50% 0%',
      alt: 'Claire Rifkin modern website screenshot',
    },
    {
      id: 'mm-6',
      image: showit800(
        'vB0VdMQjSnO3yAFvBJJ3gA/118862/screencapture-twoparts-studio-projects-2023-11-26-12_49_21_1.png'
      ),
      caption: 'Custom Website',
      objectPosition: '50% 36.56%',
      alt: 'Two Parts Studio portfolio website screenshot',
    },
    {
      id: 'mm-7',
      image: showit800('iGlz76NWNGOLH3iV9zOaFA/118862/sarah_burk_homepage.png'),
      caption: 'Template Customization + Branding',
      objectPosition: '50% 53.01%',
      alt: 'Sarah Burk homepage website screenshot',
    },
    {
      id: 'mm-8',
      image: showit800(
        'kEg5YaElSWCrCbADfxUI7Q/118862/screencapture-house-of-doust-1-showitpreview-blog-2023-11-26-10_26_08_1.png'
      ),
      caption: 'Custom Website + Branding',
      objectPosition: '50% 100%',
      alt: 'House of Doust website screenshot',
    },
  ],
  edgy: [
    {
      id: 'ed-1',
      image: showit800(
        'cBetpuUFQiTNxDW5ki7X9Q/118862/screenshot_2026-07-16_at_8_06_01_am.png'
      ),
      caption: 'Custom Brand & Website',
      objectPosition: '100% 0%',
      alt: 'Edgy custom brand and website screenshot',
    },
    {
      id: 'ed-2',
      image: showit800(
        'goTRLrs9TXuCQtAruWKpAg/118862/screencapture-aldobrynn-2023-11-26-13_22_58_1.png'
      ),
      caption: 'Template Customization',
      objectPosition: '50% 50%',
      alt: 'Brandy Chieco edgy template customization screenshot',
    },
    {
      id: 'ed-3',
      image: showit800('QL_EssySSzWnjCcD9-CVvg/118862/4.png'),
      caption: 'Custom Website + Branding',
      objectPosition: '0% 0%',
      alt: 'Kimzin Creative bold website screenshot',
    },
    {
      id: 'ed-4',
      image: showit800(
        '390bnsGUSBumi-7iS8XFPw/118862/screencapture-maddenmadeevents-about-2023-11-26-13_28_27_1.png'
      ),
      caption: 'Template Customization',
      objectPosition: '46% 46%',
      alt: 'Madden Made Events about page screenshot',
    },
    {
      id: 'ed-5',
      image: showit800(
        'aSFHHK5GQzO3vSwbtHCJOg/118862/screencapture-kerri-george-2-showitpreview-home-2023-11-14-08_05_11.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '0% 0%',
      alt: 'Kerri George home page website screenshot',
    },
    {
      id: 'ed-6',
      image: showit800(
        'hMnkELwKT5yaBxm1_ER6UQ/118862/screencapture-franceshouse-co-home-2023-07-27-08_01_46.png'
      ),
      caption: 'Custom Website + Branding',
      objectPosition: '52% 52%',
      alt: 'Frances House website screenshot',
    },
    {
      id: 'ed-7',
      image: showit800(
        'lMm5CGU6fYPFPD5v7Yob1A/118862/screenshot_2025-11-26_at_7_35_09_am.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '50% 59.09%',
      alt: 'Nikko Kimzin website screenshot',
    },
    {
      id: 'ed-8',
      image: showit800(
        'KoIKFdrfSk63w5pGkzjtYA/118862/screencapture-katrien-van-riel-1-showitpreview-home-2022-01-25-15_39_33.png'
      ),
      caption: 'Custom Brand & Website',
      objectPosition: '100% 2.08%',
      alt: 'Katrien Van Riel custom brand and website screenshot',
    },
  ],
  'chic-and-elegant': [
    {
      id: 'ce-1',
      image: showit800(
        'VLmXQGtqQOGH9dh4xE429A/118862/screencapture-danielle-defayette-photography-16-showitpreview-home-2023-11-26-13_43_17_1.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '67% 67%',
      alt: 'Danielle DeFayette Photography website screenshot',
    },
    {
      id: 'ce-2',
      image: showit800(
        'rHC5Ah02RVWdaMg4clmSXw/118862/screencapture-jakkelyniris-2023-11-26-13_59_06_1.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '47% 20%',
      alt: 'Jakkelyn Iris floral designer website screenshot',
    },
    {
      id: 'ce-3',
      image: showit800('CEC1F8VtuPkL6ySizrupaA/118862/maddy_bethune_home.png'),
      caption: 'Template Customization + Branding',
      objectPosition: '0% 13.95%',
      alt: 'Maddy Bethune wedding photography website screenshot',
    },
    {
      id: 'ce-4',
      image: showit800(
        '4eFjeUeMP5j4KvmVUMOm1g/118862/screenshot_2025-04-23_at_11_58_52_am.png'
      ),
      caption: 'Template Customization',
      objectPosition: '10% 25%',
      alt: 'Alora Rachelle elegant website screenshot',
    },
    {
      id: 'ce-5',
      image: showit800('ows_kPfzSYWcnG46dWn5HQ/118862/5.png'),
      caption: 'Template Customization + Branding',
      objectPosition: '0% 0%',
      alt: 'Chic and elegant template customization screenshot',
    },
    {
      id: 'ce-6',
      image: showit800(
        'hMnkELwKT5yaBxm1_ER6UQ/118862/screencapture-franceshouse-co-home-2023-07-27-08_01_46.png'
      ),
      caption: 'Custom Website + Branding',
      objectPosition: '50% 53.19%',
      alt: 'Frances House editorial website screenshot',
    },
    {
      id: 'ce-7',
      image: showit800(
        '1wfYZFeg7ZLla22-RiyALA/118862/screenshot_2025-11-26_at_7_30_45_am.png'
      ),
      caption: 'Custom Website + Branding',
      objectPosition: '0% 0%',
      alt: 'Custom editorial website and branding screenshot',
    },
    {
      id: 'ce-8',
      image: showit800(
        '1uUEg27MRj2CbQXxb8HWcw/118862/screencapture-kleist-creative-51-showitpreview-home-2022-12-01-15_44_18.png'
      ),
      caption: 'Custom Website + Brand',
      objectPosition: '50% 0%',
      alt: 'Kleist Creative editorial website screenshot',
    },
  ],
  'bright-and-colorful': [
    {
      id: 'bc-1',
      image: showit800(
        '_NzlQax3PkRCnfmBiZ2thA/118862/screenshot_2025-03-13_at_10_02_17_am.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '0% 0%',
      alt: 'Bass River Blooms flower truck website screenshot',
    },
    {
      id: 'bc-2',
      image: showit800(
        'r_FcEVnqTIGKhRnncCoSLA/118862/screencapture-kat-wolff-creates-1-showitpreview-home-2024-02-22-08_31_59.png'
      ),
      caption: 'Template Customization + Branding',
      objectPosition: '0% 20%',
      alt: 'Kat Wolff Creates colorful website screenshot',
    },
    {
      id: 'bc-3',
      image: showit800('JJ4I3GIySAfAmxUgkp2yCA/118862/legalzine_part_1.png'),
      caption: 'Template Customization + Branding',
      objectPosition: '35% 40%',
      alt: 'The Legalzine colorful magazine website screenshot',
    },
    {
      id: 'bc-4',
      image: showit800(
        'Ogy6XAMnnsLoCrMC7OawWQ/118862/screencapture-katherine-marchand-weddings-11-showitpreview-california-wedding-photography-2024-08-15-08_30_46-2.png'
      ),
      caption: 'Template Customization',
      objectPosition: '62% 20%',
      alt: 'Katherine Marchand wedding photography website screenshot',
    },
    {
      id: 'bc-5',
      image: showit800(
        '2UsOnWdeZn00LUhmHaPjNA/118862/screenshot_2025-04-23_at_12_04_08_pm.png'
      ),
      caption: 'Custom Website',
      objectPosition: '50% 50%',
      alt: 'Firestorm Finance custom website screenshot',
    },
    {
      id: 'bc-6',
      image: showit800('aVDDYRaCCbR63Gt-EKY_Ug/118862/pass_the_queso_home.png'),
      caption: 'Template Customization',
      objectPosition: '0% 0%',
      alt: 'Pass the Queso colorful homepage screenshot',
    },
    {
      id: 'bc-7',
      image: showit800(
        'ywqNUpWp09fKtqHzz6qy9g/118862/screenshot_2026-08-01_at_12_00_50_pm.png'
      ),
      caption: 'Custom Brand & Website',
      objectPosition: '35% 35%',
      alt: 'Bright custom brand and website screenshot',
    },
    {
      id: 'bc-8',
      image: showit800(
        'AWt8BgHNG5NXwZNp21N_7A/118862/screenshot_2025-04-23_at_12_01_54_pm.png'
      ),
      caption: 'Template Customization',
      objectPosition: '0% 0%',
      alt: 'Madden Made Events colorful website screenshot',
    },
  ],
  'website-design-brand': [
    {
      id: 'wb-1',
      image: showit800(
        'lMm5CGU6fYPFPD5v7Yob1A/118862/screenshot_2025-11-26_at_7_35_09_am.png'
      ),
      caption: 'Nikko Kimzin, Emcee & Host',
      objectPosition: '0% 0%',
      alt: 'Nikko Kimzin brand and website screenshot',
    },
    {
      id: 'wb-2',
      image: showit800(
        'hMnkELwKT5yaBxm1_ER6UQ/118862/screencapture-franceshouse-co-home-2023-07-27-08_01_46.png'
      ),
      caption: 'Frances House, Copyediting & Proofreading',
      objectPosition: '52% 20%',
      alt: 'Frances House brand and website screenshot',
    },
    {
      id: 'wb-3',
      image: showit800(
        '_NzlQax3PkRCnfmBiZ2thA/118862/screenshot_2025-03-13_at_10_02_17_am.png'
      ),
      caption: 'Bass River Blooms, Flower Truck',
      objectPosition: '66.7% 0%',
      alt: 'Bass River Blooms brand and website screenshot',
    },
    {
      id: 'wb-4',
      image: showit800(
        'OrHnpA5rMJRwgjJRN6ETOg/118862/screenshot_2025-11-26_at_7_27_53_am.png'
      ),
      caption: 'Claire Rifkin, Dietitian',
      objectPosition: '50% 5.27%',
      alt: 'Claire Rifkin dietitian brand and website screenshot',
    },
    {
      id: 'wb-5',
      image: showit800(
        'iuVmX2DPRYa_UjUuV9KPfg/118862/screencapture-kat-wolff-creates-1-showitpreview-kat-wolff-beauty-2024-02-22-08_34_57.png'
      ),
      caption: 'Kat Wolff, Makeup Artist and Performer',
      objectPosition: '50% 0%',
      alt: 'Kat Wolff brand and website screenshot',
    },
    {
      id: 'wb-6',
      image: showit800('QL_EssySSzWnjCcD9-CVvg/118862/4.png'),
      caption: 'Kimzin Creative, Arts Organization',
      objectPosition: '0% 0%',
      alt: 'Kimzin Creative arts organization website screenshot',
    },
    {
      id: 'wb-7',
      image: showit800(
        '8zqxNV7mE9ADRpori0uiiw/118862/screencapture-good-chemistry-1-showitpreview-home-2024-07-11-11_24_58.png'
      ),
      caption: 'Good Chemistry, Med Spa',
      objectPosition: '50% 37.18%',
      alt: 'Good Chemistry med spa brand and website screenshot',
    },
    {
      id: 'wb-8',
      image: showit800(
        'aSFHHK5GQzO3vSwbtHCJOg/118862/screencapture-kerri-george-2-showitpreview-home-2023-11-14-08_05_11.png'
      ),
      caption: 'Kerri George, Performer and Voice Teacher',
      objectPosition: '0% 0%',
      alt: 'Kerri George performer website screenshot',
    },
  ],
  'website-design-only': [
    {
      id: 'wo-1',
      image: showit800('JJ4I3GIySAfAmxUgkp2yCA/118862/legalzine_part_1.png'),
      caption: 'The Legalzine, Legal Magazine',
      objectPosition: '50% 35.03%',
      alt: 'The Legalzine web design screenshot',
    },
    {
      id: 'wo-2',
      image: showit800(
        'l0UOevP4wEtGVres8qkhoQ/118862/screencapture-ashley-flowers-1-showitpreview-about-2024-07-05-08_33_02.png'
      ),
      caption: 'Ashley Flowers, #3 Podcaster in the World',
      objectPosition: '50% 71.15%',
      alt: 'Ashley Flowers web design screenshot',
    },
    {
      id: 'wo-3',
      image: showit800(
        '7xxXo-0Fs1OIDLY10kIB0Q/118862/screenshot_2025-04-27_at_7_56_24_am.png'
      ),
      caption: 'Pass the Queso, Business Coach & Strategist',
      objectPosition: '50% 32.32%',
      alt: 'Pass the Queso web design screenshot',
    },
    {
      id: 'wo-4',
      image: showit800(
        'AWt8BgHNG5NXwZNp21N_7A/118862/screenshot_2025-04-23_at_12_01_54_pm.png'
      ),
      caption: 'Madden Made Events, Wedding Planner',
      objectPosition: '0% 20%',
      alt: 'Madden Made Events web design screenshot',
    },
    {
      id: 'wo-5',
      image: showit800(
        '4eFjeUeMP5j4KvmVUMOm1g/118862/screenshot_2025-04-23_at_11_58_52_am.png'
      ),
      caption: 'Alora Rachelle, Business Coach',
      objectPosition: '50% 26.48%',
      alt: 'Alora Rachelle web design screenshot',
    },
    {
      id: 'wo-6',
      image: showit800(
        'goTRLrs9TXuCQtAruWKpAg/118862/screencapture-aldobrynn-2023-11-26-13_22_58_1.png'
      ),
      caption: 'Brandy Chieco, Brand Designer',
      objectPosition: '50% 50.12%',
      alt: 'Brandy Chieco web design screenshot',
    },
    {
      id: 'wo-7',
      image: showit800(
        'Ogy6XAMnnsLoCrMC7OawWQ/118862/screencapture-katherine-marchand-weddings-11-showitpreview-california-wedding-photography-2024-08-15-08_30_46-2.png'
      ),
      caption: 'Katherine Marchand, Wedding Photographer',
      objectPosition: '50% 61.7%',
      alt: 'Katherine Marchand web design screenshot',
    },
    {
      id: 'wo-8',
      image: showit800(
        '2UsOnWdeZn00LUhmHaPjNA/118862/screenshot_2025-04-23_at_12_04_08_pm.png'
      ),
      caption: 'Firestorm Finance, Bookkeeper',
      objectPosition: '50% 6.93%',
      alt: 'Firestorm Finance web design screenshot',
    },
  ],
};

export const BRANDING_GALLERIES: BrandingGallery[] = [
  {
    id: 'digital-hq',
    caption: 'Digital HQ, Digital Marketing Firm',
    images: [
      showit800('DEMQ0pFZ_noxRoW4706Olg/118862/1.png'),
      showit800('0uJPHu9s-WOhxtkN-mYDUQ/118862/3.png'),
      showit800('UmUg0aTH4UwBoTv01hvUJg/118862/4.png'),
      showit800('2oyK5OExLMvzR_2HwCcvXA/118862/6.png'),
      showit800('s9ja9xQsWgZLYocc3tpSTg/118862/8.png'),
      showit800('biQottK0XC8dpy9vIX6cdw/118862/7.png'),
      showit800('ZCr11fC4MopmiS57aB4R6A/118862/2.png'),
    ],
  },
  {
    id: 'sleep-deprived-nurse',
    caption: 'Sleep Deprived Nurse, Nurse Blogger',
    images: [
      showit800('HBkNZjJy3hlJvRLAixNKfw/118862/1.png'),
      showit800('kqcp4skncwTixDwPiVRTuA/118862/2.png'),
      showit800('d-1gPCvVViLQQe1ZMzeMSQ/118862/3.png'),
      showit800('6NtwCiTGGmSDcamFGVRomg/118862/4.png'),
      showit800('hVOFeQ8pZleXRSbfwAt6fQ/118862/5.png'),
      showit800('5hQTJurIUygGqT1IRZ8Rew/118862/6.png'),
    ],
  },
  {
    id: 'aria-and-co',
    caption: 'Aria & Co, Wedding Planner',
    images: [
      showit800('2pGdbMlltky3Cfs6lNbpLQ/118862/5.png'),
      showit800('zKEk8wHE7qs4g0Aanw5dVg/118862/4.png'),
      showit800('fwrVRY7LilZHtZthMnlk7w/118862/8.png'),
      showit800('7Rcbd37GtRLdKfWmZQmQcg/118862/7.png'),
      showit800('YnJulaHyhAKbZGKXrJsn4g/118862/3.png'),
      showit800('vumOqLUzjp98OGF8z2yesw/118862/1.png'),
      showit800('5_6bvvqsg7BA8wkif-v3bg/118862/6.png'),
    ],
  },
  {
    id: 'nikko-kimzin',
    caption: 'Nikko Kimzin, Creative Director & Speaker',
    images: [
      showit800('OPvRMW5D_heZ1eVNXes8Og/118862/2.png'),
      showit800('vcdKJA1uPrlkYwfUPzM1fQ/118862/5.png'),
      showit800('v3sqym9Pwk034Qx5tnGUuQ/118862/6.png'),
      showit800('rs8-MVicUQKDGm11kHf-Ag/118862/3.png'),
      showit800('zdTfhabvqJ_JRIHad41gMA/118862/4.png'),
      showit800('RPpGGMZ7QC5Yg1eCGEZWDg/118862/7.png'),
      showit800('JqgkAE-z1pk2OzA06FsBeQ/118862/1.png'),
    ],
  },
  {
    id: 'the-wedding-post',
    caption: 'The Wedding Post, DIY Wedding Planning for Brides',
    images: [
      showit800('xxAVIjAqrJ-2FwqC_GiflA/118862/1.png'),
      showit800('w2CX5rziEwNQMSVdToERKg/118862/3.png'),
      showit800('NHGSsfUbnwWM-HvV0GsuCQ/118862/2.png'),
      showit800('jYYyWqzkGSVjHJs40BifiQ/118862/5.png'),
      showit800('d23TzVAebgGdUqjfSHwTOg/118862/8.png'),
      showit800('ysI2lHh6A_vcMAYo-BzCCg/118862/7.png'),
      showit800('OhVwbjcf7QQXSw5psl0QLg/118862/6.png'),
      showit800('iAWAMEv_RCaJgeBOHHJFpQ/118862/4.png'),
    ],
  },
];

export const PORTFOLIO_TESTIMONIALS: PortfolioTestimonial[] = [
  {
    quote:
      'The time, care, and passion Sarah poured into my project went far beyond my expectations, and I feel more confident than ever launching my business.',
    author: 'Brandy Chieco, Brand Design',
    variant: 'bordered',
    initials: 'BC',
  },
  {
    quote:
      "She truly captured our brand vision in a way I don't think any other designer could have. I'm so grateful we found someone with her talent.",
    author: 'Chantelle Kern, Italy Travel',
    variant: 'alt',
    initials: 'CK',
  },
  {
    quote:
      "Sarah is a GENIUS. Like, I don't think I've ever been happier with something in my life. She truly captured every side of me and everything I believe in.",
    author: 'Danielle Rhimes Lacointe, Dancer',
    variant: 'photo',
    bgImage:
      'https://static.showit.co/file/ZldixKSlW_rqDpgJMl0NdQ/118862/kleist_creative_testimonials_1.png',
    initials: 'DR',
  },
  {
    quote:
      'The site looks genuinely custom now—nobody would ever guess it started from a template!',
    author: 'Katy Padilla, Wedding Planner',
    variant: 'alt',
    initials: 'KP',
  },
  {
    quote:
      "If you're looking for a FUN, collaborative partner to guide you through branding and your online visual identity, you found her.",
    author: 'Nikko Kimzin, Creative Director',
    variant: 'bordered',
    initials: 'NK',
  },
  {
    quote:
      "I'd never trust my website with anyone else. I'll follow Sarah to the grave, and you should too.",
    author: 'Emelie Sanders, Copywriter',
    variant: 'photo',
    bgImage:
      'https://static.showit.co/file/yhuEpfHrCHDBJwDYJBJNiA/118862/emelie-76.jpg',
    initials: 'ES',
  },
];
