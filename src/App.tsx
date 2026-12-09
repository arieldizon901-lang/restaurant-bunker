import { Clock, MapPin, Sofa, Tv, UtensilsCrossed } from "lucide-react";
import { Component as SpotlightHero } from "@/components/ui/minimalist-spotlight-hero-with-kinetic-typography";
import { LayoutGrid } from "@/components/ui/layout-grid";
import { Header } from "@/components/site/header";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/site/brand-icons";
import { EVENTS, MENU, PHOTOS, PHOTO_CREDITS, SOCIALS, WHATSAPP_URL, formatFcfa } from "@/data/bunker";

const openWhatsApp = () => window.open(WHATSAPP_URL, "_blank", "noopener");
const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const wrap = "mx-auto w-full max-w-[1200px] px-5 md:px-10";
const section = "py-[88px] md:py-32";
const kicker = "inline-flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[.18em] text-primary before:h-0.5 before:w-7 before:bg-pitch";
const h2 = "font-display text-[clamp(44px,11vw,88px)] font-extrabold uppercase leading-[.95]";
const btnGold = "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md bg-primary px-6 font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-[#f0c674] active:translate-y-0 active:scale-[.98]";
const btnGhost = "inline-flex min-h-[52px] items-center justify-center rounded-md border-2 border-foreground/50 px-6 font-bold transition hover:-translate-y-0.5 hover:border-primary hover:text-[#f0c674] active:translate-y-0";

function SectionHead({ k, title, id, text }: { k: string; title: string; id: string; text: string }) {
  return (
    <div className="mb-11 grid gap-[18px] md:grid-cols-2 md:items-end md:gap-10">
      <span className={`${kicker} md:col-span-2`}>{k}</span>
      <h2 id={id} className={h2}>{title}</h2>
      <p className="max-w-[560px] text-muted-foreground">{text}</p>
    </div>
  );
}

/* ---------- 1. Hero : composant Spotlight Hero ---------- */
function Hero() {
  return (
    <div id="top" className="relative isolate overflow-hidden">
      {/* À REMPLACER : photo d'une vraie soirée match au Bunker */}
      <img
        src={PHOTOS.heroFans(960)}
        srcSet={`${PHOTOS.heroFans(960)} 960w, ${PHOTOS.heroFans(1920)} 1920w`}
        sizes="100vw" fetchPriority="high" decoding="async"
        alt="Supporters debout devant un match diffusé sur grand écran, dans une salle aux lumières tamisées"
        className="absolute inset-0 -z-20 size-full object-cover object-[58%_40%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(13,14,15,.7)_0%,rgba(13,14,15,.45)_40%,rgba(13,14,15,.8)_75%,#0d0e0f_100%)]" />
      <SpotlightHero
        eyebrow="Soirées match · Cocody Angré"
        headline="Vivez le match en grand."
        subheadline="Grand écran, grillades, plats ivoiriens et cocktails maison dans une ambiance lounge, au restaurant du Bunker Fitness & Spa."
        primaryCtaLabel="Réserver sur WhatsApp"
        secondaryCtaLabel="Voir le menu"
        onPrimaryClick={openWhatsApp}
        onSecondaryClick={() => goTo("menu")}
        className="min-h-svh bg-transparent pb-28 pt-32 [&_h1]:font-display [&_h1]:text-[clamp(64px,18vw,150px)] [&_h1]:font-extrabold [&_h1]:uppercase [&_h1]:leading-[.86] [&_h1]:tracking-normal [&_h1_span:nth-child(n+4)]:text-primary [&_p]:text-[#e4ddd1] [&_button]:h-[52px] [&_button]:text-base [&_button]:font-bold"
      />
      <p className="absolute inset-x-0 bottom-6 pl-5 pr-24 text-left text-sm text-muted-foreground sm:px-5 sm:text-center">
        <MapPin className="mr-1.5 inline size-4 text-pitch" aria-hidden="true" />
        <strong className="text-foreground">Carrefour Golgotha</strong>, face à la station Petro Ivoire
      </p>
    </div>
  );
}

