function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-card">
        <div className="about-content">
          <p className="section-tag">ABOUT US</p>

          <h2>
            Our Reputation
            <br />
            Speaks for Itself.
          </h2>

          <p className="about-text">
            Built on trust, transparency, and real results, we’ve helped countless customers buy and sell their cars with confidence. Every deal is handled with care, ensuring a smooth and hassle free experience from start to finish.
          </p>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="about-image">
          <img src="/pic1.jpg" alt="Car" />
        </div>

        <div className="about-line"></div>
        
      </div>
    </section>
  );
}

export default AboutSection;