// Project content for the "Projects" section, in English (en) and French (fr).
// Edit the texts here; the components only handle layout.
//
// Each project is one large box made of sub-boxes ("parts"), one per area of
// the work. Each part lists only the tools used for that area (as named in the
// content notes) and its period.
//
// - slug:        short id, also the media folder name (public/media/<slug>/)
// - categories:  domains (one or more), used for the labels and the filters
// - context:     small label above the title (type of project, period)
// - featured:    true for the files shown first; the others are compact cards
// - card:        the sentence on a compact card
// - brief:       context, my role and the result: the only text shown without a click
// - hook:        full description, under "Read more" with everything that follows
// - parts:       sub-boxes { title, period, hook, summary?, stack, ai? }
// - ai:          "AI-assisted" badge naming the tool:
//                'claude'      = Claude (Anthropic), design and writing
//                'claude-code' = Claude Code (Anthropic), development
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

export type AiTool = 'claude' | 'claude-code';

export interface ProjectPart {
  title: L;
  period?: L;
  hook: L;
  summary?: L;
  stack: Tag[];
  ai?: AiTool;
  mascot?: string; // small decorative illustration in /public (Bidle's Wizy)
}

// Small explanatory diagram shown on a project, with one plain sentence.
export interface DiagramStep {
  label: L;
  note?: L;
  items?: L[]; // a step that splits into several outputs
  mark?: 'pen' | 'stamp'; // pen circle (the point that matters) or a "checked" stamp
}
export type Diagram =
  | { kind: 'flow'; steps: DiagramStep[]; caption: L }
  | { kind: 'compare'; lanes: { name: L; steps: DiagramStep[] }[]; caption: L }
  | {
      // Small entity diagram (after a refactoring); links are drawn between the boxes
      kind: 'model';
      before?: L;
      entities: { id: string; name: string; cols?: string[]; note?: L; mark?: 'pen' }[];
      links: { from: string; to: string; fromCard: string; toCard: string }[];
      caption: L;
    }
  | {
      // Scatter of scored topics with a threshold on both axes (double materiality)
      kind: 'scatter';
      x: L;
      y: L;
      max: number;
      threshold: number;
      points: { n: number; fm: number; im: number; name: L }[];
      summary: L;
      note: L;
      caption: L;
    }
  | { kind: 'matrix'; x: L; y: L; cells: { both: L; impact: L; financial: L; none: L }; caption: L };

export interface Project {
  slug: string;
  categories: Category[];
  title: L;
  context: L;
  status?: L; // small stamp next to the AI badge (e.g. work in progress)
  featured?: boolean; // "Featured projects" (open file); the others are compact cards
  card?: L; // the sentence on a compact card
  brief: { context: L; role: L; result: L }; // always visible; everything below is under "Read more"
  hook: L;
  summary?: L;
  // Optional richer layout (used by the learning system): a bold lead before the hook,
  // a second paragraph, project-level tools, a title above the parts and a list.
  hookLead?: L;
  role?: { lead: L; text: L };
  stack?: Tag[];
  partsTitle?: L;
  more?: { title: L; items: L[]; lead: L; text: L };
  parts: ProjectPart[];
  ai?: AiTool;
  logo?: { file: string; alt: L };
  mascot?: string; // decorative illustration peeking over the card
  website?: { url: string; event: string };
  media?: { file?: string; alt: L };
  diagram?: Diagram | Diagram[];
  gallery?: Gallery;
  limits?: { lead: L; text: L }; // what the work can’t say yet
  download?: { file: string; label: L; hreflang?: string }; // file in /public, as a button
  disclaimer?: L; // small line under the text (e.g. "not affiliated with…")
}

// A strip of screens (design mockups, short clips) shown on a project.
export interface Gallery {
  caption?: L;
  // Items whose file is missing from /public are skipped at build time.
  items: { file: string; kind: 'image' | 'video'; alt: L; poster?: string; note?: L; ai?: AiTool; href?: string; wide?: boolean }[];
}

// Domains shown as small labels on each card, and as filters above the grid.
export const categories = {
  'data-bi': { en: 'Data & BI', fr: 'Data & BI' },
  business: { en: 'Business', fr: 'Business' },
  marketing: { en: 'Marketing', fr: 'Marketing' },
  product: { en: 'Product', fr: 'Produit' },
  software: { en: 'Software', fr: 'Logiciel' },
} satisfies Record<string, L>;
export type Category = keyof typeof categories;

// A tool name stays the same in both languages; other tags are translated.
export type Tag = string | L;

// "How I work with AI" block, shown at the end of the Projects section.
export const aiNote: { title: L; start: L; intro: L; items: { lead: L; text: L }[]; outro: L } = {
  title: { en: 'How I work with AI', fr: 'Ma façon de travailler avec l’IA' },
  start: {
    en: 'At first, I was afraid AI would take my job. Today I see everything around pure coding, and AI gives me time to think about more of it.',
    fr: 'Au début, j’avais peur que l’IA prenne mon travail. Aujourd’hui, je vois tout ce qu’il y a autour du développement pur, et l’IA me laisse du temps pour penser à plus de choses.',
  },
  intro: {
    en: 'I use Claude (Anthropic) every day, with a few reusable workflows (“skills”) I wrote so the work stays consistent and checkable:',
    fr: 'J’utilise Claude (Anthropic) au quotidien, avec quelques méthodes réutilisables (« skills ») que j’ai écrites pour que le travail reste cohérent et vérifiable :',
  },
  items: [
    {
      lead: { en: 'Scope before doing:', fr: 'Cadrer avant d’agir :' },
      text: { en: 'ask for missing details first, do only what was asked, keep it simple.', fr: 'demander les détails manquants, faire seulement ce qui est demandé, rester simple.' },
    },
    {
      lead: { en: 'Brief to dashboard:', fr: 'Du brief au dashboard :' },
      text: { en: 'from a business question to a checked deliverable, with sources, assumptions and limits shown.', fr: 'd’une question business à un livrable vérifié, avec les sources, les hypothèses et les limites visibles.' },
    },
    {
      lead: { en: 'Legal & security check:', fr: 'Vérification légale et sécurité :' },
      text: { en: 'GDPR, required notices and secrets reviewed before anything goes online.', fr: 'RGPD, mentions obligatoires et secrets vérifiés avant toute mise en ligne.' },
    },
    {
      lead: { en: 'Pull request review:', fr: 'Relecture de pull request :' },
      text: { en: 'a verdict, a ranked list of issues and ready-to-paste comments before merging.', fr: 'un verdict, une liste de problèmes classés et des commentaires prêts à coller avant de fusionner.' },
    },
  ],
  outro: {
    en: 'I frame the need, check the result and ask Claude to explain its choices so I understand them.',
    fr: 'Je cadre le besoin, je vérifie le résultat et je demande à Claude d’expliquer ses choix pour les comprendre.',
  },
};

// Started but with nothing to open yet: a compact card with no details button.
// `categories` only feeds the filters; `tags` are the labels shown.
export const upcoming: { categories: Category[]; title: L; text: L; status: L; tags: Tag[] }[] = [
  {
    categories: ['business'],
    title: { en: 'Process analysis: registering as an EU student in Ghent', fr: 'Analyse de processus : l’inscription des étudiants européens à Gand' },
    text: {
      en: 'I’m analysing a process I went through myself: getting an EU student residence card in Ghent. On the official website, it takes 5 steps and 3 documents. In practice, it took me 4 full applications and at least 16 interactions. Next: current and target process in BPMN, user stories and KPIs. Due early February 2027.',
      fr: 'J’analyse une démarche que j’ai vécue : obtenir sa carte de séjour d’étudiant européen à Gand. Sur le site officiel, c’est 5 étapes et 3 documents. En pratique, il m’a fallu 4 demandes complètes et au moins 16 échanges. Prochaines étapes : processus actuel et cible en BPMN, user stories et indicateurs. Fin prévue début février 2027.',
    },
    status: { en: 'Ongoing', fr: 'En cours' },
    tags: ['Business analysis', 'BPMN'],
  },
];

