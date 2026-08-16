import React, { useEffect, useState } from "react";
import {
  FaTruck,
  FaShieldAlt,
  FaUndoAlt,
  FaAward,
  FaStar,
} from "react-icons/fa";

import user1 from "./images/user1.jpg";
import user2 from "./images/user2.jpg";
import user3 from "./images/user3.jpg";
import user4 from "./images/user4.jpg";
import user5 from "./images/user5.jpg";
import user6 from "./images/user6.jpg";

const WhyUs = () => {

  const features = [

    {
      icon: <FaTruck />,
      title: "Free Delivery",
      text: "Free delivery across Gangtok on selected orders.",
    },

    {
      icon: <FaShieldAlt />,
      title: "Genuine Products",
      text: "Carefully selected footwear and accessories.",
    },

    {
      icon: <FaUndoAlt />,
      title: "Easy Exchange",
      text: "Simple 7-day exchange on eligible products.",
    },

    {
      icon: <FaAward />,
      title: "Trusted Store",
      text: "Serving happy customers for years.",
    },

  ];

  const reviews = [

  {
    image: user1,
    name: "Rahul Sharma",
    city: "Gangtok",

    rating: (
      <>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </>
    ),

    review:
      "Amazing collection and very comfortable footwear. Highly recommended!",
  },

  {
    image: user2,
    name: "Sonam Lepcha",
    city: "Sikkim",

    rating: (
      <>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </>
    ),

    review:
      "Affordable prices with excellent customer service.",
  },

  {
    image: user3,
    name: "Aman Rai",
    city: "Siliguri",

    rating: (
      <>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </>
    ),

    review:
      "One of my favourite stores for shoes and bags.",
  },

  {
    image: user4,
    name: "Vikash Gupta",
    city: "Bihar",

    rating: (
      <>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </>
    ),

    review:
      "Quality products at reasonable prices.",
  },

  {
    image: user5,
    name: "Rohan Das",
    city: "Assam",

    rating: (
      <>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </>
    ),

    review:
      "Loved the shopping experience. Will visit again.",
  },

  {
    image: user6,
    name: "Ashish Tamang",
    city: "Gangtok",

    rating: (
      <>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </>
    ),

    review:
      "Beautiful collection and very helpful staff.",
  },

];

  const [active, setActive] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setActive((prev) => (prev + 1) % reviews.length);

    }, 4000);

    return () => clearInterval(interval);

  }, [reviews.length]);

  return (

    <>

      {/* WHY US */}

      <section className="whyus">

        <div className="section-title">

          <span>WHY CHOOSE ETN</span>

          <h2>More Than Just A Store</h2>

        </div>

        <div className="why-grid">

          {features.map((item, index) => (

            <div className="why-card" key={index}>

              <div className="why-icon">

                {item.icon}

              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

            </div>

          ))}

        </div>

      </section>

      {/* REVIEWS */}

      <section className="reviews">

        <div className="section-title">

          <span>HAPPY CUSTOMERS</span>

          <h2>What People Say</h2>

        </div>

        <div className="review-card">

          <img
            src={reviews[active].image}
            alt={reviews[active].name}
          />

          <div className="stars">

            {reviews[active].rating}

          </div>

          <p>

            "{reviews[active].review}"

          </p>

          <h3>{reviews[active].name}</h3>

          <span>{reviews[active].city}</span>

        </div>

        <div className="review-dots">

          {reviews.map((_, index) => (

            <button
              key={index}
              className={active === index ? "active-dot" : "dot"}
              onClick={() => setActive(index)}
            ></button>

          ))}

        </div>

      </section>

    </>

  );

};

export default WhyUs;