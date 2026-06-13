import { useState } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import GoodComponent from "./components/GoodComponent";
import BuggyComponent from "./components/BuggyComponent";

function App() {
  const [crashWidget, setCrashWidget] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Error Boundary Demo</h1>

      <GoodComponent />

      <button onClick={() => setCrashWidget(true)}>Crash Weather Widget</button>

      <ErrorBoundary>
        <BuggyComponent crash={crashWidget} />
      </ErrorBoundary>
    </div>
  );
}

export default App;
