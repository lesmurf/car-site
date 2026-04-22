import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SellHero from "../components/SellHero";
import SellForm from "../components/SellForm";
import SellTrust from "../components/SellTrust";

function SellYourCar() {
  return (
    <>
      <Navbar />
      <SellHero />
      <SellForm />
      <SellTrust />
      <Footer />
    </>
  );
}

export default SellYourCar;