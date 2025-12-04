import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessesSection from "@/components/ProcessesSection";
import ReviewsSection from "@/components/ReviewsSection";
import FAQSection from "@/components/FAQSection";
import BlogSection from "@/components/BlogSection";
import FinalContactCTA from "@/components/FinalContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <WhyChooseUsSection />
      <ServicesSection />
      <ProcessesSection />
      <ReviewsSection />
      <FAQSection />
      <BlogSection />
      <FinalContactCTA />
      <Footer />
    </main>
  );
}

