import React from 'react';

interface SectionWrapperProps {
  children: React.ReactNode;
  top: string;
  zIndex: number;
  marginBottom?: string;
  /**
   * Enables the stacked "slide over the previous card" effect.
   * Only use it for cards that are shorter than the viewport: a sticky card
   * taller than the screen never reveals its bottom, and the next card
   * slides over it. Cards that can be taller than the viewport (long text,
   * many entries) must leave this off.
   */
  stack?: boolean;
}

export default function SectionWrapper({ children, top, zIndex, marginBottom, stack = false }: SectionWrapperProps) {
  const base =
    'w-full rounded-[2rem] bg-[var(--color-surface)] border border-[var(--color-surface-border)] shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.05)] p-8 md:p-12';
  // Stacking is limited to large screens: on short or narrow viewports even
  // "short" cards can exceed the viewport height, so they render as normal blocks.
  // Class names are written out in full because Tailwind only generates classes
  // it can find as complete strings in the source.
  const stacked =
    'mb-8 [@media(min-height:900px)_and_(min-width:768px)]:sticky [@media(min-height:900px)_and_(min-width:768px)]:mb-[var(--stack-gap)]';

  return (
    <div
      className={`${base} ${stack ? stacked : 'mb-8'}`}
      style={
        stack
          ? ({ top, zIndex, '--stack-gap': marginBottom ?? '0px' } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
