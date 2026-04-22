import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CarsHero from "../components/CarsHero";
import { cars } from "../data/Cars";
import { Link } from "react-router-dom";

function Cars() {
  const continental = cars.filter(
    (car) => car.category === "continental"
  );

  const japanese = cars.filter(
    (car) => car.category === "japanese"
  );

  return (
    <>
      <Navbar />
      <CarsHero />

      <section className="cars-page">
        <div className="container">

          {/* CONTINENTAL */}
          <h2 className="cars-title">Continental Cars</h2>
          <div className="car-grid">
            {continental.map((car) => (
              <div className="car-card" key={car.id}>
                <img src={car.image} alt="" />

                <p>{car.brand}</p>
                <h3>{car.name}</h3>

                <span className="car-tag">New Model</span>

                <Link to={`/cars/${car.id}`} className="view-btn">
                  View Model
                </Link>
              </div>
            ))}
          </div>

          {/* JAPANESE */}
          <h2 className="cars-title">Japanese Cars</h2>
          <div className="car-grid">
            {japanese.map((car) => (
              <div className="car-card" key={car.id}>
                <img src={car.image} alt="" />

                <p>{car.brand}</p>
                <h3>{car.name}</h3>

                <span className="car-tag">New Model</span>

                <Link to={`/cars/${car.id}`} className="view-btn">
                  View Model
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Cars;