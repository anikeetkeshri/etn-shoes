import React from "react";
import { FaArrowRight } from "react-icons/fa";
import arrivals from "../data/arrivals";
import { useNavigate } from "react-router-dom";

const NewArrivals = () => {

  const navigate = useNavigate();

  return (
    <section className="arrivals">

      <div className="section-title">

        <span>NEW ARRIVALS</span>

        <h2>Fresh Styles Just Landed</h2>

      </div>

      <div className="arrivals-grid">

        {arrivals.map((item) => (

          <div
            key={item.id}
            className={item.large ? "arrival-card large" : "arrival-card"}
            style={{
              backgroundImage: `url(${item.image})`,
            }}
          >

            <div className="arrival-overlay">

              <p>{item.subtitle}</p>

              <h3>{item.title}</h3>

              <button  onClick={() => navigate("/shop")}>

                Explore

                <FaArrowRight />

              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default NewArrivals;