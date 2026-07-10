"use client";

import { Train, TrainFront, Trees, Plane, ShoppingBag } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { FadeUp } from "@/components/motion/fade-up";
import { SectionHeader } from "@/components/section-header";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/stagger";

const attractions = [
  {
    icon: Train,
    title: "Borivali Railway Station",
    distance: "1.2 km",
    time: "5 min drive",
  },
  {
    icon: TrainFront,
    title: "Metro Station",
    distance: "1.5 km",
    time: "6 min drive",
  },
  {
    icon: Trees,
    title: "Sanjay Gandhi National Park",
    distance: "4 km",
    time: "12 min drive",
  },
  {
    icon: Plane,
    title: "Airport",
    distance: "18 km",
    time: "45 min drive",
  },
  {
    icon: ShoppingBag,
    title: "Shopping Centres",
    distance: "0.8 km",
    time: "3 min drive",
  },
];

export function Nearby() {
  return (
    <Section className="bg-surface">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Map placeholder */}
          <FadeUp className="h-full">
            <div className="relative flex aspect-[4/3] h-full min-h-[24rem] flex-col items-center justify-center overflow-hidden rounded-card border border-border bg-border-subtle lg:aspect-auto">
              <div className="flex flex-col items-center gap-3 text-text-secondary">
                <div className="inline-flex rounded-full bg-surface p-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8 text-primary"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span className="text-body font-medium">Google Maps</span>
                <span className="text-small text-text-muted">
                  Map placeholder — integrate your API key here
                </span>
              </div>
            </div>
          </FadeUp>

          {/* Attractions list */}
          <div className="flex flex-col">
            <SectionHeader
              title="Nearby Attractions"
              description="Everything you need is within easy reach of Ellora Guest House."
            />

            <StaggerContainer className="mt-10 flex flex-col gap-4">
              {attractions.map((attraction) => {
                const Icon = attraction.icon;
                return (
                  <StaggerItem key={attraction.title}>
                    <Card className="flex items-start gap-4 bg-background p-5">
                      <span className="inline-flex rounded-button bg-primary-subtle p-2.5 text-primary">
                        <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="flex flex-1 flex-col">
                        <h3 className="text-h6 font-medium tracking-heading text-text-primary">
                          {attraction.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-small text-text-secondary">
                          <span>{attraction.distance}</span>
                          <span className="h-1 w-1 rounded-full bg-text-muted" />
                          <span>{attraction.time}</span>
                        </div>
                      </div>
                    </Card>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </Container>
    </Section>
  );
}
