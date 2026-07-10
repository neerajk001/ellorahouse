"use client";

import { useState } from "react";
import { Wind, Tv, Wifi, Bath } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { RoomCard } from "@/components/room-card";
import { BookingModal } from "@/components/booking-modal";
import { RoomDrawer } from "@/components/room-drawer";
import { SectionHeader } from "@/components/section-header";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/stagger";

const rooms = [
  {
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    title: "Deluxe Double Room",
    description:
      "A spacious, well-lit room with a plush double bed and modern finishes.",
    price: "₹2,500",
    amenities: [
      { icon: <Wind size={16} strokeWidth={1.5} />, label: "AC" },
      { icon: <Tv size={16} strokeWidth={1.5} />, label: "TV" },
      { icon: <Wifi size={16} strokeWidth={1.5} />, label: "WiFi" },
      { icon: <Bath size={16} strokeWidth={1.5} />, label: "Bath" },
    ],
  },
  {
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    title: "Standard Room",
    description:
      "A comfortable, affordable choice with everything you need for a restful night.",
    price: "₹1,800",
    amenities: [
      { icon: <Wind size={16} strokeWidth={1.5} />, label: "AC" },
      { icon: <Wifi size={16} strokeWidth={1.5} />, label: "WiFi" },
      { icon: <Bath size={16} strokeWidth={1.5} />, label: "Bath" },
    ],
  },
  {
    image:
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80",
    title: "Family Suite",
    description:
      "Extra space for families, with thoughtful amenities and a relaxed atmosphere.",
    price: "₹3,200",
    amenities: [
      { icon: <Wind size={16} strokeWidth={1.5} />, label: "AC" },
      { icon: <Tv size={16} strokeWidth={1.5} />, label: "TV" },
      { icon: <Wifi size={16} strokeWidth={1.5} />, label: "WiFi" },
      { icon: <Bath size={16} strokeWidth={1.5} />, label: "Bath" },
    ],
  },
];

export function Rooms() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[number] | null>(
    null
  );

  return (
    <Section className="bg-background">
      <Container>
        <SectionHeader
          title="Our Rooms"
          description="Thoughtfully designed spaces for every kind of traveller."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {rooms.map((room) => (
            <StaggerItem key={room.title}>
              <RoomCard
                image={room.image}
                title={room.title}
                description={room.description}
                amenities={room.amenities}
                price={room.price}
                onBook={() => setBookingOpen(true)}
                onViewDetails={() => setSelectedRoom(room)}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <RoomDrawer
        room={selectedRoom}
        isOpen={!!selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onBook={() => {
          setSelectedRoom(null);
          setBookingOpen(true);
        }}
      />
    </Section>
  );
}
