function InsuranceForm() {
  return (
    <section className="insurance-form-section">
      <div className="container">
        <div className="insurance-form-card">
          <h3>
            Enquire below and we will get in touch with you. Get the lowest rate
            with best coverage for all car make & models today!
          </h3>

          <input placeholder="Name" />
          <input placeholder="Contact Number" />
          <input placeholder="Email Address" />

          <button className="insurance-btn">ENQUIRE</button>
        </div>
      </div>
    </section>
  );
}

export default InsuranceForm;