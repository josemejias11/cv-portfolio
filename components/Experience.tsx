import React from 'react';
import ScrollReveal from './ScrollReveal';

export interface ExperienceItem {
  role: string;
  company: string;
  date: string;
  bullets: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Senior QA Specialist",
    company: "Lionbridge (Freelance/Contractor)",
    date: "Dec 2024 – Nov 2026",
    bullets: [
      "Validated SEO, geolocalization metadata, and content deployment for Microsoft properties in Adobe Experience Manager (AEM) across multiple locales.",
      "Validated localized digital assets for Motorola, Lenovo, and Vivo (presentations, info sheets, sell sheets, eLearning modules, say-and-show content), including ~7 per month each for Motorola and Lenovo, for content accuracy, localization, and brand compliance.",
      "Fixed master files in InDesign, Photoshop, Acrobat, and PowerPoint; built client review packages.",
      "Authored and championed a technical proposal for an AI-powered eLearning authoring platform for Lionbridge (Next.js with an AI tutor layer).",
    ],
  },
  {
    role: "Senior QA Engineer",
    company: "dotCMS (US-based, remote)",
    date: "Aug 2022 – Dec 2024",
    bullets: [
      "Authored ~1,200 manual test cases for an enterprise headless CMS; these became the source for the team's automated smoke suite and, later, its Playwright regression suite.",
      "Ran full manual release regression in ~2 days per cycle, supporting releases every 2-3 weeks across 3 browsers in Docker-based builds on macOS and Windows.",
      "Validated database updates and backend data consistency with PostgreSQL queries during upgrades and releases.",
      "Maintained Playwright TypeScript tests and ran them in CI with Docker and GitHub Actions.",
      "Performed API testing with Postman and custom scripts across multiple environments.",
      "Managed defects from report to resolution, working with developers to reproduce and isolate issues; improved the defect triage process.",
      "Authored test plans, traceability matrices, release documentation, and QA process documentation.",
    ],
  },
  {
    role: "Senior QA Specialist",
    company: "Lionbridge, Costa Rica",
    date: "Jun 2018 – Sep 2022",
    bullets: [
      "Performed creative and content QA of localized digital assets for Microsoft, Lenovo, Vivo, and Motorola, validating content accuracy, localization, and brand compliance.",
      "Validated AEM content and integrations, multilingual assets, SEO, and metadata deliverables.",
      "Managed defects through their full lifecycle in Jira and wrote QA process documentation for global teams.",
    ],
  },
  {
    role: "QA Specialist",
    company: "The Hangar Interactive",
    date: "Oct 2017 – Dec 2017",
    bullets: ["Release, SEO, and cross-device regression testing for Nissan and Infiniti websites."],
  },
  {
    role: "QA Engineer",
    company: "Gorilla Logic",
    date: "Oct 2016 – Aug 2017",
    bullets: ["Responsive and regression testing for SportsLabs, covering US college athletics websites."],
  },
  {
    role: "QA Analyst",
    company: "Prodigious Latin America",
    date: "Oct 2013 – Oct 2016",
    bullets: ["Accessibility (WCAG/ADA) and functional QA for Bank of America and Whirlpool; executed Selenium tests; trained new testers."],
  },
  {
    role: "QA Engineer I",
    company: "Avantica",
    date: "Mar 2011 – Jul 2013",
    bullets: ["Functional, responsive, and mobile testing for client web applications in Agile/Scrum teams."],
  },
];

export default function Experience() {
  return (
    <section className="py-8 border-b border-[var(--color-surface-border)]">
      <ScrollReveal>
        <h2 className="text-3xl font-semibold mb-8 text-[var(--color-text-primary)]">Experience</h2>
      </ScrollReveal>
      
      <div className="relative border-l-2 border-[var(--color-surface-border)] ml-3 pl-8 space-y-12 mb-16">
        {experiences.map((exp, index) => (
          <ScrollReveal key={index} delay={0.1 * index}>
            <div className="relative">
              <span className="absolute -left-[41px] top-1.5 w-4 h-4 bg-[var(--color-accent-primary)] rounded-full border-4 border-[var(--color-surface)] shadow-[0_0_15px_var(--color-accent-primary)]"></span>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)]">{exp.role}</h3>
                <span className="text-sm font-medium text-[var(--color-accent-primary)] bg-[var(--color-accent-primary)]/10 px-3 py-1 rounded-full border border-[var(--color-accent-primary)]/20 w-fit">
                  {exp.date}
                </span>
              </div>
              <p className="text-lg font-medium text-[var(--color-text-secondary)] mb-3">{exp.company}</p>
              <ul className="text-[var(--color-text-tertiary)] leading-relaxed list-disc pl-5 space-y-1">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>

    </section>
  );
}
