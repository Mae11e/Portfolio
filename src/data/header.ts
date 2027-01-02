// Header texts, in English and French.
import type { L } from '../i18n/ui';

export const header = {
  // The part in `highlight` gets the green highlighter stroke.
  titleStart: { en: 'Curious about data, people and ', fr: 'Curieuse de data, des gens et de ' } as L,
  highlight: { en: 'what’s behind the numbers', fr: 'ce qu’il y a derrière les chiffres' } as L,
  titleEnd: { en: '.', fr: '.' } as L,
  bio: {
    en: 'I like digging into data until I understand what it’s saying. During my last internship, I built a dashboard on real, not always tidy, data, and I loved it.',
    fr: 'J’aime fouiller dans les données jusqu’à comprendre ce qu’elles racontent. Pendant mon dernier stage, j’ai construit un dashboard sur des données bien réelles, pas toujours propres, et j’ai adoré ça.',
  } as L,
  // One sentence under the bio: the business analysis side.
  pitch: {
    en: 'I like understanding a business need and turning it into something useful: an analysis, a dashboard or a better process.',
    fr: 'J’aime comprendre un besoin métier et le transformer en quelque chose d’utile : une analyse, un dashboard ou un meilleur processus.',
  } as L,
  // Small label under the bio, links to the Experience section.
  track: {
    en: '3 internships at BCE (Broadcasting Center Europe), Luxembourg (2024\u2060–\u20602026)',
    fr: '3 stages chez BCE (Broadcasting Center Europe), au Luxembourg (2024\u2060–\u20602026)',
  } as L,
  nextUp: {
    en: 'Looking for a <strong><mark>part-time IT internship</mark>: data, BI, business analysis, IT project management or development</strong>, ideally in Luxembourg. 3 days a week (Mon\u2060–\u2060Wed), <strong><mark>September 2027 – February 2028</mark></strong>, then a <strong>6-month internship from March 2028</strong>. Until then: exchange year at <strong>HoGent</strong>, Ghent, Belgium (2026–2027).',
    fr: 'Je cherche un <strong><mark>stage IT à temps partiel</mark> : data, BI, business analysis, gestion de projet IT ou développement</strong>, idéalement au Luxembourg. 3 jours par semaine (lundi\u2060–\u2060mercredi), de <strong><mark>septembre 2027 à février 2028</mark></strong>, puis un <strong>stage de 6 mois dès mars 2028</strong>. D’ici là : année d’échange à <strong>HoGent</strong>, Gand, Belgique (2026–2027).',
  } as L,
};

// Annotated chart next to the title: a few things I built, placed on a time axis.
// Decorative: the curve shows no real figures. `month` is YYYY-MM.
// `side` puts the label above or below its point; `align` keeps it inside the chart.
export interface ChartPoint {
  month: string;
  title: L;
  detail: L;
  href: string;
  side: 'above' | 'below';
  align: 'start' | 'inset' | 'center' | 'end';
}

export const chart = {
  start: '2024-01',
  end: '2027-12',
  points: [
    {
      month: '2024-10',
      title: { en: 'Billing report pipelines', fr: 'Pipelines de rapports de facturation' },
      detail: { en: 'Python · SQL · Airflow · 2024', fr: 'Python · SQL · Airflow · 2024' },
      href: '#experience',
      side: 'below',
      align: 'start',
    },
    {
      month: '2025-08',
      title: { en: 'Python plugins for NetBox', fr: 'Plugins Python pour NetBox' },
      detail: { en: 'data imports · 2025', fr: 'imports de données · 2025' },
      href: '#experience',
      side: 'above',
      align: 'end',
    },
    {
      month: '2026-06',
      title: { en: 'Semantic model & DAX', fr: 'Modèle sémantique et DAX' },
      detail: { en: 'last internship · 2026', fr: 'dernier stage · 2026' },
      href: '#it-ops-dashboard',
      side: 'below',
      align: 'start',
    },
    {
      month: '2026-10',
      title: { en: 'KPIs defined', fr: 'KPI définis' },
      detail: { en: 'Addee · social media', fr: 'Addee · réseaux sociaux' },
      href: '#addee',
      side: 'below',
      align: 'inset',
    },
    {
      month: '2026-12',
      title: { en: 'Process mapped in BPMN', fr: 'Processus modélisé en BPMN' },
      detail: { en: 'IT service desk · HoGent', fr: 'service desk IT · HoGent' },
      href: '#itba-service-desk',
      side: 'above',
      align: 'end',
    },
  ] as ChartPoint[],
  next: { month: '2027-09' },
  legendBuilt: { en: 'what I’ve built', fr: 'ce que j’ai construit' } as L,
  legendNext: { en: 'next: an internship', fr: 'ensuite : un stage' } as L,
  // The curve is decorative: its height measures nothing.
  caveat: { en: 'My path so far, not a metric', fr: 'Mon parcours, pas un indicateur' } as L,
  label: {
    en: 'Chart of my path from 2024 to 2027: billing report pipelines in 2024, Python plugins for NetBox in 2025, a semantic model and DAX in 2026, KPIs defined for Addee and a process mapped in BPMN at the end of 2026, then an internship from September 2027.',
    fr: 'Graphique de mon parcours de 2024 à 2027 : pipelines de rapports de facturation en 2024, plugins Python pour NetBox en 2025, un modèle sémantique et du DAX en 2026, des KPI définis pour Addee et un processus modélisé en BPMN fin 2026, puis un stage à partir de septembre 2027.',
  } as L,
};
