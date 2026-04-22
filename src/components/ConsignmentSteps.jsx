function ConsignmentSteps() {
  const steps = [
    {
      number: "1",
      text: "Submit your details",
    },
    {
      number: "2",
      text: "We advertise your car",
    },
    {
      number: "3",
      text: "Get potential buyers and deal",
    },
  ];

  return (
    <section className="consign-steps">
      <div className="container">
        <div className="consign-steps-row">
          {steps.map((step) => (
            <div className="consign-step" key={step.number}>
              <div className="consign-step-circle">{step.number}</div>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ConsignmentSteps;