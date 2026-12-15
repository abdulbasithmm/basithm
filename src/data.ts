import { WorkProject, ClientStory, StoreItem, ServiceItem } from './types';
import projImg1 from './assets/images/regenerated_image_1787064430748.jpg';
import projImg2 from './assets/images/regenerated_image_1787064432160.jpg';
import projImg3 from './assets/images/regenerated_image_1787064416778.jpg';
import projImg4 from './assets/images/regenerated_image_1787064429189.jpg';
import projImg5 from './assets/images/card_thumbnail_1785587040638.jpg';
import storeImg1 from './assets/images/regenerated_image_1787064418336.jpg';
import storeImg2 from './assets/images/regenerated_image_1787064422197.jpg';
import storeImg3 from './assets/images/regenerated_image_1787064427280.jpg';

export const personalBio = {
  name: 'Abdul Basith MM',
  shortName: 'Abdul Basith',
  brandName: 'Basith Frames',
  title: 'Entrepreneur, Businessman & Creative Designer',
  roles: [
    'Entrepreneur',
    'Businessman',
    'Graphic Designer',
    'Motion Graphics',
    'Video Editor',
    'UI Designer',
    'Web Developer',
  ],
  location: 'Malappuram, Kerala, India',
  email: 'basithmm08@gmail.com',
  phone: '+91 94966 60968',
  whatsappUrl: 'https://wa.me/919496660968?text=Hi%20Basith!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  bio1: 'Abdul Basith MM (also known as Abdul Basith and Basith) is an Indian entrepreneur, businessman, graphic designer, motion graphics artist, video editor, UI designer, and web developer. Founder of Basith Frames, he specializes in brand identities, visual storytelling, event edits, promotional media, and modern web experiences.',
  bio2: 'Based in Malappuram, Kerala, India, he leads creative digital ventures and collaborates with global brands, founders, and creators.'
};

export const socialProfiles = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@baz_ith_m2',
    url: 'https://www.instagram.com/baz_ith_m2/',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/abdul-basith-mm',
    url: 'https://www.linkedin.com/in/abdul-basith-mm/',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: '@njanbasith',
    url: 'https://x.com/njanbasith',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '@basithframes',
    url: 'https://facebook.com/basithframes',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    handle: '@basithm2',
    url: 'https://in.pinterest.com/basithm2/',
  },
  {
    id: 'reddit',
    label: 'Reddit',
    handle: 'u/basithmm',
    url: 'https://www.reddit.com/user/basithmm/',
  },
  {
    id: 'portfolio',
    label: 'Graphic Design Portfolio',
    handle: 'basith-design-nu.vercel.app',
    url: 'https://basith-design-nu.vercel.app/',
  },
];

export const basithServices: ServiceItem[] = [
  {
    id: 'ui-design',
    title: 'UI Design',
    icon: 'layout',
    description: 'User-centered web and mobile interfaces that combine intuitive navigation with modern aesthetic precision.',
    features: ['Figma Wireframing & Prototypes', 'Responsive Design Systems', 'User Experience & Flow Design']
  },
  {
    id: 'web-development',
    title: 'Web Development',
    icon: 'code',
    description: 'Fast, responsive, and interactive web applications built with cutting-edge front-end frameworks and custom animations.',
    features: ['React & Modern Frameworks', 'Custom Motion & Micro-animations', 'Performance & Mobile Optimization']
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    icon: 'videocam',
    description: 'Engaging, dynamic animations that bring your ideas to life. From logo reveals to complex explanatory videos.',
    features: ['Faceless videos', 'AI powered voice overs', 'Advertisement animations']
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    icon: 'movie_edit',
    description: 'Professional visual storytelling through precise editing, color grading, and sound design. Perfect for events and social media.',
    features: ['Storytelling / Explainer', 'Short / Long-form contents', 'VFX & Color Grading']
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    icon: 'palette',
    description: 'Striking visuals including branding, posters, and digital assets. Crafting unique identities for your vision.',
    features: ['Social Media Posters', 'Printable Designs', 'Brand Identities'],
    link: 'https://basith-design-nu.vercel.app/'
  }
];

