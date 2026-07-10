"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/section-header";

export function Cta() {
  return (
    <Section className="bg-surface">
      <Container className="max-w-3xl">
        <div className="flex flex-col items-center">
          <SectionHeader
            title="Ready for Your Stay?"
            description="Book directly with us for the best rates and a seamless arrival experience. We look forward to welcoming you."
          />
          <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Button href="/#contact" variant="primary" size="lg">
              Reserve Your Room
            </Button>
            <Button href="tel:+919876543210" variant="outline" size="lg">
              Call Now
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
