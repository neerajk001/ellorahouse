"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFocusTrap } from "@/lib/use-focus-trap";

export interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, isOpen);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-text-primary/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            ref={panelRef}
            className="relative w-full max-w-md rounded-card bg-surface p-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-button text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              aria-label="Close booking modal"
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <h2
              id="booking-modal-title"
              className="text-h4 font-medium tracking-heading text-text-primary"
            >
              Reserve Your Stay
            </h2>

            <div className="mt-5 space-y-4 text-body text-text-secondary">
              <p>
                Thank you for exploring our redesigned concept.
              </p>
              <p>
                This booking experience is currently a UI demonstration
                prepared for Ellora Guest House.
              </p>
              <p>
                For reservations, please contact the hotel directly.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Button href="tel:+919876543210" variant="primary">
                Call Now
              </Button>
              <Button
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                WhatsApp
              </Button>
              <Button onClick={onClose} variant="outline">
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