export const basithProjects: WorkProject[] = [
  {
    id: 'suhail-faizy',
    title: 'Creative Portfolio Direction',
    category: 'UI Design',
    tools: 'Figma · Motion Direction',
    type: 'motion',
    image: projImg1,
    description: 'Editorial portfolio architecture featuring bold typography, tactile collages, and crisp visual hierarchy.'
  },
  {
    id: 'legacy-100',
    title: 'Checkmate Visual Campaign',
    category: 'Graphic Design',
    tools: 'Photoshop · Brand Poster',
    type: 'design',
    image: projImg2,
    description: 'High-impact promotional key art and dynamic 3D poster composition crafted for social and print impact.',
    link: 'https://basith-design-nu.vercel.app/'
  },
  {
    id: 'nooril-noorin',
    title: 'Heritage Event Invitation',
    category: 'Print & Identity',
    tools: 'Illustrator · Calligraphy',
    type: 'video',
    image: projImg3,
    description: 'Bespoke event stationery and release artwork combining classic Arabic calligraphy with warm sunlit styling.'
  },
  {
    id: 'arabic-lyric',
    title: 'Thooki Film Key Art',
    category: 'Motion & Video Editing',
    tools: 'After Effects · Color Grading',
    type: 'motion',
    image: projImg4,
    description: 'Cinematic film poster treatment and moody color grading built for promotional motion teasers.'
  },
  {
    id: 'arts-fest',
    title: 'Stage Light Silhouette',
    category: 'Event Media & Branding',
    tools: 'Motion & Print Design',
    type: 'design',
    image: projImg5,
    description: 'Comprehensive media identity package for live events including promo teasers and atmospheric visuals.'
  }
];

export const clientStories: ClientStory[] = [
  {
    id: 'salman-mp',
    quote: 'Basith is an outstanding motion designer and editor. He consistently delivers mind-blowing results, which is his unique strength. I have worked with him on many projects.',
    author: 'Salman MP',
    role: 'Founder',
    company: 'DigiBayt',
    avatarBg: 'from-[#F0DB73] to-[#87D67C]'
  },
  {
    id: 'abdurahman-kunnath',
    quote: 'Working with Basith has been an amazing experience. His attention to detail, sense of aesthetics, and perfection in execution truly stand out. Every frame feels thoughtfully designed.',
    author: 'Abdurahman Kunnath',
    role: 'Creative Director',
    company: 'Tazkiyah Records',
    avatarBg: 'from-[#C6DF6F] to-[#687A52]'
  },
  {
    id: 'hafiz-jasir',
    quote: 'Amazing works and incredibly responsive. He understood our vision perfectly and translated it into visuals that exceeded our expectations. Truly a top-tier creative partner.',
    author: 'Hafiz Jasir',
    role: 'Vocalist & Producer',
    company: 'Independent Artist',
    avatarBg: 'from-[#87D67C] to-[#F0DB73]'
  }
];

export const storeProducts: StoreItem[] = [
  {
    id: 'vintage-wedding-invite',
    title: 'Vintage Wedding Invite',
    price: '₹299',
    priceNum: 299,
    category: 'After Effects & Photoshop Template',
    image: storeImg1,
    badge: 'BESTSELLER',
    downloads: '1.2k+',
    description: 'Fully customizable vintage motion invitation project file with elegant typography and golden ornaments.'
  },
  {
    id: 'motion-poster-bundle',
    title: 'Editorial Motion Poster Pack',
    price: '₹499',
    priceNum: 499,
    category: 'After Effects Presets',
    image: storeImg2,
    badge: 'NEW',
    downloads: '650+',
    description: '10 modular motion poster layouts with kinetic transitions and warm atmospheric lighting.'
  },
  {
    id: 'arabic-typography-kit',
    title: 'Arabic Calligraphy Motion Kit',
    price: '₹399',
    priceNum: 399,
    category: 'MOGRT & Premiere Presets',
    image: storeImg3,
    badge: 'POPULAR',
    downloads: '920+',
    description: 'Seamless Arabic text reveals and motion graphics titles ready for YouTube & Instagram reels.'
  }
];

export const recognitionData = {
  title: 'Recognition & Impact',
  tagline: 'We build visual systems that make brands clear and memorable.',
  stats: [
    {
      number: '100%',
      label: 'No random visuals. Only clear systems built for recognition.'
    },
    {
      number: '360°',
      label: 'Full brand presence. From strategy and identity to launch.'
    }
  ],
  awards: [
    'Awwwards Site of the Year 2025 Nominee',
    'FWA of the Month — Motion Graphics System',
    'Red Dot Design Best of the Best 2025',
    'DigiBayt Featured Motion Editor of the Year'
  ]
};
