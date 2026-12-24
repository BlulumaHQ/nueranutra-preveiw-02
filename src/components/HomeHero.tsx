// Full-bleed hero: photos run edge to edge and melt into brand green behind the text. No panel, no split, no divider.
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { useLocale } from "@/i18n/LocaleProvider";

// One proof per slide: product, warehouse size, testing, ready-to-label bottles.
// Machines must be NuEra's own (photos from the client's original site), never AI-made ones.
import sortingLine from "@/assets/nuera-capsule-sorting-line.webp";
import warehouse from "@/assets/nuera-richmond-warehouse.webp";
import labTesting from "@/assets/nuera-lab-testing.webp";
import blankBottles from "@/assets/hero-supplement-packaging.jpg";

// Sticky header is 65px (mobile) / 81px (md+). Phone: header+120 · tablet portrait: 70svh · laptop: next section peeks 64px.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-185px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-145px)))]";

// Same left edge as the header logo.
const EDGE = "px-5 md:px-10 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2rem))]";

// Eased green tint: from the bottom on phones, from the left on md+.
const TINT =
  "bg-[linear-gradient(0deg,rgba(2,42,22,.97)_0%,rgba(2,42,22,.93)_38%,rgba(2,42,22,.86)_56%,rgba(2,42,22,.6)_66%,rgba(2,42,22,.2)_82%,rgba(2,42,22,.03)_100%)] " +
  "md:bg-[linear-gradient(90deg,rgba(2,42,22,.96)_0%,rgba(2,42,22,.93)_22%,rgba(2,42,22,.84)_38%,rgba(2,42,22,.62)_50%,rgba(2,42,22,.32)_62%,rgba(2,42,22,.1)_75%,rgba(2,42,22,0)_88%)]";

// Photo sits on the right on md+ and melts into the green; on phones it fills the top and fades down.
const PHOTO =
  "max-md:!h-[66%] max-md:[mask-image:linear-gradient(180deg,#000_62%,transparent_100%)] md:left-auto md:right-0 " +
  "md:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,.25)_14%,rgba(0,0,0,.75)_32%,#000_46%)]";
const GREEN = "#022a16";

function TextColumn({ children }: { children: ReactNode }) {
  return (
    <div className={`relative flex h-full flex-col justify-end gap-3 pb-16 md:justify-center md:gap-5 md:pb-14 ${EDGE}`}>
      {children}
    </div>
  );
}

type Cta = { to: string; label: string };

function Copy({ eyebrow, title, body, note, main = false, primary, secondary }: {
  eyebrow: string; title: ReactNode; body: string; note?: string; main?: boolean; primary: Cta; secondary: Cta;
}) {
  const H = main ? "h1" : "h2";
  return (
    <TextColumn>
      <p data-hero-in className="text-xs font-semibold uppercase tracking-widest text-secondary md:text-sm">{eyebrow}</p>
      <H data-hero-title className="max-w-[620px] md:max-w-[460px] lg:max-w-[620px] text-[28px] font-bold leading-tight text-primary-foreground md:text-4xl lg:text-[3.1rem] lg:leading-[1.08]">{title}</H>
      <p data-hero-in className="max-w-[520px] md:max-w-[420px] lg:max-w-[520px] text-sm leading-relaxed text-primary-foreground/85 md:text-base max-md:[@media(max-height:720px)]:hidden">{body}</p>
      {note && <p data-hero-in className="hidden max-w-[520px] text-base font-semibold leading-snug text-secondary md:block md:max-w-[420px] lg:max-w-[520px]">{note}</p>}
      <div data-hero-in className="mt-2 flex flex-wrap gap-3">
        <Button variant="hero" size="lg" asChild><Link to={primary.to}>{primary.label}</Link></Button>
        <Button variant="heroOutline" size="lg" asChild className="max-sm:hidden"><Link to={secondary.to}>{secondary.label}</Link></Button>
      </div>
    </TextColumn>
  );
}

export function HomeHero() {
  const { t, lp } = useLocale();
  const h = t.home;
  const s = t.heroStage;
  const [p1, p2, p3] = s.slides;

  const slides: HeroSlide[] = [
    {
      kind: "photo", src: sortingLine, alt: s.photoAlts[0], reveal: "fade", textFx: "words", backdrop: GREEN,
      photoClass: `${PHOTO} md:w-[58%] object-[50%_30%] md:object-[center_35%]`,
      content: <Copy main eyebrow={s.slide1Kicker} title={h.title} body={h.body2} note={`${h.tagline1} ${h.tagline2}`}
        primary={{ to: lp("/contact-us?type=new-product"), label: h.ctaNew }}
        secondary={{ to: lp("/contact-us?type=product-assessment#inquiry"), label: h.ctaAssess }} />,
    },
    {
      kind: "photo", src: warehouse, alt: s.photoAlts[1], reveal: "zoom", textFx: "blur", backdrop: GREEN,
      photoClass: "max-md:!h-[66%] max-md:[mask-image:linear-gradient(180deg,#000_62%,transparent_100%)] object-[35%_40%] md:left-auto md:right-0 md:w-[70%] lg:w-[60%] md:object-[center_45%] md:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,.55)_9%,#000_22%)]",
      content: <Copy eyebrow={p1.eyebrow} title={p1.title} body={p1.body}
        primary={{ to: lp("/our-services"), label: p1.cta1 }} secondary={{ to: lp("/about-us"), label: p1.cta2 }} />,
    },
    {
      kind: "photo", src: labTesting, alt: s.photoAlts[2], reveal: "circle", textFx: "lines", backdrop: GREEN,
      photoClass: `${PHOTO} md:w-[56%] object-[60%_30%] md:object-[center_30%]`,
      content: <Copy eyebrow={p2.eyebrow} title={p2.title} body={p2.body}
        primary={{ to: lp("/contact-us?type=product-assessment#inquiry"), label: p2.cta1 }} secondary={{ to: lp("/our-services"), label: p2.cta2 }} />,
    },
    {
      kind: "photo", src: blankBottles, alt: s.photoAlts[3], reveal: "diagonal", textFx: "chars", backdrop: GREEN,
      photoClass: "max-md:!h-[66%] max-md:[mask-image:linear-gradient(180deg,#000_62%,transparent_100%)] object-[80%_center] md:object-[center_72%]",
      content: <Copy eyebrow={p3.eyebrow} title={p3.title} body={p3.body}
        primary={{ to: lp("/contact-us?type=new-product"), label: p3.cta1 }} secondary={{ to: lp("/contact-us?type=manufacturing"), label: p3.cta2 }} />,
    },
  ];

  return (
    <HeroStage
      key={t.nav.home /* re-mount when the language changes */}
      slides={slides}
      className={`bg-primary ${HERO_H}`}
      overlayClass={TINT}
      controlsClass={EDGE}
      accent="#93b952"
    />
  );
}
