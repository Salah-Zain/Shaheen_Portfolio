// All site text lives here. Everything is taken from Shaheen's public profiles.
// To use real photos: put the file in /public/photos and set `photo: '/photos/your-file.jpg'`.

export type SceneKind = 'portrait' | 'crowd' | 'radio' | 'photo' | 'stage';

export type PhotoSlot = { label: string; scene: SceneKind; photo?: string };

export const person = {
  firstName: 'Shaheen',
  lastName: 'KP.',
  fullName: 'Mohammed Shaheen KP',
  title: 'Founder of ZLAQA AI',
  place: 'Kozhikode, Kerala',
  tags: ['Founder of ZLAQA AI', 'Speaker', 'Community builder', 'Builder'],
  heroLine: 'I stammer. For years, it decided which rooms I walked into.',
  heroAccent: 'Now I walk in and pick up the mic.',
  portrait: { label: 'Shaheen KP', scene: 'portrait', photo: '/photos/shaheen-portrait.webp' } as PhotoSlot,
  chips: [
    { title: 'Founder', text: 'ZLAQA AI, since 2025', depth: 30 },
    { title: 'CAIK Cohort 2', text: 'MeitY IndiaAI CoE', depth: -24 },
    { title: 'Startup World Cup', text: 'Regional Finale 2026', depth: 40 },
  ],
};

export const marqueeA = ['Founder', 'Speaker', 'Community builder', 'Builder', 'Kozhikode, Kerala'];
export const marqueeB = ['Let every voice be heard', 'Zero barriers', 'One voice'];

export const story = {
  opening: 'For years, my stammer decided which rooms I walked into.',
  personal: 'Even a one-minute video can take me several tries. I know how much it means when someone gives me time to finish a sentence.',
  work: 'I started ZLAQA AI to help people who stammer practise between therapy sessions. I also lead Mindi Thudangam, where we give each other that time to speak.',
};

export const roles = [
  { title: 'Founder', sub: 'of ZLAQA AI', dark: true, text: 'Founder and Director since July 2025. I lead product, partnerships and fundraising, and a small team that carries the weight with me.' },
  { title: 'Speaker', sub: 'with a stammer', text: 'IEEE CONVERGE, the Startup World Cup Regional Finale, the ZLAQA AI beta launch at CAPKON and Club FM. The mic used to scare me. Now I ask for it.' },
  { title: 'Community', sub: 'builder', text: 'I lead Mindi Thudangam, a room where nobody finishes your sentence for you. Core team at YEN Kerala. Insider at School of Future, Kochi.' },
  { title: 'Builder', sub: 'first, always', dark: true, text: 'I started as a full stack developer. I shipped a palliative care app people rely on, and led Neuraq Technologies. Small scope. Never small quality.' },
];

export const journey = [
  { when: '2024', title: 'Learning to ship', text: 'Developer at Astrobyte Academy, then a Python full stack intern at Inmakes Infotech.' },
  { when: '2024', title: 'The first real proof', text: 'A palliative care app for Makkaraparamba Palliative Clinic. "My first real proof to myself that I could take an idea and actually ship it."', key: true },
  { when: 'Dec 2024', title: 'Leading Neuraq', text: 'Web, mobile and AI software for healthcare, education and social impact.' },
  { when: 'Jul 2025', title: 'ZLAQA AI begins', text: 'One person and an idea.', key: true },
  { when: 'Oct 2025', title: 'Perpex B-School', text: 'Learning alongside mentors in Kozhikode.' },
  { when: 'May 2026', title: 'The Malabar Gathering', text: 'Mindi Thudangam Chapter 1 at IPM Sree Amphitheatre, Kozhikode.', key: true },
  { when: '2026', title: 'IIT Madras', text: 'AI and Entrepreneurship. Lessons shared on LinkedIn, from MVPs to pitch decks.' },
  { when: 'Nov 2026', title: 'Startup World Cup', text: 'Cleared two rounds. Pitched at the Regional Finale in Pune.', key: true },
  { when: '2026', title: 'CAIK Cohort 2', text: 'MeitY IndiaAI Centre of Excellence, Thiruvananthapuram.' },
  { when: 'Dec 2026', title: 'Recognised at home', text: 'By the Vice Chancellor of the University of Calicut.', key: true },
  { when: 'Next', title: 'More voices heard', text: 'Malabar, then Kochi, then Thiruvananthapuram.' },
];

