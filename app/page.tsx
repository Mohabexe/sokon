import Image from "next/image";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Glance from "@/components/Glance";
import Story from "@/components/Story";
import WhySokon from "@/components/WhySokon";
import Destinations from "@/components/Destinations";
import Facilities from "@/components/Facilities";
import ReviewUs from "@/components/ReviewUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Glance />
      <Story />
      <WhySokon />
      <Destinations />
      <Facilities />
      <ReviewUs />
      <Footer />
    </main>
  );
}
