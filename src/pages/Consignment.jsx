import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ConsignmentHero from "../components/ConsignmentHero";
import ConsignmentForm from "../components/ConsignmentForm";
import ConsignmentBenefits from "../components/ConsignmentBenefits";
import ConsignmentSteps from "../components/ConsignmentSteps";

function Consignment() {
  return (
    <>
      <Navbar />
      <ConsignmentHero />
      <ConsignmentForm />
      <ConsignmentBenefits />
      <ConsignmentSteps />
      <Footer />
    </>
  );
}

export default Consignment;