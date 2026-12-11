import { Contact } from "@/components/Contact";
import { About, Hero } from "@/components/Intro";
import { Nav } from "@/components/Nav";
import { Contents, Experience, Impact, Services, Tools } from "@/components/Profile";
import { Work } from "@/components/Work";
import { work } from "@/content/portfolio";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Services />
        <Tools />
        <Experience />
        <Impact />
        <Contents />
        {work.map((category, i) => (
          <Work key={category.id} category={category} page={8 + i} />
        ))}
        <Contact />
      </main>
      <Nav />
    </>
  );
}
