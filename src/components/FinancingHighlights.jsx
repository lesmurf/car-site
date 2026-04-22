function FinancingHighlights() {
  const highlights = [
    ["FROM*", "2.68% Interest Rate"],
    ["SINCE", "2010* 100% Approval Rate"],
    ["AS FAST AS*", "2 Hours Loan Approval"],
    ["UP TO*", "7 Years Loan Tenure"],
    ["UP TO*", "100% Financing"],
    ["UP TO*", "$1,000 Cash Rebate"],
  ];

  return (
    <section className="financing-highlights">
      <div className="container">
        <h2>COE Renewal Loan at a Glance</h2>

        <div className="financing-highlights-box">
          {highlights.map(([top, bottom], index) => (
            <div className="financing-highlight-item" key={index}>
              <h4>{top}</h4>
              <p>{bottom}</p>
            </div>
          ))}
        </div>

        <p className="financing-disclaimer">
          COE Renewal Loan interest rate offers at KK Motoring Services Pte Ltd
          ranges from as low as 2.68% onwards and may vary based on vehicle
          type, loan type, loan amount, repayment period, past and present
          financial or credit statuses and other eligibility criteria. We cover
          various vehicle types such as normal cars, sports and exotic cars,
          commercial vehicles, Private Hire Vehicles (PHV), rental vehicles, COE
          cars, vans, lorries, trucks and buses, from light to heavy industry
          vehicles.
        </p>
      </div>
    </section>
  );
}

export default FinancingHighlights;