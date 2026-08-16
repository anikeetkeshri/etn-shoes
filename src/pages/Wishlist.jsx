import React, { useContext } from "react";
import "./Wishlist.css";
import {
    FaHeart,
    FaTrash,
    FaShoppingCart,
    FaArrowLeft
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import WishlistContext from "../Context/WishlistContext";
import CartContext from "../Context/CartContext";


const Wishlist = () => {

    const navigate = useNavigate();

    const {
        wishlist,
        setWishlist
    } = useContext(WishlistContext);

    const {
        addToCart
    } = useContext(CartContext);


    // =========================
    // REMOVE FROM WISHLIST
    // =========================

    const removeFromWishlist = (id) => {

        setWishlist((prevWishlist) =>
            prevWishlist.filter(
                (item) => item.id !== id
            )
        );

    };


    // =========================
    // ADD TO CART
    // =========================

    const handleAddToCart = (item) => {

        addToCart(item);

    };


    return (

        <div className="wishlist-page">


            {/* =========================
                HEADER
            ========================= */}

            <div className="wishlist-header">

                <div>

                    <h1>
                        YOUR <span>WISHLIST</span>
                    </h1>

                    <p>
                        Save your favourite products for later.
                    </p>

                </div>

            </div>



            {/* =========================
                MAIN
            ========================= */}

            <div className="wishlist-container">


                {wishlist.length > 0 ? (

                    <>


                        {/* =========================
                            TITLE
                        ========================= */}

                        <div className="wishlist-title">

                            <div>

                                <h2>
                                    My Wishlist
                                </h2>

                                <p>
                                    {wishlist.length}{" "}
                                    {wishlist.length === 1
                                        ? "item"
                                        : "items"}{" "}
                                    saved
                                </p>

                            </div>

                        </div>



                        {/* =========================
                            GRID
                        ========================= */}

                        <div className="wishlist-grid">

                            {wishlist.map((item) => (

                                <div
                                    className="wishlist-card"
                                    key={item.id}
                                >


                                    {/* =========================
                                        IMAGE
                                    ========================= */}

                                    <div className="wishlist-image">

                                        <img
                                            src={
                                                item.selectedImage ||
                                                item.image
                                            }
                                            alt={item.name}
                                        />


                                        {/* REMOVE */}

                                        <button
                                            className="wishlist-remove"
                                            onClick={() =>
                                                removeFromWishlist(
                                                    item.id
                                                )
                                            }
                                            aria-label="Remove from wishlist"
                                        >

                                            <FaTrash />

                                        </button>

                                    </div>



                                    {/* =========================
                                        DETAILS
                                    ========================= */}

                                    <div className="wishlist-details">


                                        {item.category && (

                                            <span className="wishlist-category">
                                                {item.category}
                                            </span>

                                        )}


                                        <h3>
                                            {item.name}
                                        </h3>


                                        <h4>
                                            ₹{item.price}
                                        </h4>



                                        {/* COLOR */}

                                        {item.selectedColor && (

                                            <p>
                                                <strong>
                                                    Colour:
                                                </strong>{" "}
                                                {item.selectedColor}
                                            </p>

                                        )}



                                        {/* SIZE */}

                                        {item.selectedSize && (

                                            <p>
                                                <strong>
                                                    Size:
                                                </strong>{" "}
                                                {item.selectedSize}
                                            </p>

                                        )}



                                        {/* ADD TO CART */}

                                        <button
                                            className="wishlist-cart-btn"
                                            onClick={() =>
                                                handleAddToCart(item)
                                            }
                                        >

                                            <FaShoppingCart />

                                            ADD TO CART

                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>



                        {/* =========================
                            FOOTER
                        ========================= */}

                        <div className="wishlist-footer">

                            <button
                                className="wishlist-shop-btn"
                                onClick={() =>
                                    navigate("/shop")
                                }
                            >

                                <FaArrowLeft />

                                Continue Shopping

                            </button>

                        </div>

                    </>

                ) : (


                    /* =========================
                        EMPTY WISHLIST
                    ========================= */

                    <div className="wishlist-empty">

                        <div className="wishlist-empty-heart">

                            <FaHeart />

                        </div>


                        <h2>
                            Your Wishlist is Empty
                        </h2>


                        <p>
                            You haven't added any products
                            to your wishlist yet.
                        </p>


                        <button
                            className="wishlist-empty-btn"
                            onClick={() =>
                                navigate("/shop")
                            }
                        >

                            EXPLORE PRODUCTS

                        </button>

                    </div>

                )}

            </div>

        </div>

    );

};


export default Wishlist;