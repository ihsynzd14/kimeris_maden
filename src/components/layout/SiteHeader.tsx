import SiteNavbar, {
  type NavItem,
} from "@/components/navigation/SiteNavbar";

export const NAV_ITEMS: NavItem[] = [
  { href: "/about", label: "Kurumsal" },
  { href: "/activities", label: "Faaliyetlerimiz" },
  { href: "/sustainability", label: "Sürdürülebilirlik" },
  { href: "/careers", label: "Kariyer" },
  { href: "/news", label: "Haberler" },
];

export default function SiteHeader() {
  return <SiteNavbar items={NAV_ITEMS} />;
}
