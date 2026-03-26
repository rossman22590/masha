import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Problem from "@/components/problem";
import HowItWorks from "@/components/how-it-works";
import Personas from "@/components/personas";
import DashboardPreview from "@/components/dashboard-preview";
import Security from "@/components/security";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Personas />
        <DashboardPreview />
        <Security />
        <CTA />
      </main>
      <Footer />
    </>
  );
};

export default Home;
