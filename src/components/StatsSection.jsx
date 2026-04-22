function StatsSection() {
  const stats = [
    { value: "< 5 Min", label: "Response Time" },
    { value: "30", label: "Workers" },
    { value: "20", label: "Years Of Experience" },
    { value: "100%", label: "Satisfied Customers" },
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-row">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;