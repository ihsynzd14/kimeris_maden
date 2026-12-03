"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Wordmark from "@/components/ui/Wordmark";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  Navbar,
  NavbarButton,
  NavbarLogo,
  NavItems,
} from "@/components/ui/resizable-navbar";
import { cn } from "@/lib/utils";

export type NavItem = { href: string; label: string };

export default function SiteNavbar({ items }: { items: NavItem[] }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = items.map((item) => ({
    name: item.label,
    link: item.href,
  }));

  return (
    <Navbar>
      {/* Desktop navigation */}
      <NavBody>
        <NavbarLogo>
          <Wordmark className="h-12 w-12" />
        </NavbarLogo>
        <NavItems items={navItems} />
        <div className="relative z-20 flex shrink-0 items-center gap-2">
          <NavbarButton as={Link} href="/contact" variant="primary">
            İletişim
          </NavbarButton>
        </div>
      </NavBody>

      {/* Mobile navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo className="mr-0">
            <Wordmark className="h-11 w-11" />
          </NavbarLogo>
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          <nav
            aria-label="Mobil gezinme"
            className="flex w-full flex-col gap-1"
          >
            {items.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 w-full items-center rounded-xl px-4 text-[15px] font-medium transition-colors duration-200 hover:bg-canvas",
                    active ? "text-seam" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <NavbarButton
            as={Link}
            href="/contact"
            variant="primary"
            className="mt-1 w-full"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            İletişim
          </NavbarButton>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
