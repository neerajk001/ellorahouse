"use client";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormGroup } from "@/components/ui/form-group";
import { FadeUp } from "@/components/motion/fade-up";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/stagger";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1920&q=80"
          alt="A bright, modern hotel room with crisp white linens"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Elegant non-gradient overlay */}
        <div className="absolute inset-0 bg-text-primary/35" />
      </div>

      {/* Content */}
      <Container className="relative z-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column */}
          <StaggerContainer className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <StaggerItem>
              <Badge variant="inverse">Since 1990</Badge>
            </StaggerItem>

            <StaggerItem className="mt-6 max-w-xl">
              <h1 className="text-h1 font-medium tracking-heading text-text-inverse">
                Comfortable & Affordable Stay in Borivali
              </h1>
            </StaggerItem>

            <StaggerItem className="mt-6 max-w-lg">
              <p className="text-body-lg text-white/90">
                Ellora Guest House offers a warm, well-appointed retreat in the
                heart of Borivali. Thoughtful service, clean modern rooms, and
                a peaceful atmosphere — everything you need for a relaxing
                stay.
              </p>
            </StaggerItem>

            <StaggerItem className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Button href="/#contact" variant="primary" size="lg">
                Book Your Stay
              </Button>
              <Button href="tel:+919876543210" variant="inverse" size="lg">
                Call Now
              </Button>
            </StaggerItem>
          </StaggerContainer>

          {/* Right column — booking card */}
          <FadeUp delay={0.3} className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md border-white/10 bg-white/95 p-8">
              <h2 className="text-h4 font-medium tracking-heading text-text-primary">
                Check Availability
              </h2>
              <p className="mt-2 text-body text-text-secondary">
                Find the perfect room for your dates.
              </p>

              <form
                className="mt-8 grid gap-5"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormGroup>
                    <Label htmlFor="check-in">Check-in</Label>
                    <Input
                      id="check-in"
                      type="date"
                      placeholder="Check-in"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label htmlFor="check-out">Check-out</Label>
                    <Input
                      id="check-out"
                      type="date"
                      placeholder="Check-out"
                    />
                  </FormGroup>
                </div>

                <FormGroup>
                  <Label htmlFor="guests">Guests</Label>
                  <Input
                    id="guests"
                    type="number"
                    min={1}
                    max={10}
                    defaultValue={2}
                  />
                </FormGroup>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Search Rooms
                </Button>
              </form>
            </Card>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
