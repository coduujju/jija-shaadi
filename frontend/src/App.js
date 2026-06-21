import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BrandMark } from "@/components/wedding/BrandMark";
import { Hero } from "@/components/wedding/Hero";
import { Essence } from "@/components/wedding/Essence";
import { Countdown } from "@/components/wedding/Countdown";
import { Events } from "@/components/wedding/Events";
import { Gallery } from "@/components/wedding/Gallery";
import { Venue } from "@/components/wedding/Venue";
import { Rsvp } from "@/components/wedding/Rsvp";
import { Footer } from "@/components/wedding/Footer";
import GuestList from "@/pages/GuestList";

function WeddingPage() {
  return (
    <div
      className="App relative min-h-screen w-full bg-[#0a1128] font-body text-[#fdfbf7]"
      id="top"
    >
      {/* Subtle global texture overlays */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(26,42,94,0.45),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(212,175,55,0.05),_transparent_50%)]" />
      </div>

      <BrandMark />

      <main className="relative z-10">
        <Hero />
        <Essence />
        <Countdown />
        <Events />
        <Gallery />
        <Venue />
        <Rsvp />
        <Footer />
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WeddingPage />} />
        <Route path="/guests" element={<GuestList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
