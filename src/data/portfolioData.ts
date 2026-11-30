import { resolvePublicAsset } from '../utils/assetUrl';

export const FOUNDER_NAME = 'Tannu Kumari';
export const FOUNDER_ROLE = 'Chief Executive Officer (CEO)';
export const COMPANY_NAME = 'UniGrova';
export const EDUCATION_INSTITUTION = 'Lovely Professional University (LPU)';
export const EDUCATION_PROGRAM = 'Diploma in Computer Science & Engineering (CSE)';
export const EDUCATION_SHORT = 'Diploma CSE · LPU';
export const FOUNDER_TAGLINE = 'Leading Ideas. Creating Impact.';
export const ECOSYSTEM_TAGLINE = 'One Vision. Multiple Innovations.';

export const GITHUB_USERNAME = 'tannukumari2790-lang';
export const GITHUB_PROFILE_URL = 'https://github.com/tannukumari2790-lang';
export const GITHUB_BACKEND_COMMITS_URL =
  'https://github.com/tannukumari2790-lang/backend/commits?author=tannukumari2790-lang';
export const UNIGROVA_WEBSITE_URL = 'https://unigrova.com/';

export interface PortraitItem {
  id: string;
  label: string;
  caption: string;
  src: string;
  objectPosition: string;
  accentFrom: string;
  accentTo: string;
}

// Latest uploaded photo first as the primary Hero portrait, followed by all 3 other uploaded portraits
export const PORTRAIT_GALLERY: PortraitItem[] = [
  {
    id: 'blazer',
    label: 'CEO Portrait',
    caption: 'Tannu Kumari · CEO of UniGrova',
    src: resolvePublicAsset('assets/aistudio/Whats-App-Image-2026-09-15-at-5-48-50-PM_78e45e3d.jpg'),
    objectPosition: '50% 18%',
    accentFrom: '#4567E8',
    accentTo: '#F5A8CF',
  },
  {
    id: 'executive',
    label: 'Studio Frame',
    caption: 'Tannu Kumari · Creative Direction',
    src: resolvePublicAsset('assets/aistudio/Confident_Monochrome_Studio_Portrait_709a83d7.png'),
    objectPosition: '50% 14%',
    accentFrom: '#A78BFA',
    accentTo: '#D9EEFF',
  },
  {
    id: 'denim',
    label: 'Outdoor Denim',
    caption: 'Tannu Kumari · Innovation & Vision',
    src: resolvePublicAsset('assets/aistudio/Moody_Denim_Portrait_with_Sunglasses_a5f53e2e.png'),
    objectPosition: '50% 16%',
    accentFrom: '#4567E8',
    accentTo: '#A78BFA',
  },
  {
    id: 'classic',
    label: 'Classic White',
    caption: 'Tannu Kumari · Digital Leadership',
    src: resolvePublicAsset('assets/aistudio/Stylish_South_Asian_Woman_in_White_Shirt_f48a37e7.png'),
    objectPosition: '50% 16%',
    accentFrom: '#FFB6A6',
    accentTo: '#E9DFFF',
  },
];

export interface UniGrovaStoryChapter {
  id: string;
  index: string;
  label: string;
  title: string;
  headline: string;
  body: string;
  detail: string;
  accentColor: string;
  surfaceTint: string;
  iconKey: 'vision' | 'learning' | 'craft' | 'leadership';
}

export interface UniGrovaPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  accentColor: string;
  surfaceTint: string;
}

