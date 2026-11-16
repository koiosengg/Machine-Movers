import React from "react";
import FleetImage1 from "../../assets/Home/Fleet/Fleet Image 1.webp";
import FleetImage2 from "../../assets/Home/Fleet/Fleet Image 2.webp";
import FleetImage3 from "../../assets/Home/Fleet/Fleet Image 3.webp";
import FleetImage4 from "../../assets/Home/Fleet/Fleet Image 4.webp";
import FleetImage5 from "../../assets/Home/Fleet/Fleet Image 5.webp";
import FleetImage6 from "../../assets/Home/Fleet/Fleet Image 6.webp";
import FleetImage7 from "../../assets/Home/Fleet/Fleet Image 7.webp";

function Fleet() {
  return (
    <section className="template">
      <header className="template-heading">
        <h2>
          Our Fleet of Heavy-Duty <br className="desktop" /> Machines
        </h2>
        <p>
          Specialised machines and lifting equipment supporting safe and precise
          industrial movements
        </p>
      </header>
      <div className="home-fleet">
        <article className="home-fleet-set blue-overlay">
          <img decoding="async" loading="lazy" src={FleetImage1} alt="70 Ton Crane Hydraulic Telescopic Crane - Machinery Movers" width="750" height="562" />
          <div className="home-fleet-set-text">
            <p>70 TON CRANE HYDRAULIC TELESCOPIC CRANE</p>
          </div>
        </article>
        <article className="home-fleet-set blue-overlay">
          <img decoding="async" loading="lazy" src={FleetImage2} alt="3 Ton Diesel Operated Forklift for Heavy Machinery Moving" width="750" height="418" />
          <div className="home-fleet-set-text">
            <p>3 TON DIESEL OPERATED FORKLIFTS</p>
          </div>
        </article>
        <article className="home-fleet-set blue-overlay">
          <img decoding="async" loading="lazy" src={FleetImage3} alt="20 Ton Pick and Carry Crane for Industrial Shifting" width="550" height="444" />
          <div className="home-fleet-set-text">
            <p>20 T PICK & CARRY CRANE</p>
          </div>
        </article>
        <article className="home-fleet-set blue-overlay">
          <img decoding="async" loading="lazy" src={FleetImage4} alt="17 Ton Pick and Carry Crane Equipment" width="500" height="333" />
          <div className="home-fleet-set-text">
            <p>17 TON PICK & CARRY CRANE</p>
          </div>
        </article>
        <article className="home-fleet-set blue-overlay">
          <img decoding="async" loading="lazy" src={FleetImage5} alt="23 Ton Pick and Carry Crane for Plant Relocation" width="550" height="362" />
          <div className="home-fleet-set-text">
            <p>23 TON PICK & CARRY CRANE</p>
          </div>
        </article>
        <article className="home-fleet-set blue-overlay">
          <img decoding="async" loading="lazy" src={FleetImage6} alt="5 Ton Forklift for Factory Equipment Loading" width="750" height="1000" />
          <div className="home-fleet-set-text">
            <p>5 TON FORKLIFT</p>
          </div>
        </article>
        <article className="home-fleet-set blue-overlay">
          <img decoding="async" loading="lazy" src={FleetImage7} alt="Open Body Canter Transport Vehicle for Machinery" width="750" height="364" />
          <div className="home-fleet-set-text">
            <p>OPEN BODY CANTER</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Fleet;
