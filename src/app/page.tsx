import Hero from "@/components/Hero";
import {
  FeaturedProperties,
  Categories,
  WhyChooseUs,
  Locations,
  LatestProperties,
  Agents,
  Testimonials,
} from "@/components/Sections";
import { ContactSection } from "@/components/ContactAndFooter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <Categories />
      <WhyChooseUs />
      <Locations />
      <LatestProperties />
      <Agents />
      <Testimonials />
      <ContactSection />
    </>
  );
}
