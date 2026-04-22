import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact-section">
        <div className="container">

          <h1 className="contact-title">Contact Us</h1>

          <p className="contact-sub">
            Have any other question or need assistance? Get in touch with us today
            and our team will be happy to help you with any enquiries, whether
            you're buying, selling, or exploring your options.
          </p>

          <div className="contact-grid">

            <div className="contact-left">
              <h4>Address:</h4>
              <p>61 Kaki Bukit Ave 1, Singapore 417943</p>

              <h4>Opening Hours:</h4>
              <p>Daily 10am – 7pm</p>

              <h4>Socials:</h4>
              <p>IG: @kkmotoring</p>
              <p>FB: @kkmotoring</p>
            </div>

            <div className="contact-right">
              <h4>Email:</h4>
              <p>darrentanbr@gmail.com</p>

              <h4>Contact Number:</h4>
              <p>Mobile: +65 91167000</p>
              <p>Office: +65 65300208</p>
            </div>

          </div>

          <div className="contact-map">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=61+Kaki+Bukit+Ave+1+Singapore&output=embed"
              width="100%"
              height="320"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;