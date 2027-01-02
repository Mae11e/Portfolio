// Bilingual site: English at /Portfolio/, French at /Portfolio/fr/.
import { asset } from '../lib/asset';

export type Lang = 'en' | 'fr';
export const languages: Lang[] = ['en', 'fr'];

/** A text in both languages. */
export type L = { en: string; fr: string };

/** Pick the text for a language. */
export const tr = (text: L, lang: Lang): string => text[lang];

/** URL of the home page in a language. */
export const homeUrl = (lang: Lang): string => asset(lang === 'en' ? '' : 'fr/');

// Interface labels (menus, buttons, section titles).
export const ui = {
  metaTitle: { en: 'Maëlle Mohr — Portfolio', fr: 'Maëlle Mohr — Portfolio' },
  metaDescription: {
    en: 'Computer science student, curious about data, people and what’s behind the numbers.',
    fr: 'Étudiante en informatique, curieuse de data, des gens et de ce qu’il y a derrière les chiffres.',
  },
  nav: {
    home: { en: 'Home', fr: 'Accueil' },
    projects: { en: 'Projects', fr: 'Projets' },
    experience: { en: 'Experience', fr: 'Parcours' },
    stack: { en: 'Stack', fr: 'Stack' },
    contact: { en: 'Contact', fr: 'Contact' },
  },
  switchTo: { en: 'Lire en français', fr: 'Read in English' },
  nextUp: { en: 'Next up', fr: 'La suite' },
  downloadCv: { en: 'Download CV', fr: 'Télécharger le CV (en anglais)' },
  readMore: { en: 'Read more', fr: 'Lire plus' },
  visitWebsite: { en: 'Visit the website', fr: 'Voir le site' },
  builtWith: {
    en: 'Site designed by me, AI-assisted development with Claude Code (Anthropic).',
    fr: 'Site conçu par moi, développement assisté par IA avec Claude Code (Anthropic).',
  },
  statsNote: {
    en: 'Anonymous visit statistics, no cookies (GoatCounter).',
    fr: 'Statistiques de visite anonymes, sans cookies (GoatCounter).',
  },
  showLess: { en: 'Show less', fr: 'Réduire' },
  aiAssisted: { en: 'AI-assisted', fr: 'Assisté par IA' },
  experience: {
    title: { en: 'Experience', fr: 'Parcours' },
    kinds: {
      work: { en: 'Experience', fr: 'Expérience' },
      education: { en: 'Education', fr: 'Formation' },
      next: { en: 'Next', fr: 'La suite' },
    },
    prev: { en: 'Previous', fr: 'Précédent' },
    next: { en: 'Next', fr: 'Suivant' },
    region: { en: 'Experience timeline, scroll horizontally', fr: 'Frise du parcours, défilement horizontal' },
    letsTalk: { en: 'Let’s talk →', fr: 'On en parle →' },
  },
  stack: {
    mastered: { en: 'Mastered', fr: 'Maîtrisé' },
    used: { en: 'Used in projects', fr: 'Utilisé en projet' },
    learning: { en: 'Learning', fr: 'En apprentissage' },
  },
  contact: {
    role: { en: 'Computer science student · data & IT', fr: 'Étudiante en informatique · data & IT' },
    studying: { en: 'Studying', fr: 'Études' },
    studyingValue: {
      en: 'EPITECH: 5-year programme (RNCP level 7), currently in year 4. Exchange year at HoGent (Ghent, Belgium)',
      fr: 'EPITECH : programme en 5 ans (RNCP niveau 7), actuellement en 4e année. Année d’échange à HoGent (Gand, Belgique)',
    },
    languages: { en: 'Languages', fr: 'Langues' },
    languagesValue: { en: 'French (native) · English (B2/C1)', fr: 'Français (natif) · anglais (B2/C1)' },
    lookingFor: { en: 'Looking for', fr: 'Je cherche' },
    lookingForValue: {
      en: 'Part-time IT internship: data, BI, business analysis, IT project management or development. 3 days a week (Mon\u2060–\u2060Wed), ',
      fr: 'Stage IT à temps partiel : data, BI, business analysis, gestion de projet IT ou développement. 3 jours par semaine (lundi\u2060–\u2060mercredi), de ',
    },
    // Underlined by hand, between the two parts of the sentence.
    lookingForDates: { en: 'September 2027 – February 2028', fr: 'septembre 2027 à février 2028' },
    lookingForThen: { en: ', then a 6-month internship from March 2028.', fr: ', puis un stage de 6 mois dès mars 2028.' },
    ideallyIn: { en: 'Ideally in', fr: 'Idéalement au' },
    interests: { en: 'Interests', fr: 'Domaines' },
    interestsValue: { en: 'Data & BI · business analysis · IT project management · development', fr: 'Data & BI · business analysis · gestion de projet IT · développement' },
    text: {
      en: 'Feel free to reach out — I’m happy to talk about data, projects, or opportunities.',
      fr: 'N’hésitez pas à me contacter : je suis toujours partante pour parler data, projets ou opportunités.',
    },
  },
} as const;
