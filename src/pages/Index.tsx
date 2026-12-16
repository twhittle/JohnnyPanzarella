import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Credits } from "@/components/Credits";
import { Demos } from "@/components/Demos";
import { Portfolio } from "@/components/Portfolio";
import { Appearances } from "@/components/Appearances";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Credits />
      <Demos />
      <Portfolio />
      <Appearances />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
