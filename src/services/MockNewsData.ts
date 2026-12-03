import { INewsArticle, ShowcaseEdition } from '../models/INewsArticle';
import cloudEngineeringHero from '../../assets/showcase/cloud-engineering-hero.webp';
import peopleOperationsHero from '../../assets/showcase/people-operations-hero.webp';
import productDesignHero from '../../assets/showcase/product-design-hero.webp';

function createEditorialCoverSvg(
  paletteStart: string,
  paletteEnd: string,
  accent: string,
  kicker: string,
  motif: 'grid' | 'waves' | 'rings' | 'bars' | 'prism' | 'nodes'
): string {
  let patternSvg = '';
  if (motif === 'grid') {
    patternSvg = `<g opacity="0.22" stroke="${accent}" stroke-width="1.5">
      <line x1="80" y1="0" x2="80" y2="540" /><line x1="240" y1="0" x2="240" y2="540" />
      <line x1="400" y1="0" x2="400" y2="540" /><line x1="560" y1="0" x2="560" y2="540" />
      <line x1="720" y1="0" x2="720" y2="540" /><line x1="880" y1="0" x2="880" y2="540" />
      <line x1="0" y1="120" x2="960" y2="120" /><line x1="0" y1="270" x2="960" y2="270" />
      <line x1="0" y1="420" x2="960" y2="420" /></g>
      <rect x="560" y="120" width="160" height="150" fill="${accent}" opacity="0.28" />
      <rect x="720" y="270" width="160" height="150" fill="#ffffff" opacity="0.12" />`;
  } else if (motif === 'waves') {
    patternSvg = `<path d="M0,360 C240,260 440,460 720,310 C820,255 900,290 960,320 L960,540 L0,540 Z" fill="${accent}" opacity="0.26" />
      <path d="M0,410 C280,330 480,490 780,370 C860,340 920,360 960,380 L960,540 L0,540 Z" fill="#ffffff" opacity="0.14" />`;
  } else if (motif === 'rings') {
    patternSvg = `<circle cx="740" cy="250" r="190" fill="none" stroke="${accent}" stroke-width="2" opacity="0.35" />
      <circle cx="740" cy="250" r="130" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.22" />
      <circle cx="740" cy="250" r="70" fill="${accent}" opacity="0.28" />`;
  } else if (motif === 'bars') {
    patternSvg = `<g fill="${accent}" opacity="0.3">
      <rect x="540" y="280" width="38" height="180" rx="6" /><rect x="598" y="210" width="38" height="250" rx="6" />
      <rect x="656" y="150" width="38" height="310" rx="6" /><rect x="714" y="190" width="38" height="270" rx="6" />
      <rect x="772" y="110" width="38" height="350" rx="6" /></g>`;
  } else if (motif === 'prism') {
    patternSvg = `<polygon points="620,90 880,440 480,440" fill="${accent}" opacity="0.28" />
      <polygon points="730,140 920,440 610,440" fill="#ffffff" opacity="0.14" />`;
  } else {
    patternSvg = `<g stroke="${accent}" stroke-width="2" opacity="0.35">
      <line x1="560" y1="160" x2="710" y2="250" /><line x1="710" y1="250" x2="840" y2="140" />
      <line x1="710" y1="250" x2="810" y2="380" /><line x1="560" y1="160" x2="610" y2="360" /></g>
      <circle cx="560" cy="160" r="12" fill="#ffffff" opacity="0.6" /><circle cx="710" cy="250" r="18" fill="${accent}" opacity="0.7" />
      <circle cx="840" cy="140" r="10" fill="#ffffff" opacity="0.5" /><circle cx="810" cy="380" r="14" fill="${accent}" opacity="0.6" />`;
  }

  const safeKicker = kicker.toUpperCase().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
    <defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${paletteStart}" /><stop offset="100%" stop-color="${paletteEnd}" />
    </linearGradient></defs>
    <rect width="960" height="540" fill="url(#bg)" />${patternSvg}
    <rect x="56" y="54" width="12" height="12" rx="2" fill="${accent}" />
    <text x="80" y="65" fill="#ffffff" opacity="0.82" font-family="Segoe UI, sans-serif" font-size="15" font-weight="600" letter-spacing="2.5">${safeKicker}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const MOCK_SHOWCASE_ARTICLES: INewsArticle[] = createPitchArticles(
  'cloudEngineering',
  'Cloud Engineering',
  ['#102d46', '#1d6477', '#75d4df'],
  [
    {
      title: 'One reliability view connects service health across regions',
      summary: 'Platform teams are bringing service ownership, dependency health, and recovery guidance into one operating view. Review the proposed signals and nominate a service for the next readiness walkthrough.',
      category: 'Reliability',
      tags: ['Platform', 'Service health'],
      date: '2026-12-01T08:30:00Z',
      readingTimeMinutes: 5,
      featured: true,
      author: 'Elena Petrova',
      role: 'Platform Reliability Lead',
      motif: 'grid',
      imageUrl: cloudEngineeringHero,
      imageAlt: 'Two platform engineers review a service topology together in a modern operations studio.',
    },
    {
      title: 'Traffic planning begins for the year-end change window',
      summary: 'The operations group has published regional maintenance windows and escalation owners. Service leads can review their coverage and flag conflicts before the change freeze begins.',
      category: 'Operations',
      tags: ['Readiness', 'Change planning'],
      date: '2026-11-28T11:00:00Z',
      readingTimeMinutes: 4,
      author: 'Ravi Mehta',
      role: 'Director of Cloud Operations',
      motif: 'bars',
    },
    {
      title: 'A clearer path from prototype to governed AI service',
      summary: 'A new platform guide maps identity, data boundaries, and evaluation checkpoints for teams moving an AI prototype into a supported service. Bring current designs to the architecture clinic.',
      category: 'AI Platform',
      tags: ['Governance', 'Architecture'],
      date: '2026-11-25T14:15:00Z',
      readingTimeMinutes: 6,
      author: 'Tomasz Kowalski',
      role: 'Principal Cloud Architect',
      motif: 'nodes',
    },
    {
      title: 'Customer field notes: resilient telemetry for energy operators',
      summary: 'A joint field review shares lessons from regional utility deployments, including offline behavior, audit trails, and handover practices. Read the notes before the next customer workshop.',
      category: 'Customer Impact',
      tags: ['Field report', 'Telemetry'],
      date: '2026-11-21T09:45:00Z',
      readingTimeMinutes: 5,
      author: 'Soren Lindqvist',
      role: 'Principal Solutions Architect',
      motif: 'waves',
    },
    {
      title: 'Design review: making internal tools easier to operate',
      summary: 'The engineering design group is reviewing alert density, keyboard paths, and dark-theme contrast across internal tools. Owners can add one high-friction task to the review queue.',
      category: 'Developer Experience',
      tags: ['Accessibility', 'Internal tools'],
      date: '2026-11-17T16:00:00Z',
      readingTimeMinutes: 4,
      author: 'Priya Nair',
      role: 'Director of Product Design',
      motif: 'rings',
    },
    {
      title: 'Open-source telemetry adapters enter community preview',
      summary: 'The next preview includes protocol examples and a migration guide for maintainers. Review the compatibility notes and share feedback before the release candidate is prepared.',
      category: 'Open Source',
      tags: ['SDK', 'Community'],
      date: '2026-11-13T13:05:00Z',
      readingTimeMinutes: 3,
      author: 'David Chen',
      role: 'Staff Open-Source Maintainer',
      motif: 'prism',
    },
  ]
);

interface IStoryDraft {
  title: string;
  summary: string;
  category: string;
  tags: string[];
  date: string;
  readingTimeMinutes: number;
  featured?: boolean;
  author: string;
  role: string;
  motif: 'grid' | 'waves' | 'rings' | 'bars' | 'prism' | 'nodes';
  imageUrl?: string;
  imageAlt?: string;
}

function createPitchArticles(
  edition: ShowcaseEdition,
  kicker: string,
  colors: [string, string, string],
  stories: IStoryDraft[]
): INewsArticle[] {
  return stories.map((story, index) => {
    const id = `${edition}-${String(index + 1).padStart(2, '0')}`;
    return {
      id,
      uniqueId: `20000000-0000-0000-0000-${String(index + 1).padStart(12, '0')}`,
      title: story.title,
      summary: story.summary,
      category: story.category,
      tags: story.tags,
      publishedDate: story.date,
      readingTimeMinutes: story.readingTimeMinutes,
      isFeatured: Boolean(story.featured),
      bannerImageUrl: story.imageUrl || createEditorialCoverSvg(
        colors[0],
        colors[1],
        colors[2],
        story.category,
        story.motif
      ),
      bannerImageAlt: story.imageAlt || `${story.category} abstract editorial cover`,
      articleUrl: `#story/${id}`,
      author: {
        displayName: story.author,
        jobTitle: story.role,
        department: kicker,
        email: `${story.author.toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.|\.$/g, '')}@example.com`,
      },
      viewsCount: 860 + index * 217,
      likesCount: 42 + index * 19,
      commentsCount: 8 + index * 3,
      sourceOrigin: 'MockShowcase',
    };
  });
}

export const MOCK_SHOWCASE_ARTICLES_BY_EDITION: Record<ShowcaseEdition, INewsArticle[]> = {
  productDesign: createPitchArticles(
    'productDesign',
    'Product Design',
    ['#302b37', '#655467', '#d5b391'],
    [
      {
        title: 'A shared design language, from first sketch to shipped screen',
        summary: 'The studio is bringing core interaction patterns into one maintained system. Product teams can review the proposed foundations and nominate the next workflows to migrate.',
        category: 'Design Systems',
        tags: ['Patterns', 'Product craft'],
        date: '2026-12-01T09:15:00Z',
        readingTimeMinutes: 5,
        featured: true,
        author: 'Maya Chen',
        role: 'Design Systems Lead',
        motif: 'rings',
        imageUrl: productDesignHero,
        imageAlt: 'A product designer compares unbranded prototypes in a bright design studio.',
      },
      {
        title: 'Research notes: where small-screen workflows lose momentum',
        summary: 'Recent moderated sessions surfaced three moments where people pause before completing a task. Read the synthesis and add questions for the next round of field interviews.',
        category: 'Customer Research',
        tags: ['Mobile', 'Research'],
        date: '2026-11-28T13:30:00Z',
        readingTimeMinutes: 4,
        author: 'Leo Park',
        role: 'Principal Researcher',
        motif: 'waves',
      },
      {
        title: 'Accessibility review opens for the next interface release',
        summary: 'The review pairs keyboard and assistive-technology checks with design critique. Component owners can book a 30-minute review and bring one high-impact interaction.',
        category: 'Accessibility',
        tags: ['Inclusive design', 'Review'],
        date: '2026-11-25T10:00:00Z',
        readingTimeMinutes: 3,
        author: 'Amina Yusuf',
        role: 'Accessibility Design Lead',
        motif: 'grid',
      },
      {
        title: 'Motion principles make complex changes easier to follow',
        summary: 'A new set of motion examples shows how transitions can clarify hierarchy without slowing work down. The guidance includes reduced-motion alternatives for every pattern.',
        category: 'Interaction',
        tags: ['Motion', 'Guidance'],
        date: '2026-11-21T15:00:00Z',
        readingTimeMinutes: 4,
        author: 'Noah Williams',
        role: 'Interaction Designer',
        motif: 'prism',
      },
      {
        title: 'Studio critique: bring a difficult product decision',
        summary: 'The weekly critique is shifting from polished screens to open questions. Bring a decision, the evidence behind it, and what would change your mind.',
        category: 'Studio',
        tags: ['Critique', 'Practice'],
        date: '2026-11-18T11:45:00Z',
        readingTimeMinutes: 2,
        author: 'Sofia Martin',
        role: 'Design Director',
        motif: 'nodes',
      },
      {
        title: 'Field guide: writing interface copy that earns its space',
        summary: 'A concise guide helps teams make labels and empty states clearer. Use the checklist in your next prototype review and share edits with the content design group.',
        category: 'Content Design',
        tags: ['Writing', 'Toolkit'],
        date: '2026-11-14T08:45:00Z',
        readingTimeMinutes: 3,
        author: 'Elliot Brooks',
        role: 'Content Designer',
        motif: 'bars',
      },
    ]
  ),
  cloudEngineering: MOCK_SHOWCASE_ARTICLES,
  peopleOperations: createPitchArticles(
    'peopleOperations',
    'People Operations',
    ['#382a2c', '#76504d', '#e6b58d'],
    [
      {
        title: 'A more human first week: the new team welcome path',
        summary: 'People Operations is bringing account setup, team context, and a first conversation into one guided start. Managers can preview the path and share feedback before the next cohort.',
        category: 'Onboarding',
        tags: ['New starters', 'Manager tools'],
        date: '2026-12-02T09:00:00Z',
        readingTimeMinutes: 4,
        featured: true,
        author: 'Nadia Ali',
        role: 'Onboarding Program Lead',
        motif: 'nodes',
        imageUrl: peopleOperationsHero,
        imageAlt: 'A colleague welcomes a new teammate in a bright office lounge.',
      },
      {
        title: 'Manager roundtable: making growth conversations useful',
        summary: 'The next roundtable shares practical prompts for career conversations across roles and locations. Bring one question your team finds hard to discuss.',
        category: 'Manager Enablement',
        tags: ['Growth', 'Roundtable'],
        date: '2026-11-29T12:00:00Z',
        readingTimeMinutes: 3,
        author: 'Oliver Grant',
        role: 'People Partner',
        motif: 'rings',
      },
      {
        title: 'Benefits guide refreshed for the year ahead',
        summary: 'The updated guide brings health, family, and financial support into a clearer directory. Check local eligibility details before making a change to your coverage.',
        category: 'Benefits',
        tags: ['Wellbeing', 'Guide'],
        date: '2026-11-26T10:30:00Z',
        readingTimeMinutes: 5,
        author: 'Priya Shah',
        role: 'Benefits Operations Manager',
        motif: 'waves',
      },
      {
        title: 'Listening sessions turn employee feedback into next steps',
        summary: 'This quarter’s themes and owners are now published with a monthly progress note. Read what is changing, what needs more work, and how to add context.',
        category: 'Employee Voice',
        tags: ['Listening', 'Progress'],
        date: '2026-11-22T14:00:00Z',
        readingTimeMinutes: 4,
        author: 'Jordan Reed',
        role: 'Employee Experience Lead',
        motif: 'grid',
      },
      {
        title: 'Internal mobility: find a mentor for your next move',
        summary: 'A new mentoring circle connects people exploring a role change with colleagues who have made a similar transition. Review the format and register your interest.',
        category: 'Learning & Growth',
        tags: ['Mentoring', 'Careers'],
        date: '2026-11-19T09:30:00Z',
        readingTimeMinutes: 3,
        author: 'Grace Kim',
        role: 'Talent Development Partner',
        motif: 'prism',
      },
      {
        title: 'People calendar: key dates and support this month',
        summary: 'One monthly view gathers learning sessions, enrollment windows, and community events. Save the dates that matter to your team and check back for updates.',
        category: 'People Calendar',
        tags: ['Events', 'Planning'],
        date: '2026-11-15T08:00:00Z',
        readingTimeMinutes: 2,
        author: 'Mateo Silva',
        role: 'People Operations Coordinator',
        motif: 'bars',
      },
    ]
  ),
};

export function getMockShowcaseArticles(edition: ShowcaseEdition): INewsArticle[] {
  return MOCK_SHOWCASE_ARTICLES_BY_EDITION[edition] || MOCK_SHOWCASE_ARTICLES_BY_EDITION.cloudEngineering;
}
