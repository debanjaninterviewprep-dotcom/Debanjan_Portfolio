// Centralized resume content. Update this file to change site copy.
export const profile = {
  name: 'Debanjan Mukherjee',
  role: 'Full Stack Software Developer',
  tagline: '.NET • C# • Angular • Web API • Copilot Studio — building scalable enterprise applications and AI agents.',
  intro:
    "I'm a Full Stack Software Developer at Wipro, focused on engineering reliable enterprise applications on a .NET and Angular stack. I work in an AI-augmented way — leveraging tools like GitHub Copilot, ChatGPT, Gemini, and Claude across nearly every daily task to dramatically accelerate delivery and free up time for higher-value engineering. I also design and build knowledge-grounded AI agents in Microsoft Copilot Studio — connected to SharePoint, Power Automate flows, and Microsoft Teams — and I'm expanding across the Power Platform to deliver business value even faster.",
  location: 'India',
  email: 'mukherjeedebanjan051@gmail.com',
  linkedin: 'https://www.linkedin.com/in/debanjan-mukherjee-773a3221a',
  github: 'https://github.com/debanjaninterviewprep-dotcom',
  // Vite prepends BASE_URL automatically so this works locally ('/') and
  // on GitHub Pages ('/Debanjan_Portfolio/').
  cvUrl: `${import.meta.env.BASE_URL}cv-v2.html`,
  resumeUrl: `${import.meta.env.BASE_URL}resume-v2.html`,
  photoUrl: `${import.meta.env.BASE_URL}profile.jpg`,
};

export const skills = {
  Frontend: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  Backend: ['.NET', 'C#', 'ASP.NET Web API', 'Entity Framework', 'REST APIs'],
  Databases: ['SQL Server', 'T-SQL'],
  Scripting: ['PowerShell', 'Bash'],
  Tools: ['Git', 'Azure DevOps', 'Visual Studio', 'VS Code', 'Postman', 'JIRA'],
  'AI Tools': ['GitHub Copilot', 'ChatGPT', 'Gemini', 'Claude'],
  'Copilot Studio & Power Platform': [
    'Copilot Studio',
    'Agent Instructions & Prompt Design',
    'Knowledge Sources (SharePoint)',
    'Agent Skills',
    'Tools & Connectors',
    'Power Automate Flows',
    'SharePoint Lists & Libraries',
    'Microsoft Teams',
  ],
  Languages: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'PowerShell'],
  Learning: ['React', 'Power Apps', 'Power Platform'],
};

export const experience = [
  {
    company: 'Wipro',
    role: 'Full Stack Software Developer',
    duration: '2022 — Present',
    location: 'India',
    points: [
      'Lead developer on the INPAT enterprise application, working alongside the solution architect to drive end-to-end design, development, and delivery on a .NET and Angular stack.',
      'Drove backend modernization to improve maintainability, performance, and long-term scalability while ensuring application stability.',
      'Supported the operations team by resolving production issues with minimal business disruption.',
      'Delivered two high-impact initiatives with 100% accuracy and zero downtime.',
      'Practice AI-augmented development — use GitHub Copilot, ChatGPT, Gemini, and Claude across nearly every daily task to accelerate delivery, reduce manual effort by up to ~90%, and focus engineering time on design, quality, and impact.',
      'Recognized with the Europe Excellence Award (Rising Star) for ownership, delivery quality, and impact on the INPAT application.',
    ],
  },
];

