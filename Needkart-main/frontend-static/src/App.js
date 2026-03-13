import React, { useState } from "react";
import Register from "./register";
import Login from "./login";

function App() {
  const [page, setPage] = useState("register");

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🌍 NeedKart Platform</h1>
      <div>
        <button onClick={() => setPage("register")}>Register</button>
        <button onClick={() => setPage("login")}>Login</button>
      </div>

      {page === "register" ? <Register /> : <Login />}
    </div>
  );
}

export default App;
