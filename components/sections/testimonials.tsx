"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/section-header";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/stagger";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    review:
      "A wonderful stay. The rooms were spotless, the staff was courteous, and the location made everything so convenient.",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Rohan Mehta",
    location: "Pune",
    review:
      "Great value for money. Clean rooms, reliable WiFi, and 24×7 support. I will definitely book again on my next trip.",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Ananya Desai",
    location: "Bangalore",
    review:
      "Ellora Guest House feels like a home away from home. Quiet, comfortable, and close to the station and park.",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-primary">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={16}
          strokeWidth={0}
          fill="currentColor"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section className="bg-background">
      <Container>
        <SectionHeader
          title="What Our Guests Say"
          description="Real experiences from travellers who stayed with us."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-16">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.name}>
              <Card className="flex h-full flex-col gap-5 bg-surface p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-sm">
                <Stars />
                <p className="flex-1 text-body text-text-primary">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.photo}
                      alt={testimonial.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-h6 font-medium tracking-heading text-text-primary">
                      {testimonial.name}
                    </p>
                    <p className="text-small text-text-secondary">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