export const UNIGROVA_STORY_CHAPTERS: UniGrovaStoryChapter[] = [
  {
    id: 'why-unigrova',
    index: '01',
    label: 'The Idea',
    title: 'Why UniGrova Exists',
    headline: 'Removing complexity so learning and digital creation feel natural.',
    body: 'UniGrova began with a clear observation: students and emerging creators often spend more time fighting setup barriers than actually learning and building. UniGrova focuses on creating approachable, browser-first digital spaces where anyone can open a screen, explore technology, and gain practical confidence.',
    detail:
      'Instead of building isolated one-off pages, UniGrova brings education, practical tools, and creative technology together under one coherent vision.',
    accentColor: '#4567E8',
    surfaceTint: '#D9EEFF',
    iconKey: 'vision',
  },
  {
    id: 'learning-first',
    index: '02',
    label: 'Education Focus',
    title: 'Hands-On Digital Learning',
    headline: 'Empowering learners to practice directly inside the browser.',
    body: 'A major pillar of UniGrova is practical, interactive learning. Rather than relying only on passive theory, UniGrova champions environments where learners can experiment directly — such as practicing web fundamentals on Codevaible or exploring Linux commands right in the browser with Linux UniGrova.',
    detail:
      'Every learning experience is designed to be approachable for beginners while remaining clean, structured, and genuinely useful.',
    accentColor: '#7C3AED',
    surfaceTint: '#E9DFFF',
    iconKey: 'learning',
  },
  {
    id: 'design-engineering',
    index: '03',
    label: 'Craft & Identity',
    title: 'Where Design Meets Engineering',
    headline: 'Technology works best when paired with thoughtful visual clarity.',
    body: 'At UniGrova, engineering and visual design grow side by side. From clean web layouts and accessible interfaces to expressive brand communication, Canva graphics, and video storytelling, UniGrova treats presentation and usability as essential parts of the technology itself.',
    detail:
      'This blend ensures digital products feel modern, welcoming, and easy to navigate across both desktop and mobile devices.',
    accentColor: '#DB2777',
    surfaceTint: '#FCE7F3',
    iconKey: 'craft',
  },
  {
    id: 'ceo-direction',
    index: '04',
    label: 'CEO Perspective',
    title: 'Leading UniGrova Forward',
    headline: 'Strategic direction rooted in collaboration and responsible innovation.',
    body: 'As CEO of UniGrova, Tannu Kumari focuses on aligning long-term direction, coordinating creative and technical initiatives, and nurturing an open culture of curiosity. The goal is steady, authentic progress — shaping meaningful digital experiences that solve real everyday needs.',
    detail:
      'UniGrova is growing step by step with a focus on quality, transparency, and community-minded innovation.',
    accentColor: '#0284C7',
    surfaceTint: '#E0F2FE',
    iconKey: 'leadership',
  },
];

export const UNIGROVA_PILLARS: UniGrovaPillar[] = [
  {
    id: 'accessible-tech',
    index: '01',
    title: 'Accessible Technology',
    summary:
      'Lowering technical barriers through clean, browser-based tools that work without complicated installations.',
    accentColor: '#4567E8',
    surfaceTint: '#D9EEFF',
  },
  {
    id: 'student-centric',
    index: '02',
    title: 'Student & Learner Focus',
    summary:
      'Designing practical educational experiences and everyday utilities centered on how students actually learn and collaborate.',
    accentColor: '#7C3AED',
    surfaceTint: '#E9DFFF',
  },
  {
    id: 'creative-clarity',
    index: '03',
    title: 'Creative Clarity',
    summary:
      'Bringing together modern web interfaces, visual identity, and digital storytelling so complex ideas stay simple.',
    accentColor: '#DB2777',
    surfaceTint: '#FCE7F3',
  },
  {
    id: 'responsible-growth',
    index: '04',
    title: 'Responsible Innovation',
    summary:
      'Building thoughtfully and honestly — prioritizing real usefulness, open collaboration, and steady long-term impact.',
    accentColor: '#0284C7',
    surfaceTint: '#E0F2FE',
  },
];

export type ProjectCategoryId = 'all' | 'os' | 'c-programming' | 'linux-web' | 'backend';

