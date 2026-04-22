function InsuranceInfo() {
  const info = [
    {
      title: "Our Coverage",
      text: "KK Motoring Services offers tailored auto insurance solutions for all vehicles, delivering competitive rates and reliable coverage you can trust.",
    },
    {
      title: "Our Service",
      text: "Get customised insurance policies from us to cover your needs. Your claims will be professionally and meticulously handled by our personnel in order to provide you with a smooth and hassle free experience.",
    },
  ];

  return (
    <section className="insurance-info">
      <div className="container">
        <h2>Insurance Solutions at a Glance</h2>

        <div className="insurance-info-grid">
          {info.map((item) => (
            <div className="insurance-info-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InsuranceInfo;