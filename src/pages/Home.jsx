import React, { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";


import { motion } from "framer-motion";

function Home() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // FETCH PRODUCTS FROM BACKEND

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/products")

      .then((res) => {
        setProducts(res.data);
      })

      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (

    <div className="main">

      {/* NAVBAR */}

      <Navbar />

      {/* BANNER */}

      

      {/* HERO SECTION */}

      <div className="hero">

        <motion.div
          className="hero-left"

          initial={{ x: -100, opacity: 0 }}

          animate={{ x: 0, opacity: 1 }}

          transition={{ duration: 1 }}
        >

          <h1>
            Kishore Mark Pickles
          </h1>

          <p>
            Traditional Homemade Pickles with Authentic Taste
          </p>

          <div className="hero-buttons">

            <a
              href="https://wa.me/91 70946 54757"
              target="_blank"
            >

              <button className="hero-btn">
                Order on WhatsApp
              </button>

            </a>

            <a href="#products">

              <button className="explore-btn">
                Explore Products
              </button>

            </a>

          </div>

        </motion.div>

        {/* HERO IMAGE */}

        <motion.div
          className="hero-right"

          initial={{ x: 100, opacity: 0 }}

          animate={{ x: 0, opacity: 1 }}

          transition={{ duration: 1 }}
        >

          <img
            src="/pickle-bottle.png"
            alt="pickle"
          />

        </motion.div>

      </div>

      {/* FEATURES */}

      <div className="features">

        <motion.div
          className="feature-box"

          whileHover={{ scale: 1.1 }}
        >
          🌿 100% Natural Ingredients
        </motion.div>

        <motion.div
          className="feature-box"

          whileHover={{ scale: 1.1 }}
        >
          🍲 Homemade Traditional Taste
        </motion.div>

        <motion.div
          className="feature-box"

          whileHover={{ scale: 1.1 }}
        >
          ❤️ Hygienically Prepared
        </motion.div>

        <motion.div
          className="feature-box"

          whileHover={{ scale: 1.1 }}
        >
          🚚 Fast Delivery
        </motion.div>

      </div>

      {/* SEARCH */}

      <div
        className="search-section"
        id="products"
      >

        <h1 className="product-title">
          Our Pickle Collection
        </h1>

        <div className="search-box">

          <input
            type="text"

            placeholder="Search Pickles..."

            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

      </div>

      {/* PRODUCTS */}

      <div className="product-container">

        {products

          .filter((item) =>
            item.name
              .toLowerCase()
              .includes(search.toLowerCase())
          )

          .map((item, index) => (

            <motion.div
              className="card"

              key={index}

              initial={{ opacity: 0, y: 50 }}

              whileInView={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.5 }}
            >

              {/* PRODUCT IMAGE */}

              <div className="image-container">

                <img
                  src={item.image}
                  alt={item.name}
                />

              </div>

              {/* PRODUCT DETAILS */}

              <div className="card-body">

                <div className="product-top">

                  <h2>{item.name}</h2>

                  <span className="price-tag">
                    {item.price}
                  </span>

                </div>

                <p className="weight">
                  {item.weight}
                </p>

                <p className="desc">
                  {item.description}
                </p>

                <div className="card-buttons">

                  <a
                    href={`https://wa.me/91 70946 54757?text=Hi, I want to order ${item.name} (${item.weight})`}
                    target="_blank"
                  >

                    <button className="btn">
                      Order Now
                    </button>

                  </a>

                </div>

              </div>

            </motion.div>

          ))}

      </div>

      {/* FOOTER */}

      <div className="footer">

        <h2>
          Kishore Mark Pickles
        </h2>

        <p>
          Homemade Pickles with Love ❤️
        </p>

        <div className="footer-contact">

          <p>
            📞 +91 70946 54757
          </p>

          <p>
            📍 Tamil Nadu, India
          </p>

        </div>

        <a
          href="https://wa.me/91 70946 54757"
          target="_blank"
        >

          <button className="footer-btn">
            Contact on WhatsApp
          </button>

        </a>

      </div>

    </div>
  );
}

export default Home;