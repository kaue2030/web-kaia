export const ACTOR_ASSETS = {
  resumePdf:
    'https://static.showit.com/file/11YVVXN5zuiQ3rW9kq4w6Q/118862/sarah_kleist_resume.pdf',
  heroPortrait:
    'https://static.showit.co/800/dY_F87bEj59LcBmkuGGfuw/118862/sarah-klein-0254.jpg',
  mobileNavPhoto:
    'https://static.showit.co/400/ZIdN3uoPjdTgQo3m_qtuuQ/118862/richardmitchell_lbb_02-04-2025rmp_3017.jpg',
  bioBackdrop:
    'https://static.showit.co/1600/GlsfW4U_toeAtLTVJEeKkw/118862/kmw-12192024-kleist-creative-brand-shoot-303.jpg',
  rentStage:
    'https://static.showit.co/1600/QUd-EXjD46FK352FXgDbWQ/118862/rent_0199.jpg',
  headshotBg:
    'https://static.showit.co/800/1wiEZKV333Y1q-_eG5LeEw/118862/gemini_generated_image_fanpifanpifanpif.png',
  headshotPortrait:
    'https://static.showit.co/800/igMXj1epNW4D2IhYUq8aaQ/118862/sarah_kleist_1.jpg',
  mediaSidebarBg:
    'https://static.showit.co/1200/xAoFH1g6qtiQ7j52SYfNsQ/118862/gemini_generated_image_5tdc845tdc845tdc.png',
  contactPortrait:
    'https://static.showit.co/800/JRYuSUlBECAeL18vf5f4VQ/118862/sarah-klein-0041.jpg',
  contactSticker:
    'https://static.showit.co/200/5mlDzVFJUhlCY6aCKyyrRQ/118862/for_casting.png',
  agencyLogo:
    'https://static.showit.co/200/QEVVFRw7LpfApZ9-CtwKaw/118862/images_2.png',
} as const;

export const PRESS_LOGOS = [
  {
    name: 'Newsweek',
    src: 'https://static.showit.co/200/drgw-9NbxxFN9Ez4OFtZBw/118862/kleist_creative_site_elements_1.png',
    heightClass: 'h-[21px] lg:h-[34px]',
  },
  {
    name: 'Wall Street Journal',
    src: 'https://static.showit.co/200/fQIcsEQKnxd4rVpiapPykw/118862/wsj.png',
    heightClass: 'h-[22px] lg:h-[36px]',
  },
  {
    name: 'The Hollywood Reporter',
    src: 'https://static.showit.co/200/X9HejvQyR3WRNrglye_j1Q/118862/hollywood-reporter-logo-white.png',
    heightClass: 'h-[24px] lg:h-[38px]',
  },
  {
    name: 'Next Advisor',
    src: 'https://static.showit.co/400/FIP7uRPJS_SA54BSuvb58w/118862/website_vip_day.png',
    heightClass: 'h-[42px] lg:h-[72px]',
  },
  {
    name: 'Deadline',
    src: 'https://static.showit.co/200/Se5TOHSxSM-xVWysY4zVMg/118862/website_vip_day_1.png',
    heightClass: 'h-[36px] lg:h-[64px]',
  },
] as const;

export interface MediaClip {
  id: string;
  title: string;
  youtubeId: string;
}

export const MUSICAL_THEATRE_CLIPS: MediaClip[] = [
  {
    id: 'jonas-brothers',
    title: 'The Wizard and I at Jonas Brothers Concert (MetLife Stadium)',
    youtubeId: 'B5FkSmJ7dMI',
  },
  {
    id: 'seasons-of-love',
    title: 'Seasons of Love Solo, RENT @ Cape Playhouse',
    youtubeId: 'CON0McKmNIo',
  },
  {
    id: 'defying-gravity',
    title: 'Pop-Punk Defying Gravity',
    youtubeId: 'llhmCuAphCU',
  },
];

export const TV_FILM_CLIPS: MediaClip[] = [
  {
    id: 'deadpan',
    title: 'Deadpan Front Desk Girl',
    youtubeId: 'uOAaLSo9MHY',
  },
  {
    id: 'college-stoner',
    title: 'College Stoner (Procedural)',
    youtubeId: 'OhP9u_u3utY',
  },
];

export interface AlbumItem {
  id: string;
  caption: string;
  image: string;
  alt: string;
  spotifyUrl: string;
}

export const ACTOR_ALBUMS: AlbumItem[] = [
  {
    id: 'little-black-book',
    caption: 'Little Black Book, featuring Orfeh, Jessica Vosk, Lillias White, and more.',
    image: 'https://static.showit.co/400/5bR7SNacSDi8Cjn-I3VWYA/118862/img_3984.jpg',
    alt: 'Little Black Book World Premiere Recording cast album cover',
    spotifyUrl: 'https://open.spotify.com/album/0RLjvY64aOlb7WZBK8gCFt?si=ZBBCyp9LSq2eRAenc1Ap0A',
  },
  {
    id: 'spell-on-you',
    caption: 'I Put a Spell on You, starring Todrick Hall, Will Swenson, Robyn Hurder, Eva Noblezada, and more.',
    image: 'https://static.showit.co/400/o0-ZIkWJSOSHkTlHJc3Faw/118862/img_2504.jpg',
    alt: 'I Put a Spell on You cast album cover',
    spotifyUrl: 'https://open.spotify.com/track/1ppF5rRf6frYObcsFA6lPK?si=539c922b8bcb4be2',
  },
  {
    id: 'discount-ghost-stories',
    caption: 'By Alex Sage Oyen, featuring George Salazar, Lesli Margherita, and more.',
    image: 'https://static.showit.co/400/qeULP0I3Q6SrePriAGdSJA/118862/img_2503.jpg',
    alt: 'Discount Ghost Stories Colorado cast album cover',
    spotifyUrl: 'https://open.spotify.com/album/35bTBISs0SQi6jKhAmCoX8?si=z1U6i_eRSb2jRX8Oc7L7Xg',
  },
  {
    id: 'cleopatra',
    caption: 'Music direction by Cynthia Meng, distributed by Broadway Records.',
    image: 'https://static.showit.co/400/7DxXwmxHTequD6y7c1ZGpw/118862/888295913232.jpg',
    alt: 'Cleopatra: The Musical Experience album cover',
    spotifyUrl: 'https://open.spotify.com/album/6GxET1Hf9gGFrC7tL1anim?si=V6wcJaTQSN2ak-GtIDNEvg',
  },
];
