import { Phone, MessageCircle, CalendarCheck } from "lucide-react";

const actions = [
  {
    label: "Call",
    href: "tel:+919876543210",
    icon: Phone,
    primary: false,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919876543210",
    icon: MessageCircle,
    primary: false,
  },
  {
    label: "Book Now",
    href: "/#contact",
    icon: CalendarCheck,
    primary: true,
  },
];

export function MobileBookingBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-surface md:hidden">
      <nav
        className="grid h-14 grid-cols-3 divide-x divide-border"
        aria-label="Mobile booking actions"
      >
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <a
              key={action.label}
              href={action.href}
              target={action.href.startsWith("http") ? "_blank" : undefined}
              rel={
                action.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className={`flex min-h-[56px] flex-col items-center justify-center gap-1 transition-colors duration-200 ${
                action.primary
                  ? "bg-primary text-text-inverse hover:bg-primary-hover"
                  : "text-text-primary hover:bg-background"
              }`}
            >
              <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
              <span className="text-caption font-medium tracking-label uppercase">
                {action.label}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
