function SellTrust() {
  const testimonials = [
    "/test1.jpg",
    "/test2.jpg",
    "/test3.jpg",
    "/test4.jpg",
    "/test5.jpg",
    "/test6.jpg",
    "/test7.jpg",
    "/test8.jpg",
    "/test9.jpg",
  ];

  return (
    <section className="sell-trust">
      <div className="container">
        <h2 className="sell-trust-heading">Sell your car to Singapore’s most trusted car dealer.</h2>

        <div className="sell-trust-grid">
          {testimonials.map((image, index) => (
            <div className="trust-card" key={index}>
              <img src={image} alt={`Testimonial ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SellTrust;