export interface VerifiedProject {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: string;
  summary: string;
  features: string[];
  repoName?: string;
  liveUrl?: string;
  liveLabel?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  commitsUrl?: string;
  previewType: 'disk' | 'billing' | 'linux' | 'backend';
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
}

export const VERIFIED_PROJECTS: VerifiedProject[] = [
  {
    id: 'disk-scheduling',
    index: '01',
    title: 'Disk Scheduling Algorithm Calculator',
    category: 'os',
    categoryLabel: 'Operating Systems / Algorithms',
    summary:
      'An interactive Operating Systems calculator and visualizer for studying disk head movement across FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK algorithms.',
    features: [
      'Operating Systems disk scheduling analysis',
      'Visualizes seek sequences across standard disk algorithms',
      'Interactive live web calculator hosted on GitHub Pages',
    ],
    repoName: 'Disk-Scheduling-Algorithm-Calculator',
    liveUrl: 'https://tannukumari2790-lang.github.io/Disk-Scheduling-Algorithm-Calculator/',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/tannukumari2790-lang/Disk-Scheduling-Algorithm-Calculator',
    sourceLabel: 'Source Code',
    previewType: 'disk',
    accentColor: '#4567E8',
    gradientFrom: '#D9EEFF',
    gradientTo: '#E9DFFF',
  },
  {
    id: 'billing-system-c',
    index: '02',
    title: 'Billing System – C',
    category: 'c-programming',
    categoryLabel: 'C Programming',
    summary:
      'A C programming billing application for capturing customer details, managing itemized products and quantities, computing automatic totals, discounts, and GST, and generating structured bills.',
    features: [
      'Customer details capture',
      'Product and quantity management',
      'Automatic bill calculation',
      'Discount and tax / GST calculation',
      'Structured final bill generation',
    ],
    repoName: 'Billing-System-C',
    sourceUrl: 'https://github.com/tannukumari2790-lang/Billing-System-C',
    sourceLabel: 'Source Code',
    previewType: 'billing',
    accentColor: '#7C3AED',
    gradientFrom: '#E9DFFF',
    gradientTo: '#FCE7F3',
  },
  {
    id: 'linux-unigrova',
    index: '03',
    title: 'Linux UniGrova',
    category: 'linux-web',
    categoryLabel: 'Linux / Web Technology',
    summary:
      'A browser-based Linux environment built under the UniGrova ecosystem so learners can practice Linux commands and explore a terminal experience directly on the web.',
    features: [
      'Browser-based Linux environment',
      'Linux command practice',
      'Web terminal learning experience',
      'Built under the UniGrova ecosystem',
    ],
    liveUrl: 'https://linuxunigrova.in/',
    liveLabel: 'Visit Website',
    previewType: 'linux',
    accentColor: '#0284C7',
    gradientFrom: '#D9EEFF',
    gradientTo: '#E0F2FE',
  },
  {
    id: 'backend-repo',
    index: '04',
    title: 'Backend Repository',
    category: 'backend',
    categoryLabel: 'Backend & GitHub',
    summary:
      'Public backend source repository under Tannu Kumari’s GitHub account showcasing open source code access, tracked development activity, and verified commit history.',
    features: [
      'Public GitHub backend repository',
      'Live development activity tracking',
      'Verified commit history',
      'Direct source code access',
    ],
    repoName: 'backend',
    sourceUrl: 'https://github.com/tannukumari2790-lang/backend',
    sourceLabel: 'GitHub Source',
    commitsUrl: GITHUB_BACKEND_COMMITS_URL,
    previewType: 'backend',
    accentColor: '#DB2777',
    gradientFrom: '#FCE7F3',
    gradientTo: '#FFEDD5',
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategoryId; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'os', label: 'Operating Systems' },
  { id: 'c-programming', label: 'C Programming' },
  { id: 'linux-web', label: 'Linux / Web' },
  { id: 'backend', label: 'Backend' },
];

