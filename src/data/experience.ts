// Content for the "Experience" section (timeline + education).
// Texts come from the CV. Keep internship descriptions at the level of
// methods and tools: no client names, KPIs, figures or financial data.

// `start` (YYYY-MM) orders the horizontal timeline, oldest on the left.

export interface ExperienceItem {
  start: string;
  period: string;
  role: string;
  organisation: string;
  hook: string; // one line shown by default
  summary: string; // full CV text, shown under "Read more"
  stack?: string[];
}

export interface EducationItem {
  start: string;
  period: string;
  school: string;
  programme: string;
}

export const confidentialityNote =
  'Internship work is confidential: descriptions stay at the level of methods and tools, with no client names, figures or internal data.';

export const experience: ExperienceItem[] = [
  {
    start: '2026-04',
    period: 'Apr – Jul 2026',
    role: 'Data Engineer Intern',
    hook: 'Enterprise reporting and analytics with Microsoft Fabric, Power BI and Azure: KPIs, data modelling and dashboards.',
    organisation: 'BCE · Luxembourg',
    summary:
      'As a Data Engineer Intern, I contributed to the design and implementation of enterprise reporting and analytics solutions using Microsoft Fabric, Power BI, and Azure. Working across data engineering, analytics, and governance activities, I participated in KPI definition, data modelling, source integration, dashboard development, report migration, technical documentation, and data readiness assessment, mapping business KPIs to their source systems to identify data gaps ahead of integration. I also helped improve operational reporting by building analytical dashboards, supporting stakeholders in transforming business requirements into reliable and actionable data products.',
    stack: ['Microsoft Fabric', 'Power BI', 'DAX', 'Azure', 'GitHub Actions', 'Excel'],
  },
  {
    start: '2025-07',
    period: 'Jul – Aug 2025',
    role: 'Data & AI Intern',
    hook: 'Python plugins for NetBox, data imports and automated recurring reports.',
    organisation: 'BCE · Luxembourg',
    summary:
      'As a Data & AI Intern, I contributed to the development of data-driven solutions by creating Python plugins for NetBox and supporting data analysis and visualization activities. I worked with CSV and Excel data imports to facilitate data integration and helped automate recurring operational tasks, including monthly scanning processes and the generation of detailed reports, improving efficiency and data visibility.',
    stack: ['Python', 'NetBox (Django)', 'CSV / Excel'],
  },
  {
    start: '2025-02',
    period: 'Feb – Jul 2025',
    role: 'Regional Teaching Assistant',
    hook: 'Mentored students on their technical projects and evaluated deliverables and presentations.',
    organisation: 'EPITECH · Nancy',
    summary:
      'As a Regional Teaching Assistant, I mentored students in the development of their technical projects, providing guidance on both implementation and documentation. I also participated in the assessment process by reviewing project deliverables and evaluating oral presentations, helping ensure clear communication and adherence to academic standards.',
  },
  {
    start: '2024-07',
    period: 'Jul – Dec 2024',
    role: 'IT Service Management Intern',
    hook: 'SQL, Python ETL and automated audit reporting.',
    organisation: 'BCE · Luxembourg',
    summary:
      'During this internship, I supported the development of data and reporting solutions by working with SQL databases, Python-based ETL processes, and web application reporting. I also contributed to the automation of audit reporting workflows, helping improve data accessibility, reporting efficiency, and process reliability.',
    stack: ['SQL', 'Python (ETL)', 'Web reporting'],
  },
];

export const education: EducationItem[] = [
  {
    start: '2026-09',
    period: 'Sep 2026 – Jun 2027',
    school: 'HoGent · Ghent',
    programme: 'Applied Information Technology (Exchange Year)',
  },
  {
    start: '2023-10',
    period: 'Oct 2023 – Jul 2028',
    school: 'EPITECH · Nancy',
    programme: 'Programme Grande École',
  },
];

// Last card of the timeline: what comes next.
export const nextStep = {
  start: '2027-09',
  period: 'Sep 2027 – Feb 2028',
  title: 'Part-time internship',
  text: 'Looking for a part-time internship in Data, BI or Business IT, ideally in Luxembourg.',
};
