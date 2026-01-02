import { Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Details from "./Pages/Details";
import About from "./Pages/About";
import Login from "./Pages/Login";

import "./index.css";

function App() {
  return (
    <>
      <nav style={{ marginBottom: "20px", display: "flex", gap: "15px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>

        <div style={{ marginLeft: "auto" }}>
          <Link to="/login" className="btn-primary">Login</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:topic" element={<Details />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />

        {/* 404 */}
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </>
  );
}

export default App;
