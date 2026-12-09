import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/data/bunker";
import { WhatsAppIcon } from "./brand-icons";

const LINKS = [
  { href: "#experience", label: "L'expérience" },
  { href: "#evenements", label: "Soirées match" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#infos", label: "Infos" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-16 border-b border-transparent transition-colors md:h-[76px]",
          (scrolled || open) && "border-border bg-background/95 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-6 px-5 md:px-10">
          <a href="#top" className="flex flex-col leading-none" aria-label="Restaurant Bunker, retour en haut">
            <b className="font-display text-[30px] font-extrabold leading-[.9] tracking-[.08em]">BUNKER</b>
            <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[.32em] text-primary">Restaurant</span>
          </a>
          <nav aria-label="Navigation principale" className="hidden gap-7 lg:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}
                className="relative py-2 text-[15px] font-medium text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-foreground hover:after:scale-x-100">
                {l.label}
              </a>
            ))}
          </nav>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener"
            className="hidden h-11 items-center rounded-md bg-primary px-5 text-[15px] font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-[#f0c674] active:translate-y-0 lg:inline-flex">
            Réserver une table
          </a>
          <button type="button" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid size-12 place-items-center rounded-md border border-border lg:hidden">
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      <nav id="menu-mobile" aria-label="Menu mobile"
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col gap-1 bg-background px-5 pb-10 pt-8 transition-[opacity,transform,visibility] duration-200 lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        )}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}
            className="border-b border-border py-2 font-display text-[44px] font-extrabold uppercase leading-tight hover:text-primary">
            {l.label}
          </a>
        ))}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener" onClick={() => setOpen(false)}
          className="mt-auto inline-flex h-14 items-center justify-center gap-2.5 rounded-md bg-primary font-bold text-primary-foreground">
          <WhatsAppIcon className="size-5" /> Réserver sur WhatsApp
        </a>
      </nav>
    </>
  );
}
