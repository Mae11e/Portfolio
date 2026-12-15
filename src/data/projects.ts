// Project content for the "Projects" section, in English (en) and French (fr).
// Edit the texts here; the components only handle layout.
//
// - slug:        short id, also the media folder name (public/media/<slug>/)
// - categories:  domains (one or more), used for the labels and the filters
// - context:     small label above the title (type of project, period)
// - hook:        one short sentence shown on the card
// - summary:     full text, shown under "Read more"
// - parts:       sub-blocks inside one project (used for Addee)
// - featured:    larger card (full width)
// - aiAssisted:  shows the "AI-assisted" badge
// - logo:        optional file in /public
// - website:     optional { url, event }: "Visit the website" button (new tab),
//                `event` is the GoatCounter click name. Hidden if url is empty.
//                URLs are set in src/data/site.ts.
// - media:       optional { file, alt } in public/media/<slug>/.
//                Without `file`, a file named cover.mp4 / .webp / .png / .jpg / .gif
//                is used if present. No file = nothing shown.
//                .mp4 plays muted in a loop (10–30 s, under 5 MB).
//                No visuals for the internship dashboard (confidential).

import type { L } from '../i18n/ui';
import { site } from './site';

export interface ProjectPart {
  title: L;
  hook: L;
  summary: L;
  stack: string[];
  aiAssisted?: boolean;
}

export interface Project {
  slug: string;
  categories: Category[];
  title: L;
  context: L;
  hook: L;
  summary?: L;
  parts?: ProjectPart[];
  featured?: boolean;
  stack: string[];
  skills?: L[];
  aiAssisted?: boolean;
  logo?: { file: string; alt: string };
  website?: { url: string; event: string };
  media?: { file?: string; alt: L };
}

// Domains shown as small labels on each card, and as filters above the grid.
export const categories = {
  'data-bi': { en: 'Data & BI', fr: 'Data & BI' },
  business: { en: 'Business', fr: 'Business' },
  product: { en: 'Product', fr: 'Produit' },
  software: { en: 'Software', fr: 'Software' },
} satisfies Record<string, L>;
export type Category = keyof typeof categories;

export const aiNote: L = {
  en: 'Using AI is part of software development today. On projects marked “AI-assisted”, I designed, reviewed and tested the work, and I can explain it.',
  fr: 'Utiliser l’IA fait aujourd’hui partie du travail de développement. Sur les projets marqués « Assisté par IA », j’ai conçu, relu et testé le travail, et je sais l’expliquer.',
};

