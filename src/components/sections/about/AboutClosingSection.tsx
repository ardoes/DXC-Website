"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ABOUT_PAGE } from "@/lib/constants";
import { splitTextToLines } from "@/lib/utils";

export function AboutClosingSection() {
  const { eyebrow, statement, supporting, cta } = ABOUT_PAGE.closing;
  const statementLines = splitTextToLines(statement);

  return (
    <Section
      theme="blue"
      padding="none"
      data-about-closing
      data-dark-nav-surface
      className="relative overflow-hidden"
    >
      <div className="relative">
        <div
          data-closing-wash
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_80%_20%,rgba(255,255,255,0.14),transparent_55%)]"
        />

        <Container className="relative z-[1] py-[var(--space-section-y)]">
          <div className="mx-auto max-w-4xl text-center">
            <span
              data-closing-intro
              className="eyebrow text-white/55"
            >
              {eyebrow}
            </span>

            <p
              data-closing-statement
              className="mx-auto mt-8 font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.12] tracking-[-0.02em] text-white [text-wrap:balance]"
            >
              {statementLines.map((line, i) => (
                <span key={i} className="split-line">
                  <span className="split-line-inner">{line}</span>
                </span>
              ))}
            </p>

            <p
              data-closing-intro
              className="mx-auto mt-8 max-w-2xl text-[length:var(--text-body-sm)] leading-relaxed text-white/70"
            >
              {supporting}
            </p>

            <div className="mt-12 flex justify-center md:mt-14">
              <ButtonLink
                href={cta.href}
                variant="onBlue"
                size="lg"
                withArrow
                data-closing-cta
                className="gap-3 px-8 py-4 will-change-transform"
              >
                {cta.label}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
