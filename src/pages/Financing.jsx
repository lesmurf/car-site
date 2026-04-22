import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FinancingHero from "../components/FinancingHero";
import FinancingForm from "../components/FinancingForm";
import FinancingHighlights from "../components/FinancingHighlights";

function Financing() {
  return (
    <>
      <Navbar />
      <FinancingHero />
      <FinancingForm />
      <FinancingHighlights />
      <Footer />
    </>
  );
}

export default Financing;