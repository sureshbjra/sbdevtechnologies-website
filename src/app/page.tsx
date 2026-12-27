import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { Showcase } from "@/components/sections/showcase";
import { Areas } from "@/components/sections/areas";
import { Services } from "@/components/sections/services";
import { Work } from "@/components/sections/work";
import { Process } from "@/components/sections/process";
import { WhyUs } from "@/components/sections/why-us";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { buildJsonLd } from "@/lib/seo";

const jsonLd = buildJsonLd();

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="main">
        <Hero />
        <Showcase />
        <TechMarquee />
        <Services />
        <Work />
        <Process />
        <WhyUs />
        <Areas />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
