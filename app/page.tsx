import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import CoreCapabilities from "@/components/CoreCapabilities";
import Architecture from "@/components/Architecture";
import MemoryTypes from "@/components/MemoryTypes";
import APISection from "@/components/APISection";
import EarlyAccess from "@/components/EarlyAccess";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Navigation />
      <Hero />
      <CoreCapabilities />
      <Architecture />
      <MemoryTypes />
      <APISection />
      <EarlyAccess />
      <Footer />
    </main>
  );
}
