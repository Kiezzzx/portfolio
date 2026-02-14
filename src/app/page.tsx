import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";
import { Hero } from "../components/sections/hero";
import { WhatIDo } from "../components/sections/WhatIDo";
import { Proficiency } from "../components/sections/Proficiency";
import { Education } from "../components/sections/Education";
import { Projects } from "../components/sections/Projects";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <main className="grow">
        <Hero />
        <WhatIDo />
        <Education />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
