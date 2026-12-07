import { Navbar } from "@/components/mocan/navbar";
import { HeroSection } from "@/components/mocan/hero-section";
import { GallerySection } from "@/components/mocan/gallery-section";
import { AmenitiesSection } from "@/components/mocan/amenities-section";
import { BookingEstimator } from "@/components/mocan/booking-estimator";
import { ItinerarySection } from "@/components/mocan/itinerary-section";
import { TravelGuideSection } from "@/components/mocan/travel-guide-section";
import { LocationFaqSection } from "@/components/mocan/location-faq-section";
import { FooterAndFloat } from "@/components/mocan/footer-and-float";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <Navbar />
      <HeroSection />
      <GallerySection />
      <AmenitiesSection />
      <BookingEstimator />
      <ItinerarySection />
      <TravelGuideSection />
      <LocationFaqSection />
      <FooterAndFloat />
    </main>
  );
}