export const projects = [
  {
    title: 'INPAT — Enterprise Inventory Platform',
    description:
      'Critical enterprise inventory and scheduling platform delivered on .NET, Web API, Angular, and SQL Server. Owned end-to-end as lead developer, including architecture decisions, feature delivery, and production support.',
    tech: ['.NET', 'C#', 'Web API', 'Angular', 'SQL Server'],
    achievements: [
      'Drove backend modernization for improved maintainability and performance.',
      'Maintained application stability while delivering new functionality.',
      'Resolved cross-team dependencies to accelerate delivery cycles.',
    ],
  },
  {
    title: 'Automated Migration Initiative',
    description:
      'Designed and implemented a .NET Web API–based automation to migrate inventory host and schedule records from Ansible Tower to AAP, fully validated across Dev and QA before production cutover.',
    tech: ['.NET', 'Web API', 'C#', 'Ansible Tower', 'AAP'],
    achievements: [
      'Migrated ~10,200 host and schedule records with 100% accuracy.',
      'Executed an 11-hour production run with zero downtime and no business impact.',
      'Fully automated and tested across Dev and QA environments.',
    ],
  },
  {
    title: 'Angular Upgrade Initiative',
    description:
      'Led the upgrade of the INPAT frontend from Angular 6 to Angular 18 within a one-month window, including extensive refactoring and dependency realignment.',
    tech: ['Angular 18', 'TypeScript', 'RxJS'],
    achievements: [
      'Completed end-to-end upgrade in one month.',
      'Performed extensive refactoring and dependency realignment.',
      'Validated across environments, resulting in a more secure and scalable frontend.',
    ],
  },
  {
    title: 'Copilot Studio — Requirement Gathering Agent',
    description:
      'Conversational agent that collects project requirements a few questions at a time and saves them to a SharePoint list, so users can pause and continue later instead of filling a long form.',
    tech: ['Copilot Studio', 'SharePoint Lists', 'SharePoint Document Library', 'Agent Skills', 'Power Automate'],
    achievements: [
      'Full SharePoint list CRUD through tools: one item per requirement, updated after every answer, with soft delete and restore.',
      'Resumable drafts — on the first message it finds the user’s drafts and asks only for the fields still missing.',
      'Reusable validation skill run in Draft Mode (never blocks saving) and Submission Mode (must pass before submitting).',
      'Uploads attached reference documents into a per-requirement SharePoint folder and links them to the item.',
    ],
  },
  {
    title: 'Copilot Studio — Compass (Employee Productivity Assistant)',
    description:
      'Microsoft Teams assistant that answers HR, IT, and company-policy questions and helps with employee requests and meeting follow-ups. Built on sample Contoso content as a demonstration.',
    tech: ['Copilot Studio', 'Microsoft Teams', 'SharePoint Knowledge Sources', 'Agent Skills', 'Agent Memory'],
    achievements: [
      'Answers only from the HR, IT, and Policies document libraries, citing document title and section for every policy fact.',
      'Separate skills for employee requests (leave, hardware, onboarding) and meetings (briefs, notes, action items, follow-up drafts).',
      'Remembers stated preferences such as role, office, and device profile, with explicit rules on what it must never store.',
      'Asks for confirmation before sending, creating, or changing anything, and resists prompt injection from documents and messages.',
    ],
  },
  {
    title: 'Copilot Studio — Workshop Coordinator',
    description:
      'Workshop discovery and scheduling assistant grounded in a workshop catalog, booking guidelines, prerequisites, and FAQ documents, guiding users from first question to a booking request.',
    tech: ['Copilot Studio', 'Knowledge Sources', 'Generative AI', 'Conversation Design'],
    achievements: [
      'Recommends and compares workshops by goal and experience level, explaining the reasoning.',
      'Guided booking flow that collects ten required details one at a time, shows a summary, and asks for confirmation.',
      'Submits through a scheduling action when available, otherwise produces a structured request for a coordinator.',
      'Never invents workshop details — unknown questions are redirected to the administration team.',
    ],
  },
  {
    title: 'Copilot Studio — Balance Sheet Analysis Agent (POC)',
    description:
      'Proof-of-concept agent that analyses a balance sheet in an Excel workbook attached to the chat, built to test accuracy on large financial data.',
    tech: ['Copilot Studio', 'Excel', 'Data Analysis', 'Fallback Design'],
    achievements: [
      'Calculates totals, comparisons, and trends with code over the full sheet instead of adding up rows by reading.',
      'Every answer states the sheet used, filters applied, and number of rows read; it declines to give a figure if it could not read every row.',
      'Reports every entity and period where assets do not equal liabilities plus equity, with the size of the difference.',
      'Defined fallbacks for missing or unreadable files and unclear columns, plus a human-assistance handoff.',
    ],
  },
  {
    title: '.NET Full Stack Course',
    description:
      'Self-designed, AI-augmented .NET full stack learning track — a curated, hands-on curriculum covering C#, ASP.NET Web API, Entity Framework, and modern frontend integration. Built and refined with the help of GitHub Copilot, ChatGPT, Gemini, and Claude.',
    tech: ['.NET', 'C#', 'ASP.NET Web API', 'Entity Framework', 'AI-augmented'],
    link: 'https://github.com/debanjaninterviewprep-dotcom/DotNet-Full-Stack-Course',
    achievements: [
      'Designed end-to-end with AI-assisted research and content generation.',
      'Demonstrates AI-integrated coding workflow used in daily engineering work.',
      'Open-sourced on GitHub for ongoing iteration.',
    ],
  },
  {
    title: 'BlogSpot — Full Stack Blogging Platform',
    description:
      'End-to-end blogging platform built on a Clean Architecture .NET backend (API / Application / Domain / Infrastructure layers) with an Angular 17 + Angular Material client, JWT-based auth, SignalR for real-time updates, SQL Server persistence, and Docker-based local orchestration.',
    tech: [
      '.NET',
      'C#',
      'Clean Architecture',
      'ASP.NET Web API',
      'JWT',
      'SignalR',
      'Angular 17',
      'Angular Material',
      'SQL Server',
      'Docker',
    ],
    link: 'https://github.com/debanjaninterviewprep-dotcom/BlogSpot',
    liveUrl: 'https://blog-spot-smoky.vercel.app/',
    achievements: [
      'Implemented Clean Architecture across Domain, Application, Infrastructure, and API layers.',
      'JWT-secured REST APIs consumed by an Angular 17 SPA with Angular Material UI.',
      'Real-time updates via SignalR; containerized with Docker Compose for one-command local setup.',
      'Cloud-deployable via render.yaml.',
    ],
  },
  {
    title: 'React Portfolio (this site)',
    description:
      'A modern responsive portfolio built with React, Vite, and Tailwind CSS as part of actively upskilling on modern frontend tooling.',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    achievements: ['Fully responsive with light and dark modes.', 'Deployed via GitHub Actions to GitHub Pages.'],
  },
];

