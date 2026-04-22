function SellForm() {
  return (
    <section className="sell-form-section">
      <div className="container">
        <div className="sell-form-card">
          <h3>Get Up to $6K Higher Than What the Market Offers!</h3>

          <input placeholder="Name" />
          <input placeholder="Contact Number" />
          <input placeholder="Vehicle Plate Number" />
          <input placeholder="Mileage (Optional)" />
          <input placeholder="Access Code (Optional)" />

          <button className="sell-btn">Get My Quote</button>
        </div>
      </div>
    </section>
  );
}

export default SellForm;