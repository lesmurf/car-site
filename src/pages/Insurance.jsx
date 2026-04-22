import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import InsuranceHero from "../components/InsuranceHero";
import InsuranceForm from "../components/InsuranceForm";
import InsuranceInfo from "../components/InsuranceInfo";

function Insurance() {
  return (
    <>
      <Navbar />
      <InsuranceHero />
      <InsuranceForm />
      <InsuranceInfo />
      <Footer />
    </>
  );
}

export default Insurance;