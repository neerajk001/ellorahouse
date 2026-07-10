"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { ImageReveal } from "@/components/motion/image-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/stagger";

const values = [
  "Experience",
  "Comfort",
  "Location",
  "Cleanliness",
  "Reliability",
];

const stats = [
  { value: "35+", label: "Years" },
  { value: "1000+", label: "Happy Guests" },
  { value: "24×7", label: "Reception" },
];

export function About() {
  return (
    <Section className="bg-background">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <ImageReveal className="aspect-[4/5] overflow-hidden rounded-card lg:aspect-square">
            <Image
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
              alt="The elegant exterior of Ellora Guest House"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </ImageReveal>

          {/* Content */}
          <StaggerContainer className="flex flex-col">
            <StaggerItem>
              <Badge variant="primary">About Us</Badge>
            </StaggerItem>

            <StaggerItem className="mt-6">
              <h2 className="text-h2 font-medium tracking-heading text-text-primary">
                Serving Guests Since 1990
              </h2>
            </StaggerItem>

            <StaggerItem className="mt-6">
              <p className="max-w-xl text-body-lg text-text-secondary">
                For over three decades, Ellora Guest House has been a trusted
                name in Borivali hospitality. We combine timeless service with
                modern comfort, creating a welcoming retreat for travellers,
                families, and professionals alike.
              </p>
            </StaggerItem>

            <StaggerItem className="mt-10">
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {values.map((value) => (
                  <div
                    key={value}
                    className="flex items-center gap-3 text-body font-medium text-text-primary"
                  >
                    <span className="inline-flex rounded-full bg-primary-subtle p-1 text-primary">
                      <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {value}
                  </div>
                ))}
              </div>
            </StaggerItem>

            <StaggerItem className="mt-14">
              <div className="flex divide-x divide-border">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col px-6 first:pl-0 last:pr-0 sm:px-8">
                    <span className="text-h3 font-medium tracking-heading text-text-primary">
                      {stat.value}
                    </span>
                    <span className="mt-1 text-caption font-medium tracking-label uppercase text-text-secondary">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}
