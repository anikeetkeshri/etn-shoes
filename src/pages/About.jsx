import React from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";

import shopreal from "../components/images/shopreal.jpg";
import sneaker14 from "../components/images/sneaker14.jpg";
import family from "../components/images/family.jpg";

const About = () => {

    const navigate = useNavigate();

    return (
        <div className="about-page">

            {/* ================= HERO ================= */}

            <section className="about-hero">

                <div className="about-hero-content">

                    <span>THE ETN STORY</span>

                    <h1>
                        More Than A Store.
                        <br />
                        <strong>A Story That Stayed.</strong>
                    </h1>

                    <p>
                        From a small local beginning in Gangtok to the store
                        that continues to serve generations with footwear,
                        bags and everyday essentials.
                    </p>

                </div>

            </section>


            {/* ================= OUR STORY ================= */}

            <section className="about-story">

                <div className="about-story-image">

                    <img src={shopreal} alt="ETN Store" />

                </div>

                <div className="about-story-content">

                    <span>OUR BEGINNING</span>

                    <h2>
                        A Local Journey That
                        <br />
                        Became ETN
                    </h2>

                    <p>
                        ETN began around the early 2000s in Gangtok, Sikkim.
                        It was my father's first official store after his
                        journey through different businesses and experiences.
                    </p>

                    <p>
                        Located opposite KrazyKat on Denzong Cinema Road,
                        Gangtok, this store became the one that stayed.
                        What started as a local footwear store continues
                        to serve customers from the same place today.
                    </p>

                    <p>
                        ETN has always been about keeping things simple —
                        good products, fair prices and a relationship built
                        on trust.
                    </p>

                </div>

            </section>


            {/* ================= WHAT WE OFFER ================= */}

            <section className="about-offer">

                <div className="about-section-title">

                    <span>WHAT WE OFFER</span>

                    <h2>
                        Something For
                        <br />
                        Every Step
                    </h2>

                    <p>
                        From everyday footwear to essentials for school,
                        work and special occasions, our collection is built
                        around what people actually need.
                    </p>

                </div>


                <div className="about-offer-grid">

                    <div className="about-offer-image">

                        <img src={sneaker14} alt="ETN footwear" />

                    </div>


                    <div className="about-offer-items">

                        <div className="offer-item">
                            <h3>Footwear</h3>
                            <p>
                                Sneakers, casuals, formals, boots, sandals,
                                slippers, heels and school shoes.
                            </p>
                        </div>

                        <div className="offer-item">
                            <h3>Bags & Purses</h3>
                            <p>
                                Everyday bags, school bags, purses and
                                practical accessories.
                            </p>
                        </div>

                        <div className="offer-item">
                            <h3>Belts & Accessories</h3>
                            <p>
                                Everyday essentials that complete your
                                look and serve a purpose.
                            </p>
                        </div>

                    </div>

                </div>

            </section>


            {/* ================= WHY ETN ================= */}

            <section className="about-values">

                <div className="about-section-title">

                    <span>WHY ETN</span>

                    <h2>
                        Simple Things.
                        <br />
                        Done Right.
                    </h2>

                </div>


                <div className="about-values-grid">

                    <div className="value-card">

                        <div className="value-number">01</div>

                        <h3>Affordability</h3>

                        <p>
                            We believe good footwear and everyday products
                            should be accessible without unnecessary prices.
                        </p>

                    </div>


                    <div className="value-card">

                        <div className="value-number">02</div>

                        <h3>Quality</h3>

                        <p>
                            We focus on offering products that are practical,
                            comfortable and worth what you pay for them.
                        </p>

                    </div>


                    <div className="value-card">

                        <div className="value-number">03</div>

                        <h3>Trust</h3>

                        <p>
                            Being a local store means knowing our customers
                            and building relationships that go beyond a sale.
                        </p>

                    </div>


                    <div className="value-card">

                        <div className="value-number">04</div>

                        <h3>Easy Exchange</h3>

                        <p>
                            Changed your mind or got the wrong size?
                            We provide an easy exchange within 7 days.
                        </p>

                    </div>

                </div>

            </section>


            {/* ================= FAMILY ================= */}

            <section className="about-family">

                <div className="about-family-content">

                    <span>THE PEOPLE BEHIND ETN</span>

                    <h2>
                        Built By Family.
                        <br />
                        Kept Alive By Trust.
                    </h2>

                    <p>
                        ETN is more than a name on a storefront. It represents
                        a journey that started with our family and continues
                        through the people who walk through our doors.
                    </p>

                    <p>
                        We are proud to remain a local store while finding
                        new ways to make the ETN experience easier for our
                        customers.
                    </p>

                </div>


                <div className="about-family-image">

                    <img src={family} alt="ETN family" />

                </div>

            </section>


            {/* ================= CTA ================= */}

            <section className="about-cta">

                <span>STEP INTO ETN</span>

                <h2>
                    Find Something
                    <br />
                    Made For Your Step.
                </h2>

                <p>
                    Explore our collection of footwear, bags, belts and
                    everyday essentials.
                </p>

                <button onClick={() => navigate("/shop")}>
                    EXPLORE COLLECTION
                </button>

            </section>

        </div>
    );
};

export default About;