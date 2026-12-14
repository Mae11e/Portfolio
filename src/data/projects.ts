// Project content for the "Projects" section.
// Edit the texts here; the components only handle layout.
//
// - slug:        short id, also the media folder name (public/media/<slug>/)
// - context:     small label above the title (type of project, period)
// - hook:        one short sentence shown on the card
// - summary:     full text, shown under "Read more"
// - featured:    larger card at the top of its section
// - aiAssisted:  shows the "AI-assisted" badge
// - logo:        optional file in /public
// - link:        optional external link { label, url }
// - media:       optional { file, alt } in public/media/<slug>/.
//                Without `file`, a file named cover.mp4 / .webp / .png / .jpg / .gif
//                is used if present. No file = nothing shown.
//                .mp4 plays muted in a loop (10–30 s, under 5 MB).
//                No visuals for the internship dashboard (confidential).

export interface Project {
  slug: string;
  title: string;
  context: string;
  hook: string;
  summary: string;
  featured?: boolean;
  stack: string[];
  skills?: string[];
  aiAssisted?: boolean;
  logo?: { file: string; alt: string };
  link?: { label: string; url: string };
  media?: { file?: string; alt: string };
}

export interface ProjectSection {
  id: string;
  title: string;
  projects: Project[];
}

export const aiNote =
  'Using AI is part of software development today. On projects marked “AI-assisted”, I designed, reviewed and tested the work, and I can explain it.';

