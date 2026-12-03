import { INewsArticle, ShowcaseEdition } from '../models/INewsArticle';
import cloudEngineeringHero from '../../assets/showcase/cloud-engineering-hero.webp';
import peopleOperationsHero from '../../assets/showcase/people-operations-hero.webp';
import productDesignHero from '../../assets/showcase/product-design-hero.webp';
import cloudOperations from '../../assets/showcase/team-laptops.webp';
import calendarPlanning from '../../assets/showcase/calendar.webp';
import designStudio from '../../assets/showcase/design-studio.webp';
import designSystem from '../../assets/showcase/design-system.webp';
import accessibilityPhoto from '../../assets/showcase/accessibility.webp';
import whiteboardReview from '../../assets/showcase/whiteboard.webp';
import codingPhoto from '../../assets/showcase/coding.webp';
import benefitsPhoto from '../../assets/showcase/benefits.webp';
import windEnergy from '../../assets/showcase/wind.webp';
import teamWorkshop from '../../assets/showcase/team-whiteboard.webp';
import engineeringReview from '../../assets/showcase/engineers.webp';
import employeeCulture from '../../assets/showcase/employee-culture.webp';
import notebookPhoto from '../../assets/showcase/notebook.webp';
import conversationPhoto from '../../assets/showcase/conversation.webp';

export const MOCK_SHOWCASE_ARTICLES: INewsArticle[] = createPitchArticles(
  'cloudEngineering',
  'Cloud Engineering',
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
      imageUrl: cloudEngineeringHero,
      imageAlt: 'A close view of network and server equipment inside a data center.',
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
      imageUrl: cloudOperations,
      imageAlt: 'Two colleagues plan work together at laptops and a whiteboard.',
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
      imageUrl: codingPhoto,
      imageAlt: 'A software engineer works at a computer in a focused workspace.',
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
      imageUrl: windEnergy,
      imageAlt: 'Wind turbines stand across a green field under an open sky.',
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
      imageUrl: engineeringReview,
      imageAlt: 'Two engineers discuss a technical project beside a whiteboard.',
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
      imageUrl: teamWorkshop,
      imageAlt: 'Colleagues share ideas around a whiteboard in a bright office.',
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
  imageUrl: string;
  imageAlt: string;
}

function createPitchArticles(
  edition: ShowcaseEdition,
  kicker: string,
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
      bannerImageUrl: story.imageUrl,
      bannerImageAlt: story.imageAlt,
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
        imageUrl: productDesignHero,
        imageAlt: 'A designer sketches an app flow in a notebook beside a keyboard.',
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
        imageUrl: designStudio,
        imageAlt: 'Designers collaborate on a product in a warm, modern studio.',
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
        imageUrl: accessibilityPhoto,
        imageAlt: 'A person uses a Braille display and keyboard.',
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
        imageUrl: whiteboardReview,
        imageAlt: 'A designer shares ideas beside notes on a whiteboard.',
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
        imageUrl: notebookPhoto,
        imageAlt: 'A hand sketches ideas in an open notebook.',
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
        imageUrl: designSystem,
        imageAlt: 'A tablet displays a carefully arranged set of color and interface styles.',
      },
    ]
  ),
  cloudEngineering: MOCK_SHOWCASE_ARTICLES,
  peopleOperations: createPitchArticles(
    'peopleOperations',
    'People Operations',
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
        imageUrl: peopleOperationsHero,
        imageAlt: 'Colleagues collaborate around a desktop computer in an office.',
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
        imageUrl: conversationPhoto,
        imageAlt: 'Two colleagues talk through a work topic beside a whiteboard.',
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
        imageUrl: benefitsPhoto,
        imageAlt: 'A clinician holds a phone during a healthcare consultation.',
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
        imageUrl: employeeCulture,
        imageAlt: 'Two colleagues review team values together at a whiteboard.',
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
        imageUrl: teamWorkshop,
        imageAlt: 'A colleague presents an idea to a collaborating team.',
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
        imageUrl: calendarPlanning,
        imageAlt: 'A desk calendar sits beside books and planning materials.',
      },
    ]
  ),
};

export function getMockShowcaseArticles(edition: ShowcaseEdition): INewsArticle[] {
  return MOCK_SHOWCASE_ARTICLES_BY_EDITION[edition] || MOCK_SHOWCASE_ARTICLES_BY_EDITION.cloudEngineering;
}
