export interface StudioMoment {
  id: string;
  image: string;
  alt: string;
  studio: string;
  logo: string;
  invertLogo?: boolean;
  frameClass: string;
}

export const STUDIO_MOMENTS: StudioMoment[] = [
  // Row 1
  {
    id: 'moment-1',
    image:
      'https://images.unsplash.com/photo-1641236210747-48bc43e4517f?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Photographer capturing a studio portrait session',
    studio: 'Stitch & Shutter',
    logo: '/img/stitch shutter.svg',
    invertLogo: true,
    frameClass: 'w-[260px] sm:w-[320px] md:w-[360px]',
  },
  {
    id: 'moment-2',
    image:
      'https://images.unsplash.com/photo-1736069997029-b639ab8d33e2?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Photographer framing a shot on camera',
    studio: 'Sedetik Studio',
    logo: '/img/sedetik.webp',
    invertLogo: false,
    frameClass: 'w-[190px] sm:w-[220px] md:w-[240px]',
  },
  {
    id: 'moment-3',
    image:
      'https://images.unsplash.com/photo-1777322615136-2f1d5d636cc4?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Lighting setup prepared for a studio shoot',
    studio: 'Studio Deru',
    logo: '/img/studio deru.svg',
    invertLogo: true,
    frameClass: 'w-[280px] sm:w-[350px] md:w-[390px]',
  },
  {
    id: 'moment-4',
    image:
      'https://images.unsplash.com/photo-1648662199460-34b7597ba771?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Studio photographer testing camera framing on set',
    studio: 'Rangka Studio',
    logo: '/img/rangka.webp',
    invertLogo: true,
    frameClass: 'w-[190px] sm:w-[220px] md:w-[240px]',
  },
  {
    id: 'moment-5',
    image:
      'https://images.unsplash.com/photo-1647427854253-b92bb40c9330?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Backdrop and chair arranged for a studio session',
    studio: 'Visual Diaries',
    logo: '/img/vd.svg',
    invertLogo: true,
    frameClass: 'w-[250px] sm:w-[300px] md:w-[340px]',
  },
  {
    id: 'moment-6',
    image:
      'https://images.unsplash.com/photo-1769865563027-4ef2a57d431d?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Couple posing during a studio filming moment',
    studio: 'Picxel Studio',
    logo: '/img/picxel.svg',
    invertLogo: true,
    frameClass: 'w-[195px] sm:w-[225px] md:w-[250px]',
  },

  // Row 2
  {
    id: 'moment-7',
    image:
      'https://images.unsplash.com/photo-1795537706619-41bb3e444cc1?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Studio crew and client sitting on sofa during shoot',
    studio: 'Golden Ring',
    logo: '/img/gr.webp',
    invertLogo: true,
    frameClass: 'w-[195px] sm:w-[225px] md:w-[250px]',
  },
  {
    id: 'moment-8',
    image:
      'https://images.unsplash.com/photo-1758613654326-3776f84fbb83?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Client posing under studio lighting setup',
    studio: 'Enta Tajir Studio',
    logo: 'https://cdn.sesifoto.my/logos/485bab97-3117-4950-9635-793cea25ae23-fe07981350c5c8aeb0096da0eafbad48.webp',
    invertLogo: false,
    frameClass: 'w-[280px] sm:w-[350px] md:w-[390px]',
  },
  {
    id: 'moment-9',
    image:
      'https://images.unsplash.com/photo-1587050063131-1ac5bf6d7e7e?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Photographer holding camera between studio takes',
    studio: 'Studio Deru',
    logo: '/img/studio deru.svg',
    invertLogo: true,
    frameClass: 'w-[190px] sm:w-[220px] md:w-[240px]',
  },
  {
    id: 'moment-10',
    image:
      'https://images.unsplash.com/photo-1542992933-ce75d0187ec1?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Female photographer taking portraits',
    studio: 'Sedetik Studio',
    logo: '/img/sedetik.webp',
    invertLogo: false,
    frameClass: 'w-[255px] sm:w-[310px] md:w-[350px]',
  },
  {
    id: 'moment-11',
    image:
      'https://images.unsplash.com/photo-1728022038090-8ab88f8339bf?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Group moment captured at a studio session',
    studio: 'Stitch & Shutter',
    logo: '/img/stitch shutter.svg',
    invertLogo: true,
    frameClass: 'w-[260px] sm:w-[320px] md:w-[360px]',
  },
  {
    id: 'moment-12',
    image:
      'https://images.unsplash.com/photo-1587050265310-1a2d98ccce5f?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80',
    alt: 'Behind the scenes video capture in studio',
    studio: 'Picxel Studio',
    logo: '/img/picxel.svg',
    invertLogo: true,
    frameClass: 'w-[190px] sm:w-[220px] md:w-[240px]',
  },
];
