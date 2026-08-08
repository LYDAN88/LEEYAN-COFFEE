import { Header } from "@/components/header";
import {
  Hero, LogoBar, About, Products, Capabilities, Process, Quality,
  Sustainability, Testimonials, Contact, Footer,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LogoBar />
        <About />
        <Products />
        <Capabilities />
        <Process />
        <Quality />
        <Sustainability />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
