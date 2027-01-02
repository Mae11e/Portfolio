// Content for the "Experience" section (timeline + education), in English and French.
// Texts come from the CV. Keep internship descriptions at the level of
// methods and tools: no client names, KPIs, figures or financial data.
//
// `start` (YYYY-MM) orders the horizontal timeline, oldest on the left.

import type { L } from '../i18n/ui';

export interface ExperienceItem {
  start: string;
  period: L;
  role: L;
  organisation: string;
  hook: L; // one line shown by default
  summary: L; // full CV text, shown under "Read more"
  parts: ExperiencePart[]; // one sub-block per area of the work
}

export interface ExperiencePart {
  title: L;
  period: L;
  stack: string[];
}

export interface EducationItem {
  start: string;
  period: L;
  school: L;
  programme: L;
  // Optional short line and topics shown on the card
  text?: L;
  topics?: L[];
  // true = shown as a bar under the whole timeline (long programme)
  spansTimeline?: boolean;
}

export const confidentialityNote: L = {
  en: 'Internship work is confidential: descriptions stay at the level of methods and tools, with no client names, figures or internal data.',
  fr: 'Le travail en stage est confidentiel : les descriptions restent au niveau des méthodes et des outils, sans nom de client, chiffre ni donnée interne.',
};

export const experience: ExperienceItem[] = [
  {
    start: '2026-04',
    period: { en: 'Apr – Jul 2026', fr: 'avr. – juil. 2026' },
    role: { en: 'Data Engineer Intern', fr: 'Stagiaire Data Engineer' },
    organisation: 'BCE (Broadcasting Center Europe) · Luxembourg',
    hook: {
      en: 'Enterprise reporting and analytics with Microsoft Fabric, Power BI and Azure: KPIs, data modelling and dashboards.',
      fr: 'Reporting et analytics d’entreprise avec Microsoft Fabric, Power BI et Azure : KPI, modélisation de données et dashboards.',
    },
    summary: {
      en: 'I joined the Data & AI team during the migration to Microsoft Fabric and followed the whole set-up with external consultants. I built the semantic model, some parts from scratch and others rebuilt from existing ones, and wrote the DAX measures. I explored the source tables myself to find the data behind each KPI. I delivered a Power BI dashboard to the service delivery manager, and built other Power BI reports for colleagues who asked.',
      fr: 'J’ai rejoint l’équipe Data & IA pendant la migration vers Microsoft Fabric et j’ai suivi toute la mise en place avec les consultants externes. J’ai construit le modèle sémantique, certaines parties de zéro et d’autres refaites à partir de l’existant, et écrit les mesures DAX. J’ai exploré moi-même les tables sources pour retrouver les données de chaque KPI. J’ai livré un dashboard Power BI au service delivery manager, et fait d’autres rapports Power BI pour des collègues qui en avaient besoin.',
    },
    parts: [
      { title: { en: 'KPIs & data modelling', fr: 'KPI et modélisation' }, period: { en: 'Apr – Jul 2026', fr: 'avr. – juil. 2026' }, stack: ['Microsoft Fabric', 'Power BI', 'DAX'] },
      { title: { en: 'Source integration & migration', fr: 'Intégration des sources et migration' }, period: { en: 'Apr – Jul 2026', fr: 'avr. – juil. 2026' }, stack: ['Microsoft Fabric', 'Azure'] },
      { title: { en: 'Documentation', fr: 'Documentation' }, period: { en: 'Apr – Jul 2026', fr: 'avr. – juil. 2026' }, stack: ['Confluence', 'draw.io'] },
    ],
  },
  {
    start: '2025-07',
    period: { en: 'Jul – Aug 2025', fr: 'juil. – août 2025' },
    role: { en: 'Data & AI Intern', fr: 'Stagiaire Data & IA' },
    organisation: 'BCE · Luxembourg',
    hook: {
      en: 'Python plugins for NetBox, data imports and automated recurring reports.',
      fr: 'Plugins Python pour NetBox, imports de données et automatisation de rapports récurrents.',
    },
    summary: {
      en: 'I created Python plugins for NetBox. I worked on CSV and Excel data imports and supported data analysis and visualisation. I helped automate recurring tasks, such as monthly scans and the generation of detailed reports.',
      fr: 'J’ai créé des plugins Python pour NetBox. J’ai travaillé sur des imports de données CSV et Excel, et participé à l’analyse et à la visualisation des données. J’ai aidé à automatiser des tâches récurrentes, comme des scans mensuels et la génération de rapports détaillés.',
    },
    parts: [
      { title: { en: 'NetBox plugins', fr: 'Plugins NetBox' }, period: { en: 'Jul – Aug 2025', fr: 'juil. – août 2025' }, stack: ['Python', 'NetBox (Django)'] },
      { title: { en: 'Data imports', fr: 'Imports de données' }, period: { en: 'Jul – Aug 2025', fr: 'juil. – août 2025' }, stack: ['CSV / Excel'] },
      { title: { en: 'Automated reports', fr: 'Rapports automatisés' }, period: { en: 'Jul – Aug 2025', fr: 'juil. – août 2025' }, stack: ['Python'] },
    ],
  },
  {
    start: '2024-07',
    period: { en: 'Jul – Dec 2024', fr: 'juil. – déc. 2024' },
    role: { en: 'IT Service Management Intern', fr: 'Stagiaire IT Service Management' },
    organisation: 'BCE · Luxembourg',
    hook: {
      en: 'SQL, Python ETL and automated monthly reports.',
      fr: 'SQL, ETL en Python et automatisation de rapports mensuels.',
    },
    summary: {
      en: 'I built Python and SQL pipelines (PostgreSQL, SQL Server, pandas) that fed billing reports on the internal IT portal, replaced a shared Excel tracker with an editable database page, and automated monthly reports with Apache Airflow.',
      fr: 'J’ai construit des pipelines Python et SQL (PostgreSQL, SQL Server, pandas) qui alimentaient des rapports de facturation sur le portail IT interne, remplacé un fichier Excel partagé par une page de base de données modifiable, et automatisé des rapports mensuels avec Apache Airflow.',
    },
    parts: [
      { title: { en: 'Databases & ETL', fr: 'Bases de données et ETL' }, period: { en: 'Jul – Dec 2024', fr: 'juil. – déc. 2024' }, stack: ['SQL', 'Python (ETL)'] },
      { title: { en: 'Billing report pipelines', fr: 'Pipelines de rapports de facturation' }, period: { en: 'Jul – Dec 2024', fr: 'juil. – déc. 2024' }, stack: ['Python', 'SQL', 'Airflow'] },
    ],
  },
];

