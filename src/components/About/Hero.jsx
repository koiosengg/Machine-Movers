import React from "react";
import Sample from "../../assets/About/Banner/About Video.mp4";

function Hero({
  title = (
    <>
      A Legacy of 25 Years in
      <br className="desktop" /> Machinery Movement
    </>
  ),
  description = "Delivering trusted industrial machinery shifting, heavy equipment relocation, and turnkey installation services across India with safety and precision",
  videoSrc = Sample,
  imageSrc = null,
  imageAlt = "Machinery Movers Banner",
  className = "",
}) {
  return (
    <section
      className={`home-banner other-banner about-banner ${className}`.trim()}
    >
      <header>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <div className="home-banner-gallery">
        <div className="home-banner-gallery-slide">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={imageAlt}
              decoding="async"
              fetchPriority="high"
            />
          ) : (
            <video src={videoSrc} muted autoPlay loop playsInline />
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;
