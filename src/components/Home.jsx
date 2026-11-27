import React from "react";
import SEO from "./SEO";
import { HomePageStructuredData } from "../structured-data";
import Banner from "./Home/Banner";
import Provide from "./Home/Provide";
import About from "./Home/About";
import Fleet from "./Home/Fleet";
import Yellow from "./Home/Yellow";
import Equipment from "./Home/Equipment";
import Clients from "./Home/Clients";
import BTS from "./Home/BTS";
import FAQ from "./Home/FAQ";
import Reach from "./Home/Reach";
import Ready from "./Home/Ready";
import Move from "./Home/Move";

function Home() {
  return (
    <>
      <SEO
        title="Machinery Movers | Machinery Moving Company in Bengaluru"
        description="Looking for reliable machinery movers? We provide professional machinery moving services and complete industrial equipment relocation solutions across Bengaluru."
        keywords="machinery movers, machinery moving companies, machinery moving services, heavy machinery mover"
      />
      <HomePageStructuredData />
      <Banner />
      <Provide />
      <About />
      <Move />
      <Fleet />
      <Yellow />
      <Equipment />
      <Clients />
      <BTS />
      <FAQ />
      <Reach />
      <Ready />
    </>
  );
}

export default Home;
