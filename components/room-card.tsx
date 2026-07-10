"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ImageReveal } from "@/components/motion/image-reveal";

export interface Amenity {
  icon: React.ReactNode;
  label: string;
}

export interface Room {
  image: string;
  title: string;
  description: string;
  price: string;
}

export interface RoomCardProps extends Room {
  amenities: Amenity[];
  onBook?: () => void;
  onViewDetails?: () => void;
}

export function RoomCard({
  image,
  title,
  description,
  amenities,
  price,
  onBook,
  onViewDetails,
}: RoomCardProps) {
  return (
    <Card className="group overflow-hidden p-0 transition-all duration-200 hover:-translate-y-1 hover:shadow-sm">
      {/* Image */}
      <ImageReveal className="aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </ImageReveal>

      {/* Content */}
      <div className="flex flex-col gap-4 p-6 lg:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-h5 font-medium tracking-heading text-text-primary">
            {title}
          </h3>
          <span className="shrink-0 text-h6 font-medium text-primary">
            {price}
            <span className="ml-1 text-small font-normal text-text-secondary">
              / night
            </span>
          </span>
        </div>

        <p className="text-body text-text-secondary">{description}</p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-3">
          {amenities.map((amenity) => (
            <div
              key={amenity.label}
              className="inline-flex items-center gap-1.5 text-small text-text-secondary"
            >
              <span className="text-primary">{amenity.icon}</span>
              {amenity.label}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button
            onClick={onBook}
            variant="primary"
            className="w-full sm:w-auto"
          >
            Book Now
          </Button>
          <Button
            onClick={onViewDetails}
            variant="outline"
            className="w-full sm:w-auto"
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
}
