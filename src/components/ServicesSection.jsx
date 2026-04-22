import { Link } from "react-router-dom";

function ServicesSection() {
  const services = [
    {
      title: "Sell Your Car",
      image: "/pic1.jpg",
      link: "/sell-your-car",
    },
    {
      title: "Consignment",
      image: "/pic1.jpg",
      link: "/consignment",
    },
    {
      title: "Car Financing",
      image: "/pic1.jpg",
      link: "/financing",
    },
    {
      title: "Insurance",
      image: "/pic1.jpg",
      link: "/insurance",
    },
  ];

  return (
    <section className="services-section">
      <div className="container">
        <h3 className="services-heading">OUR SERVICES</h3>

        <div className="services-grid">
          {services.map((service) => (
            <div
              className="service-card"
              key={service.title}
              style={{ backgroundImage: `url(${service.image})` }}
            >
              <div className="service-overlay">
                <h4>{service.title}</h4>

                <Link to={service.link} className="service-btn">
                  Find Out More
                </Link>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;