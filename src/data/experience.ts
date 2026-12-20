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
    organisation: 'BCE · Luxembourg',
    hook: {
      en: 'Enterprise reporting and analytics with Microsoft Fabric, Power BI and Azure: KPIs, data modelling and dashboards.',
      fr: 'Reporting et analytics d’entreprise avec Microsoft Fabric, Power BI et Azure : KPI, modélisation de données et dashboards.',
    },
    summary: {
      en: 'As a Data Engineer Intern, I contributed to the design and implementation of enterprise reporting and analytics solutions using Microsoft Fabric, Power BI, and Azure. Working across data engineering, analytics, and governance activities, I participated in KPI definition, data modelling, source integration, dashboard development, report migration, technical documentation, and data readiness assessment, mapping business KPIs to their source systems to identify data gaps ahead of integration. I also helped improve operational reporting by building analytical dashboards, supporting stakeholders in transforming business requirements into reliable and actionable data products.',
      fr: 'En tant que stagiaire Data Engineer, j’ai participé à la conception et à la mise en place de solutions de reporting et d’analytics d’entreprise avec Microsoft Fabric, Power BI et Azure. Entre data engineering, analyse et gouvernance des données, j’ai contribué à la définition des KPI, à la modélisation des données, à l’intégration des sources, au développement de dashboards, à la migration de rapports, à la documentation technique et à l’évaluation de la maturité des données, en rattachant les KPI métier à leurs systèmes sources pour repérer les manques avant l’intégration. J’ai aussi aidé à améliorer le reporting opérationnel en construisant des dashboards d’analyse, et accompagné les équipes métier pour transformer leurs besoins en produits data fiables et utiles.',
    },
    parts: [
      { title: { en: 'KPIs & data modelling', fr: 'KPI et modélisation' }, period: { en: 'Apr – Jul 2026', fr: 'avr. – juil. 2026' }, stack: ['Microsoft Fabric', 'Power BI', 'DAX'] },
      { title: { en: 'Source integration & migration', fr: 'Intégration des sources et migration' }, period: { en: 'Apr – Jul 2026', fr: 'avr. – juil. 2026' }, stack: ['Microsoft Fabric', 'Azure', 'GitHub Actions'] },
      { title: { en: 'Data readiness & documentation', fr: 'Maturité des données et documentation' }, period: { en: 'Apr – Jul 2026', fr: 'avr. – juil. 2026' }, stack: ['Excel'] },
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
      en: 'As a Data & AI Intern, I contributed to the development of data-driven solutions by creating Python plugins for NetBox and supporting data analysis and visualization activities. I worked with CSV and Excel data imports to facilitate data integration and helped automate recurring operational tasks, including monthly scanning processes and the generation of detailed reports, improving efficiency and data visibility.',
      fr: 'En tant que stagiaire Data & IA, j’ai contribué à des solutions basées sur les données en créant des plugins Python pour NetBox et en participant à l’analyse et à la visualisation de données. J’ai travaillé sur des imports CSV et Excel pour faciliter l’intégration des données, et aidé à automatiser des tâches récurrentes, comme des scans mensuels et la génération de rapports détaillés, pour gagner en efficacité et en visibilité sur les données.',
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
      en: 'SQL, Python ETL and automated audit reporting.',
      fr: 'SQL, ETL en Python et automatisation des rapports d’audit.',
    },
    summary: {
      en: 'During this internship, I supported the development of data and reporting solutions by working with SQL databases, Python-based ETL processes, and web application reporting. I also contributed to the automation of audit reporting workflows, helping improve data accessibility, reporting efficiency, and process reliability.',
      fr: 'Pendant ce stage, j’ai participé au développement de solutions de données et de reporting, avec des bases SQL, des traitements ETL en Python et du reporting dans une application web. J’ai aussi contribué à automatiser les rapports d’audit, pour rendre les données plus accessibles, le reporting plus efficace et les processus plus fiables.',
    },
    parts: [
      { title: { en: 'Databases & ETL', fr: 'Bases de données et ETL' }, period: { en: 'Jul – Dec 2024', fr: 'juil. – déc. 2024' }, stack: ['SQL', 'Python (ETL)'] },
      { title: { en: 'Audit reporting automation', fr: 'Automatisation des rapports d’audit' }, period: { en: 'Jul – Dec 2024', fr: 'juil. – déc. 2024' }, stack: ['Web reporting'] },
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
    school: { en: 'EPITECH · Nancy – Paris', fr: 'EPITECH · Nancy – Paris' },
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
    en: 'Looking for a part-time IT internship (data, BI or IT project management), ideally in Luxembourg.',
    fr: 'Je cherche un stage IT à temps partiel (data, BI ou gestion de projet IT), idéalement au Luxembourg.',
  } as L,
};
