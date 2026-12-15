// Stack, in 3 levels. Keep exactly this list (no other tools).
// "Used in projects" is split in two groups for readability.
import type { L } from '../i18n/ui';

export const usedGroups: { label: L; items: string[] }[] = [
  {
    label: { en: 'Data & BI', fr: 'Data & BI' },
    items: ['Power BI', 'DAX', 'Semantic Models', 'MS Fabric', 'Azure', 'Airflow', 'Pandas', 'Jupyter', 'Excel'],
  },
  {
    label: { en: 'Software', fr: 'Software' },
    items: ['Django', 'C# / .NET', 'FastAPI', 'React Native', 'Docker', 'GitHub'],
  },
];

export const stack = {
  mastered: ['Python', 'SQL', 'C++'],
  used: usedGroups.flatMap((g) => g.items),
  learning: ['PySpark', 'Spark', 'Databricks', 'Machine Learning'],
};