export interface SkillGroupItem {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
  description: string;
  accentColor: string;
  gradientClass: string;
  iconKey: 'code' | 'palette' | 'film' | 'compass';
}

export const SKILL_GROUPS: SkillGroupItem[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'Interactive Frontend Craft',
    skills: ['HTML5', 'CSS3', 'JavaScript'],
    description:
      'Structuring semantic web experiences, fluid responsive layouts, and interactive browser tools with modern web technologies.',
    accentColor: '#4567E8',
    gradientClass: 'from-[#4567E8] to-[#7C9BFF]',
    iconKey: 'code',
  },
  {
    id: 'design',
    title: 'Design',
    subtitle: 'Visual Identity & Brand Systems',
    skills: ['Canva', 'Graphic Design', 'Digital Creativity'],
    description:
      'Crafting bright editorial graphics, promotional campaigns, presentation decks, and cohesive visual assets for UniGrova.',
    accentColor: '#8B5CF6',
    gradientClass: 'from-[#A78BFA] to-[#F5A8CF]',
    iconKey: 'palette',
  },
  {
    id: 'video',
    title: 'Video Production',
    subtitle: 'Motion & Visual Pacing',
    skills: ['Video Editing', 'Content Creation', 'Visual Storytelling'],
    description:
      'Editing expressive brand reels, digital product introductions, and structured visual stories with clean pacing and transitions.',
    accentColor: '#EC4899',
    gradientClass: 'from-[#F5A8CF] to-[#FFB6A6]',
    iconKey: 'film',
  },
  {
    id: 'leadership',
    title: 'Leadership',
    subtitle: 'CEO Vision & Operations',
    skills: ['Team Coordination', 'Creative Thinking', 'Organizational Planning'],
    description:
      'Guiding UniGrova’s strategic vision, aligning collaborative workflows, and turning practical concepts into digital products.',
    accentColor: '#0284C7',
    gradientClass: 'from-[#38BDF8] to-[#4567E8]',
    iconKey: 'compass',
  },
];

export type CreativeCategoryId = 'all' | 'web' | 'canva' | 'video' | 'branding';

export interface CreativeShowcaseItem {
  id: string;
  title: string;
  category: Exclude<CreativeCategoryId, 'all'>;
  categoryLabel: string;
  summary: string;
  visualKind: 'web-ui' | 'canva-kit' | 'poster' | 'video-reel' | 'social-grid' | 'brand-system' | 'tech-lab';
  accentFrom: string;
  accentTo: string;
  portraitIndex?: number;
}

