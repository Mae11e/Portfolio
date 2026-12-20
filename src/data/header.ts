// Header texts, in English and French.
import type { L } from '../i18n/ui';

export const header = {
  // The part in `highlight` gets the green highlighter stroke.
  titleStart: { en: 'Curious about data, people and ', fr: 'Curieuse de data, des gens et de ' } as L,
  highlight: { en: 'what’s behind the numbers', fr: 'ce qu’il y a derrière les chiffres' } as L,
  titleEnd: { en: '.', fr: '.' } as L,
  bio: {
    en: 'Computer science student at EPITECH, on an exchange year at HoGent in Ghent, Belgium. I like to explore, and above all to analyse: a dashboard, a dataset, a business process. During my last internship, I loved building dashboards on real, and not always tidy, data. At HoGent, I’m learning how IT and business fit together, from process mapping to IT service management.',
    fr: 'Étudiante en informatique à EPITECH, en année d’échange à HoGent, à Gand (Belgique). J’aime explorer, et surtout analyser : un dashboard, un jeu de données, un processus métier. Pendant mon dernier stage, j’ai adoré construire des dashboards sur des données bien réelles, et pas toujours propres. À HoGent, j’apprends comment l’IT et le business s’articulent, de la modélisation des processus à la gestion des services IT.',
  } as L,
  nextUp: {
    en: 'Looking for a <strong>part-time IT internship (data, BI or IT project management)</strong>, <strong>September 2027 – February 2028</strong>, ideally in Luxembourg. Until then: exchange year at <strong>HoGent</strong>, Ghent, Belgium (2026–2027).',
    fr: 'Je cherche un <strong>stage IT à temps partiel (data, BI ou gestion de projet IT)</strong>, de <strong>septembre 2027 à février 2028</strong>, idéalement au Luxembourg. D’ici là : année d’échange à <strong>HoGent</strong>, Gand, Belgique (2026–2027).',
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
  align: 'start' | 'center' | 'end';
}

export const chart = {
  start: '2024-01',
  end: '2027-12',
  points: [
    {
      month: '2024-10',
      title: { en: 'Audit reporting', fr: 'Rapports d’audit' },
      detail: { en: 'automation · SQL · Python · 2024', fr: 'automatisation · SQL · Python · 2024' },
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
      align: 'start',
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
    en: 'Chart of my path from 2024 to 2027: audit reporting automation in 2024, Python plugins for NetBox in 2025, a semantic model and DAX in 2026, KPIs defined for Addee and a process mapped in BPMN at the end of 2026, then an internship from September 2027.',
    fr: 'Graphique de mon parcours de 2024 à 2027 : automatisation des rapports d’audit en 2024, plugins Python pour NetBox en 2025, un modèle sémantique et du DAX en 2026, des KPI définis pour Addee et un processus modélisé en BPMN fin 2026, puis un stage à partir de septembre 2027.',
  } as L,
};