export const ventures = [
  { name: 'ZLAQA AI', role: 'Founder', url: 'https://www.zlaqa.com', link: 'zlaqa.com',
    photo: '/photos/zlaqa-ai.webp', alt: 'Shaheen seated in front of a bookshelf', position: '50% 58%',
    text: 'Speech support for people who stammer. Practice between therapy sessions, alongside speech therapists, in English, Hindi, Tamil, Malayalam and Arabic. Its 8 week SPEAKUP programme began in December 2026.' },
  { name: 'Mindi Thudangam', role: 'Lead', url: 'https://www.instagram.com/sk.shaheenkp/', link: 'Follow the journey',
    photo: '/photos/mindi-thudangam.webp', alt: 'Community members gathered around the Mindi Thudangam sign', position: 'center',
    text: 'An initiative for people with speech and communication disabilities. Where Malabar learns to listen.' },
  { name: 'Neuraq Technologies', role: 'Where I learned to lead', url: 'https://www.linkedin.com/in/shaheenkp/', link: 'See on LinkedIn',
    photo: '/photos/neuraq.webp', alt: 'Shaheen receiving a framed award at the Promising Kerala Entrepreneurs Awards 2025', position: 'top',
    text: 'Web, mobile and AI software for healthcare, education and social impact.' },
] as const;

export type PortfolioPhoto = { label: string; photo: string; detail?: string; fullPreview?: boolean };

export const stages: PortfolioPhoto[] = [
  { label: 'IEEE CONVERGE', photo: '/photos/ieee-converge.webp' },
  { label: 'Startup World Cup 2026', photo: '/photos/startup-world-cup-2026.webp' },
  { label: 'CAPKON, Kozhikode', photo: '/photos/capkon-kozhikode.webp' },
  { label: 'The Malabar Gathering', photo: '/photos/malabar-gathering.webp' },
  { label: 'Club FM', photo: '/photos/club-fm.webp' },
  { label: 'AIMER Startup Series', photo: '/photos/aimer-startup-series.webp' },
  { label: 'Kerala Disability Festival', photo: '/photos/kerala-disability-festival.webp' },
];

export const recognition: PortfolioPhoto[] = [
  { label: 'Recognised by the VC, University of Calicut', photo: '/photos/calicut-vc-recognition.webp' },
  { label: 'Startup World Cup 2026 Regional Finale', photo: '/photos/startup-world-cup-finalist.webp', fullPreview: true },
  { label: 'CAIK Cohort 2', photo: '/photos/caik-cohort-2.webp' },
  { label: 'Incubated at TBI-IET', photo: '/photos/tbi-iet.webp', fullPreview: true },
  { label: 'IBR Achiever', photo: '/photos/ibr-achiever.webp', fullPreview: true },
  { label: 'IIT Madras programme', photo: '/photos/iit-madras.webp' },
];

export const wellWishers: PortfolioPhoto[] = [
  { label: 'Rashid K.A.', photo: '/photos/rashid-ka.webp', detail: 'Rashid Abdul Khadar Kandathil, Director of Ajmi Flour Mills (India) Pvt. Ltd. (Ajmi Foods)' },
  { label: 'Karadan Sulaiman', photo: '/photos/karadan-sulaiman.webp', detail: 'Chairman and Managing Director of Karadan Lands, real estate entrepreneur and philanthropist from Kerala' },
  { label: 'Gopinath Muthukad', photo: '/photos/gopinath-muthukad.webp', detail: 'Magician and founder of Different Art Centre, where children with disabilities learn and perform the arts' },
  { label: 'Joseph Annamkutty Jose', photo: '/photos/joseph-annamkutty-jose.webp', detail: 'Author, radio host and motivational speaker who shares personal stories with students and families' },
  { label: 'Riyas Hakkim', photo: '/photos/riyas-hakkim.webp', detail: 'Founder of E3 Strategic Ventures and executive coach specialising in sales leadership and emotional intelligence' },
];

export const gallery: PortfolioPhoto[] = [
  { label: 'Startup World Cup stage', photo: '/photos/gallery-world-cup.webp' },
  { label: 'The Malabar Gathering', photo: '/photos/gallery-malabar.webp' },
  { label: 'IIT Madras programme', photo: '/photos/gallery-iit-madras.webp' },
  { label: 'University of Calicut', photo: '/photos/gallery-calicut.webp' },
  { label: 'Club FM interview', photo: '/photos/club-fm.webp' },
];

export const whatsapp = { number: '+91 80891 24307', url: 'https://wa.me/918089124307' };

export const socials = [
  { name: 'WhatsApp', handle: '+91 80891 24307', url: 'https://wa.me/918089124307', icon: 'whatsapp' },
  { name: 'LinkedIn', handle: 'in/shaheenkp', url: 'https://www.linkedin.com/in/shaheenkp/', icon: 'linkedin' },
  { name: 'Instagram', handle: '@sk.shaheenkp', url: 'https://www.instagram.com/sk.shaheenkp/', icon: 'instagram' },
  { name: 'ZLAQA AI on Instagram', handle: '@zlaqa.ai', url: 'https://www.instagram.com/zlaqa.ai/', icon: 'instagram' },
  { name: 'Email', handle: 'founder@zlaqa.com', url: 'mailto:founder@zlaqa.com', icon: 'mail' },
  { name: 'Website', handle: 'www.zlaqa.com', url: 'https://www.zlaqa.com', icon: 'globe' },
] as const;

export const credit = { text: 'Developed by Hausy System Technologies' };
