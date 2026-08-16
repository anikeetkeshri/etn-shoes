import React, { useState } from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./Contact.css";

const Contact = () => {

    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    const sendToWhatsApp = (e) => {
        e.preventDefault();

        const phoneNumber = "916294931884";

        const whatsappMessage =
            `Hello ETN Shoes!\n\n` +
            `Name: ${name}\n` +
            `Message: ${message}`;

        const encodedMessage = encodeURIComponent(whatsappMessage);

        window.open(
            `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
            "_blank"
        );
    };

    return (
        <div className="contact-page">

            {/* ================= HERO ================= */}

            <section className="contact-hero">

                <div>
                    <span>GET IN TOUCH</span>

                    <h1>
                        Let's Talk.
                        <br />
                        <strong>We're Here For You.</strong>
                    </h1>

                    <p>
                        Have a question about our products, sizes,
                        availability or exchange? Reach out to us.
                    </p>
                </div>

            </section>


            {/* ================= CONTACT CONTENT ================= */}

            <section className="contact-section">

                {/* LEFT SIDE - CONTACT INFORMATION */}

                <div className="contact-info">

                    <span>CONTACT ETN</span>

                    <h2>
                        Visit Us.
                        <br />
                        Talk To Us.
                    </h2>

                    <p>
                        Whether you are looking for the right pair,
                        checking availability or simply want to know
                        more, feel free to contact us.
                    </p>


                    <div className="contact-details">

                        <div className="contact-detail">
                            <FaMapMarkerAlt />

                            <div>
                                <h3>Our Store</h3>
                                <p>
                                    Opposite KrazyKat,
                                    <br />
                                    Denzong Cinema Road,
                                    <br />
                                    Gangtok, Sikkim
                                </p>
                            </div>
                        </div>


                        <div className="contact-detail">
                            <FaPhoneAlt />

                            <div>
                                <h3>Call Us</h3>
                                <p>6294931884</p>
                            </div>
                        </div>


                        <div className="contact-detail">
                            <FaWhatsapp />

                            <div>
                                <h3>WhatsApp</h3>
                                <p>6294931884</p>
                            </div>
                        </div>


                        <div className="contact-detail">
                            <MdEmail />

                            <div>
                                <h3>Email</h3>
                                <p>Contact us through our store.</p>
                            </div>
                        </div>

                    </div>

                </div>


                {/* RIGHT SIDE - MESSAGE FORM */}

                <div className="contact-form-box">

                    <span>SEND A MESSAGE</span>

                    <h2>
                        How Can We
                        <br />
                        Help You?
                    </h2>

                    <form onSubmit={sendToWhatsApp}>

                        <input
                            type="text"
                            placeholder="Your Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        <textarea
                            placeholder="Write your message..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        ></textarea>

                        <button type="submit">
                            <FaWhatsapp />
                            SEND ON WHATSAPP
                        </button>

                    </form>

                </div>

            </section>


            {/* ================= WHATSAPP CTA ================= */}

            <section className="contact-whatsapp">

                <span>QUICK CONTACT</span>

                <h2>
                    Prefer WhatsApp?
                </h2>

                <p>
                    Send us a message directly and we'll get back
                    to you.
                </p>

                <a
                    href="https://wa.me/916294931884"
                    target="_blank"
                    rel="noreferrer"
                >
                    <FaWhatsapp />
                    CHAT WITH US
                </a>

            </section>

        </div>
    );
};

export default Contact;