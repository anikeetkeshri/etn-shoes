import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

import etnlogo2 from "./images/etnlogo2.png";

const Footer = () => {

  const navigate = useNavigate();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/Shop" },
    { name: "About", path: "/About" },
    { name: "Contact", path: "/Contact" },
  ];

  const categories = [
    "Casual",
    "Formal",
    "Boots",
    "School",
    "Sandals",
    "Slippers",
    "Kids",
    "Bags",
    "Belts",
  ];

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Column 1 */}

        <div className="footer-column">

          <img
            src={etnlogo2}
            alt="ETN Store"
            className="footer-logo"
          />

          <p>
            Premium Footwear, Bags & Accessories
            <br />
            for every generation.
          </p>

          <div className="footer-socials">

            <a
              href="https://www.instagram.com/a9inthehouse?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.facebook.com/share/v/1AxedcPi8R/"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://youtu.be/jCPKDekYKBE?si=m0HqWVw4DunFKFWM"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube />
            </a>

          </div>

        </div>


        {/* Column 2 */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          {quickLinks.map((link) => (

            <button
              key={link.name}
              onClick={() => navigate(link.path)}
            >
              {link.name}
            </button>

          ))}

        </div>


        {/* Column 3 */}

        <div className="footer-column">

          <h3>Categories</h3>

          {categories.map((item) => (

            <button
              key={item}
              onClick={() => navigate(`/shop?category=${item}`)}
            >
              {item}
            </button>

          ))}

        </div>


        {/* Column 4 */}

        <div className="footer-column">

          <h3>Contact</h3>

          <p>
            <FaMapMarkerAlt />
            &nbsp; Denzong Cinema Road,
            <br />
            Gangtok, Sikkim
          </p>

          <p>
            <FaPhoneAlt />
            &nbsp; +91 70017 24062
          </p>

          <p>
            <FaEnvelope />
            &nbsp; a9inthehouse@gmail.com
          </p>

        </div>

      </div>


      {/* Footer Bottom */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} ETN Store. All Rights Reserved.
        </p>

        <p>
          With <FaHeart className="footer-heart" /> from ETN
        </p>

      </div>

    </footer>
  );
};

export default Footer;