function ConsignmentBenefits() {
  const benefits = [
    {
      title: "Premium Advertising",
      text: "Maximise the value of your car with marketing on multiple platforms and get photoshoots done by professionals.",
    },
    {
      title: "Car Experts Help You Sell Easier & Faster",
      text: "Immediate deal is on the spot purchase. No need to wait for actual buyer and losing value due to downtime.",
    },
    {
      title: "All Paperwork are Meticulously Handled by our Team",
      text: "We make selling your car hassle free and fuss free. Leave the paperwork to us.",
    },
    {
      title: "Over 500+ Ready Buyers",
      text: "With our extensive connection of ready buyers, we will sell your car in the fastest possible time.",
    },
  ];

  return (
    <section className="consign-benefits">
      <div className="container">
        <h2>Why Consign With Us?</h2>

        <div className="consign-benefits-grid">
          {benefits.map((item) => (
            <div className="consign-benefit-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ConsignmentBenefits;