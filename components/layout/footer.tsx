import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Phone, Mail, MessageCircle } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/#rooms", label: "Rooms" },
  { href: "/#amenities", label: "Amenities" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact" },
];

const contact = [
  {
    icon: Phone,
    label: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: Mail,
    label: "hello@ellora.com",
    href: "mailto:hello@ellora.com",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/919876543210",
  },
];

export function Footer() {
  return (
    <footer className="bg-text-primary text-text-inverse">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-5">
            <Link
              href="/"
              className="text-lg font-medium tracking-heading text-text-inverse"
            >
              Ellora Guest House
            </Link>
            <p className="max-w-xs text-small leading-relaxed text-white/70">
              A comfortable and affordable stay in Borivali, welcoming guests
              with warmth and care since 1990.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="flex flex-col gap-5">
            <h3 className="text-h6 font-medium tracking-heading text-text-inverse">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-small text-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div className="flex flex-col gap-5">
            <h3 className="text-h6 font-medium tracking-heading text-text-inverse">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              {contact.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-2 text-small text-white/70 transition-colors duration-200 hover:text-white"
                    >
                      <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4 — Location */}
          <div className="flex flex-col gap-5">
            <h3 className="text-h6 font-medium tracking-heading text-text-inverse">
              Location
            </h3>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Ellora+Guest+House+Borivali+Mumbai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Ellora Guest House on Google Maps"
              className="block overflow-hidden rounded-card border border-white/10 transition-colors duration-200 hover:bg-white/5"
            >
              <div className="flex aspect-video flex-col items-center justify-center gap-2 bg-white/5 p-4 text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-primary"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-caption font-medium tracking-label uppercase text-white/70">
                  Google Maps
                </span>
              </div>
            </a>
            <address className="not-italic text-small leading-relaxed text-white/70">
              Ellora Guest House
              <br />
              Borivali West, Mumbai
              <br />
              Maharashtra, India
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-caption font-medium tracking-label uppercase text-white/50">
            © {new Date().getFullYear()} Ellora Guest House. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/#"
              className="text-caption font-medium tracking-label uppercase text-white/50 transition-colors duration-200 hover:text-white"
            >
              Privacy
            </Link>
            <Link
              href="/#"
              className="text-caption font-medium tracking-label uppercase text-white/50 transition-colors duration-200 hover:text-white"
            >
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
