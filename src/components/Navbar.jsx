import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        KK MOTORING
      </Link>

      <nav className="nav-links">
        <Link to="/">HOME</Link>
        <Link to="/">SERVICES</Link>
        <Link to="/Cars">OUR CARS</Link>
        <Link to="/">TESTIMONIALS</Link>
        <Link to="/contact">CONTACT</Link>
      </nav>
    </header>
  );
}

export default Navbar;