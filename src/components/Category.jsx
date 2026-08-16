import React from "react";
import { FaArrowRight } from "react-icons/fa";
import categories from "../data/categories";
import { useNavigate } from "react-router-dom";

const Categories = () => {

    const navigate = useNavigate();

    return (
        <section className="categories">

            <div className="section-title">

                <span>SHOP BY CATEGORY</span>

                <h2>Find Your Perfect Style</h2>

            </div>


            <div className="categories-grid">

                {categories.map((item) => (

                    <div
                        key={item.id}
                        className="category-card"
                        style={{
                            backgroundImage: `url(${item.image})`,
                        }}
                    >

                        <div className="category-overlay">

                            <h3>{item.name}</h3>

                            <button
                                onClick={() =>
                                    navigate(
                                        `/shop?category=${item.name}`
                                    )
                                }
                            >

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

export default Categories;