import { Navbar } from "@/components/navbar";
import { Loader } from "@/components/motion/loader";
import { PageMotion } from "@/components/motion/page-motion";
import { Hero } from "@/components/sections/hero";
import { Numbers } from "@/components/sections/numbers";
import { Work } from "@/components/sections/work";
import { Services } from "@/components/sections/services";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Numbers />
        <Work />
        <Services />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
