import { AboutTeaser } from "@/components/home/about-teaser";
import { DayWithHost } from "@/components/home/day-with-host";
import { DestinationsStrip } from "@/components/home/destinations-strip";
import { EnquireBand } from "@/components/home/enquire-band";
import { FeaturedJourney } from "@/components/home/featured-journey";
import { HomeHero } from "@/components/home/hero";
import { QuoteBanner } from "@/components/home/quote-banner";
import { RushesGallery } from "@/components/home/rushes-gallery";
import { StatsBar } from "@/components/home/stats-bar";
import { StaysTeaser } from "@/components/home/stays-teaser";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <AboutTeaser />
      <DayWithHost />
      <StatsBar />
      <DestinationsStrip />
      <FeaturedJourney />
      <QuoteBanner />
      <StaysTeaser />
      <RushesGallery />
      <EnquireBand />
    </>
  );
}
