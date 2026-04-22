import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BrandStrip from "../components/BrandStrip";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import WhyChooseUs from "../components/WhyChooseUs";
import StatsSection from "../components/StatsSection";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandStrip />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <StatsSection />
      <Footer />
    </>
  );
}

export default Home;