export const education: EducationItem[] = [
  {
    start: '2026-09',
    period: { en: 'Sep 2026 – Jun 2027', fr: 'sept. 2026 – juin 2027' },
    school: { en: 'HoGent · Ghent, Belgium', fr: 'HoGent · Gand, Belgique' },
    programme: { en: 'Applied Information Technology (Exchange Year)', fr: 'Applied Information Technology (année d’échange)' },
    text: {
      en: 'Learning how IT and business fit together, from process mapping to IT service management.',
      fr: 'J’apprends comment l’IT et le business s’articulent, de la modélisation des processus à la gestion des services IT.',
    },
    topics: [
      { en: 'BPMN', fr: 'BPMN' },
      { en: 'IT-business alignment', fr: 'Alignement IT-business' },
      { en: 'ITIL', fr: 'ITIL' },
      { en: 'ERP', fr: 'ERP' },
      { en: 'Scrum', fr: 'Scrum' },
      { en: 'C# / .NET', fr: 'C# / .NET' },
    ],
  },
  {
    start: '2023-10',
    period: { en: 'Oct 2023 – Jul 2028', fr: 'oct. 2023 – juil. 2028' },
    school: { en: 'EPITECH · Nancy', fr: 'EPITECH · Nancy' },
    programme: { en: 'Programme Grande École', fr: 'Programme Grande École' },
    spansTimeline: true,
  },
];

// Last card of the timeline: what comes next.
export const nextStep = {
  start: '2027-09',
  period: { en: 'Sep 2027 – Feb 2028', fr: 'sept. 2027 – févr. 2028' } as L,
  title: { en: 'Part-time IT internship', fr: 'Stage IT à temps partiel' } as L,
  text: {
    en: 'Looking for a part-time IT internship: data, BI, business analysis, IT project management or development, ideally in Luxembourg. 3 days a week (Mon\u2060–\u2060Wed), September 2027 – February 2028, then a 6-month internship from March 2028.',
    fr: 'Je cherche un stage IT à temps partiel : data, BI, business analysis, gestion de projet IT ou développement, idéalement au Luxembourg. 3 jours par semaine (lundi\u2060–\u2060mercredi), de septembre 2027 à février 2028, puis un stage de 6 mois dès mars 2028.',
  } as L,
};
