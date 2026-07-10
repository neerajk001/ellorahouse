"use client";

import {
  Wifi,
  Wind,
  Tv,
  Car,
  ConciergeBell,
  Sparkles,
  BatteryCharging,
  Droplets,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/section-header";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/stagger";

const amenities = [
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "Stay connected throughout your stay.",
  },
  {
    icon: Wind,
    title: "Air Conditioning",
    description: "Cool, comfortable rooms in every season.",
  },
  {
    icon: Tv,
    title: "Television",
    description: "In-room entertainment for quiet evenings.",
  },
  {
    icon: Car,
    title: "Parking",
    description: "Convenient parking for our guests.",
  },
  {
    icon: ConciergeBell,
    title: "Room Service",
    description: "Thoughtful service delivered to your door.",
  },
  {
    icon: Sparkles,
    title: "Daily Housekeeping",
    description: "Fresh linens and tidy spaces every day.",
  },
  {
    icon: BatteryCharging,
    title: "Power Backup",
    description: "Uninterrupted comfort, day or night.",
  },
  {
    icon: Droplets,
    title: "Hot Water",
    description: "Reliable hot water whenever you need it.",
  },
];

export function Amenities() {
  return (
    <Section className="bg-surface">
      <Container>
        <SectionHeader
          title="Amenities"
          description="Everything you need for a comfortable, worry-free stay."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {amenities.map((amenity) => {
            const Icon = amenity.icon;
            return (
              <StaggerItem key={amenity.title}>
                <Card className="flex h-full flex-col items-start gap-4 bg-background p-6">
                  <span className="inline-flex rounded-full bg-primary-subtle p-3 text-primary">
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-h6 font-medium tracking-heading text-text-primary">
                      {amenity.title}
                    </h3>
                    <p className="mt-1 text-small text-text-secondary">
                      {amenity.description}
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