export const projects: Project[] = [
  {
    slug: 'it-ops-dashboard',
    categories: ['data-bi'],
    title: { en: 'IT Operations Dashboard', fr: 'Dashboard des opérations IT' },
    context: { en: 'Internship · 2026', fr: 'Stage · 2026' },
    featured: true,
    brief: {
      context: { en: 'Internship in the Data & AI team, during the migration to Microsoft Fabric.', fr: 'Stage dans l’équipe Data & IA, pendant la migration vers Microsoft Fabric.' },
      role: { en: 'I built the semantic model and wrote the DAX measures.', fr: 'J’ai construit le modèle sémantique et écrit les mesures DAX.' },
      result: { en: 'A Power BI dashboard delivered to the service delivery manager, and other reports for colleagues.', fr: 'Un dashboard Power BI livré au service delivery manager, et d’autres rapports pour des collègues.' },
    },
    hook: {
      en: 'I joined the Data & AI team during the migration to Microsoft Fabric and followed the whole set-up with external consultants. I built the semantic model, some parts from scratch and others rebuilt from existing ones, and wrote the DAX measures. I explored the source tables myself to find the data behind each KPI. I delivered a Power BI dashboard to the service delivery manager, and built other Power BI reports for colleagues who asked.',
      fr: 'J’ai rejoint l’équipe Data & IA pendant la migration vers Microsoft Fabric et j’ai suivi toute la mise en place avec les consultants externes. J’ai construit le modèle sémantique, certaines parties de zéro et d’autres refaites à partir de l’existant, et écrit les mesures DAX. J’ai exploré moi-même les tables sources pour retrouver les données de chaque KPI. J’ai livré un dashboard Power BI au service delivery manager, et fait d’autres rapports Power BI pour des collègues qui en avaient besoin.',
    },
    diagram: {
      kind: 'flow',
      steps: [
        { label: { en: 'Source data', fr: 'Données sources' } },
        { label: { en: 'Semantic model', fr: 'Modèle sémantique' } },
        { label: { en: 'DAX measures', fr: 'Mesures DAX' }, mark: 'stamp' },
        { label: { en: 'Dashboard', fr: 'Dashboard' } },
        { label: { en: 'The people who use it', fr: 'Les personnes qui l’utilisent' }, mark: 'pen' },
      ],
      caption: {
        en: 'Raw data goes into one clean model. Measures turn it into numbers you can check, and the dashboard puts them in front of the people who need them.',
        fr: 'Les données brutes arrivent dans un modèle propre. Les mesures en font des chiffres vérifiables, et le dashboard les met sous les yeux des personnes qui en ont besoin.',
      },
    },
    parts: [
      {
        title: { en: 'Semantic model', fr: 'Modèle sémantique' },
        period: { en: '2026', fr: '2026' },
        hook: {
          en: 'I built some parts from scratch and rebuilt others from existing ones.',
          fr: 'J’ai construit certaines parties de zéro et refait d’autres à partir de l’existant.',
        },
        stack: ['Microsoft Fabric', 'SQL'],
      },
      {
        title: { en: 'DAX measures', fr: 'Mesures DAX' },
        period: { en: '2026', fr: '2026' },
        hook: {
          en: 'I wrote the DAX measures, including rewriting older ones.',
          fr: 'J’ai écrit les mesures DAX, y compris en réécrivant d’anciennes.',
        },
        stack: ['DAX'],
      },
      {
        title: { en: 'Business dashboard', fr: 'Dashboard métier' },
        period: { en: '2026', fr: '2026' },
        hook: {
          en: 'I built the pages in Power BI for the people I was delivering the dashboard to.',
          fr: 'J’ai construit les pages dans Power BI pour les personnes à qui je livrais le dashboard.',
        },
        stack: ['Power BI'],
      },
      {
        title: { en: 'Checks', fr: 'Vérifications' },
        period: { en: '2026', fr: '2026' },
        hook: {
          en: 'I checked the results with those same people, and kept adjusting the measures until they matched what the manager needed.',
          fr: 'J’ai vérifié les résultats avec ces mêmes personnes, puis ajusté les mesures jusqu’à ce qu’elles correspondent au besoin du manager.',
        },
        stack: [],
      },
    ],
  },
  {
    slug: 'rise',
    categories: ['software', 'product', 'business'],
    title: { en: 'RISE: Booking Platform for a Real Client', fr: 'RISE : plateforme de réservation pour un vrai client' },
    context: { en: 'HoGent · Team project · Oct – Dec 2026', fr: 'HoGent · Projet d’équipe · oct. – déc. 2026' },
    featured: true,
    brief: {
      context: { en: 'A booking platform built by a team of six for a real client, a guesthouse.', fr: 'Une plateforme de réservation faite à six pour un vrai client, une maison d’hôtes.' },
      role: { en: 'Mainly product: design, client and guest needs, business rules, GDPR. I led one sprint and its review.', fr: 'Surtout côté produit : design, besoins du client et des voyageurs, règles métier, RGPD. J’ai mené un sprint et sa review.' },
      result: { en: 'Released to production, with very positive client feedback at the final demo.', fr: 'Mise en production, et un retour très positif du client à la démo finale.' },
    },
    hook: {
      en: 'A booking platform and admin back-office for a boutique guesthouse, built and released to production by a team of six developers, with ops and a business analyst. I worked mainly on the product side: design choices, the needs of the client and their guests, business rules and GDPR. I led one sprint and its review. The whole team presented the final demo, and the client gave very positive feedback.',
      fr: 'Une plateforme de réservation et un back-office pour une maison d’hôtes, développés et mis en production par une équipe de six développeurs, avec des ops et une business analyst. J’ai surtout travaillé côté produit : choix de design, besoins du client et de ses voyageurs, règles métier et RGPD. J’ai mené un sprint et sa review. Toute l’équipe a présenté la démo finale, et le client a fait un retour très positif.',
    },
    ai: 'claude-code',
    // Redrawn diagrams only: no screenshots, logo, photos or client name.
    diagram: [
      {
        kind: 'model',
        before: { en: 'Before: the room attributes sat on each Room.', fr: 'Avant : les attributs étaient sur chaque Room.' },
        entities: [
          { id: 'roomtype', name: 'RoomType', note: { en: 'room attributes', fr: 'attributs de la chambre' }, mark: 'pen' },
          { id: 'room', name: 'Room', cols: ['RoomNumber'] },
          { id: 'rate', name: 'Rate', cols: ['Name', 'PricePerNight', 'MinNights', 'CancellationPolicy'] },
          { id: 'bookingroom', name: 'BookingRoom', cols: ['PricePerNight', 'RateName', 'CancellationPolicy'], note: { en: 'copied from the Rate at booking time', fr: 'copiés du Rate au moment de la réservation' } },
          { id: 'booking', name: 'Booking' },
        ],
        links: [
          { from: 'roomtype', to: 'room', fromCard: '1', toCard: '0..n' },
          { from: 'roomtype', to: 'rate', fromCard: '1', toCard: '0..n' },
          { from: 'room', to: 'bookingroom', fromCard: '1', toCard: '0..n' },
          { from: 'rate', to: 'bookingroom', fromCard: '1', toCard: '0..n' },
          { from: 'booking', to: 'bookingroom', fromCard: '1', toCard: '1..n' },
        ],
        caption: {
          en: 'Data model refactoring: room attributes moved to room types through a data-preserving migration.',
          fr: 'Refonte du modèle de données : les attributs des chambres sont passés aux types de chambre, avec une migration qui conserve les données.',
        },
      },
      {
        kind: 'flow',
        steps: [
          { label: { en: 'Blazor WebAssembly', fr: 'Blazor WebAssembly' }, note: { en: 'UI', fr: 'interface' } },
          { label: { en: 'API endpoints', fr: 'Endpoints de l’API' }, note: { en: 'FastEndpoints', fr: 'FastEndpoints' } },
          { label: { en: 'Services', fr: 'Services' } },
          { label: { en: 'EF Core', fr: 'EF Core' } },
          { label: { en: 'PostgreSQL', fr: 'PostgreSQL' } },
        ],
        caption: {
          en: 'Layered architecture: each layer has one job, from the Blazor UI to PostgreSQL.',
          fr: 'Architecture en couches : chaque couche a un seul rôle, de l’interface Blazor jusqu’à PostgreSQL.',
        },
      },
    ],
    parts: [
      {
        title: { en: 'Pricing & rooms', fr: 'Tarifs et chambres' },
        period: { en: 'Oct – Dec 2026', fr: 'oct. – déc. 2026' },
        hook: {
          en: 'Admin rules for prices and rooms, with a schema migration that keeps existing data.',
          fr: 'Les règles de prix et de chambres côté admin, avec une migration du schéma qui conserve les données.',
        },
        summary: {
          en: 'On the admin side, the team built the pricing rules (minimum nights, an editable cancellation policy, price per night) and the management of room types and physical rooms, including a schema migration that preserved the existing data. I worked on the business rules.',
          fr: 'Côté admin, l’équipe a développé les règles tarifaires (nombre minimum de nuits, politique d’annulation modifiable, prix par nuit) et la gestion des types de chambre et des chambres physiques, avec une migration du schéma qui conserve les données existantes. J’ai travaillé sur les règles métier.',
        },
        stack: ['C# / .NET', 'ASP.NET Core', 'FastEndpoints', 'EF Core', 'PostgreSQL', 'FluentValidation'],
      },
      {
        title: { en: 'Guest experience', fr: 'Côté voyageurs' },
        period: { en: 'Oct – Dec 2026', fr: 'oct. – déc. 2026' },
        hook: {
          en: 'The booking calendar, the home page and invoice copies for guests.',
          fr: 'Le calendrier de réservation, la page d’accueil et les duplicatas de facture.',
        },
        summary: {
          en: 'On the guest side, the team built the booking calendar and the home page in Blazor, and the option to get a copy of an invoice. I worked on the design choices and on what guests need.',
          fr: 'Côté voyageurs, l’équipe a développé le calendrier de réservation et la page d’accueil en Blazor, et la possibilité d’obtenir un duplicata de facture. J’ai travaillé sur les choix de design et les besoins des voyageurs.',
        },
        stack: ['Blazor WASM', 'C# / .NET'],
      },
      {
        title: { en: 'Quality & releases', fr: 'Qualité et mises en production' },
        period: { en: 'Oct – Dec 2026', fr: 'oct. – déc. 2026' },
        hook: {
          en: 'We were asked to build with AI, so we focused on what still needs a person: tests, business rules and GDPR.',
          fr: 'On nous a demandé d’utiliser l’IA sur ce projet, donc nous nous sommes concentrés sur ce qui demande encore une personne : les tests, les règles métier et le RGPD.',
        },
        summary: {
          en: 'The team set up structured logging (Serilog to Loki), wrote integration tests with Testcontainers, reviewed the code and handled production releases.',
          fr: 'L’équipe a mis en place des logs structurés (Serilog vers Loki), écrit des tests d’intégration avec Testcontainers, relu le code et géré les mises en production.',
        },
        stack: ['Serilog', 'Loki', 'xUnit', 'Testcontainers', 'GitHub Actions'],
      },
      {
        title: { en: 'Sprint Project Lead', fr: 'Cheffe de projet sur un sprint' },
        period: { en: 'Nov 2026', fr: 'nov. 2026' },
        hook: {
          en: 'Led one sprint, from the backlog to the sprint review.',
          fr: 'J’ai mené un sprint, du backlog à la review.',
        },
        summary: {
          en: 'Served as Project Lead for one sprint in a six-developer Scrum team: I compared the backlog with what had actually been built and re-prioritised with the team. I split the work by domain to reduce conflicts. I also prepared and presented the end-of-sprint review to the client with a live demo.',
          fr: 'Cheffe de projet pendant un sprint dans une équipe Scrum de six développeurs : j’ai confronté le backlog à ce qui était réellement codé et réajusté les priorités avec l’équipe. J’ai découpé le travail par domaine pour limiter les conflits. J’ai aussi préparé et présenté la review de fin de sprint au client, avec une démo en direct.',
        },
        stack: ['Scrum', 'Jira', 'Confluence'],
      },
    ],
  },
  {
    slug: 'itba-service-desk',
    categories: ['business'],
    title: { en: 'IT-Business Alignment: IT Service Desk Diagnosis', fr: 'Alignement IT-Business : diagnostic d’un service desk' },
    context: { en: 'HoGent · Individual assignment · Oct – Dec 2026', fr: 'HoGent · Devoir individuel · oct. – déc. 2026' },
    featured: true,
    brief: {
      context: { en: 'How a real IT support team handles complex incidents.', fr: 'Comment une vraie équipe de support IT gère les incidents complexes.' },
      role: { en: 'I ran the interview, mapped the process in BPMN and linked the issues to business needs.', fr: 'J’ai mené l’entretien, modélisé le processus en BPMN et relié les problèmes aux besoins de l’entreprise.' },
      result: { en: 'An ITIL-based support model with a phased plan.', fr: 'Un modèle de support basé sur ITIL, avec un plan par étapes.' },
    },
    hook: {
      en: 'I analysed how a real IT support team handles complex incidents. Based on an interview with a practitioner, I mapped the process in BPMN, linked the issues to business needs and proposed an ITIL-based support model with a phased plan. The company stays anonymous.',
      fr: 'J’ai analysé la façon dont une vraie équipe de support IT gère les incidents complexes. À partir d’un entretien avec une personne du métier, j’ai modélisé le processus en BPMN, relié les problèmes aux besoins de l’entreprise et proposé un modèle de support basé sur ITIL, avec un plan par étapes. L’entreprise reste anonyme.',
    },
    ai: 'claude',
    diagram: {
      kind: 'flow',
      steps: [
        { label: { en: 'Listen', fr: 'Écouter' }, note: { en: 'interview', fr: 'entretien' }, mark: 'pen' },
        { label: { en: 'Map what really happens', fr: 'Cartographier le réel' }, note: { en: 'BPMN As-Is', fr: 'BPMN As-Is' } },
        { label: { en: 'Link to the business', fr: 'Relier au business' }, note: { en: 'Business Model Canvas', fr: 'Business Model Canvas' } },
        { label: { en: 'Propose', fr: 'Proposer' }, note: { en: 'BPMN To-Be · ITIL', fr: 'BPMN To-Be · ITIL' } },
        { label: { en: 'Plan', fr: 'Planifier' }, note: { en: 'WBS · Gantt · risks', fr: 'WBS · Gantt · risques' } },
      ],
      caption: {
        en: 'My way in: listen first, draw what really happens, link it to what the business needs, and only then propose a change and a plan people can follow.',
        fr: 'Ma façon de faire : écouter d’abord, dessiner ce qui se passe vraiment, le relier aux besoins de l’entreprise, et seulement ensuite proposer un changement et un plan que l’on peut suivre.',
      },
    },
    parts: [
      {
        title: { en: 'Stakeholder interview', fr: 'Entretien avec le terrain' },
        period: { en: 'Oct – Dec 2026', fr: 'oct. – déc. 2026' },
        hook: {
          en: 'Everything started from a real conversation with the people running the service desk.',
          fr: 'Tout est parti d’une vraie discussion avec les personnes qui font tourner le service desk.',
        },
        summary: {
          en: 'I prepared and conducted an interview with a practitioner (kept anonymous) to understand how support really works day to day, before drawing any conclusion.',
          fr: 'J’ai préparé et mené un entretien avec une personne du métier (restée anonyme) pour comprendre comment le support fonctionne vraiment au quotidien, avant de tirer la moindre conclusion.',
        },
        stack: [],
      },
      {
        title: { en: 'Process mapping', fr: 'Cartographie des processus' },
        period: { en: 'Oct – Dec 2026', fr: 'oct. – déc. 2026' },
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
        period: { en: 'Oct – Dec 2026', fr: 'oct. – déc. 2026' },
        hook: {
          en: 'An ITIL-based support model, rolled out step by step.',
          fr: 'Un modèle de support basé sur ITIL, déployé par étapes.',
        },
        summary: {
          en: 'I proposed an ITIL-based support model (incident categories, priorities and SLAs), chose what to do first and why, and planned a phased rollout.',
          fr: 'J’ai proposé un modèle de support basé sur ITIL (catégories d’incidents, priorités et SLA), choisi par quoi commencer et pourquoi, et prévu un déploiement par étapes.',
        },
        stack: ['ITIL'],
      },
      {
        title: { en: 'Roadmap & deliverables', fr: 'Feuille de route et livrables' },
        period: { en: 'Oct – Dec 2026', fr: 'oct. – déc. 2026' },
        hook: {
          en: 'A plan management can follow, and a short brief they can actually read.',
          fr: 'Un plan que la direction peut suivre, et une note courte qu’elle peut vraiment lire.',
        },
        summary: {
          en: 'I planned the rollout with a WBS, a Gantt chart and a risk log, and delivered a full report plus a two-to-three-page brief for management. I redid the visuals and rewrote the report with my own views. I used Claude (Anthropic) as a writing assistant and declared it in the report’s AI usage section.',
          fr: 'J’ai planifié le déploiement avec un WBS, un diagramme de Gantt et un registre des risques, et livré un rapport complet ainsi qu’une note de deux à trois pages pour la direction. J’ai refait les visuels et réécrit le rapport avec mes propres avis. J’ai utilisé Claude (Anthropic) comme assistant de rédaction, et je l’ai déclaré dans la section « AI usage » du rapport.',
        },
        stack: ['WBS', 'Gantt', { en: 'Risk log', fr: 'Registre des risques' }],
        ai: 'claude',
      },
    ],
  },
  {
    slug: 'cross-border-commute',
    categories: ['data-bi'],
    title: { en: 'Cross-Border Commute: Lorraine to Luxembourg', fr: 'Frontaliers : de la Lorraine au Luxembourg' },
    context: { en: 'Personal data project · January 2027', fr: 'Projet data personnel · janvier 2027' },
    status: { en: 'Ongoing (v1)', fr: 'En cours (v1)' },
    card: { en: 'An Excel dashboard to compare a job in Luxembourg and in France: I framed the business question and checked the results.', fr: 'Un dashboard Excel pour comparer un poste au Luxembourg et en France : j’ai cadré la question métier et vérifié les résultats.' },
    brief: {
      context: { en: 'An Excel dashboard for someone in Lorraine weighing a job in Luxembourg or in France.', fr: 'Un dashboard Excel pour un habitant de Lorraine qui hésite entre un poste au Luxembourg et en France.' },
      role: { en: 'I framed the business question and checked the results. Claude built the file.', fr: 'J’ai cadré la question métier et vérifié les résultats. Claude a construit le fichier.' },
      result: { en: 'A first version to download, built on INSEE 2022 data.', fr: 'Une première version à télécharger, construite sur les données INSEE 2022.' },
    },
    hook: {
      en: 'An Excel dashboard for someone in Lorraine weighing a job in Luxembourg or in France: how long they would spend in the car depending on where they live, what is really left of a higher salary once the commute is paid, and what studies say about commuting and well-being. Built on INSEE 2022 data covering about 106,000 Lorraine residents who work in Luxembourg.',
      fr: 'Un dashboard Excel pour un habitant de Lorraine qui hésite entre un poste au Luxembourg et un poste en France : combien de temps il passerait en voiture selon sa commune, ce qui reste vraiment d’un meilleur salaire une fois le trajet payé, et ce que disent les études sur les trajets et le bien-être. Construit sur les données INSEE 2022, qui couvrent environ 106 000 Lorrains travaillant au Luxembourg.',
    },
    role: {
      lead: { en: 'The brief I wrote.', fr: 'Le brief que j’ai écrit.' },
      text: {
        en: 'Before building anything, I wrote a short brief: who the dashboard is for, the three questions it must answer, the scope, and strict rules: no invented numbers, assumptions kept separate and editable, and a clear line between what is measured, estimated or only cited. Claude (Anthropic) helped check which questions the open data could really answer. Claude built the file. I framed the business question, checked the results and asked Claude to explain its choices. This is a first version, and it will be improved.',
        fr: 'Avant de construire quoi que ce soit, j’ai écrit un court brief : pour qui est le dashboard, les trois questions auxquelles il doit répondre, le périmètre, et des règles strictes : aucun chiffre inventé, des hypothèses séparées et modifiables, et une distinction claire entre ce qui est mesuré, estimé ou seulement cité. Claude (Anthropic) m’a aidée à vérifier à quelles questions les données ouvertes pouvaient vraiment répondre. Claude a construit le fichier. J’ai cadré la question métier, vérifié les résultats et demandé à Claude d’expliquer ses choix. C’est une première version, elle sera améliorée.',
      },
    },
    limits: {
      lead: { en: 'Limits.', fr: 'Limites.' },
      text: {
        en: 'v1. My commute times (about 45 min on average) are lower than published surveys (58 to 65 min), because traffic delays are only sourced on the A31. Next step: calibrate the delays on those surveys.',
        fr: 'v1. Mes temps de trajet (environ 45 min en moyenne) sont plus bas que les enquêtes publiées (58 à 65 min), car les bouchons ne sont sourcés que sur l’A31. Prochaine étape : caler les retards sur ces enquêtes.',
      },
    },
    ai: 'claude',
    download: {
      file: 'media/frontaliers/dashboard-frontaliers-lorrains.xlsx',
      hreflang: 'fr',
      label: { en: 'Download the Excel file (v1, in French)', fr: 'Télécharger le fichier Excel (v1)' },
    },
    gallery: {
      caption: { en: 'Screenshots of the Excel file, v1.', fr: 'Captures du fichier Excel, v1.' },
      items: [
        { file: 'media/frontaliers/frontaliers-trajets.webp', kind: 'image', alt: { en: 'Excel dashboard tab showing estimated car commute times to Luxembourg for the 15 Lorraine towns with the most cross-border workers.', fr: 'Onglet du dashboard Excel montrant les temps de trajet estimés en voiture vers le Luxembourg pour les 15 communes de Lorraine qui comptent le plus de frontaliers.' } },
        { file: 'media/frontaliers/frontaliers-simulateur.webp', kind: 'image', alt: { en: 'Simulator tab comparing a job in Luxembourg and in France: net pay, car cost and hours spent commuting per year.', fr: 'Onglet simulateur comparant un poste au Luxembourg et en France : salaire net, coût de la voiture et heures de trajet par an.' } },
        { file: 'media/frontaliers/frontaliers-moral-sante.webp', kind: 'image', alt: { en: 'Well-being tab listing published studies on commuting and job satisfaction, each labelled as correlation or causation.', fr: 'Onglet bien-être listant des études publiées sur les trajets et la satisfaction au travail, chacune classée en corrélation ou causalité.' } },
        { file: 'media/frontaliers/frontaliers-methode.webp', kind: 'image', alt: { en: 'Method tab with automatic data checks and a list of sources, each tagged measured, estimated or cited.', fr: 'Onglet méthode avec des contrôles automatiques des données et une liste de sources, chacune marquée mesurée, estimée ou citée.' } },
      ],
    },
    parts: [
      {
        title: { en: 'Commute by town', fr: 'Trajets par commune' },
        hook: {
          en: 'Commute flows by town from INSEE, with distance and traffic delay estimated from visible assumptions. Filters by town, day and month.',
          fr: 'Les flux domicile-travail par commune de l’INSEE, avec la distance et le retard dû aux bouchons estimés à partir d’hypothèses visibles. Filtres par commune, jour et mois.',
        },
        stack: ['Python', 'Excel', { en: 'INSEE open data', fr: 'Open data INSEE' }],
      },
      {
        title: { en: 'Job simulator', fr: 'Simulateur de poste' },
        hook: {
          en: 'Luxembourg or France: net pay, car cost, time in the car and what is left per hour of work and commute.',
          fr: 'Luxembourg ou France : salaire net, coût de la voiture, temps en voiture et ce qui reste par heure de travail et de trajet.',
        },
        stack: ['Excel'],
      },
      {
        title: { en: 'Well-being', fr: 'Bien-être' },
        hook: {
          en: 'Published studies only, cited and not recalculated, each labelled as correlation or causation.',
          fr: 'Uniquement des études publiées, citées sans recalcul, chacune classée en corrélation ou causalité.',
        },
        stack: [{ en: 'Literature review', fr: 'Revue d’études' }],
      },
      {
        title: { en: 'Method & checks', fr: 'Méthode et contrôles' },
        hook: {
          en: 'Every figure is tagged measured, estimated or cited. Automatic check: no commute flow is lost between the two data tables. The average distance (41 km) was used to calibrate the route factor on INSEE’s 42 km, so it is not an independent check.',
          fr: 'Chaque chiffre est marqué mesuré, estimé ou cité. Contrôle automatique : aucun flux n’est perdu entre les deux tables. La distance moyenne (41 km) a servi à caler le coefficient de route sur les 42 km de l’INSEE : ce n’est donc pas un contrôle indépendant.',
        },
        stack: [{ en: 'Data quality', fr: 'Qualité des données' }],
      },
    ],
  },
  {
    slug: 'addee',
    categories: ['data-bi', 'marketing', 'product', 'software'],
    title: { en: 'Addee', fr: 'Addee' },
    context: { en: 'School project (EPITECH EIP) · Mar 2026 – ongoing', fr: 'Projet d’école (EPITECH EIP) · mars 2026 – en cours' },
    card: { en: 'A smoking cessation app built by five students: I help coordinate the team and run data analyses for marketing.', fr: 'Une app d’aide à l’arrêt du tabac créée par cinq étudiants : j’aide à coordonner l’équipe et je fais les analyses de données pour le marketing.' },
    brief: {
      context: { en: 'A smoking cessation app built by five students spread across four countries.', fr: 'Une app d’aide à l’arrêt du tabac, créée par cinq étudiants répartis dans quatre pays.' },
      role: { en: 'I help coordinate the team and run data analyses for marketing.', fr: 'J’aide à coordonner l’équipe et je fais les analyses de données pour le marketing.' },
      result: { en: 'I publish the content and adjust it each month based on my reports. The app is in development, not yet released.', fr: 'Je publie les contenus et je les ajuste chaque mois d’après mes bilans. L’app est en développement, pas encore sortie.' },
    },
    hook: {
      en: 'A smoking cessation app built by a 5-person student venture spread across four countries. I help coordinate the team and run data analyses for marketing.',
      fr: 'Une app d’aide à l’arrêt du tabac, créée par une mini-entreprise de 5 étudiants répartis dans quatre pays. J’aide à coordonner l’équipe et je fais les analyses de données pour le marketing.',
    },
    logo: { file: 'logo_addee.png', alt: { en: 'Addee logo', fr: 'Logo d’Addee' } },
    website: { url: site.websites.addee, event: 'visit-addee' },
    gallery: {
      caption: { en: 'App in development, not yet released · dashboard with demo data', fr: 'App en développement, pas encore sortie · dashboard avec des données de démo' },
      items: [
        { file: 'media/addee/addee_app_compteur_journal.webp', kind: 'image', alt: { en: 'Addee app mockup with a demo user: smoke-free counter and journal', fr: 'Écran de l’app Addee avec un utilisateur de démo : compteur sans tabac et journal' }, note: { en: 'Counter & journal', fr: 'Compteur et journal' } },
        { file: 'media/addee/addee_app_plante.webp', kind: 'image', alt: { en: 'Addee app with a demo user: the plant screen', fr: 'App Addee avec un utilisateur de démo : l’écran de la plante' }, note: { en: 'Plant screen', fr: 'Écran de la plante' } },
        { file: 'media/addee/addee_gazette1_couverture.webp', kind: 'image', alt: { en: 'Cover of Addee’s Gazette no. 1, an Instagram carousel', fr: 'Couverture de la Gazette n°1 d’Addee, un carrousel Instagram' }, note: { en: 'Gazette no. 1 · cover', fr: 'Gazette n°1 · couverture' }, ai: 'claude', href: 'https://www.instagram.com/p/DfPlEHDiEVF/' },
        { file: 'media/addee/addee_gazette1_sources.webp', kind: 'image', alt: { en: 'Sources slide of Addee’s Gazette no. 1', fr: 'Slide des sources de la Gazette n°1 d’Addee' }, note: { en: 'Gazette no. 1 · sources', fr: 'Gazette n°1 · sources' }, ai: 'claude', href: 'https://www.instagram.com/p/DfPlEHDiEVF/' },
        { file: 'media/addee/addee_dashboard_demo.webp', kind: 'image', wide: true, alt: { en: 'Addee social media dashboard in Excel, filled with demo data', fr: 'Dashboard réseaux sociaux d’Addee dans Excel, rempli avec des données de démo' }, note: { en: 'Dashboard · demo data', fr: 'Dashboard · données de démo' } },
      ],
    },
    parts: [
      {
        title: { en: 'Team coordination', fr: 'Coordination de l’équipe' },
        period: { en: '2026 – ongoing', fr: '2026 – en cours' },
        hook: {
          en: 'Five students in four countries, one shared plan.',
          fr: 'Cinq étudiants dans quatre pays, un plan commun.',
        },
        summary: {
          en: 'I help coordinate the team, and I built the Lean Canvas and a pitch deck with sourced figures.',
          fr: 'J’aide à coordonner l’équipe, et j’ai construit le Lean Canvas et un pitch deck aux chiffres sourcés.',
        },
        stack: ['Lean Canvas', 'Canva'],
      },
      {
        title: { en: 'App screens', fr: 'Écrans de l’app' },
        period: { en: '2026 – ongoing', fr: '2026 – en cours' },
        hook: {
          en: 'Team project of 5. I worked on the screen mockups and the front-end (React Native, TypeScript): smoke-free counter, journal and plant screen. In development, not yet released.',
          fr: 'Projet d’équipe de 5. J’ai travaillé sur les maquettes des écrans et le front-end (React Native, TypeScript) : compteur sans tabac, journal et écran de la plante. En développement, pas encore sortie.',
        },
        stack: ['React Native', 'TypeScript'],
      },
      {
        title: { en: 'Measurement & data', fr: 'Mesure et data' },
        period: { en: '2026', fr: '2026' },
        hook: {
          en: 'A GDPR-aware way to measure the beta, built around D7 and D30 retention.',
          fr: 'Une façon de mesurer la bêta en respectant le RGPD, construite autour de la rétention à J7 et J30.',
        },
        summary: {
          en: 'I designed the beta measurement framework around D7 and D30 retention, using first-party events and separate consent, because mood and smoking data are sensitive under GDPR.',
          fr: 'J’ai conçu le cadre de mesure de la bêta autour de la rétention à J7 et J30, avec des événements stockés dans notre propre base et un consentement séparé, parce que les données d’humeur et de tabac sont sensibles au sens du RGPD.',
        },
        stack: ['Superhuman Docs', { en: 'GDPR (Art. 9)', fr: 'RGPD (art. 9)' }],
      },
      {
        title: { en: 'Social media dashboard', fr: 'Dashboard réseaux sociaux' },
        period: { en: 'Oct 2026 – ongoing', fr: 'oct. 2026 – en cours' },
        hook: {
          en: 'The KPIs and self-updating Excel dashboard behind Addee’s Instagram and TikTok content.',
          fr: 'Les KPI et le dashboard Excel automatique derrière les contenus Instagram et TikTok d’Addee.',
        },
        summary: {
          en: 'I built a self-updating Excel dashboard to track social media KPIs. I defined a share-based reach rate as the main metric. Monthly reports explain each post’s goal and results, so the next month’s content is based on data. The dashboard follows each network by month and by theme (Progress, Behind the scenes, News, Health, Struggles, Community). My monthly reports changed how we post: they showed that most people left our videos within the first seconds and that our long interview was far too long, so we moved to short reels with the hook right at the start and much shorter interviews, and I added early retention to the dashboard.',
          fr: 'J’ai construit un dashboard Excel qui se met à jour seul pour suivre les KPI des réseaux sociaux. J’ai défini un taux de diffusion basé sur les partages comme indicateur principal. Chaque mois, un bilan explique l’objectif et les résultats de chaque publication, pour que le contenu du mois suivant s’appuie sur les données. Le dashboard suit chaque réseau par mois et par thème (Progress, Behind the scenes, News, Health, Struggles, Community). Mes bilans mensuels ont changé notre façon de publier : ils montraient que la plupart des gens quittaient nos vidéos dès les premières secondes et que notre longue interview était bien trop longue. On est donc passés à des reels courts avec l’accroche dès le début et à des interviews bien plus courtes, et j’ai ajouté le suivi de la rétention au démarrage dans le dashboard.',
        },
        stack: ['Excel', 'CSV', 'Instagram Insights', 'TikTok Analytics'],
      },
      {
        title: { en: 'Security & GDPR code audit', fr: 'Audit sécurité et RGPD du code' },
        period: { en: 'Sep 2026', fr: 'sept. 2026' },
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
    title: { en: 'Bidle', fr: 'Bidle' },
    context: { en: 'Personal project · 2026 – ongoing', fr: 'Projet perso · 2026 – en cours' },
    card: { en: 'A wellness app I’m building solo to help people with digestive issues find meals that suit them.', fr: 'Une app bien-être que je construis seule pour aider les personnes qui ont des troubles digestifs à trouver les repas qui leur conviennent.' },
    brief: {
      context: { en: 'A wellness app to help people with digestive issues find meals that suit them.', fr: 'Une app bien-être pour trouver des repas adaptés à ses troubles digestifs.' },
      role: { en: 'I’m building it solo: product scoping, architecture and GDPR.', fr: 'Je la construis seule : cadrage produit, architecture et RGPD.' },
      result: { en: 'It runs as a development build on my phone. A free private beta is planned for summer 2027.', fr: 'Elle tourne en version de développement sur mon téléphone. Bêta privée gratuite prévue pour l’été 2027.' },
    },
    hook: {
      en: 'A wellness app I’m building solo to help people with digestive issues find meals that suit them, without restrictive diets. The app already runs as a development build on my phone, with account creation and email verification, onboarding, a journal for meals and how you feel, and recipes filtered by diet and allergies, and its backend is tested automatically on every push. A free private beta is planned for summer 2027.',
      fr: 'Une app bien-être que je construis seule pour aider les personnes qui ont des troubles digestifs à trouver les repas qui leur conviennent, sans régime restrictif. L’appli tourne déjà en version de développement sur mon téléphone, avec la création de compte et la vérification par e-mail, l’onboarding, un journal des repas et des ressentis et des recettes filtrées selon le régime et les allergies, et son backend est testé automatiquement à chaque push. Une bêta privée gratuite est prévue pour l’été 2027.',
    },
    ai: 'claude-code',
    logo: { file: 'logo_bidle.png', alt: { en: 'Bidle logo', fr: 'Logo de Bidle' } },
    mascot: 'media/bidle/wizy/wizy-coucou.svg',
    website: { url: site.websites.bidle, event: 'visit-bidle' },
    gallery: {
      caption: { en: 'Design mockups · beta planned for summer 2027', fr: 'Maquettes · bêta prévue pour l’été 2027' },
      items: [
        { file: 'media/bidle/mockup-home.svg', kind: 'image', alt: { en: 'Bidle home screen mockup: how you feel today and today’s meals', fr: 'Maquette de l’accueil de Bidle : comment on se sent aujourd’hui et les repas du jour' } },
        { file: 'media/bidle/mockup-after-meal.svg', kind: 'image', alt: { en: 'Bidle mockup: how you feel after a meal, on a scale and with a few notes', fr: 'Maquette de Bidle : comment on se sent après un repas, sur une échelle et avec quelques notes' } },
        { file: 'media/bidle/how-it-works-fr.mp4', kind: 'video', poster: 'media/bidle/how-it-works-fr.jpg', alt: { en: 'Short video showing how Bidle works (in French)', fr: 'Courte vidéo qui montre comment fonctionne Bidle' }, note: { en: 'How it works · video in French', fr: 'Comment ça marche · vidéo' } },
      ],
    },
    parts: [
      {
        mascot: 'media/bidle/wizy/wizy-je-note.svg',
        title: { en: 'Product scoping', fr: 'Cadrage produit' },
        period: { en: '2026', fr: '2026' },
        hook: {
          en: 'From the problem to the backlog: PRD, epics and user stories.',
          fr: 'Du problème au backlog : PRD, epics et user stories.',
        },
        summary: {
          en: 'I wrote the PRD, then broke it down into epics and user stories to plan the first version and the private beta.',
          fr: 'J’ai rédigé le PRD, puis je l’ai découpé en epics et en user stories pour planifier la première version et la bêta privée.',
        },
        stack: ['GitHub Issues', 'GitHub Projects'],
      },
      {
        mascot: 'media/bidle/wizy/wizy-curieuse.svg',
        title: { en: 'Data model & architecture', fr: 'Modèle de données et architecture' },
        period: { en: '2026', fr: '2026' },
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
        mascot: 'media/bidle/wizy/wizy-contente.svg',
        title: { en: 'Privacy by design', fr: 'RGPD dès la conception' },
        period: { en: '2026', fr: '2026' },
        hook: {
          en: 'Health data, profiling consent and a DPIA, built in from the start.',
          fr: 'Données de santé, consentement au profilage et AIPD, pensés dès le départ.',
        },
        summary: {
          en: 'Because Bidle handles health data, I worked through the GDPR requirements before writing code: special-category data (Art. 9), consent for profiling (Art. 22) and a data protection impact assessment with the CNIL PIA tool.',
          fr: 'Comme Bidle traite des données de santé, j’ai travaillé les exigences du RGPD avant d’écrire du code : données sensibles (art. 9), consentement au profilage (art. 22) et une analyse d’impact (AIPD) avec l’outil PIA de la CNIL.',
        },
        stack: [{ en: 'GDPR (Art. 9, 22)', fr: 'RGPD (art. 9, 22)' }, { en: 'CNIL PIA tool', fr: 'Outil PIA de la CNIL' }],
      },
    ],
  },
  {
    slug: 'revision-tools',
    categories: ['software'],
    title: { en: 'AI-Assisted Learning System', fr: 'Système d’apprentissage assisté par IA' },
    context: { en: 'Personal project · Product owner & designer · 2026–2027', fr: 'Projet personnel · Product owner & designer · 2026–2027' },
    card: { en: 'Short, visual formats to prepare my exams: I defined the need and tested every version, Claude Code wrote the code.', fr: 'Des formats courts et visuels pour préparer mes examens : j’ai défini le besoin et testé chaque version, Claude Code a écrit le code.' },
    brief: {
      context: { en: 'I had many exams to prepare, and I learn best with short, visual formats.', fr: 'J’avais beaucoup d’examens à préparer, et j’apprends mieux avec des formats courts et visuels.' },
      role: { en: 'I defined the need, set the priorities and tested every version. Claude Code wrote the code, Claude generated the content.', fr: 'J’ai défini le besoin, fixé les priorités et testé chaque version. Claude Code a écrit le code, Claude a généré le contenu.' },
      result: { en: 'A mobile feed, 48 videos, quizzes and daily training.', fr: 'Un fil mobile, 48 vidéos, des quiz et un entraînement quotidien.' },
    },
    hookLead: { en: 'The problem.', fr: 'Le problème.' },
    hook: {
      en: 'I had many exams to prepare during my exchange year, and I learn best with short, visual formats. So I looked at what actually keeps me focused and built around it, so revising could work and even be a little enjoyable.',
      fr: 'J’avais beaucoup d’examens à préparer pendant mon année d’échange, et j’apprends mieux avec des formats courts et visuels. J’ai donc observé ce qui me garde vraiment concentrée et j’ai construit autour, pour que réviser marche et soit même un peu agréable.',
    },
    role: {
      lead: { en: 'My role.', fr: 'Mon rôle.' },
      text: {
        en: 'I defined the need from how I learn, set the priorities, tested every version on my own revision and gave feedback. Claude Code (Anthropic) wrote the code, and Claude generated the content from my courses.',
        fr: 'J’ai défini le besoin à partir de ma façon d’apprendre, fixé les priorités, testé chaque version sur mes propres révisions et fait mes retours. Claude Code (Anthropic) a écrit le code, et Claude a généré le contenu à partir de mes cours.',
      },
    },
    stack: ['HTML/CSS/JavaScript', 'Canvas', 'three.js', 'Python', 'Kokoro (TTS)', 'ffmpeg'],
    more: {
      title: { en: 'Design decisions', fr: 'Mes choix de conception' },
      items: [
        { en: 'Short and visual first: a few minutes per episode, characters, a bit of humour', fr: 'D’abord court et visuel : quelques minutes par épisode, des personnages, un peu d’humour' },
        { en: 'Variety on purpose: the visual style keeps changing, so attention doesn’t drop', fr: 'De la variété exprès : le style visuel change souvent, pour que l’attention ne retombe pas' },
        { en: 'No learning by position: options are shuffled and wrong answers look realistic', fr: 'Pas de réponses apprises par leur place : les options sont mélangées et les mauvaises réponses sont crédibles' },
        { en: 'Technical words are explained from zero, with a 177-word glossary', fr: 'Les mots techniques sont expliqués depuis zéro, avec un glossaire de 177 mots' },
        { en: 'Each course was turned into a list of key points, and the videos were checked against it several times', fr: 'Chaque cours a été transformé en liste de points clés, et les vidéos ont été comparées à cette liste plusieurs fois' },
      ],
      lead: { en: 'What I learned.', fr: 'Ce que j’ai appris.' },
      text: {
        en: 'How to turn a real user need into clear requirements for an AI, test its output critically, and improve a product in short iterations.',
        fr: 'Transformer un vrai besoin utilisateur en consignes claires pour une IA, tester son travail avec un œil critique et améliorer un produit par petites itérations.',
      },
    },
    ai: 'claude-code',
    diagram: {
      kind: 'flow',
      steps: [
        { label: { en: 'Course material', fr: 'Supports de cours' } },
        { label: { en: 'Three formats', fr: 'Trois formats' }, items: [{ en: 'Feed', fr: 'Fil' }, { en: 'Videos', fr: 'Vidéos' }, { en: 'Daily training', fr: 'Entraînement quotidien' }] },
        { label: { en: 'Tested on my own revision', fr: 'Testé sur mes révisions' }, mark: 'pen' },
      ],
      caption: {
        en: 'One course, three ways to review it: short episodes to scroll, videos to watch and daily questions that come back at the right time.',
        fr: 'Un cours, trois façons de le réviser : des épisodes courts à faire défiler, des vidéos à regarder et des questions qui reviennent au bon moment.',
      },
    },
    gallery: {
      caption: { en: 'Demo content: neutral topic, interface translated for this page.', fr: 'Contenu de démo : sujet neutre, interface traduite pour cette page.' },
      items: [
        { file: 'media/revision-tools/revision-teaser.mp4', kind: 'video', poster: 'media/revision-tools/revision-teaser-cover.webp', wide: true, alt: { en: '25-second overview of the learning system, from a course topic to the feed, a quiz and daily training.', fr: 'Aperçu de 25 secondes du système d’apprentissage, d’un sujet de cours au fil, à un quiz et à l’entraînement quotidien.' } },
        { file: 'media/revision-tools/revision-feed.webp', kind: 'image', alt: { en: 'Phone screen of a swipeable study feed where a cartoon fox and owl explain what a database index is.', fr: 'Écran de téléphone d’un fil de révision à faire défiler, où un renard et un hibou de dessin animé expliquent ce qu’est un index de base de données.' } },
        { file: 'media/revision-tools/revision-quiz.webp', kind: 'image', alt: { en: 'Quiz question about database indexes, with the correct answer in green and an explanation under every option.', fr: 'Question de quiz sur les index de base de données, avec la bonne réponse en vert et une explication sous chaque option.' } },
        { file: 'media/revision-tools/revision-boss.webp', kind: 'image', alt: { en: 'Pixel-art boss fight where a fox battles a red kraken by answering database questions.', fr: 'Combat de boss en pixel art où un renard affronte un kraken rouge en répondant à des questions sur les bases de données.' } },
        { file: 'media/revision-tools/revision-daily.webp', kind: 'image', alt: { en: 'Daily training screen asking the player to put the steps of opening a web page in the right order.', fr: 'Écran d’entraînement quotidien qui demande de remettre dans l’ordre les étapes de l’ouverture d’une page web.' } },
      ],
    },
    partsTitle: { en: 'What I built, with AI.', fr: 'Ce que j’ai construit, avec l’IA.' },
    parts: [
      {
        title: { en: 'Feed & games', fr: 'Fil et jeux' },
        period: { en: '2026–2027', fr: '2026–2027' },
        hook: {
          en: 'A swipeable mobile feed, TikTok style, for two subjects: 168 short animated episodes, 12 boss fights and 7 mini-games.',
          fr: 'Un fil mobile à faire défiler, façon TikTok, pour deux matières : 168 courts épisodes animés, 12 « boss fights » et 7 mini-jeux.',
        },
        stack: ['HTML/CSS/JavaScript', 'Canvas'],
      },
      {
        title: { en: 'Videos', fr: 'Vidéos' },
        period: { en: '2026–2027', fr: '2026–2027' },
        hook: {
          en: '48 animated videos of 4 to 11 minutes, with two recurring characters, covering four exams.',
          fr: '48 vidéos animées de 4 à 11 minutes, avec deux personnages récurrents, pour quatre examens.',
        },
        stack: ['Python', 'Kokoro (TTS)', 'ffmpeg'],
      },
      {
        title: { en: 'Quizzes', fr: 'Quiz' },
        period: { en: '2026–2027', fr: '2026–2027' },
        hook: {
          en: 'Quizzes for seven subjects.',
          fr: 'Des quiz pour sept matières.',
        },
        stack: ['HTML/CSS/JavaScript'],
      },
      {
        title: { en: 'Daily training', fr: 'Entraînement quotidien' },
        period: { en: '2026–2027', fr: '2026–2027' },
        hook: {
          en: 'A daily training mode with spaced repetition: questions come back after 1, 2, 4 and 7 days, and a mistake comes back the next day.',
          fr: 'Un entraînement quotidien avec répétition espacée : les questions reviennent après 1, 2, 4 et 7 jours, et une erreur revient le lendemain.',
        },
        stack: ['HTML/CSS/JavaScript'],
      },
    ],
  },
  {
    slug: 'zalando-materiality',
    categories: ['business'],
    title: { en: 'Double Materiality Analysis: Zalando', fr: 'Analyse de double matérialité : Zalando' },
    context: { en: 'HoGent · Team of four · Nov – Dec 2026', fr: 'HoGent · Équipe de quatre · nov. – déc. 2026' },
    card: { en: 'A double materiality assessment by a team of four: I represented employees and value-chain workers and presented the results.', fr: 'Une analyse de double matérialité faite à quatre : j’ai représenté les salariés et les travailleurs de la chaîne de valeur, et présenté les résultats.' },
    brief: {
      context: { en: 'A double materiality assessment of Zalando (CSRD logic), in an international team of four.', fr: 'Une analyse de double matérialité de Zalando (logique CSRD), dans une équipe internationale de quatre.' },
      role: { en: 'I represented employees and value-chain workers, scored their topics and presented the results.', fr: 'J’ai représenté les salariés et les travailleurs de la chaîne de valeur, noté leurs sujets et présenté les résultats.' },
      result: { en: '16 of 22 topics are material, 8 of them on both sides.', fr: '16 sujets sur 22 sont matériels, dont 8 des deux côtés.' },
    },
    hook: {
      en: 'In an international team of four, I worked on a double materiality assessment of Zalando following CSRD logic. It taught me how ESG reporting turns stakeholder views into structured, comparable data. I represented employees and value-chain workers, scored their topics and presented the team’s results.',
      fr: 'Dans une équipe internationale de quatre, j’ai travaillé sur une analyse de double matérialité de Zalando selon la logique de la CSRD. J’y ai appris comment le reporting ESG transforme l’avis des parties prenantes en données structurées et comparables. J’ai représenté les salariés et les travailleurs de la chaîne de valeur, noté leurs sujets et présenté les résultats de l’équipe.',
    },
    disclaimer: {
      en: 'Student project based on public sources. Not affiliated with Zalando.',
      fr: 'Projet étudiant basé sur des sources publiques. Sans lien avec Zalando.',
    },
    diagram: {
      kind: 'scatter',
      x: { en: 'Financial materiality (magnitude × likelihood)', fr: 'Matérialité financière (ampleur × probabilité)' },
      y: { en: 'Impact materiality (severity × likelihood)', fr: 'Matérialité d’impact (gravité × probabilité)' },
      max: 25,
      threshold: 20,
      points: [
        { n: 1, fm: 25, im: 25, name: { en: 'GHG emissions and energy use', fr: 'Émissions de GES et énergie' } },
        { n: 7, fm: 25, im: 25, name: { en: 'Circular economy, returns and textile waste', fr: 'Économie circulaire, retours et déchets textiles' } },
        { n: 14, fm: 20, im: 25, name: { en: 'Living wages and purchasing practices', fr: 'Salaires décents et pratiques d’achat' } },
        { n: 3, fm: 20, im: 20, name: { en: 'Last-mile delivery: air quality and driver conditions', fr: 'Livraison du dernier kilomètre : qualité de l’air et conditions des livreurs' } },
        { n: 8, fm: 20, im: 20, name: { en: 'Overconsumption, fast fashion and impulse debt', fr: 'Surconsommation, fast fashion et dette d’achats impulsifs' } },
        { n: 9, fm: 20, im: 20, name: { en: 'Workplace health, safety, workload and mental health', fr: 'Santé et sécurité au travail, charge de travail et santé mentale' } },
        { n: 18, fm: 20, im: 20, name: { en: 'Data privacy, cybersecurity and accountable AI', fr: 'Données personnelles, cybersécurité et IA responsable' } },
        { n: 21, fm: 20, im: 20, name: { en: 'Accessible and inclusive shopping (+)', fr: 'Shopping accessible et inclusif (+)' } },
        { n: 5, fm: 16, im: 25, name: { en: 'Water use and pollution in textile production', fr: 'Consommation d’eau et pollution dans la production textile' } },
        { n: 4, fm: 15, im: 20, name: { en: 'Chemicals, microplastics and pollution', fr: 'Produits chimiques, microplastiques et pollution' } },
        { n: 6, fm: 12, im: 20, name: { en: 'Biodiversity, land use and animal welfare', fr: 'Biodiversité, usage des sols et bien-être animal' } },
        { n: 11, fm: 25, im: 16, name: { en: 'Automation, AI at work and reskilling (+/−)', fr: 'Automatisation, IA au travail et reconversion (+/−)' } },
        { n: 10, fm: 20, im: 16, name: { en: 'Temporary and agency work and job security', fr: 'Travail temporaire, intérim et sécurité de l’emploi' } },
        { n: 16, fm: 20, im: 16, name: { en: 'Supply-chain transparency and EU due diligence', fr: 'Transparence de la chaîne d’approvisionnement et devoir de vigilance européen' } },
        { n: 17, fm: 20, im: 16, name: { en: 'Greenwashing and consumer protection', fr: 'Greenwashing et protection des consommateurs' } },
        { n: 19, fm: 20, im: 16, name: { en: 'Fairness towards partner brands and local economic contribution (+)', fr: 'Équité envers les marques partenaires et contribution à l’économie locale (+)' } },
        { n: 2, fm: 15, im: 16, name: { en: 'Physical climate risks and heat stress', fr: 'Risques climatiques physiques et stress thermique' } },
        { n: 12, fm: 16, im: 12, name: { en: 'Diversity, inclusion and pay equity', fr: 'Diversité, inclusion et égalité salariale' } },
        { n: 13, fm: 12, im: 16, name: { en: 'Worker representation and grievance mechanisms', fr: 'Représentation des salariés et mécanismes de réclamation' } },
        { n: 15, fm: 15, im: 15, name: { en: 'Forced and child labour and factory safety', fr: 'Travail forcé, travail des enfants et sécurité des usines' } },
        { n: 20, fm: 16, im: 15, name: { en: 'Product safety and seller screening', fr: 'Sécurité des produits et contrôle des vendeurs' } },
        { n: 22, fm: 10, im: 6, name: { en: 'Business integrity and board accountability', fr: 'Intégrité des affaires et responsabilité du conseil d’administration' } },
      ],
      summary: {
        en: '16 of 22 topics are material, 8 of them on both sides. A score of 20 or more on either axis makes a topic material.',
        fr: '16 sujets sur 22 sont matériels, dont 8 des deux côtés. Un score de 20 ou plus sur l’un des axes rend un sujet matériel.',
      },
      note: {
        en: 'Topics with the same score are placed side by side. (+) positive impact, (+/−) positive and negative.',
        fr: 'Les sujets qui ont le même score sont placés côte à côte. (+) impact positif, (+/−) positif et négatif.',
      },
      caption: {
        en: 'Scores are our own student assessment, based on public sources. Not affiliated with Zalando.',
        fr: 'Les scores sont notre propre évaluation d’étudiants, basée sur des sources publiques. Sans lien avec Zalando.',
      },
    },
    parts: [],
  },
];
