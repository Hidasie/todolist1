import React, { useState, useEffect } from "react";
function App() {
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date());
    }, 1000);

    // Cleanup when component is removed
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontSize: "20pt" }}>
      <h1>Digital Clock</h1>
      <p>{clock.toLocaleTimeString()}</p>
    </div>
  );
}

export default App;
