"use client";

import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 100);
  });

  return (
    <motion.header
      className={cn("sticky inset-x-0 top-0 z-40 w-full", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </motion.header>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      initial={false}
      animate={{
        width: visible ? "40%" : "100%",
        y: visible ? 20 : 0,
        boxShadow: visible
          ? "0 0 0 1px rgba(227, 218, 207, 0.7), 0 18px 40px rgba(32, 26, 24, 0.1), 0 1px 0 rgba(255, 255, 255, 0.7) inset"
          : "0 0 0 0 rgba(0, 0, 0, 0)",
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      style={{
        minWidth: "min(800px, calc(100vw - 2rem))",
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-7xl flex-row items-center justify-between self-start rounded-full border border-transparent bg-paper/80 px-5 py-2 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color] duration-300 lg:flex",
        visible && "border-hairline/70 bg-paper/95",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const pathname = usePathname();

  return (
    <motion.nav
      aria-label="Site içi gezinme"
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center gap-1 text-sm font-medium lg:flex",
        className,
      )}
    >
      {items.map((item, idx) => {
        const active =
          pathname === item.link || pathname.startsWith(`${item.link}/`);

        return (
          <Link
            onMouseEnter={() => setHovered(idx)}
            onClick={onItemClick}
            className={cn(
              "relative inline-flex items-center rounded-full px-4 py-2 transition-colors duration-200",
              active ? "text-seam" : "text-ink/80 hover:text-ink",
            )}
            key={`link-${idx}`}
            href={item.link}
            aria-current={active ? "page" : undefined}
          >
            {hovered === idx && (
              <motion.span
                layoutId="navbar-hovered"
                className="absolute inset-0 h-full w-full rounded-full bg-canvas"
              />
            )}
            <span className="relative z-20">{item.name}</span>
          </Link>
        );
      })}
    </motion.nav>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      initial={false}
      animate={{
        width: visible ? "90%" : "100%",
        paddingRight: visible ? "12px" : "16px",
        paddingLeft: visible ? "12px" : "16px",
        borderRadius: visible ? "1rem" : "2rem",
        y: visible ? 12 : 0,
        boxShadow: visible
          ? "0 0 0 1px rgba(227, 218, 207, 0.7), 0 18px 40px rgba(32, 26, 24, 0.1), 0 1px 0 rgba(255, 255, 255, 0.7) inset"
          : "0 0 0 0 rgba(0, 0, 0, 0)",
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between border border-transparent bg-paper/80 py-2 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color] duration-300 lg:hidden",
        visible && "border-hairline/70 bg-paper/95",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
  onClose,
}: MobileNavMenuProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-nav-panel"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "absolute inset-x-0 top-[calc(100%+0.5rem)] z-50 flex w-full flex-col items-start justify-start gap-2 rounded-2xl border border-hairline/70 bg-paper p-3 shadow-[0_18px_40px_rgba(32,26,24,0.1)]",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls="mobile-nav-panel"
      aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-canvas"
    >
      {isOpen ? (
        <IconX size={20} stroke={1.8} aria-hidden="true" />
      ) : (
        <IconMenu2 size={20} stroke={1.8} aria-hidden="true" />
      )}
    </button>
  );
};

export const NavbarLogo = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative z-20 mr-2 flex shrink-0 items-center px-1 py-1",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
} & (
  | React.ComponentPropsWithoutRef<"a">
  | React.ComponentPropsWithoutRef<"button">
)) => {
  const baseStyles =
    "relative inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full px-5 py-2.5 text-center font-display text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0";

  const variantStyles = {
    primary: "bg-ink text-paper hover:bg-seam",
    secondary: "bg-transparent text-ink hover:bg-canvas",
    dark: "bg-ink-strong text-paper hover:bg-seam",
    gradient: "bg-seam text-paper hover:bg-seam-deep",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
