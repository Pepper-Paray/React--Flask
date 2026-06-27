import { useState, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [response, setResponse] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/message")
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:5000/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    })
      .then(res => res.json())
      .then(data => setResponse(data.response));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React + Flask Demo</h1>

      <h2>Message from Flask:</h2>
      <p>{message}</p>

      <h2>Submit Your Name</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>

      {response && (
        <>
          <h3>Flask Response:</h3>
          <p>{response}</p>
        </>
      )}
    </div>
  );
}

export default App;