/* ---------- 2. L'expérience ---------- */
const POINTS = [
  { icon: Tv, title: "Matchs sur grand écran", text: "Ligue des champions, CAN, championnats européens : les grandes affiches en direct, avec le son et l'ambiance d'un stade." },
  { icon: UtensilsCrossed, title: "Cuisine maison", text: "Grillades, attiéké, alloco et burgers préparés sur place, à partager entre amis pendant la mi-temps." },
  { icon: Sofa, title: "Ambiance lounge", text: "Lumières tamisées, fauteuils confortables et cocktails : on reste bien après le coup de sifflet final." },
];

function Experience() {
  return (
    <section id="experience" aria-labelledby="xp-title" className={section}>
      <div className={`${wrap} grid gap-10 md:grid-cols-[5fr_6fr] md:items-center md:gap-[72px]`}>
        {/* À REMPLACER : photo de la salle le soir */}
        <div className="group aspect-[4/5] overflow-hidden rounded-md bg-card">
          <img src={PHOTOS.cocktailEvening} loading="lazy" decoding="async" width={960} height={640}
            alt="Cocktail posé sur une table en bois, lampe tamisée et salle animée en arrière-plan"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
        <div>
          <span className={kicker}>L'expérience Bunker</span>
          <h2 id="xp-title" className={`${h2} mb-7 mt-[18px]`}>Un match, une table, une soirée.</h2>
          <ul className="grid">
            {POINTS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="grid grid-cols-[64px_1fr] gap-[18px] border-t border-border py-7 last:border-b">
                <span className="font-display text-[44px] font-extrabold leading-none text-primary" aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3 className="mb-2 flex items-center gap-2.5 font-display text-[30px] font-extrabold uppercase leading-none">
                    <Icon className="size-6 text-pitch" aria-hidden="true" />{title}
                  </h3>
                  <p className="text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-7 rounded-md border-l-[3px] border-pitch-deep bg-card px-5 py-[18px] text-[15px] text-muted-foreground">
            <strong className="text-foreground">Sport puis repas sur place :</strong> le restaurant est rattaché au Bunker Fitness & Spa, à la même adresse.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Soirées match & événements (exemples) ---------- */
function Events() {
  return (
    <section id="evenements" aria-labelledby="ev-title" className={`${section} border-y border-border bg-card`}>
      <div className={wrap}>
        <SectionHead id="ev-title" k="Au programme" title="Soirées match & événements"
          text="Réservez votre table avant les grandes affiches : les meilleures places partent vite. Programme donné à titre d'exemple." />
        <div className="grid gap-[18px] md:grid-cols-3 md:gap-[22px]">
          {EVENTS.map((e) => (
            <article key={e.titre}
              className="relative flex flex-col gap-4 rounded-md border border-border bg-background px-6 pb-6 pt-7 transition hover:-translate-y-0.5 hover:border-primary/55 before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:rounded-t-md before:bg-[linear-gradient(90deg,#1e7a4c_40%,#d9a94e_40%)]">
              <span className="self-start rounded-[3px] bg-primary px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-primary-foreground">Exemple</span>
              <span className="flex items-center gap-2 text-sm font-bold text-pitch"><Clock className="size-4" aria-hidden="true" />{e.quand}</span>
              <h3 className="font-display text-[40px] font-extrabold uppercase leading-[.95]">{e.titre}</h3>
              <p className="flex-1 text-muted-foreground">{e.texte}</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener" className={btnGhost}>Réserver ma table</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Menu (données : src/data/bunker.ts) ---------- */
function MenuSection() {
  return (
    <section id="menu" aria-labelledby="menu-title" className={section}>
      <div className={wrap}>
        <SectionHead id="menu-title" k="À la carte" title="Nos plats signatures"
          text="Grillades, cuisine ivoirienne, burgers et cocktails : six incontournables pour accompagner le match." />
        <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
          {MENU.map((d) => (
            <article key={d.nom} className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition hover:-translate-y-0.5 hover:border-primary/50">
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img src={d.img} alt={d.nom} loading="lazy" decoding="async" width={500} height={375}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="grid gap-2 px-5 pb-[22px] pt-5">
                <span className="text-[11px] font-bold uppercase tracking-[.16em] text-pitch">{d.categorie}</span>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[28px] font-extrabold uppercase leading-none">{d.nom}</h3>
                  <span className="whitespace-nowrap font-display text-[26px] font-extrabold leading-none text-primary">{formatFcfa(d.prix)}</span>
                </div>
                <p className="text-[15px] text-muted-foreground">{d.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-md border border-dashed border-primary/55 px-5 py-[18px] text-[15px] text-muted-foreground">
          <span><strong className="text-primary">Prix indicatifs – exemple à confirmer.</strong> La carte complète est disponible sur place.</span>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className={btnGold}><WhatsAppIcon className="size-5" />Réserver sur WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Galerie : composant LayoutGrid (touchez une photo pour l'agrandir) ---------- */
const Caption = ({ title, text }: { title: string; text: string }) => (
  <div>
    <p className="font-display text-3xl font-extrabold uppercase leading-none text-white md:text-5xl">{title}</p>
    <p className="my-3 max-w-lg text-base text-neutral-200">{text}</p>
  </div>
);
const warm = "[&_img]:[filter:grayscale(1)_sepia(.65)_saturate(1.3)_brightness(.85)]";

const GALLERY = [
  { id: 1, className: "md:col-span-2 [&_img]:object-[50%_60%]", thumbnail: PHOTOS.heroFans(960), alt: "Supporters qui célèbrent devant l'écran",
    content: <Caption title="Soirs de match" text="Drapeaux, chants et grand écran : l'ambiance d'un stade, à table." /> },
  { id: 2, className: "col-span-1", thumbnail: PHOTOS.lounge, alt: "Coin lounge avec fauteuils et suspensions lumineuses",
    content: <Caption title="Coin lounge" text="Fauteuils, lumière douce : l'endroit pour finir la soirée." /> },
  { id: 4, className: "md:col-span-2 [&_img]:object-[50%_75%]", thumbnail: PHOTOS.grillAvocado, alt: "Assiette de viande grillée et avocat",
    content: <Caption title="Grillades" text="Viandes grillées minute, servies avec accompagnements maison." /> },
  { id: 3, className: "col-span-1 [&_img]:object-center", thumbnail: PHOTOS.attiekeThon, alt: "Attiéké accompagné de poisson",
    content: <Caption title="Saveurs d'ici" text="Attiéké, alloco, poisson braisé : la cuisine ivoirienne à l'honneur." /> },
  { id: 5, className: `md:col-span-2 ${warm}`, thumbnail: PHOTOS.stadium, alt: "Stade illuminé par ses projecteurs, de nuit",
    content: <Caption title="Grandes affiches" text="Ligue des champions, CAN : on ne rate aucun grand rendez-vous." /> },
  { id: 6, className: `col-span-1 ${warm}`, thumbnail: PHOTOS.dj, alt: "Mains d'un DJ sur une platine",
    content: <Caption title="Soirées DJ" text="Le week-end, la musique prend le relais après le coup de sifflet." /> },
];

function Gallery() {
  return (
    <section id="galerie" aria-labelledby="gal-title" className="pb-[88px] md:pb-32">
      <div className={wrap}>
        <SectionHead id="gal-title" k="Galerie" title="L'ambiance du Bunker"
          text="Touchez une photo pour l'agrandir, puis touchez à côté pour la fermer." />
      </div>
      <div className="h-[1500px] md:h-[820px]">
        {/* À REMPLACER : 6 vraies photos du restaurant dans PHOTOS (src/data/bunker.ts) */}
        <LayoutGrid cards={GALLERY} className="max-w-[1200px] px-5 py-0 md:px-10" />
      </div>
    </section>
  );
}

/* ---------- 6. Footer ---------- */
function Footer() {
  return (
    <footer id="infos" aria-labelledby="infos-title" className="border-t border-border bg-[#090a0b] pt-[88px]">
      <div className={wrap}>
        <p aria-hidden="true" className="mb-12 font-display text-[clamp(64px,20vw,200px)] font-extrabold uppercase leading-[.82]">
          Carrefour <span className="text-primary">Golgotha</span>
        </p>
        <h2 id="infos-title" className={`${kicker} mb-7`}>Infos pratiques</h2>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1.4fr] lg:gap-12">
          <div>
            <h3 className="mb-3.5 font-display text-2xl font-extrabold uppercase text-primary">Adresse</h3>
            <address className="not-italic">
              Restaurant Bunker<br />Cocody Angré, Nouveau CHU<br />Carrefour Golgotha, face à la station Petro Ivoire<br />Abidjan, Côte d'Ivoire
            </address>
            <p className="mt-2.5 text-[15px] text-muted-foreground">Au sein du Bunker Fitness & Spa.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={SOCIALS.tiktok} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2.5 rounded-md border border-border px-4 text-[15px] font-bold transition hover:-translate-y-0.5 hover:border-primary">
                <TikTokIcon className="size-5" />TikTok
              </a>
              <a href={SOCIALS.instagram} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2.5 rounded-md border border-border px-4 text-[15px] font-bold transition hover:-translate-y-0.5 hover:border-primary">
                <InstagramIcon className="size-5" />Instagram
              </a>
            </div>
          </div>
          <div>
            <h3 className="mb-3.5 font-display text-2xl font-extrabold uppercase text-primary">Horaires</h3>
            <ul>
              <li className="flex justify-between gap-4 border-b border-border py-2.5"><span>Lundi – dimanche</span><span>10h00 – 02h00</span></li>
              <li className="flex justify-between gap-4 border-b border-border py-2.5"><span>Soirs de match</span><span>Selon le programme</span></li>
            </ul>
            <span className="mt-2.5 inline-block rounded-[3px] border border-primary/60 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[.14em] text-primary">Horaires à confirmer</span>
            <p className="mt-6"><a href={WHATSAPP_URL} target="_blank" rel="noopener" className={btnGold}><WhatsAppIcon className="size-5" />Réserver sur WhatsApp</a></p>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-md border border-border bg-card">
            <iframe title="Carte Google Maps : Restaurant Bunker, carrefour Golgotha, Cocody Angré" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" className="size-full border-0 [filter:grayscale(.85)_invert(.9)_contrast(.9)]"
              src="https://www.google.com/maps?q=Bunker%20Restaurant%20%26%20sport%2C%20Carrefour%20Golgotha%2C%20Cocody%2C%20Abidjan&z=16&output=embed" />
          </div>
        </div>
        <div className="mt-16 grid gap-2.5 border-t border-border pb-28 pt-6 text-[13px] text-[#9b958a] lg:pb-8">
          <strong className="text-foreground">Maquette de démonstration – WIS</strong>
          <span>{PHOTO_CREDITS}</span>
          <span>© {new Date().getFullYear()} Restaurant Bunker · Abidjan</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a href="#contenu" className="absolute -top-16 left-3 z-[100] rounded-md bg-primary px-4 py-2.5 font-bold text-primary-foreground focus:top-3">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <Hero />
        <Experience />
        <Events />
        <MenuSection />
        <Gallery />
      </main>
      <Footer />
      <a href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label="Réserver une table sur WhatsApp"
        className="fixed bottom-[calc(16px+env(safe-area-inset-bottom))] right-4 z-40 flex h-[58px] items-center gap-2.5 rounded-full bg-wa pl-4 pr-5 font-extrabold text-[#0b2e17] shadow-[0_10px_30px_rgba(0,0,0,.45)] transition hover:-translate-y-0.5 active:scale-[.97] max-[380px]:w-[58px] max-[380px]:justify-center max-[380px]:p-0">
        <WhatsAppIcon className="size-7" /><span className="max-[380px]:hidden">Réserver</span>
      </a>
    </>
  );
}
