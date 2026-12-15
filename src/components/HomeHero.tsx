// Hero工廠 H04 Split Screen — solid brand panel on the left, photo visible on the right.
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { useLocale } from "@/i18n/LocaleProvider";

import heroProductionMachinery from "@/assets/hero-production-machinery.jpg";
import lab from "@/assets/lab.jpg";
import heroSupplementPackaging from "@/assets/hero-supplement-packaging.jpg";

// Sticky header is 65px (mobile) / 81px (md+). Phone: header+120 · tablet portrait: 70svh · laptop: next section peeks 64px.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-185px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-145px)))]";

// Solid brand panel: bottom sheet on mobile, left half on md+.
function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-x-0 bottom-0 top-[26%] bg-primary md:inset-y-0 md:left-0 md:right-auto md:top-0 md:w-[54%] lg:w-[50%]">
      <div className="pointer-events-none absolute -right-px top-0 hidden h-full w-24 translate-x-full bg-gradient-to-r from-primary to-transparent md:block" />
      <div className="relative flex h-full flex-col justify-center gap-4 px-5 pb-14 pt-6 md:gap-5 md:px-10 md:pb-16 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2rem))] lg:pr-14">
        {children}
      </div>
    </div>
  );
}

type Cta = { to: string; label: string };

function Copy({ eyebrow, title, body, main = false, primary, secondary }: {
  eyebrow: string; title: ReactNode; body: string; main?: boolean; primary: Cta; secondary: Cta;
}) {
  const H = main ? "h1" : "h2";
  return (
    <Panel>
      <p data-hero-in className="text-xs font-semibold uppercase tracking-widest text-secondary md:text-sm">{eyebrow}</p>
      <H data-hero-title className="max-w-[620px] text-[28px] font-bold leading-tight text-primary-foreground md:text-4xl lg:text-[3.1rem] lg:leading-[1.08]">{title}</H>
      <p data-hero-in className="max-w-[520px] text-sm leading-relaxed text-primary-foreground/85 md:text-base max-md:[@media(max-height:720px)]:hidden">{body}</p>
      <div data-hero-in className="mt-2 flex flex-wrap gap-3">
        <Button variant="hero" size="lg" asChild><Link to={primary.to}>{primary.label}</Link></Button>
        <Button variant="heroOutline" size="lg" asChild className="max-sm:hidden"><Link to={secondary.to}>{secondary.label}</Link></Button>
      </div>
    </Panel>
  );
}

export function HomeHero() {
  const { t, lp } = useLocale();
  const h = t.home;
  const s = t.heroStage;
  const [p1, p2, p3] = s.slides;

  const slides: HeroSlide[] = [
    {
      kind: "designed", canvas: "dots", reveal: "fade", textFx: "words",
      content: (
        <>
          <Copy main eyebrow={s.slide1Kicker} title={h.title} body={h.body2}
            primary={{ to: lp("/contact-us?type=new-product"), label: h.ctaNew }}
            secondary={{ to: lp("/contact-us?type=product-assessment#inquiry"), label: h.ctaAssess }} />
          {/* right side of the designed slide: the brand promise, set large over the dot field */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[26%] items-center px-5 md:inset-y-0 md:left-[54%] md:right-0 md:h-full md:px-12 lg:left-1/2 lg:px-16">
            <p data-hero-in className="border-l-2 border-secondary pl-4 text-lg font-semibold leading-snug text-primary-foreground md:pl-6 md:font-serif md:text-3xl md:leading-[1.25] lg:text-[2.6rem]">
              {h.tagline1}<br /><span className="text-secondary">{h.tagline2}</span>
            </p>
          </div>
        </>
      ),
    },
    {
      kind: "photo", src: heroProductionMachinery, alt: h.slideAlts[1], reveal: "slices", textFx: "blur",
      content: <Copy eyebrow={p1.eyebrow} title={p1.title} body={p1.body}
        primary={{ to: lp("/our-services"), label: p1.cta1 }} secondary={{ to: lp("/about-us"), label: p1.cta2 }} />,
    },
    {
      kind: "photo", src: lab, alt: h.slideAlts[2], reveal: "circle", textFx: "lines",
      content: <Copy eyebrow={p2.eyebrow} title={p2.title} body={p2.body}
        primary={{ to: lp("/contact-us?type=product-assessment#inquiry"), label: p2.cta1 }} secondary={{ to: lp("/our-services"), label: p2.cta2 }} />,
    },
    {
      kind: "photo", src: heroSupplementPackaging, alt: h.slideAlts[0], reveal: "diagonal", textFx: "chars",
      content: <Copy eyebrow={p3.eyebrow} title={p3.title} body={p3.body}
        primary={{ to: lp("/contact-us?type=new-product"), label: p3.cta1 }} secondary={{ to: lp("/contact-us?type=manufacturing"), label: p3.cta2 }} />,
    },
  ];

  return (
    <HeroStage
      key={t.nav.home /* re-mount when the language changes */}
      slides={slides}
      className={`bg-primary ${HERO_H}`}
      overlay="linear-gradient(90deg, rgba(2,46,24,.45) 0%, rgba(2,46,24,.12) 60%, rgba(2,46,24,.05) 100%)"
      designedBg="radial-gradient(110% 90% at 78% 50%, #0b5a33 0%, #033d20 55%, #022a16 100%)"
      canvasColor="#93b952"
      accent="#93b952"
    />
  );
}