export const projects: Project[] = [
  {
    slug: 'it-ops-dashboard',
    categories: ['data-bi'],
    featured: true,
    title: { en: 'IT Operations Dashboard', fr: 'Dashboard des opérations IT' },
    context: { en: 'Internship · 2026', fr: 'Stage · 2026' },
    hook: {
      en: 'A Power BI dashboard in Microsoft Fabric to monitor IT operations and service levels, built during my last internship.',
      fr: 'Un dashboard Power BI dans Microsoft Fabric pour suivre les opérations IT et les niveaux de service, réalisé pendant mon dernier stage.',
    },
    summary: {
      en: 'During my last internship, I designed and built a multi-page Power BI dashboard in Microsoft Fabric to monitor IT operations and service levels. I wrote the DAX measures, including a working-hours calculation based on status history, cross-checked the results and documented where the approach reached its limits, recommending a more robust implementation.',
      fr: 'Pendant mon dernier stage, j’ai conçu et construit un dashboard Power BI de plusieurs pages dans Microsoft Fabric pour suivre les opérations IT et les niveaux de service. J’ai écrit les mesures DAX, dont un calcul en heures ouvrées basé sur l’historique des statuts, vérifié les résultats et documenté les limites de l’approche, en recommandant une mise en œuvre plus robuste.',
    },
    stack: ['Power BI', 'Microsoft Fabric', 'DAX', 'SQL'],
    skills: [
      { en: 'Semantic modelling', fr: 'Modélisation sémantique' },
      { en: 'Advanced DAX', fr: 'DAX avancé' },
      { en: 'Business-focused dashboard design', fr: 'Dashboard pensé pour le métier' },
      { en: 'Data validation', fr: 'Vérification des données' },
    ],
  },
  {
    slug: 'addee',
    categories: ['data-bi', 'product', 'software'],
    featured: true,
    title: { en: 'Addee', fr: 'Addee' },
    context: { en: 'School project (EPITECH EIP) · Mar 2026 – present', fr: 'Projet d’école (EPITECH EIP) · mars 2026 – aujourd’hui' },
    hook: {
      en: 'A smoking cessation app built by a 5-person student venture spread across four countries. I coordinate the team and lead data and marketing.',
      fr: 'Une app d’aide à l’arrêt du tabac, créée par une mini-entreprise de 5 étudiants répartis dans quatre pays. Je coordonne l’équipe et je pilote la data et le marketing.',
    },
    logo: { file: 'logo_addee.png', alt: 'Addee logo' },
    website: { url: site.websites.addee, event: 'visit-addee' },
    stack: [],
    parts: [
      {
        title: { en: 'Social media KPIs & dashboard', fr: 'KPI et dashboard réseaux sociaux' },
        hook: {
          en: 'The KPIs and self-updating Excel dashboard behind Addee’s Instagram and TikTok content.',
          fr: 'Les KPI et le dashboard Excel automatique derrière les contenus Instagram et TikTok d’Addee.',
        },
        summary: {
          en: 'I own the social media KPIs for Addee. I defined a share-based reach rate as the main metric and built a self-updating Excel dashboard across Instagram and TikTok. Monthly reports explain each post’s goal and results, so the next month’s content is based on data.',
          fr: 'Je suis responsable des KPI réseaux sociaux d’Addee. J’ai défini un taux de diffusion basé sur les partages comme indicateur principal et construit un dashboard Excel qui se met à jour tout seul, pour Instagram et TikTok. Chaque mois, un bilan explique l’objectif et les résultats de chaque publication, pour que le contenu du mois suivant s’appuie sur les données.',
        },
        stack: ['Excel', 'CSV', 'Instagram Insights', 'TikTok Analytics'],
      },
      {
        title: { en: 'Beta measurement framework', fr: 'Cadre de mesure de la bêta' },
        hook: {
          en: 'A GDPR-aware way to measure the beta, built around D7 and D30 retention.',
          fr: 'Une façon de mesurer la bêta en respectant le RGPD, construite autour de la rétention à J7 et J30.',
        },
        summary: {
          en: 'I designed the beta measurement framework around D7 and D30 retention, using first-party events and separate consent, because mood and smoking data are sensitive under GDPR.',
          fr: 'J’ai conçu le cadre de mesure de la bêta autour de la rétention à J7 et J30, avec des événements stockés dans notre propre base et un consentement séparé, parce que les données d’humeur et de tabac sont sensibles au sens du RGPD.',
        },
        stack: ['Lean Canvas', 'Canva', 'Superhuman Docs', 'GDPR (Art. 9)'],
      },
      {
        title: { en: 'Security & GDPR code audit', fr: 'Audit sécurité et RGPD du code' },
        hook: {
          en: 'A security and GDPR audit of our MVP codebase, with fixes ranked by urgency.',
          fr: 'Un audit sécurité et RGPD du code de notre MVP, avec des corrections classées par urgence.',
        },
        summary: {
          en: 'I audited the security and GDPR compliance of our MVP codebase before the rebuild. The report ranked fixes by urgency and showed where the code did not yet match our documented privacy commitments.',
          fr: 'J’ai audité la sécurité et la conformité RGPD du code de notre MVP avant sa refonte. Le rapport classait les corrections par urgence et montrait où le code ne respectait pas encore nos engagements de confidentialité.',
        },
        stack: ['NestJS', 'Prisma', 'PostgreSQL', 'JWT', 'Expo'],
      },
    ],
  },
  {
    slug: 'bidle',
    categories: ['product', 'software'],
    featured: true,
    title: { en: 'Bidle', fr: 'Bidle' },
    context: { en: 'Personal project · 2026 – ongoing', fr: 'Projet perso · 2026 – en cours' },
    hook: {
      en: 'A wellness app I’m building solo to help people with digestive issues find meals that suit them, without restrictive diets. Private beta planned for 2027.',
      fr: 'Une app bien-être que je construis seule pour aider les personnes qui ont des troubles digestifs à trouver les repas qui leur conviennent, sans régime restrictif. Bêta privée prévue en 2027.',
    },
    stack: [],
    parts: [
      {
        title: { en: 'Product scoping', fr: 'Cadrage produit' },
        hook: {
          en: 'From the problem to the backlog: PRD, epics and user stories.',
          fr: 'Du problème au backlog : PRD, epics et user stories.',
        },
        summary: {
          en: 'I wrote the PRD, then broke it down into epics and user stories to plan the first version and the private beta.',
          fr: 'J’ai rédigé le PRD, puis je l’ai découpé en epics et en user stories pour planifier la première version et la bêta privée.',
        },
        stack: ['PRD', 'User stories', 'GitHub Projects'],
      },
      {
        title: { en: 'Data model & architecture', fr: 'Modèle de données et architecture' },
        hook: {
          en: 'ERD, architecture diagram and stack choices I can justify.',
          fr: 'ERD, schéma d’architecture et choix de stack justifiés.',
        },
        summary: {
          en: 'I designed the data model (ERD) and the technical architecture, and documented each stack choice: FastAPI rather than Supabase, hosting in France, and an EU-based email provider to keep data in the EU.',
          fr: 'J’ai conçu le modèle de données (ERD) et l’architecture technique, et documenté chaque choix de stack : FastAPI plutôt que Supabase, un hébergement en France et un service d’e-mail européen pour garder les données dans l’UE.',
        },
        stack: ['React Native', 'Expo', 'FastAPI', 'PostgreSQL', 'Docker', 'draw.io'],
      },
      {
        title: { en: 'Privacy by design', fr: 'RGPD dès la conception' },
        hook: {
          en: 'Health data, profiling consent and a DPIA, built in from the start.',
          fr: 'Données de santé, consentement au profilage et AIPD, pensés dès le départ.',
        },
        summary: {
          en: 'Because Bidle handles health data, I worked through the GDPR requirements before writing code: special-category data (Art. 9), consent for profiling (Art. 22) and a data protection impact assessment with the CNIL PIA tool.',
          fr: 'Comme Bidle traite des données de santé, j’ai travaillé les exigences du RGPD avant d’écrire du code : données sensibles (art. 9), consentement au profilage (art. 22) et une analyse d’impact (AIPD) avec l’outil PIA de la CNIL.',
        },
        stack: ['GDPR (Art. 9, 22)', 'DPIA', 'CNIL PIA tool'],
      },
    ],
    aiAssisted: true,
    logo: { file: 'logo_bidle.png', alt: 'Bidle logo' },
    website: { url: site.websites.bidle, event: 'visit-bidle' },
  },
  {
    slug: 'rise',
    categories: ['software', 'product', 'business'],
    featured: true,
    title: { en: 'RISE: Booking Platform for a Real Client', fr: 'RISE : plateforme de réservation pour un vrai client' },
    context: { en: 'HoGent · Team project · Oct – Dec 2026', fr: 'HoGent · Projet d’équipe · oct. – déc. 2026' },
    hook: {
      en: 'A booking platform and admin back-office for a boutique guesthouse, built and released to production by a team of six developers, with ops and a business analyst. I worked on the code and led one sprint.',
      fr: 'Une plateforme de réservation et un back-office pour une maison d’hôtes, développés et mis en production par une équipe de six développeurs, avec des ops et une business analyst. J’ai travaillé sur le code et mené un sprint.',
    },
    stack: [],
    parts: [
      {
        title: { en: 'Pricing & rooms', fr: 'Tarifs et chambres' },
        hook: {
          en: 'Admin rules for prices and rooms, with a schema migration that keeps existing data.',
          fr: 'Les règles de prix et de chambres côté admin, avec une migration du schéma qui conserve les données.',
        },
        summary: {
          en: 'On the admin side, I built the pricing rules (minimum nights, an editable cancellation policy, price per night) and the management of room types and physical rooms, including a schema migration that preserved the existing data.',
          fr: 'Côté admin, j’ai développé les règles tarifaires (nombre minimum de nuits, politique d’annulation modifiable, prix par nuit) et la gestion des types de chambre et des chambres physiques, avec une migration du schéma qui conserve les données existantes.',
        },
        stack: ['C# / .NET', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'FluentValidation'],
        aiAssisted: true,
      },
      {
        title: { en: 'Guest experience', fr: 'Côté client' },
        hook: {
          en: 'The booking calendar, the home page and invoice copies for guests.',
          fr: 'Le calendrier de réservation, la page d’accueil et les duplicatas de facture.',
        },
        summary: {
          en: 'On the guest side, I worked on the booking calendar and the home page in Blazor, and added the option to get a copy of an invoice.',
          fr: 'Côté client, j’ai travaillé sur le calendrier de réservation et la page d’accueil en Blazor, et ajouté la possibilité d’obtenir un duplicata de facture.',
        },
        stack: ['Blazor WASM', 'C# / .NET'],
        aiAssisted: true,
      },
      {
        title: { en: 'Quality & releases', fr: 'Qualité et mises en production' },
        hook: {
          en: 'Structured logs, integration tests that caught a real bug, code reviews and production releases.',
          fr: 'Logs structurés, tests d’intégration qui ont révélé un vrai bug, revues de code et mises en production.',
        },
        summary: {
          en: 'I set up structured logging (Serilog to Loki) and wrote integration tests with Testcontainers, which revealed a real bug that we then fixed. I also did code reviews and handled production releases.',
          fr: 'J’ai mis en place des logs structurés (Serilog vers Loki) et écrit des tests d’intégration avec Testcontainers, qui ont révélé un vrai bug que nous avons corrigé. J’ai aussi fait des revues de code et géré des mises en production.',
        },
        stack: ['Serilog', 'Loki', 'xUnit', 'Testcontainers', 'GitHub Actions'],
        aiAssisted: true,
      },
      {
        title: { en: 'Sprint Project Lead', fr: 'Project Lead d’un sprint' },
        hook: {
          en: 'Led one sprint, from backlog review to the client demo.',
          fr: 'J’ai mené un sprint, de la revue du backlog à la démo client.',
        },
        summary: {
          en: 'Served as Project Lead for one sprint in a six-developer Scrum team: I reviewed the backlog against the actual codebase, prioritised by client value and split the work by domain to reduce conflicts. I also prepared and presented the end-of-sprint review to the client with a live demo.',
          fr: 'Project Lead pendant un sprint dans une équipe Scrum de six développeurs : j’ai confronté le backlog au code réel, priorisé selon la valeur pour le client et découpé le travail par domaine pour limiter les conflits. J’ai aussi préparé et présenté la review de fin de sprint au client, avec une démo en direct.',
        },
        stack: ['Scrum', 'Jira', 'Confluence'],
      },
    ],
  },
  {
    slug: 'itba-service-desk',
    categories: ['business'],
    featured: true,
    title: { en: 'IT-Business Alignment: IT Service Desk Diagnosis', fr: 'Alignement IT-Business : diagnostic d’un service desk' },
    context: { en: 'HoGent · Individual assignment · Oct – Dec 2026', fr: 'HoGent · Devoir individuel · oct. – déc. 2026' },
    hook: {
      en: 'I analysed a real IT service desk where complex incidents relied on a single person, and proposed a support model management could actually use, not just a school report.',
      fr: 'J’ai analysé un vrai service desk IT où les incidents complexes reposaient sur une seule personne, et proposé un modèle de support vraiment utilisable par la direction, pas seulement un rapport d’école.',
    },
    stack: [],
    aiAssisted: true,
    parts: [
      {
        title: { en: 'Stakeholder interview', fr: 'Entretien avec le terrain' },
        hook: {
          en: 'Everything started from a real conversation with the people running the service desk.',
          fr: 'Tout est parti d’une vraie discussion avec les personnes qui font tourner le service desk.',
        },
        summary: {
          en: 'I prepared and conducted an interview with a stakeholder of the company (kept anonymous) to understand how incidents were really handled day to day, where time was lost and who depended on whom.',
          fr: 'J’ai préparé et mené un entretien avec une partie prenante de l’entreprise (restée anonyme) pour comprendre comment les incidents étaient vraiment traités au quotidien, où le temps se perdait et qui dépendait de qui.',
        },
        stack: ['Interview', 'Stakeholder analysis'],
      },
      {
        title: { en: 'Process mapping', fr: 'Cartographie des processus' },
        hook: {
          en: 'The current process in BPMN, to make the bottlenecks visible.',
          fr: 'Le processus actuel en BPMN, pour rendre les points de blocage visibles.',
        },
        summary: {
          en: 'I mapped the current incident process in BPMN (As-Is), then the target process (To-Be), and used a Business Model Canvas to link the IT problems to what the business actually needs.',
          fr: 'J’ai modélisé le processus actuel de gestion des incidents en BPMN (As-Is), puis le processus cible (To-Be), et utilisé un Business Model Canvas pour relier les problèmes IT aux vrais besoins de l’entreprise.',
        },
        stack: ['BPMN (As-Is / To-Be)', 'Business Model Canvas'],
      },
      {
        title: { en: 'Recommendation', fr: 'Recommandation' },
        hook: {
          en: 'An ITIL-based support model, starting by training the service desk.',
          fr: 'Un modèle de support basé sur ITIL, en commençant par former le service desk.',
        },
        summary: {
          en: 'I proposed an ITIL-based support model (incident categories, priorities and SLAs) and chose to start by training the service desk, so that knowledge no longer depended on a single person, followed by a phased rollout.',
          fr: 'J’ai proposé un modèle de support basé sur ITIL (catégories d’incidents, priorités et SLA) et choisi de commencer par former le service desk, pour que les connaissances ne dépendent plus d’une seule personne, puis de déployer le reste par étapes.',
        },
        stack: ['ITIL', 'SLA', 'Incident management'],
      },
      {
        title: { en: 'Roadmap & deliverables', fr: 'Feuille de route et livrables' },
        hook: {
          en: 'A plan management can follow, and a short brief they can actually read.',
          fr: 'Un plan que la direction peut suivre, et une note courte qu’elle peut vraiment lire.',
        },
        summary: {
          en: 'I planned the rollout with a WBS, a Gantt chart and a risk log, and delivered a full report plus a two-to-three-page brief for management. I redid the visuals and rewrote the report with my own views.',
          fr: 'J’ai planifié le déploiement avec un WBS, un diagramme de Gantt et un registre des risques, et livré un rapport complet ainsi qu’une note de deux à trois pages pour la direction. J’ai refait les visuels et réécrit le rapport avec mes propres avis.',
        },
        stack: ['WBS', 'Gantt', 'Risk log'],
      },
    ],
  },
  {
    slug: 'zalando-materiality',
    categories: ['business'],
    featured: true,
    title: { en: 'Double Materiality Analysis: Zalando', fr: 'Analyse de double matérialité : Zalando' },
    context: { en: 'HoGent · Group of 4 · Nov – Dec 2026', fr: 'HoGent · Groupe de 4 · nov. – déc. 2026' },
    hook: {
      en: 'In an international team of four, I worked on a double materiality assessment of Zalando following CSRD logic. It taught me how ESG reporting turns stakeholder views into structured, comparable data.',
      fr: 'Dans une équipe internationale de quatre, j’ai travaillé sur une analyse de double matérialité de Zalando selon la logique de la CSRD. J’y ai appris comment le reporting ESG transforme l’avis des parties prenantes en données structurées et comparables.',
    },
    stack: [],
    parts: [
      {
        title: { en: 'Speaking for employees', fr: 'La voix des salariés' },
        hook: {
          en: 'I represented employees and value-chain workers.',
          fr: 'J’ai représenté les salariés et les travailleurs de la chaîne de valeur.',
        },
        summary: {
          en: 'Each member of the team represented one stakeholder group. Mine was employees and value-chain workers: what matters to them, and how Zalando’s activity affects them.',
          fr: 'Chaque membre de l’équipe représentait un groupe de parties prenantes. Le mien : les salariés et les travailleurs de la chaîne de valeur, ce qui compte pour eux et comment l’activité de Zalando les touche.',
        },
        stack: ['Stakeholder analysis', 'CSRD'],
      },
      {
        title: { en: 'Scoring the topics', fr: 'Noter les enjeux' },
        hook: {
          en: 'Impact and financial materiality, scored topic by topic.',
          fr: 'Matérialité d’impact et matérialité financière, notées enjeu par enjeu.',
        },
        summary: {
          en: 'I scored my stakeholders’ sustainability topics on both sides of double materiality, impact and financial, and suggested adding SDG 6 (clean water) to the topics we tracked.',
          fr: 'J’ai noté les enjeux de durabilité de mes parties prenantes des deux côtés de la double matérialité, impact et financier, et proposé d’ajouter l’ODD 6 (eau propre) aux enjeux suivis.',
        },
        stack: ['Double materiality', 'Scoring', 'SDGs'],
      },
      {
        title: { en: 'Benchmark', fr: 'Benchmark' },
        hook: {
          en: 'How Zalando compares with ASOS, Vinted and Boozt.',
          fr: 'Comment Zalando se situe face à ASOS, Vinted et Boozt.',
        },
        summary: {
          en: 'We compared Zalando’s approach with other online fashion players (ASOS, Vinted, Boozt) to see where it leads and where it lags.',
          fr: 'Nous avons comparé l’approche de Zalando à celle d’autres acteurs de la mode en ligne (ASOS, Vinted, Boozt) pour voir où il est en avance et où il est en retard.',
        },
        stack: ['Competitive analysis'],
      },
      {
        title: { en: 'Presenting the results', fr: 'Présenter les résultats' },
        hook: {
          en: 'I presented the team’s final results.',
          fr: 'J’ai présenté les résultats finaux de l’équipe.',
        },
        summary: {
          en: 'I presented the final materiality results of the team orally, turning a matrix full of scores into a story the audience could follow.',
          fr: 'J’ai présenté à l’oral les résultats finaux de l’équipe, en transformant une matrice pleine de notes en une histoire que le public pouvait suivre.',
        },
        stack: ['Presentation'],
      },
    ],
  },
  {
    slug: 'revision-tools',
    categories: ['software'],
    title: { en: 'AI-Assisted Revision Tools', fr: 'Outils de révision assistés par IA' },
    context: { en: 'Personal project · Sep – Dec 2026', fr: 'Projet perso · sept. – déc. 2026' },
    hook: {
      en: 'A pipeline that turns course slides into quizzes and short narrated videos.',
      fr: 'Un outil qui transforme des slides de cours en QCM et en courtes vidéos commentées.',
    },
    summary: {
      en: 'I designed an AI-assisted pipeline that turns course slides into quizzes and short animated videos with neutral voices. I defined the requirements, the format and tested everything on my own studying; the code was AI-generated. A small project, but a real example of using AI to solve an actual need.',
      fr: 'J’ai conçu une chaîne assistée par IA qui transforme des slides de cours en QCM et en courtes vidéos animées avec des voix neutres. J’ai défini le besoin et le format, et tout testé sur mes propres révisions ; le code a été généré par l’IA. Un petit projet, mais un vrai exemple d’IA utilisée pour répondre à un besoin réel.',
    },
    stack: ['Python', 'Kokoro', 'Piper', 'edge-tts', 'ffmpeg', 'HTML/JS'],
    aiAssisted: true,
  },
];
