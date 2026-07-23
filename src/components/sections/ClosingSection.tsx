"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EditorialPhoto } from "@/components/ui/EditorialPhoto";
import { SplitTextReveal } from "@/components/animation/SplitTextReveal";
import { FadeInView } from "@/components/animation/FadeInView";
import { CLOSING, SITE_CONFIG } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/siteImages";

export function ClosingSection() {
  return (
    <Section theme="blue" className="overflow-hidden" data-dark-nav-surface>
      <EditorialPhoto
        image={SITE_IMAGES.home.closingCta}
        variant="cta-bg"
        sizes="100vw"
      />
      <Container className="relative z-[1]">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <span className="eyebrow text-white/60">{CLOSING.eyebrow}</span>
          </div>

          <div className="md:col-span-9">
            <SplitTextReveal
              text={CLOSING.statement}
              as="p"
              className="text-display max-w-3xl text-white"
            />

            <FadeInView delay={0.2}>
              <p className="mt-8 max-w-xl text-[length:var(--text-body-sm)] leading-relaxed text-white/75">
                {CLOSING.supporting}
              </p>
            </FadeInView>

            <FadeInView delay={0.3}>
              <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-white/15 pt-10">
                <ButtonLink
                  href={CLOSING.cta.href}
                  variant="onBlue"
                  size="md"
                  withArrow
                  className="px-6 py-3"
                >
                  {CLOSING.cta.label}
                </ButtonLink>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="link-micro text-[0.9375rem] font-medium text-white/80 underline decoration-white/25 underline-offset-4 transition-[color,transform,text-decoration-color] duration-200 hover:text-white hover:decoration-white/60"
                >
                  {SITE_CONFIG.email}
                </a>
                <span className="text-[0.9375rem] font-medium text-white/70">
                  {SITE_CONFIG.phone}
                </span>
              </div>
            </FadeInView>
          </div>
        </div>
      </Container>
    </Section>
  );
}
