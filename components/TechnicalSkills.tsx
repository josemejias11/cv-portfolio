import React from 'react';
import ScrollReveal from './ScrollReveal';

const skillCategories = [
  { category: "Functional QA", skills: "Functional, regression, exploratory, cross-browser, responsive, mobile, and release testing; test design (boundary values, equivalence partitioning); defect triage and lifecycle management" },
  { category: "Accessibility", skills: "Web and mobile accessibility testing against WCAG and ADA requirements" },
  { category: "API & Data", skills: "Postman/Newman, REST API testing, PostgreSQL for backend and database-update validation, Zod schema validation" },
  { category: "Test Management", skills: "Test plans, traceability matrices, release documentation, TestRail, Jira, Azure DevOps" },
  { category: "Localization & Content QA", skills: "Adobe Experience Manager (AEM), SEO and geolocalization metadata, multilingual asset validation, brand compliance, Adobe Creative Cloud" },
  { category: "Automation", skills: "Playwright with TypeScript, Selenium (execution), GitHub Actions, Jenkins, Docker, Allure" },
  { category: "AI-Assisted QA", skills: "Claude Code, MCP server development, GitHub Copilot" },
  { category: "Tools", skills: "BrowserStack, GitHub" }
];

export default function TechnicalSkills() {
  return (
    <section className="py-8 border-b border-[var(--color-surface-border)]">
      <ScrollReveal>
        <h2 className="text-3xl font-semibold mb-8 text-[var(--color-text-primary)]">Technical Skills</h2>
      </ScrollReveal>
      
      <ScrollReveal delay={0.2}>
        <div className="bg-[var(--color-surface)] p-8 rounded-[2rem] border border-[var(--color-surface-border)]">
          <div className="space-y-6">
            {skillCategories.map((group, index) => (
              <div key={index} className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4 border-b border-[var(--color-surface-border)] pb-4 last:border-0 last:pb-0">
                <span className="min-w-[200px] font-bold text-[var(--color-accent-primary)]">{group.category}</span>
                <span className="text-[var(--color-text-secondary)]">{group.skills}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
