import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import NotFound from "./components/common/NotFound";

import HomePage from "./pages/home/HomePage";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import AboutPage from "./pages/about/AboutPage";
import ProductPage from "./pages/products/ProductPage";
import PricingPage from "./pages/pricing/PricingPage";
import SupportPage from "./pages/support/SupportPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
