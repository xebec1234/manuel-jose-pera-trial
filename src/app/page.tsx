import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import HowItWorks from "../components/HowItWorks";
import WhyUs from "../components/WhyUs";
import Reviews from "../components/Reviews";
import Estimate from "../components/Estimate";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <WhyUs />
        <Reviews />
        <Estimate />
      </main>
      <Footer />
    </div>
  );
}
