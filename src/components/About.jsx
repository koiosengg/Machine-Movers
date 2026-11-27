import React from "react";
import SEO from "./SEO";
import { AboutPageStructuredData } from "../structured-data";
import Numbers from "./About/Numbers";
import Company from "./About/Company";
import Proprietor from "./About/Proprietor";
import Yellow from "./Home/Yellow";
import Move from "./Home/Move";
import Clients from "./About/Clients";
import FAQ from "./Home/FAQ";
import Reach from "./Home/Reach";
import Ready from "./Home/Ready";
import Hero from "./About/Hero";

function About() {
  return (
    <>
      <SEO
        title="Machinery Shifting Services in Bangalore | Heavy Movers"
        description="Need machinery shifting services in Bangalore? We provide heavy machine lifting, industrial machinery shifting and dependable equipment moving support."
        keywords="heavy machine lifting services in Bangalore, heavy machinery movers Bangalore, heavy machinery movers in Bangalore, industrial machinery shifting in Bangalore, machine movers near me, machine shifting services, machinery shifting services in bangalore"
      />
      <AboutPageStructuredData />
      <Hero />
      <Numbers />
      <Proprietor />
      <Company />
      <Move />
      <Yellow />
      <Clients />
      <FAQ />
      <Reach />
      <Ready />
    </>
  );
}

export default About;
