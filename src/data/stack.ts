// Stack, in 3 levels. Also used by the scrolling band under the header.
// "Used in projects" is split in two groups for readability.

export const usedGroups = [
  {
    label: 'Data & BI',
    items: ['Power BI', 'DAX', 'Semantic Models', 'MS Fabric', 'Azure', 'Airflow', 'Pandas', 'Jupyter', 'Excel'],
  },
  {
    label: 'Software',
    items: ['Django', 'C# / .NET', 'FastAPI', 'React Native', 'Docker', 'GitHub'],
  },
];

export const stack = {
  mastered: ['Python', 'SQL', 'C++'],
  used: usedGroups.flatMap((g) => g.items),
  learning: ['PySpark', 'Spark', 'Databricks', 'Machine Learning'],
};
