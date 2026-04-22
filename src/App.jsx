import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import SellYourCar from "./pages/SellYourCar";
import Consignment from "./pages/Consignment";
import Financing from "./pages/Financing";
import Insurance from "./pages/Insurance";
import Contact from "./pages/Contact";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sell-your-car" element={<SellYourCar />} />
        <Route path="/consignment" element={<Consignment />} />
        <Route path="/financing" element={<Financing />} />
        <Route path="/insurance" element={<Insurance />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:id" element={<CarDetails />} />
      </Routes>

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </>
  );
}

export default App;