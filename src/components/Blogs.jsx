import React from "react";
import SEO from "./SEO";
import { JsonLdScript } from "../structured-data";
import { getBreadcrumbSchema } from "../structured-data/schemas";
import Hero from "./About/Hero";
import Move from "./Home/Move";
import Yellow from "./Home/Yellow";
import Clients from "./About/Clients";
import FAQ from "./Home/FAQ";
import Reach from "./Home/Reach";
import Ready from "./Home/Ready";
import BlogBanner from "../assets/Blog/Blog Banner.jpeg";
import OurBlogs from "./Blog/OurBlogs";

function Blogs() {
  return (
    <>
      <SEO
        title="Machinery Relocation Guides & Resources | Machinery Movers"
        description="Practical guides on heavy machinery relocation, industrial equipment shifting, costs, safety, and planning from the Machinery Movers team."
      />
      <JsonLdScript data={getBreadcrumbSchema("Blog & Guides", "/blog")} />

      <Hero
        title={
          <>
            Explore the <br className="desktop" /> Mechanics of Everything
          </>
        }
        description="Delivering trusted industrial machinery shifting, heavy equipment relocation, and turnkey installation services across India with safety and precision"
        imageSrc={BlogBanner}
        imageAlt="Heavy industrial machinery rigging and testing rig - Machinery Movers"
        className="blogs-banner"
      />

      <OurBlogs />

      <Move />
      <Clients />
      <Yellow />
      <FAQ />
      <Reach />
      <Ready />
    </>
  );
}

export default Blogs;
