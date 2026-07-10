"use client";

import {
  CalendarDays,
  Headset,
  MapPin,
  Sparkles,
  Users,
  Wifi,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/section-header";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/stagger";

const reasons = [
  {
    icon: CalendarDays,
    title: "35+ Years of Hospitality",
    description: "Trusted by generations of travellers since 1990.",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Easy access to Borivali station, markets, and dining.",
  },
  {
    icon: Headset,
    title: "24×7 Reception",
    description: "Round-the-clock assistance for every guest need.",
  },
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "Stay connected with fast, complimentary internet.",
  },
  {
    icon: Sparkles,
    title: "Clean Rooms",
    description: "Impeccable housekeeping and fresh linens every day.",
  },
  {
    icon: Users,
    title: "Family Friendly",
    description: "Spacious rooms and a welcoming stay for everyone.",
  },
];

export function Trust() {
  return (
    <Section className="bg-background">
      <Container>
        <SectionHeader
          title="Why Guests Choose Ellora"
          description="A stay built on comfort, convenience, and genuine care."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <StaggerItem key={reason.title}>
                <Card className="flex h-full flex-col items-start gap-4 bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm lg:p-8">
                  <div className="inline-flex rounded-button bg-primary-subtle p-3 text-primary">
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-h6 font-medium tracking-heading text-text-primary">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-body text-text-secondary">
                      {reason.description}
                    </p>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
