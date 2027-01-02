// Questions chat: ready-made answers, picked with a button or found by keyword.
// No AI and no server: every answer is written here.
import type { L } from '../i18n/ui';

export interface AskLink {
  label: L;
  href: string; // '#section', a page file (cv) or an external URL
  kind?: 'cv' | 'external' | 'mail';
}

export interface AskItem {
  id: string;
  question: L;
  // Words that lead a typed question to this answer: lower case, no accents.
  keywords: { en: string[]; fr: string[] };
  answer: L;
  links: AskLink[];
  next: string[]; // ids of the questions offered under the answer
}

export const ask = {
  open: { en: 'Any questions?', fr: 'Une question ?' } as L,
  close: { en: 'Close', fr: 'Fermer' } as L,
  name: 'Maëlle',
  badge: { en: 'Quick answers · written by me', fr: 'Réponses rapides · écrites par moi' } as L,
  greeting: {
    en: 'Hi, I’m Maëlle. Pick a question and I’ll answer right away.',
    fr: 'Bonjour, je suis Maëlle. Choisissez une question, je réponds tout de suite.',
  } as L,
  placeholder: { en: 'Ask me something…', fr: 'Posez votre question…' } as L,
  send: { en: 'Send', fr: 'Envoyer' } as L,
  restart: { en: 'Start over', fr: 'Recommencer' } as L,
  // Shown when a typed question has no known keyword.
  fallback: {
    answer: {
      en: 'I don’t have a ready-made answer to that one. Ask me directly at maelle.mohr@epitech.eu, or pick a question below.',
      fr: 'Je n’ai pas de réponse toute prête à ça. Écrivez-moi directement à maelle.mohr@epitech.eu, ou choisissez une question ci-dessous.',
    },
    next: ['looking', 'first-project', 'contact'],
  },
  items: [
    {
      id: 'looking',
      question: { en: 'What are you looking for?', fr: 'Vous cherchez quoi ?' },
      keywords: {
        en: ['looking', 'internship', 'intern', 'job', 'position', 'role', 'offer', 'hiring', 'part-time', 'available', 'availability', 'when', 'start', 'dates'],
        fr: ['cherche', 'stage', 'stagiaire', 'poste', 'offre', 'recrute', 'temps partiel', 'disponible', 'disponibilite', 'quand', 'debut', 'dates'],
      },
      answer: {
        en: 'A part-time IT internship: data, BI, business analysis, IT project management or development, ideally in Luxembourg. 3 days a week (Mon\u2060–\u2060Wed), September 2027 – February 2028, then a 6-month internship from March 2028.',
        fr: 'Un stage IT à temps partiel : data, BI, business analysis, gestion de projet IT ou développement, idéalement au Luxembourg. 3 jours par semaine (lundi\u2060–\u2060mercredi), de septembre 2027 à février 2028, puis un stage de 6 mois dès mars 2028.',
      },
      links: [
        { label: { en: 'Contact', fr: 'Contact' }, href: '#contact' },
      ],
      next: ['first-project', 'data'],
    },
    {
      id: 'first-project',
      question: { en: 'Which project should I look at first?', fr: 'Quel projet regarder en premier ?' },
      keywords: {
        en: ['project', 'best', 'first', 'portfolio', 'show', 'example', 'work'],
        fr: ['projet', 'meilleur', 'premier', 'montrer', 'exemple', 'travail', 'realisation'],
      },
      answer: {
        en: 'It depends on the role: for data, the dashboard from my last internship; for product work, RISE, a booking platform built with a team of six for a real client.',
        fr: 'Ça dépend du poste : pour la data, le dashboard de mon dernier stage ; pour le côté produit, RISE, une plateforme de réservation construite à six pour un vrai client.',
      },
      links: [
        { label: { en: 'The dashboard', fr: 'Le dashboard' }, href: '#it-ops-dashboard' },
        { label: { en: 'RISE', fr: 'RISE' }, href: '#rise' },
      ],
      next: ['rise', 'data'],
    },
    {
      id: 'rise',
      question: { en: 'Tell me more about RISE', fr: 'Parlez-moi de RISE' },
      keywords: {
        en: ['rise', 'booking', 'guesthouse', 'team', 'scrum', 'sprint', 'blazor', 'c#', '.net', 'dotnet', 'tests'],
        fr: ['rise', 'reservation', 'equipe', 'scrum', 'sprint', 'blazor', 'c#', '.net', 'dotnet', 'tests'],
      },
      answer: {
        en: 'A booking platform and admin back-office for a guesthouse, released to production at HoGent by a team of six developers. I worked mainly on the product side: design choices, the needs of the client and their guests, business rules and GDPR. I also led one sprint and its review.',
        fr: 'Une plateforme de réservation et son back-office pour une maison d’hôtes, mise en production à HoGent par une équipe de six développeurs. J’ai surtout travaillé côté produit : choix de design, besoins du client et de ses voyageurs, règles métier et RGPD. J’ai aussi mené un sprint et sa review.',
      },
      links: [
        { label: { en: 'RISE', fr: 'RISE' }, href: '#rise' },
      ],
      next: ['data', 'ai'],
    },
    {
      id: 'data',
      question: { en: 'What have you done in data?', fr: 'Qu’avez-vous fait en data ?' },
      keywords: {
        en: ['data', 'bi', 'power bi', 'powerbi', 'dashboard', 'fabric', 'dax', 'sql', 'python', 'etl', 'kpi', 'analytics', 'model'],
        fr: ['data', 'donnees', 'bi', 'power bi', 'powerbi', 'dashboard', 'tableau de bord', 'fabric', 'dax', 'sql', 'python', 'etl', 'kpi', 'indicateur', 'modele'],
      },
      answer: {
        en: 'My last internship: I joined the Data & AI team during the migration to Microsoft Fabric and followed the whole set-up with external consultants. I built the semantic model, some parts from scratch and others rebuilt from existing ones, and wrote the DAX measures. I explored the source tables myself to find the data behind each KPI. I delivered a Power BI dashboard to the service delivery manager, and built other Power BI reports for colleagues who asked. Before that: data imports and automated reports in Python, and SQL and Python ETL.',
        fr: 'Mon dernier stage : j’ai rejoint l’équipe Data & IA pendant la migration vers Microsoft Fabric et j’ai suivi toute la mise en place avec les consultants externes. J’ai construit le modèle sémantique, certaines parties de zéro et d’autres refaites à partir de l’existant, et écrit les mesures DAX. J’ai exploré moi-même les tables sources pour retrouver les données de chaque KPI. J’ai livré un dashboard Power BI au service delivery manager, et fait d’autres rapports Power BI pour des collègues qui en avaient besoin. Avant ça : des imports de données et rapports automatisés en Python, et du SQL et de l’ETL en Python.',
      },
      links: [
        { label: { en: 'The dashboard', fr: 'Le dashboard' }, href: '#it-ops-dashboard' },
        { label: { en: 'Experience', fr: 'Parcours' }, href: '#experience' },
      ],
      next: ['first-project', 'skills'],
    },
    {
      id: 'skills',
      question: { en: 'Which tools do you use?', fr: 'Quels outils utilisez-vous ?' },
      keywords: {
        en: ['skills', 'tools', 'stack', 'technologies', 'tech', 'languages', 'programming', 'know'],
        fr: ['competences', 'outils', 'stack', 'technologies', 'techno', 'langages', 'programmation', 'savez'],
      },
      answer: {
        en: 'It depends on the project, so I show the tools on each one. Most often: Power BI, DAX, Microsoft Fabric, SQL and Python for data, and C# / .NET or React Native for the apps I worked on.',
        fr: 'Ça dépend du projet, donc je montre les outils sur chacun. Le plus souvent : Power BI, DAX, Microsoft Fabric, SQL et Python pour la data, et C# / .NET ou React Native pour les applis sur lesquelles j’ai travaillé.',
      },
      links: [
        { label: { en: 'Projects', fr: 'Projets' }, href: '#projects' },
      ],
      next: ['data', 'languages'],
    },
    {
      id: 'where',
      question: { en: 'Where are you now?', fr: 'Où êtes-vous en ce moment ?' },
      keywords: {
        en: ['where', 'now', 'currently', 'study', 'studies', 'school', 'epitech', 'hogent', 'ghent', 'belgium', 'exchange'],
        fr: ['ou', 'maintenant', 'actuellement', 'etudes', 'ecole', 'epitech', 'hogent', 'gand', 'belgique', 'echange'],
      },
      answer: {
        en: 'On an exchange year at HoGent in Ghent, Belgium (2026–2027), learning how IT and business fit together, from process mapping to IT service management.',
        fr: 'En année d’échange à HoGent, à Gand (Belgique), en 2026–2027. J’apprends comment l’IT et le business s’articulent, de la modélisation des processus à la gestion des services IT.',
      },
      links: [
        { label: { en: 'Experience', fr: 'Parcours' }, href: '#experience' },
      ],
      next: ['looking', 'languages'],
    },
    {
      id: 'languages',
      question: { en: 'Which languages do you speak?', fr: 'Quelles langues parlez-vous ?' },
      keywords: {
        en: ['language', 'languages', 'speak', 'english', 'french', 'german', 'luxembourgish'],
        fr: ['langue', 'langues', 'parlez', 'anglais', 'francais', 'allemand', 'luxembourgeois'],
      },
      answer: {
        en: 'French (native) and English (professional level). My studies at HoGent are in English.',
        fr: 'Français (langue maternelle) et anglais (niveau professionnel). Mes cours à HoGent sont en anglais.',
      },
      links: [],
      next: ['looking', 'contact'],
    },
    {
      id: 'ai',
      question: { en: 'Do you use AI?', fr: 'Utilisez-vous l’IA ?' },
      keywords: {
        en: ['ai', 'artificial intelligence', 'claude', 'chatgpt', 'llm', 'generated', 'assistant'],
        fr: ['ia', 'intelligence artificielle', 'claude', 'chatgpt', 'llm', 'genere', 'assistant'],
      },
      answer: {
        en: 'Yes, and I say where: projects marked “AI-assisted” name the tool, Claude or Claude Code (Anthropic). Each project says who did what, between Claude and me.',
        fr: 'Oui, et je le dis : les projets marqués « Assisté par IA » précisent l’outil, Claude ou Claude Code (Anthropic). Chaque projet précise qui a fait quoi, entre Claude et moi.',
      },
      links: [
        { label: { en: 'How I work with AI', fr: 'Ma façon de travailler avec l’IA' }, href: '#how-i-work-with-ai' },
      ],
      next: ['first-project', 'contact'],
    },
    {
      id: 'contact',
      question: { en: 'How can I reach you?', fr: 'Comment vous contacter ?' },
      keywords: {
        en: ['contact', 'reach', 'email', 'mail', 'linkedin', 'cv', 'resume', 'call', 'meet', 'interview'],
        fr: ['contact', 'contacter', 'joindre', 'email', 'mail', 'linkedin', 'cv', 'appel', 'rencontrer', 'entretien'],
      },
      answer: {
        en: 'By email at maelle.mohr@epitech.eu, or on LinkedIn. My CV is in English.',
        fr: 'Par e-mail à maelle.mohr@epitech.eu, ou sur LinkedIn. Mon CV est en anglais.',
      },
      links: [
        { label: { en: 'Email', fr: 'E-mail' }, href: 'mailto:maelle.mohr@epitech.eu', kind: 'mail' },
        { label: { en: 'LinkedIn', fr: 'LinkedIn' }, href: 'https://www.linkedin.com/in/maëlle-mohr-8aa1442a3/', kind: 'external' },
        { label: { en: 'Download CV', fr: 'CV (en anglais)' }, href: 'Maelle_Resume.pdf', kind: 'cv' },
      ],
      next: ['looking'],
    },
  ] as AskItem[],
};
