import React from "react";
import { Link } from "react-router-dom";
import BlogCard1 from "../../assets/Blog/Blog Card 1.jpg";
import BlogCard2 from "../../assets/Blog/Blog2.jpeg";
import BlogCard3 from "../../assets/Blog/Blog Card 3.jpg";
import BlogCard4 from "../../assets/Blog/Blog Card 4.jpg";
import BlogCard5 from "../../assets/Blog/Blog Card 5.jpg";
import BlogCard6 from "../../assets/Blog/Blog Card 6.jpg";
import BlogCard7 from "../../assets/Blog/Blog Card 7.jpg";
import BlogCard8 from "../../assets/Blog/Blog Card 8.jpg";
import BlogCard9 from "../../assets/Blog/Blog Card 9.jpg";

const blogPosts = [
  {
    slug: "/blog/how-to-choose-heavy-equipment-moving-company",
    image: BlogCard1,
    imageAlt: "Industrial machinery floor with overhead cranes",
    title: "How to Choose the Right Heavy Equipment Moving Company",
    description:
      "Learn how to choose a reliable heavy equipment moving company, prepare industrial machinery, compare moving services, and plan a safe equipment relocation.",
    readTime: "3 MIN READ",
  },
  {
    slug: "/blog/industrial-machinery-shifting-in-bangalore",
    image: BlogCard2,
    imageAlt: "Two cranes lifting heavy industrial equipment onto a truck",
    title: "Industrial Machinery Shifting in Bangalore: A Complete Guide",
    description:
      "Learn about industrial machinery shifting in Bangalore, including dismantling, heavy machine lifting, loading, unloading, transportation, and installation.",
    readTime: "3 MIN READ",
  },
  {
    slug: "/blog/best-heavy-machinery-movers-bangalore",
    image: BlogCard3,
    imageAlt:
      "Heavy machinery transport truck hauling equipment - Machinery Movers Bangalore",
    title: "Best Heavy Machinery Movers in Bangalore for Industrial Relocation",
    description:
      "Looking for heavy machinery movers in Bangalore? Learn how to select reliable industrial machinery relocation services and why local experience matters.",
    readTime: "4 MIN READ",
  },
  {
    slug: "/blog/industrial-machinery-shifting-bangalore-guide",
    image: BlogCard4,
    imageAlt:
      "Heavy machinery transport truck hauling excavator - Machinery Movers Bangalore",
    title:
      "Industrial Machinery Shifting Services in Bangalore: Everything Businesses Need to Know",
    description:
      "A complete guide to industrial machinery shifting services in Bangalore, covering assessment, dismantling, lifting, loading, unloading, transportation, and installation.",
    readTime: "4 MIN READ",
  },
  {
    slug: "/blog/reliable-heavy-equipment-moving-services-bangalore",
    image: BlogCard5,
    imageAlt:
      "Mobile crane loading heavy industrial machinery onto flatbed truck - Machinery Movers",
    title:
      "How to Find Reliable Heavy Equipment Moving Services in Bangalore",
    description:
      "Learn what to evaluate before appointing a heavy equipment moving service in Bangalore, from lifting equipment and dismantling to floor handling and project coordination.",
    readTime: "4 MIN READ",
  },
  {
    slug: "/blog/industrial-machinery-shifting-cost-bangalore",
    image: BlogCard6,
    imageAlt:
      "Machinery Movers cranes positioning heavy industrial equipment inside factory - Bangalore",
    title:
      "Cost of Industrial Machinery Shifting in Bangalore: Factors You Should Know",
    description:
      "Understand what determines the cost of industrial machinery shifting in Bangalore, how to prepare accurate equipment details, and how to compare service quotations.",
    readTime: "5 MIN READ",
  },
  {
    slug: "/blog/machinery-shifting-services-bangalore",
    image: BlogCard7,
    imageAlt:
      "Mobile crane and rigging crew lifting a wrapped industrial machine for shifting services in Bangalore - Machinery Movers",
    title: "Professional Machinery Shifting Services in Bangalore",
    description:
      "Looking for machinery shifting services in Bangalore? Get professional industrial machinery lifting, packing, loading, transportation and installation support.",
    readTime: "3 MIN READ",
  },
  {
    slug: "/blog/industrial-machinery-dismantling-bangalore",
    image: BlogCard8,
    imageAlt:
      "Industrial machinery dismantling team removing a heavy equipment component with a hoist in Bangalore - Machinery Movers",
    title: "Professional Industrial Machinery Dismantling in Bangalore",
    description:
      "Get professional industrial machinery dismantling in Bangalore. Reliable support for machine removal, disassembly, relocation and industrial equipment handling.",
    readTime: "3 MIN READ",
  },
  {
    slug: "/factory-machinery-shifting-services-bangalore",
    image: BlogCard9,
    imageAlt:
      "Factory machinery shifting team relocating industrial equipment inside a manufacturing facility - Machinery Movers Bangalore",
    title: "Professional Factory Machinery Shifting Services in Bangalore",
    description:
      "Professional factory machinery shifting services in Bangalore for dismantling, lifting, internal movement, loading, transportation, unloading and installation.",
    readTime: "5 MIN READ",
  },
];

function OurBlogs({
  heading = "Our Blogs",
  description = "Transparent insights into our company and business.",
}) {
  return (
    <section className="template our-blogs-section">
      <div className="template-heading">
        <h2>{heading}</h2>
        <p>{description}</p>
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
  );
}

export default OurBlogs;
