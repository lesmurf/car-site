function Footer() {
  return (
    <footer className="footer">
      <div className="footer-full">
        <div className="container">

          <div className="footer-grid">

            {/* LEFT */}
            <div className="footer-left">
              <div className="footer-socials">
                <span>IG</span>
                <span>TikTok</span>
                <span>Cart</span>
              </div>

              <h2>
                Built on trust.
                <br />
                Driven by results.
              </h2>
            </div>

            {/* RIGHT */}
            <div className="footer-right">
              <div className="footer-column">
                <h4>Services</h4>
                <a href="#">Sell Your Car</a>
                <a href="#">Consignment</a>
                <a href="#">Car Financing</a>
                <a href="#">Insurance</a>
              </div>

              <div className="footer-column">
                <h4>Our Cars</h4>
                <a href="#">New Cars</a>
                <a href="#">Pre-Owned Cars</a>
              </div>

              <div className="footer-column">
                <h4>CONNECT</h4>
                <a href="#">Contact Us</a>
                <a href="#">Collaborate With Us</a>
              </div>
            </div>

          </div>

          <div className="footer-bottom">
            <p>© 2025 KK Motoring. Handmade in Singapore.</p>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;