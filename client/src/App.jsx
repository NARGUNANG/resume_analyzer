
import { useEffect, useState } from "react";

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.json();
      })
      .then((data) => {
        setBackendStatus("Connected");
        setMessage(data.message);
      })
      .catch((error) => {
        setBackendStatus("Connection Failed");
        setMessage(error.message);
      });
  }, []);

  return (
    <div style={{
      textAlign: "center",
      padding: "50px",
      fontFamily: "Arial"
    }}>
      <h1>ResumeIQ</h1>
      <h2>AI-Powered Resume Analyzer</h2>

      <hr />

      <h3>Backend Connection Status</h3>

      <h2>{backendStatus}</h2>

      <p>{message}</p>
    </div>
  );
}

export default App;
