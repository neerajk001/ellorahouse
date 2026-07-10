"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFocusTrap } from "@/lib/use-focus-trap";
import type { Room } from "@/components/room-card";

export interface RoomDrawerProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: () => void;
}

const amenities = [
  "Air Conditioning",
  "Free WiFi",
  "Television",
  "Attached Bathroom",
  "Daily Housekeeping",
];

export function RoomDrawer({ room, isOpen, onClose, onBook }: RoomDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  useFocusTrap(panelRef, isOpen);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleBook = () => {
    onClose();
    onBook();
  };

  return (
    <AnimatePresence>
      {isOpen && room && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[70] bg-text-primary/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
            onClick={onClose}
            role="presentation"
          />

          {/* Drawer */}
          <motion.div
            ref={panelRef}
            className="fixed bottom-0 left-0 right-0 z-[70] flex max-h-[85vh] flex-col overflow-y-auto rounded-t-card bg-surface p-6 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] md:bottom-auto md:left-auto md:right-0 md:top-0 md:h-full md:max-h-none md:w-full md:max-w-[420px] md:rounded-none md:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
            initial={isMobile ? { y: "100%" } : { x: "100%" }}
            animate={isMobile ? { y: 0 } : { x: 0 }}
            exit={isMobile ? { y: "100%" } : { x: "100%" }}
            transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-drawer-title"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-button text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              aria-label="Close room details"
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/3] overflow-hidden rounded-card">
              <Image
                src={room.image}
                alt={room.title}
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 flex flex-col gap-5">
              <div>
                <h2
                  id="room-drawer-title"
                  className="text-h4 font-medium tracking-heading text-text-primary"
                >
                  {room.title}
                </h2>
                <p className="mt-2 text-body text-text-secondary">
                  {room.description}
                </p>
              </div>

              <div>
                <h3 className="text-h6 font-medium tracking-heading text-text-primary">
                  Amenities
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2 text-small text-text-secondary"
                    >
                      <Check size={16} strokeWidth={2} className="text-primary" aria-hidden="true" />
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-card border border-border p-4">
                  <p className="text-caption font-medium tracking-label uppercase text-text-muted">
                    Price per night
                  </p>
                  <p className="mt-1 text-h5 font-medium text-text-primary">
                    {room.price}
                  </p>
                </div>
                <div className="rounded-card border border-border p-4">
                  <p className="text-caption font-medium tracking-label uppercase text-text-muted">
                    Occupancy
                  </p>
                  <p className="mt-1 text-h5 font-medium text-text-primary">
                    2 Guests
                  </p>
                </div>
                <div className="rounded-card border border-border p-4">
                  <p className="text-caption font-medium tracking-label uppercase text-text-muted">
                    Room size
                  </p>
                  <p className="mt-1 text-h5 font-medium text-text-primary">
                    220 sq ft
                  </p>
                </div>
                <div className="rounded-card border border-border p-4">
                  <p className="text-caption font-medium tracking-label uppercase text-text-muted">
                    House rules
                  </p>
                  <p className="mt-1 text-h5 font-medium text-text-primary">
                    No smoking
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1 rounded-card border border-border p-4 text-center">
                  <p className="text-caption font-medium tracking-label uppercase text-text-muted">
                    Check-in
                  </p>
                  <p className="mt-1 text-body font-medium text-text-primary">
                    12:00 PM
                  </p>
                </div>
                <div className="flex-1 rounded-card border border-border p-4 text-center">
                  <p className="text-caption font-medium tracking-label uppercase text-text-muted">
                    Check-out
                  </p>
                  <p className="mt-1 text-body font-medium text-text-primary">
                    11:00 AM
                  </p>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-3">
                <Button onClick={handleBook} variant="primary">
                  Book Now
                </Button>
                <Button onClick={onClose} variant="outline">
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
