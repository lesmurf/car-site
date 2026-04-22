function WhyChooseUs() {
  const reasons = [
    {
      title: "Competitive Pricing",
      text: "Fair market prices whether you’re buying, selling, or consigning.",
    },
    {
      title: "Fast & Responsive Service",
      text: "Quick replies on WhatsApp, get answers when you need them.",
    },
    {
      title: "Quality, Carefully Selected Cars",
      text: "Every vehicle is checked and chosen for reliability and value.",
    },
    {
      title: "Hassle Free Process",
      text: "From viewing to paperwork, everything handled smoothly for you.",
    },
    {
      title: "Transparent & Honest Deals",
      text: "No hidden costs, no nonsense. What you see is what you get.",
    },
  ];

  return (
    <section className="why-section">
      <div className="container">
        <div className="why-wrapper">
          <div className="why-left">
            <h3 className="why-heading">Why Choose Us?</h3>
            <div className="why-image-box"></div>
          </div>

          <div className="why-right">
            {reasons.map((reason) => (
              <div className="why-item" key={reason.title}>
                <div className="why-dot"></div>

                <div className="why-text">
                  <h4>{reason.title}</h4>
                  <p>{reason.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;