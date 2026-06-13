function BuggyComponent({ crash }) {
  if (crash) {
    throw new Error("Weather widget crashed!");
  }

  return (
    <div>
      <h2>Weather Widget</h2>
      <p>72°F and sunny.</p>
    </div>
  );
}

export default BuggyComponent;
