import { Contact } from "@/components/Contact";
import { About, Hero } from "@/components/Intro";
import { Nav } from "@/components/Nav";
import {
  Contents,
  Experience,
  Impact,
  Services,
  Tools,
} from "@/components/Profile";
import { Work } from "@/components/Work";
import { getPortfolioWork } from "@/lib/drive";

export default async function Home() {
  const { categories, featuredVisual } = await getPortfolioWork();

  return (
    <>
      <main>
        <Hero />
        <About />
        <Services />
        <Tools />
        <Experience />
        <Impact />
        <Contents categories={categories} />
        {categories.map((category, i) => (
          <Work key={category.id} category={category} page={8 + i} />
        ))}
        <Contact featuredVisual={featuredVisual} />
      </main>
      <Nav />
    </>
  );
}
