function ConsignmentForm() {
  return (
    <section className="consign-form-section">
      <div className="container">
        <div className="consign-form-card">
          <h3>Consignment has never been this easy!</h3>

          <input placeholder="Name" />
          <input placeholder="Contact Number" />
          <input placeholder="Vehicle Plate Number" />
          <input placeholder="Indicative Price (Estimated Value)" />
          <input placeholder="Mileage (Optional)" />
          <input placeholder="Access Code (Optional)" />

          <button className="consign-btn">ENQUIRE</button>
        </div>
      </div>
    </section>
  );
}

export default ConsignmentForm;