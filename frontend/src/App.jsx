import React from "react";
import "./App.css";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <>
    {/* Navbar */}
      <Header />

      <Home />

    {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