export const projectSections: ProjectSection[] = [
  {
    id: 'data-bi',
    title: 'Data & BI',
    projects: [
      {
        slug: 'it-ops-dashboard',
        hook: 'A Power BI dashboard in Microsoft Fabric to monitor IT operations and service levels, built during my last internship.',
        featured: true,
        title: 'IT Operations Dashboard',
        context: 'Internship · 2026',
        summary:
          'During my last internship, I designed and built a multi-page Power BI dashboard in Microsoft Fabric to monitor IT operations and service levels. I wrote the DAX measures, including a working-hours calculation based on status history, cross-checked the results and documented where the approach reached its limits, recommending a more robust implementation.',
        stack: ['Power BI', 'Microsoft Fabric', 'DAX', 'SQL'],
        skills: ['Semantic modelling', 'Advanced DAX', 'Business-focused dashboard design', 'Data validation'],
      },
      {
        slug: 'addee-kpi',
        hook: 'The KPIs and self-updating Excel dashboard behind Addee’s Instagram and TikTok content.',
        title: 'Addee: Social Media KPIs & Dashboard',
        context: 'School project (EPITECH EIP) · Oct 2026 – present',
        summary:
          'I own the social media KPIs for Addee, a student-built smoking cessation app. I defined a share-based reach rate as the main metric and built a self-updating Excel dashboard across Instagram and TikTok. Monthly reports explain each post’s goal and results, so the next month’s content is based on data.',
        stack: ['Excel', 'CSV', 'Instagram Insights', 'TikTok Analytics'],
        logo: { file: 'logo_addee.png', alt: 'Addee logo' },
      },
      {
        slug: 'addee-beta-metrics',
        hook: 'A GDPR-aware measurement framework for Addee’s beta, built around D7 and D30 retention.',
        title: 'Addee: Beta Measurement Framework',
        context: 'School project (EPITECH EIP) · 2026 – Jun 2027',
        summary:
          'On Addee, a 5-person student venture spread across four countries, I coordinate the team and lead data and marketing. I designed the beta measurement framework around D7 and D30 retention, using first-party events and separate consent, because mood and smoking data are sensitive under GDPR.',
        stack: ['Lean Canvas', 'Canva', 'Superhuman Docs', 'GDPR (Art. 9)'],
      },
    ],
  },
  {
    id: 'business-it',
    title: 'Business & IT',
    projects: [
      {
        slug: 'itba-service-desk',
        hook: 'Diagnosis of a real IT service desk, and an ITIL-based support model management could actually use.',
        title: 'IT-Business Alignment: IT Service Desk Diagnosis',
        context: 'HoGent · Individual assignment · Oct – Dec 2026',
        summary:
          'I analysed a real IT service desk where complex incidents relied on a single person. Based on a stakeholder interview, I mapped the current process in BPMN, identified the bottlenecks and proposed an ITIL-based support model with SLAs, a phased roadmap and a risk log. The goal was a recommendation management could actually use, not just a school report.',
        stack: ['BPMN', 'ITIL', 'Business Model Canvas', 'WBS', 'Gantt', 'Risk log'],
        aiAssisted: true,
      },
      {
        slug: 'rise-project-lead',
        hook: 'Led one sprint of a six-developer Scrum team, from backlog review to the client demo.',
        title: 'RISE: Sprint Project Lead',
        context: 'HoGent · Team project · Nov 2026',
        summary:
          'Served as Project Lead for one sprint in a six-developer Scrum team: I reviewed the backlog against the actual codebase, prioritised by client value and split the work by domain to reduce conflicts. I also prepared and presented the end-of-sprint review to the client with a live demo.',
        stack: ['Scrum', 'Jira', 'Confluence'],
      },
      {
        slug: 'zalando-materiality',
        hook: 'A double materiality assessment of Zalando, turning stakeholder views into comparable ESG data.',
        title: 'Double Materiality Analysis: Zalando',
        context: 'HoGent · Group of 4 · Nov – Dec 2026',
        summary:
          'In an international team of four, I worked on a double materiality assessment of Zalando following CSRD logic. I represented employees and value-chain workers, scored their sustainability topics and presented the final results. It taught me how ESG reporting turns stakeholder views into structured, comparable data.',
        stack: ['Double materiality', 'CSRD', 'SDGs', 'Scoring', 'Competitive analysis'],
      },
      {
        slug: 'addee-audit',
        hook: 'A security and GDPR audit of our MVP codebase, with fixes ranked by urgency.',
        title: 'Addee: Security & GDPR Code Audit',
        context: 'School project (EPITECH EIP) · Sep 2026',
        summary:
          'I audited the security and GDPR compliance of our MVP codebase before the rebuild. The report ranked fixes by urgency and showed where the code did not yet match our documented privacy commitments.',
        stack: ['NestJS', 'Prisma', 'PostgreSQL', 'JWT', 'Expo'],
      },
    ],
  },
  {
    id: 'product-software',
    title: 'Product & Software',
    projects: [
      {
        slug: 'bidle',
        hook: 'A wellness app for people with digestive issues, designed solo from PRD to architecture, with GDPR built in.',
        featured: true,
        title: 'Bidle',
        context: 'Personal project · 2026 – ongoing',
        summary:
          'Bidle is a wellness app I’m building solo to help people with digestive issues find meals that suit them — without restrictive diets. I handled product scoping (PRD, user stories), data modelling, and the technical architecture (Expo, FastAPI, PostgreSQL, Docker), with GDPR built in from the start: health data, profiling consent and a DPIA. Private beta planned for 2027.',
        stack: ['React Native', 'Expo', 'FastAPI', 'PostgreSQL', 'Docker', 'GitHub Projects', 'draw.io'],
        aiAssisted: true,
        logo: { file: 'logo_bidle.png', alt: 'Bidle logo' },
      },
      {
        slug: 'rise',
        hook: 'A booking platform and admin back-office for a real client, built in a team with .NET and Blazor.',
        title: 'RISE: Booking Platform for a Real Client',
        context: 'HoGent · Team project · Oct – Dec 2026',
        summary:
          'Team project for a real client: a booking platform and admin back-office for a boutique guesthouse, built with .NET, Blazor and PostgreSQL. I worked on pricing rules, room and room-type management (including a data-preserving schema migration), structured logging and integration tests, and handled code reviews and production releases.',
        stack: ['C# / .NET', 'Blazor WASM', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Serilog', 'xUnit', 'Testcontainers', 'GitHub Actions'],
        aiAssisted: true,
      },
      {
        slug: 'bidle-website',
        hook: 'Bidle’s showcase website on Wix, with a CMS-driven food library and bilingual pages.',
        title: 'Bidle Showcase Website',
        context: 'HoGent · Web design course · Sep – Dec 2026',
        summary:
          'For a web design course at HoGent, I built Bidle’s showcase website on Wix, including a CMS-driven "Food Library" and a blog. I structured the content model, wrote bilingual (FR/EN) pages and FAQs, and drafted the privacy policy.',
        stack: ['Wix', 'CMS'],
        link: { label: 'bidle.fr', url: 'https://bidle.fr' },
      },
      {
        slug: 'revision-tools',
        hook: 'A pipeline that turns course slides into quizzes and short narrated videos.',
        title: 'AI-Assisted Revision Tools',
        context: 'Personal project · Sep – Dec 2026',
        summary:
          'I designed an AI-assisted pipeline that turns course slides into quizzes and short animated videos with neutral voices. I defined the requirements, the format and tested everything on my own studying; the code was AI-generated. A small project, but a real example of using AI to solve an actual need.',
        stack: ['Python', 'Kokoro', 'Piper', 'edge-tts', 'ffmpeg', 'HTML/JS'],
        aiAssisted: true,
      },
    ],
  },
];
