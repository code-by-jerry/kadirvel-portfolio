import "./figma.css";
import { AiDivider } from "@/components/portfolio/AiDivider";
import { Contact } from "@/components/portfolio/Contact";
import { Divider } from "@/components/portfolio/Divider";
import { Gallery } from "@/components/portfolio/Gallery";
import { Hero } from "@/components/portfolio/Hero";
import { Nav } from "@/components/portfolio/Nav";
import {
  About,
  Contents,
  Experience,
  Services,
  Tools,
} from "@/components/portfolio/Profile";
import { aiSection, categories } from "@/content/site";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Services />
        <Tools />
        <Experience />
        <Contents />
        {categories.map((category) => (
          <div key={category.id} className="contents">
            <Divider
              id={category.id}
              title={category.title}
              size={category.id === "web" ? 100 : 160}
              fan={category.fan}
            />
            {category.galleries.map((gallery) => (
              <Gallery key={gallery.title} data={gallery} id={gallery.id} />
            ))}
          </div>
        ))}
        <AiDivider />
        <Gallery
          data={{ kind: "grid", columns: 3, wideLandscape: true, title: "", items: aiSection.videos }}
        />
        <Contact />
      </main>
      <Nav />
    </>
  );
}
