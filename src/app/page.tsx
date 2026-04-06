import { About } from "./_components/About";
import { Footer } from "./_components/Footer";
import { Hero } from "./_components/Hero";
import { Service } from "./_components/Service";
import { Testimonials } from "./_components/Testimonials";
import { Problems } from "./_components/Problems";
import { Benefits } from "./_components/Benefits";
import { FAQ } from "./_components/FAQ";
import { CTA } from "./_components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problems />
      <About />
      <Service />
      <Benefits />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
