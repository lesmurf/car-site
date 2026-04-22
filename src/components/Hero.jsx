import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          FAST.<br />
          SEAMLESS.<br />
          FULLY YOURS.
        </h1>

        <p>
          From finding the right car to selling yours with ease, we make every step smooth, transparent, and hassle free..
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Browse Cars</button>
          <Link to="/sell-your-car" className="secondary-btn">
          Sell Your Car
        </Link>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-image-placeholder"></div>
      </div>
    </section>
  );
}

export default Hero;