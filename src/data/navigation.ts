export interface NavItem {
  label: string;
  path: string;
  dropdownItems?: { label: string; path: string; description?: string }[];
  megaMenuIntro?: {
    title: string;
    description: string;
    discoverLabel: string;
    discoverPath: string;
  };
  megaMenuColumns?: {
    title: string;
    items: { label: string; path: string; description?: string }[];
  }[];
}

export const utilityBarLinks = [
  { label: 'News', path: '/resources/news' },
  { label: 'Events', path: '/resources/news' },
  { label: 'Contact us', path: '/contact-us' },
];

export const navigationItems: NavItem[] = [
  {
    label: 'About',
    path: '/about',
    megaMenuIntro: {
      title: 'About Nature4Health',
      description:
        'Nature4Health is a global initiative working to prevent pandemics by addressing their environmental drivers.',
      discoverLabel: 'Discover our story',
      discoverPath: '/about',
    },
    megaMenuColumns: [
      {
        title: 'Who we are',
        items: [
          { label: 'What is N4H?', path: '/about', description: 'Our mission to prevent pandemics through One Health' },
          { label: 'Country stories', path: '/phase1', description: 'Phase I and Phase II country programmes' },
          { label: 'Governance', path: '/governance', description: 'Partners and steering committee' },
          { label: 'EOI process', path: '/eoi', description: 'How countries join the initiative' },
          { label: 'Meet the Secretariat', path: '/governance', description: 'The team behind Nature4Health' },
          { label: 'Meet the TAG', path: '/governance', description: 'Technical Advisory Group members' },
        ],
      },
      {
        title: 'Our work',
        items: [
          { label: 'Events', path: '/resources/news', description: 'Conferences, side events and workshops' },
          { label: 'Approach', path: '/approach', description: 'How we implement preventative One Health' },
          { label: 'Advisory piece', path: '/blog', description: 'Expert perspectives and analysis' },
          { label: 'Scoping guide', path: '/resources/scoping-guide', description: 'Practical toolkit for partners' },
        ],
      },
      {
        title: 'Stay informed',
        items: [
          { label: 'News', path: '/resources/news', description: 'Latest updates from the initiative' },
          { label: 'Blog', path: '/blog', description: 'Insights and stories from the field' },
        ],
      },
    ],
  },
  {
    label: 'Projects',
    path: '/eoi',
    dropdownItems: [
      { label: 'Expression of Interest', path: '/eoi' },
      { label: 'Phase I', path: '/phase1' },
      { label: 'Phase II', path: '/phase2' },
    ],
  },
  {
    label: 'Resources',
    path: '/resources/news',
    dropdownItems: [
      { label: 'Webinars', path: '/webinars' },
      { label: 'Media', path: '/resources/news' },
      { label: 'Reports/Publications', path: '/resources/scoping-guide' },
    ],
  },
  {
    label: 'Contact',
    path: '/contact-us',
    dropdownItems: [
      { label: 'Contact us', path: '/contact-us' },
      { label: 'Join us', path: '/join-us' },
    ],
  },
];
