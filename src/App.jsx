import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import Menu from "./components/Menu";
import Reviews from "./components/Reviews";
import Heritage from "./components/Heritage";
import Contact from "./components/Contact";
import Booking from "./components/Booking";
import useReveal from "./utils/useReveal.js";
import useCinema from "./utils/useCinema.js";
import { IntroCurtain, RouteCurtain, ScrollProgress } from "./components/Cinema.jsx";

export default function App() {
  useReveal();
  useCinema();

  return (
    <div className="app-shell">
      <IntroCurtain />
      <RouteCurtain />
      <ScrollProgress />
      {/* Header - Shows on all pages */}
      <Header />

      <Toaster 
        position="top-right" 
        reverseOrder={false}
        toastOptions={{
          duration: 4000,
          style: {
            background: '#fffaf1',
            color: '#3a2418',
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
            padding: '16px 20px',
            fontSize: '15px',
            fontFamily: "'Inter', sans-serif",
            border: '1px solid rgba(122, 16, 32, 0.15)',
          },
          success: {
            iconTheme: {
              primary: '#4f8a3a',
              secondary: '#fff',
            },
            style: {
              background: '#f3f8ee',
              color: '#2f5e2a',
              border: '1px solid #b8d9a4',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
            style: {
              background: '#fef2f2',
              color: '#991b1b',
              border: '1px solid #fca5a5',
            },
          },
        }}
      />

      {/* Routes */}
      <main>
      <Routes>
        {/* Home Page - Shows all sections (Hero, Menu, Reviews, Heritage, Contact) */}
        <Route path="/" element={<HomePage />} />
        
        {/* Individual pages - for direct navigation */}
        <Route path="/menu" element={<Menu />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/about" element={<Heritage />} />
        <Route path="/heritage" element={<Heritage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
      </main>

      {/* Footer - Shows on all pages */}
      <Footer />
    </div>
  );
}
