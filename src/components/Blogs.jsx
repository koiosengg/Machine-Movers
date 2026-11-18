import React from "react";
import { Link } from "react-router-dom";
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
import BlogBanner from "../assets/Blog/Blog Banner.webp";
import BlogCard1 from "../assets/Blog/Blog Card 1.webp";
import BlogCard2 from "../assets/Blog/Blog Card 2.webp";

const blogPosts = [
  {
    slug: "/blog/how-to-choose-heavy-equipment-moving-company",
    image: BlogCard1,
    imageAlt: "Industrial machinery floor with overhead cranes",
    title: "How to Choose the Right Heavy Equipment Moving Company",
    description:
      "Learn how to choose a reliable heavy equipment moving company, prepare industrial machinery, compare moving services, and plan a safe equipment relocation.",
    readTime: "6 MIN READ",
  },
  {
    slug: "/blog/industrial-machinery-shifting-in-bangalore",
    image: BlogCard2,
    imageAlt: "Two cranes lifting heavy industrial equipment onto a truck",
    title: "Industrial Machinery Shifting in Bangalore: A Complete Guide",
    description:
      "Learn about industrial machinery shifting in Bangalore, including dismantling, heavy machine lifting, loading, unloading, transportation, and installation.",
    readTime: "7 MIN READ",
  },
];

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
        description="Insights, best practices, and expert advice for planning safe, zero-downtime industrial machinery moves across India"
        imageSrc={BlogBanner}
        imageAlt="Heavy industrial machinery rigging and testing rig - Machinery Movers"
        className="blogs-banner"
      />

      <section className="template our-blogs-section">
        <div className="template-heading">
          <h2>Our Blogs</h2>
          <p>Transparent insights into our company and business.</p>
        </div>
        <div className="our-blogs-grid">
          {blogPosts.map((post) => (
            <Link to={post.slug} className="our-blog-card" key={post.slug}>
              <img
                src={post.image}
                alt={post.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <div className="our-blog-card-body">
                <div className="our-blog-card-info">
                  <span className="our-blog-card-read">{post.readTime}</span>
                  <div className="our-blog-card-text">
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                  </div>
                </div>
                <span className="our-blog-card-link">
                  Read More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <mask
                      id="mask0_1137_909"
                      style={{ maskType: "alpha" }}
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="20"
                      height="20"
                    >
                      <rect width="20" height="20" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_1137_909)">
                      <path
                        d="M7.01634 16.6667L5.83301 15.4834L11.3163 10L5.83301 4.51671L7.01634 3.33337L13.683 10L7.01634 16.6667Z"
                        fill="#030F27"
                      />
                    </g>
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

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
