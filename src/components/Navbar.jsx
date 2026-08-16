import React, { useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    FaHeart,
    FaShoppingCart,
    FaUser,
} from "react-icons/fa";

import etnlogo from "./images/etnlogo.png";

import CartContext from "../Context/CartContext";
import WishlistContext from "../Context/WishlistContext";

const Navbar = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const { cart } = useContext(CartContext);
    const { totalwishlist } = useContext(WishlistContext);


    /* =========================
       CHECK ACTIVE PAGE
    ========================= */

    const isActive = (path) => {

        if (path === "/") {
            return location.pathname === "/";
        }

        return location.pathname.toLowerCase() === path.toLowerCase();

    };


    return (
        <header className="navbar">

            <div className="nav-container">


                {/* ================= LEFT ================= */}

                <div className="nav-left">

                    <img
                        src={etnlogo}
                        alt="ETN Logo"
                    />

                    <div className="brand">

                        <h1>ETN</h1>

                        <p>
                            Footwear • Bags • Accessories
                        </p>

                    </div>

                </div>


                {/* ================= CENTER ================= */}

                <nav className="nav-middle">

                    <button
                        className={
                            isActive("/")
                                ? "nav-active"
                                : ""
                        }
                        onClick={() => navigate("/")}
                    >
                        Home
                    </button>


                    <button
                        className={
                            isActive("/Shop")
                                ? "nav-active"
                                : ""
                        }
                        onClick={() => navigate("/Shop")}
                    >
                        Shop
                    </button>


                    <button
                        className={
                            isActive("/About")
                                ? "nav-active"
                                : ""
                        }
                        onClick={() => navigate("/About")}
                    >
                        About
                    </button>


                    <button
                        className={
                            isActive("/Contact")
                                ? "nav-active"
                                : ""
                        }
                        onClick={() => navigate("/Contact")}
                    >
                        Contact
                    </button>

                </nav>


                {/* ================= RIGHT ================= */}

                <div className="nav-right">


                    {/* WISHLIST */}

                    <div
                        className="nav-icon"
                        onClick={() =>
                            navigate("/Wishlist")
                        }
                    >

                        <FaHeart />

                        {totalwishlist > 0 && (

                            <span className="icon-badge">
                                {totalwishlist}
                            </span>

                        )}

                    </div>


                    {/* CART */}

                    <div
                        className="nav-icon"
                        onClick={() =>
                            navigate("/Cart")
                        }
                    >

                        <FaShoppingCart />

                        {cart.length > 0 && (

                            <span className="icon-badge">
                                {cart.length}
                            </span>

                        )}

                    </div>


                    {/* USER */}

                    <div className="nav-icon">

                        <FaUser />

                    </div>


                </div>

            </div>

        </header>
    );
};

export default Navbar;