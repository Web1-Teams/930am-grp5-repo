import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<div>About Us Page</div>} />
          <Route path="/" element={<div>Courses Page</div>} />
          <Route path="/" element={<div>Blog Page</div>} />
          <Route path="/" element={<div>FAQ Page</div>} />
        </Routes>
        <Footer isLoggedIn={true} />
      </div>
    </BrowserRouter>
  );
};

export default App;
