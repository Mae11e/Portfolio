// "Ask me" helper: a few ready-made questions with instant answers.
// No AI and no server: every answer reuses text already on the site.
import type { L } from '../i18n/ui';

export interface AskLink {
  label: L;
  href: string; // '#section', a page file (cv) or an external URL
  kind?: 'cv' | 'external' | 'mail';
}

export interface AskItem {
  id: string;
  question: L;
  answer: L;
  links: AskLink[];
}

export const ask = {
  open: { en: 'Any questions?', fr: 'Une question ?' } as L,
  close: { en: 'Close', fr: 'Fermer' } as L,
  name: 'Maëlle',
  badge: { en: 'Quick answers · written by me', fr: 'Réponses rapides · écrites par moi' } as L,
  illustration: 'media/me/maelle.svg',
  greeting: {
    en: 'Hi, I’m Maëlle. Pick a question and I’ll answer right away.',
    fr: 'Bonjour, je suis Maëlle. Choisissez une question, je réponds tout de suite.',
  } as L,
  items: [
    {
      id: 'looking',
      question: { en: 'What are you looking for?', fr: 'Vous cherchez quoi ?' },
      answer: {
        en: 'A part-time IT internship (data, BI or IT project management), from September 2027 to February 2028, ideally in Luxembourg.',
        fr: 'Un stage IT à temps partiel (data, BI ou gestion de projet IT), de septembre 2027 à février 2028, idéalement au Luxembourg.',
      },
      links: [{ label: { en: 'Contact', fr: 'Contact' }, href: '#contact' }],
    },
    {
      id: 'first-project',
      question: { en: 'Which project should I look at first?', fr: 'Quel projet regarder en premier ?' },
      answer: {
        en: 'RISE, a booking platform built with a team of six for a real client: I worked on the code, wrote tests that caught a real bug and led one sprint. For data, the dashboard from my last internship.',
        fr: 'RISE, une plateforme de réservation construite à six pour un vrai client : j’ai travaillé sur le code, écrit des tests qui ont trouvé un vrai bug et mené un sprint. Côté data, le dashboard de mon dernier stage.',
      },
      links: [
        { label: { en: 'RISE', fr: 'RISE' }, href: '#rise' },
        { label: { en: 'The dashboard', fr: 'Le dashboard' }, href: '#it-ops-dashboard' },
      ],
    },
    {
      id: 'data',
      question: { en: 'What have you done in data?', fr: 'Qu’avez-vous fait en data ?' },
      answer: {
        en: 'During my last internship, I built a Power BI dashboard in Microsoft Fabric: the semantic model, most of the DAX measures and the pages. Before that: data imports and automated reports in Python, and SQL and Python ETL.',
        fr: 'Pendant mon dernier stage, j’ai construit un dashboard Power BI dans Microsoft Fabric : le modèle sémantique, la plupart des mesures DAX et les pages. Avant ça : des imports de données et rapports automatisés en Python, et du SQL et de l’ETL en Python.',
      },
      links: [
        { label: { en: 'The dashboard', fr: 'Le dashboard' }, href: '#it-ops-dashboard' },
        { label: { en: 'Experience', fr: 'Parcours' }, href: '#experience' },
      ],
    },
    {
      id: 'now',
      question: { en: 'Where are you now?', fr: 'Où êtes-vous en ce moment ?' },
      answer: {
        en: 'On an exchange year at HoGent in Ghent, Belgium (2026–2027), learning how IT and business fit together, from process mapping to IT service management.',
        fr: 'En année d’échange à HoGent, à Gand (Belgique), en 2026–2027. J’apprends comment l’IT et le business s’articulent, de la modélisation des processus à la gestion des services IT.',
      },
      links: [{ label: { en: 'Experience', fr: 'Parcours' }, href: '#experience' }],
    },
    {
      id: 'ai',
      question: { en: 'Do you use AI?', fr: 'Vous utilisez l’IA ?' },
      answer: {
        en: 'Yes, and I say where: projects marked “AI-assisted” name the tool, Claude or Claude Code (Anthropic). In every case, I designed, reviewed and tested the work, and I can explain it.',
        fr: 'Oui, et je le dis : les projets marqués « Assisté par IA » précisent l’outil, Claude ou Claude Code (Anthropic). Dans tous les cas, j’ai conçu, relu et testé le travail, et je sais l’expliquer.',
      },
      links: [{ label: { en: 'Projects', fr: 'Projets' }, href: '#projects' }],
    },
    {
      id: 'contact',
      question: { en: 'How can I reach you?', fr: 'Comment vous contacter ?' },
      answer: {
        en: 'By email at maelle.mohr@epitech.eu, or on LinkedIn. My CV is in English.',
        fr: 'Par e-mail à maelle.mohr@epitech.eu, ou sur LinkedIn. Mon CV est en anglais.',
      },
      links: [
        { label: { en: 'Email', fr: 'E-mail' }, href: 'mailto:maelle.mohr@epitech.eu', kind: 'mail' },
        { label: { en: 'LinkedIn', fr: 'LinkedIn' }, href: 'https://www.linkedin.com/in/maëlle-mohr-8aa1442a3/', kind: 'external' },
        { label: { en: 'Download CV', fr: 'CV (en anglais)' }, href: 'Maelle_Resume.pdf', kind: 'cv' },
      ],
    },
  ] as AskItem[],
};