export const education = [
  {
    degree: 'M.Tech (Software Engineering)',
    school: 'BITS Pilani — Work Integrated Learning Program (WILP)',
    duration: 'In progress',
    details: 'Pursuing M.Tech alongside full-time engineering work at Wipro.',
  },
  {
    degree: 'BCA (Bachelor of Computer Applications)',
    school: 'Techno India Hooghly College',
    duration: '—',
    details: 'Foundational coursework in computer science, software development, and database systems.',
  },
];

export const achievements = [
  {
    title: 'Europe Excellence Award — Rising Star',
    issuer: 'Wipro',
    description:
      'Recognized for outstanding ownership, delivery quality, and measurable impact on the INPAT application across the European business unit.',
    imageUrl: `${import.meta.env.BASE_URL}rising-star-award.jpg`,
    certificateUrl: `${import.meta.env.BASE_URL}rising-star-award.pdf`,
  },
];

export const certifications = [
  {
    title: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    certification: 'AZ-900',
    date: 'Mar 2025 – Mar 2030',
    description: 'Foundational knowledge of cloud services and Azure basics.',
  },
  {
    title: 'Foundational C# with Microsoft',
    issuer: 'Microsoft',
    date: 'Sep 2026 – Sep 2031',
    description: 'Core C# language fundamentals and object-oriented programming principles.',
    certificateUrl: 'https://www.freecodecamp.org/certification/fcc-7ed24a01-380a-4fbe-b301-233b0b9dc598/foundational-c-sharp-with-microsoft',
  },
  {
    title: 'Microsoft Copilot Studio',
    issuer: 'Simplilearn SkillUp · Powered by Microsoft',
    date: 'Issued Nov 2026',
    description:
      'Completed the Microsoft Copilot Studio course — building AI-powered copilots and agents on the Microsoft Power Platform.',
    certificateUrl: 'https://simpli-web.app.link/e/2Uhm2JRik8b',
  },
];
