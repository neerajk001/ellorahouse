"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

export interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const underlineVariants = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1 },
};

export function NavLink({ href, children, onClick }: NavLinkProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const isActive =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <motion.div
      className="relative inline-flex"
      initial="rest"
      animate={isActive ? "hover" : "rest"}
      whileHover="hover"
    >
      <Link
        href={href}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
        className="py-2 text-sm font-medium text-text-primary transition-colors duration-200 hover:text-text-secondary"
      >
        {children}
      </Link>
      <motion.span
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-text-primary"
        variants={underlineVariants}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
      />
    </motion.div>
  );
}