export const CREATIVE_PORTFOLIO_ITEMS: CreativeShowcaseItem[] = [
  {
    id: 'web-editorial-concept',
    title: 'UniGrova Interactive Web Concepts',
    category: 'web',
    categoryLabel: 'Website Designs',
    summary:
      'Bright, responsive web architecture combining editorial typography, clean spacing, and interactive 3D motion.',
    visualKind: 'web-ui',
    accentFrom: '#4567E8',
    accentTo: '#D9EEFF',
  },
  {
    id: 'canva-brand-graphics',
    title: 'Canva Brand & Launch Graphics',
    category: 'canva',
    categoryLabel: 'Canva Graphics',
    summary:
      'Cohesive visual templates, announcement slides, and crisp social brand cards crafted in Canva.',
    visualKind: 'canva-kit',
    accentFrom: '#A78BFA',
    accentTo: '#E9DFFF',
  },
  {
    id: 'promotional-posters',
    title: 'Event & Product Promotional Posters',
    category: 'canva',
    categoryLabel: 'Promotional Posters',
    summary:
      'Bold layout hierarchies and colorful geometric posters created to spotlight UniGrova initiatives and learning tools.',
    visualKind: 'poster',
    accentFrom: '#F5A8CF',
    accentTo: '#FFB6A6',
    portraitIndex: 1,
  },
  {
    id: 'video-editing-reels',
    title: 'Brand Launch Video Edits & Reels',
    category: 'video',
    categoryLabel: 'Video Editing Work',
    summary:
      'Multi-track timeline cuts, rhythmic transitions, and clean kinetic storytelling designed for digital launches.',
    visualKind: 'video-reel',
    accentFrom: '#4567E8',
    accentTo: '#F5A8CF',
  },
  {
    id: 'social-media-creatives',
    title: 'Social Media Creative Series',
    category: 'branding',
    categoryLabel: 'Social Media Creatives',
    summary:
      'Consistent multi-slide carousel stories and digital announcements uniting photography and modern color palettes.',
    visualKind: 'social-grid',
    accentFrom: '#FFB6A6',
    accentTo: '#E9DFFF',
    portraitIndex: 2,
  },
  {
    id: 'digital-branding',
    title: 'UniGrova Digital Brand System',
    category: 'branding',
    categoryLabel: 'Digital Branding',
    summary:
      'Color harmonies, typography pairings, and visual identity guidelines connecting every UniGrova product.',
    visualKind: 'brand-system',
    accentFrom: '#A78BFA',
    accentTo: '#4567E8',
    portraitIndex: 3,
  },
  {
    id: 'tech-experiments',
    title: 'Browser & 3D Technology Experiments',
    category: 'web',
    categoryLabel: 'Technology Experiments',
    summary:
      'Hands-on exploration of Three.js spatial graphics, browser-based Linux tools, and interactive algorithm visualizers.',
    visualKind: 'tech-lab',
    accentFrom: '#38BDF8',
    accentTo: '#A78BFA',
  },
];

export interface JourneyMilestone {
  step: string;
  phase: string;
  title: string;
  description: string;
  accentColor: string;
  surfaceTint: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    step: '01',
    phase: 'Foundation',
    title: 'Creative Learning',
    description:
      'Built a strong curiosity for how design, digital communication, and technology come together to make ideas understandable and engaging.',
    accentColor: '#4567E8',
    surfaceTint: '#D9EEFF',
  },
  {
    step: '02',
    phase: 'Engineering · LPU',
    title: 'Diploma in CSE & Web Engineering',
    description:
      'Pursuing a Diploma in Computer Science & Engineering (CSE) at Lovely Professional University (LPU) while building practical skills in HTML5, CSS3, JavaScript, and C programming — including the Disk Scheduling Algorithm Calculator and Billing System – C.',
    accentColor: '#7C3AED',
    surfaceTint: '#E9DFFF',
  },
  {
    step: '03',
    phase: 'Visual Craft',
    title: 'Design & Video Editing',
    description:
      'Expanded into Canva graphic design, promotional visuals, digital content creation, and rhythmic video editing to tell clearer visual stories.',
    accentColor: '#DB2777',
    surfaceTint: '#FCE7F3',
  },
  {
    step: '04',
    phase: 'Ecosystem',
    title: 'Involvement with UniGrova',
    description:
      'Collaborated on shaping a unified technology ecosystem spanning educational platforms like Codevaible, Linux UniGrova, practical utilities, and student-focused concepts.',
    accentColor: '#0284C7',
    surfaceTint: '#E0F2FE',
  },
  {
    step: '05',
    phase: 'Leadership',
    title: 'CEO Leadership at UniGrova',
    description:
      'Leading organizational direction, strategic planning, and operational coordination as Chief Executive Officer of UniGrova.',
    accentColor: '#4567E8',
    surfaceTint: '#E9DFFF',
  },
  {
    step: '06',
    phase: 'Horizon',
    title: 'Future Innovation Goals',
    description:
      'Continuing to grow accessible educational tools, responsible digital products, and collaborative technology experiences that solve everyday problems.',
    accentColor: '#EA580C',
    surfaceTint: '#FFEDD5',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'unigrova', label: 'UniGrova', href: '#unigrova' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'creative', label: 'Creative', href: '#creative' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;
