import { useParams } from "react-router-dom";
import { cars } from "../data/cars";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CarDetails() {
  const { id } = useParams();

  const car = cars.find((c) => c.id === id);

  if (!car) return <h2>Car not found</h2>;

  return (
    <>
      <Navbar />

      <section className="car-details">
        <div className="container">

          <img src={car.image} alt="" className="details-img" />

          <h1>{car.brand} {car.name}</h1>
          <h3>{car.price}</h3>

          <p>{car.description}</p>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default CarDetails;