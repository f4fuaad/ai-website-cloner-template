import { Header } from "@/components/Header";
import { HeroBrandCampaign } from "@/components/HeroBrandCampaign";
import { HeroExperiences } from "@/components/HeroExperiences";
import { HeroInsideTheDream } from "@/components/HeroInsideTheDream";
import { NoveltiesCarousel } from "@/components/NoveltiesCarousel";
import { CraftingDualText } from "@/components/CraftingDualText";
import { APChroniclesTextImage } from "@/components/APChroniclesTextImage";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { FindBoutique } from "@/components/FindBoutique";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroBrandCampaign />
        <HeroExperiences />
        <HeroInsideTheDream />
        <NoveltiesCarousel />
        <CraftingDualText />
        <APChroniclesTextImage />
        <ServicesCarousel />
        <FindBoutique />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
