import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/Home/HeroSection";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white">
      <Navbar />
      <HeroSection />
      <Footer />
    </main>
  );
}
