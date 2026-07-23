"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  DepartmentCard,
  DepartmentChartConnectors,
} from "@/components/sections/services/DepartmentCard";
import { SERVICES_PAGE } from "@/lib/constants";
import { splitTextToLines } from "@/lib/utils";

export function ServicesDepartmentsSection() {
  const { eyebrow, heading, intro, items } = SERVICES_PAGE.departments;
  const headingLines = splitTextToLines(heading);
  const [head, ...branches] = items;
  const branchCount = branches.length;

  return (
    <Section
      theme="canvas"
      id="departments"
      divider
      data-services-departments
      className="services-departments"
    >
      <Container>
        <header
          data-dept-header
          className="mx-auto max-w-3xl text-center"
        >
          <div
            data-dept-intro
            className="flex items-center justify-center gap-6"
          >
            <div
              aria-hidden
              className="h-px w-12 origin-right bg-[var(--color-line)] md:w-16"
            />
            <span className="eyebrow text-primary">{eyebrow}</span>
            <div
              aria-hidden
              className="h-px w-12 origin-left bg-[var(--color-line)] md:w-16"
            />
          </div>

          <h2
            data-dept-heading
            className="mt-6 font-serif text-[clamp(2.125rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-[var(--color-hero-blue)] [text-wrap:balance]"
          >
            {headingLines.map((line, i) => (
              <span key={i} className="split-line">
                <span className="split-line-inner">{line}</span>
              </span>
            ))}
          </h2>

          <p
            data-dept-intro
            className="mx-auto mt-7 max-w-2xl text-[length:var(--text-body-sm)] leading-relaxed text-ink-soft"
          >
            {intro}
          </p>
        </header>

        <div
          data-dept-grid
          className="services-dept-chart mx-auto mt-16 max-w-[72rem] lg:mt-20"
          style={{ ["--dept-count" as string]: branchCount }}
        >
          <div className="services-dept-chart__head-row">
            <DepartmentCard dept={head} isHead className="services-dept-chart__head-card" />
          </div>

          <div
            aria-hidden
            className="services-dept-chart__mobile-spine lg:hidden"
          />

          <DepartmentChartConnectors
            branchCount={branchCount}
            className="services-dept-chart__svg--desktop hidden lg:block"
          />

          <ul className="services-dept-chart__branches list-none p-0">
            {branches.map((dept) => (
              <li key={dept.id} className="min-h-[17.5rem]">
                <DepartmentCard dept={dept} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
