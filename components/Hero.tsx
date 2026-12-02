import React from 'react';
import ScrollReveal from './ScrollReveal';
import ShaderGradient from './ShaderGradient';
import ParticleField from './ParticleField';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center py-24 text-left border-b border-[var(--color-surface-border)]">
      <ParticleField />

      <div className="relative isolate z-10 w-full">
        <div
          className="pointer-events-none absolute left-1/2 top-[-1rem] z-0 h-[52rem] w-[min(100rem,120vw)] -translate-x-1/2 overflow-hidden"
          style={{
            WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 45%, transparent 75%)',
            maskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 45%, transparent 75%)',
          }}
        >
          <ShaderGradient />
        </div>

        <ScrollReveal delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-surface-border)] mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent-primary)] animate-pulse"></span>
            <span className="text-sm font-medium text-[var(--color-text-secondary)]">Open to Work</span>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <h1 className="text-6xl md:text-8xl font-medium tracking-tight mb-6 pl-2 text-[var(--color-text-primary)]">
            Jose David <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)]">
              Mejias Araya
            </span>
          </h1>
        </ScrollReveal>
        
        <ScrollReveal delay={0.3}>
          <h2 className="text-2xl md:text-3xl text-[var(--color-text-secondary)] max-w-2xl font-medium tracking-tight mb-8">
            Senior QA Engineer | Functional, Regression &amp; API Testing
          </h2>
          <p className="text-lg text-[var(--color-text-tertiary)] max-w-2xl mb-12 leading-relaxed">
            Senior QA Engineer with 14 years of experience in manual, exploratory, and regression testing for enterprise web and mobile products. Skilled in functional, API, and localization testing, with hands-on experience using Playwright, TypeScript, and AI-augmented workflows (Claude Code, Copilot, MCP servers) to efficiently scale test coverage. Based in Costa Rica, fully remote, CST/EST hours.</p>
        </ScrollReveal>
        
        <ScrollReveal delay={0.4}>
          <div className="flex gap-4">
            <a href="#contact" className="px-8 py-4 bg-[var(--color-text-primary)] text-[var(--color-surface)] font-semibold rounded-full hover:opacity-80 transition-colors">
              {"Let's work together"}
            </a>
            <a href="https://github.com/josemejias11" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-[var(--color-surface)] text-[var(--color-text-primary)] font-semibold rounded-full hover:bg-white/5 transition-colors border border-[var(--color-surface-border)]">
              View GitHub
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
