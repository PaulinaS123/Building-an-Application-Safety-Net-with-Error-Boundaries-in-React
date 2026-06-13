import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by Error Boundary:", error);
    console.error("Error details:", errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            border: "2px solid red",
            backgroundColor: "#ffe6e6",
            color: "#333",
            padding: "20px",
            marginTop: "20px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h2>⚠️ Widget Temporarily Unavailable</h2>

          <p>Something went wrong in this section of the application.</p>

          <p>The rest of the application is still running normally.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
