import React, { useContext, useState } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useParams } from "react-router-dom";

import products from "../data/products";

import CartContext from "../Context/CartContext";
import WishlistContext from "../Context/WishlistContext";

import "./ProductPage.css";


const ProductPage = () => {

    const { id } = useParams();


    /* =========================
       FIND PRODUCT
    ========================= */

    const product = products.find(
        (item) => item.id === Number(id)
    );


    /* =========================
       CONTEXT
    ========================= */

    const { addToCart } = useContext(CartContext);

    const {
        setWishlist,
        wishlist,
        addToWishlist
    } = useContext(WishlistContext);


    /* =========================
       STATES
    ========================= */

    const colors = product?.colors || [];
    const sizes = product?.sizes || [];


    // No color selected by default
    const [selectedColor, setSelectedColor] =
        useState(null);


    // No size selected by default
    const [selectedSize, setSelectedSize] =
        useState("");


    const [selectedImage, setSelectedImage] =
        useState(
            product?.image
        );


    const [cartMessage, setCartMessage] =
        useState("");


    const [wishMessage, setWishMessage] =
        useState("");


    /* =========================
       WISHLIST CHECK
    ========================= */

    const isWishlisted = product
        ? wishlist.some(
            (wishlistItem) =>
                wishlistItem.id === product.id
        )
        : false;


    /* =========================
       PRODUCT NOT FOUND
    ========================= */

    if (!product) {

        return (
            <div className="product-not-found">

                <h2>Product not found</h2>

            </div>
        );

    }


    /* =========================
       WISHLIST FUNCTION
    ========================= */

    const handleWishlist = () => {

        if (isWishlisted) {

            setWishlist((prev) =>
                prev.filter(
                    (item) =>
                        item.id !== product.id
                )
            );

            setWishMessage(
                "Removed from Wishlist"
            );

        } else {

            addToWishlist(product);

            setWishMessage(
                "Added to Wishlist ✓"
            );

        }


        setTimeout(() => {

            setWishMessage("");

        }, 2000);

    };


    /* =========================
       ADD TO CART FUNCTION
    ========================= */

    const handleAddToCart = () => {

        // Check size selection
        if (sizes.length > 0 && !selectedSize) {

            setCartMessage(
                "Please select a size first"
            );

            setTimeout(() => {
                setCartMessage("");
            }, 2000);

            return;
        }


        // Check color selection
        if (colors.length > 0 && selectedColor === null) {

            setCartMessage(
                "Please select a color first"
            );

            setTimeout(() => {
                setCartMessage("");
            }, 2000);

            return;
        }


        const cartItem = {

            ...product,

            selectedSize: selectedSize,

            selectedColor:
                colors.length > 0 && selectedColor !== null
                    ? colors[selectedColor].name
                    : "",

            selectedImage:
                selectedImage

        };


        addToCart(cartItem);


        setCartMessage(
            "Added to Cart ✓"
        );


        setTimeout(() => {

            setCartMessage("");

        }, 2000);

    };


    return (

        <div className="product-page">


            {/* =================================
                LEFT SIDE
            ================================= */}

            <div className="product-images">


                {/* MAIN IMAGE */}

                <div className="main-image">

                    <img
                        src={selectedImage}
                        alt={product.name}
                    />


                    {/* WISHLIST */}

                    <button
                        className="product-wishlist"
                        onClick={handleWishlist}
                    >

                        <FaHeart
                            className={
                                isWishlisted
                                    ? "product-heart red"
                                    : "product-heart"
                            }
                        />

                    </button>

                </div>


                {/* MINI IMAGES */}

                <div className="mini-images">

                    {selectedColor !== null &&
                        colors[selectedColor]?.images?.map(
                            (image, index) => (

                                <img
                                    key={index}

                                    src={image}

                                    alt={
                                        `${product.name} ${index + 1}`
                                    }

                                    className={
                                        selectedImage === image
                                            ? "mini-image active"
                                            : "mini-image"
                                    }

                                    onClick={() =>
                                        setSelectedImage(image)
                                    }

                                />

                            )
                        )}

                </div>


                {/* WISHLIST MESSAGE */}

                {wishMessage && (

                    <div className="product-wish-message">

                        {wishMessage}

                    </div>

                )}

            </div>



            {/* =================================
                RIGHT SIDE
            ================================= */}

            <div className="product-info">


                {/* CATEGORY */}

                <p className="product-category">

                    {product.category}

                </p>


                {/* PRODUCT NAME */}

                <h1 className="product-name">

                    {product.name}

                </h1>


                {/* PRICE */}

                <h2 className="product-price">

                    ₹{product.price}

                </h2>



                {/* =================================
                    COLORS
                ================================= */}

                {colors.length > 0 && (

                    <div className="color-section">


                        <h3>

                            Color:

                            <span>

                                {selectedColor !== null
                                    ? colors[selectedColor].name
                                    : " Select a color"}

                            </span>

                        </h3>


                        <div className="color-buttons">

                            {colors.map(
                                (color, index) => (

                                    <button

                                        key={color.name}

                                        title={color.name}

                                        className={
                                            selectedColor === index
                                                ? "color-button selected"
                                                : "color-button"
                                        }

                                        onClick={() => {

                                            setSelectedColor(
                                                index
                                            );


                                            setSelectedImage(
                                                color.images?.[0]
                                            );

                                        }}

                                    />

                                )
                            )}

                        </div>

                    </div>

                )}



                {/* =================================
                    SIZES
                ================================= */}

                {sizes.length > 0 && (

                    <div className="size-section">


                        <h3>

                            Size

                        </h3>


                        <div className="size-buttons">

                            {sizes.map(
                                (size) => (

                                    <button

                                        key={size}

                                        className={
                                            selectedSize === size
                                                ? "size-button selected"
                                                : "size-button"
                                        }

                                        onClick={() =>
                                            setSelectedSize(
                                                size
                                            )
                                        }

                                    >

                                        {size}

                                    </button>

                                )
                            )}

                        </div>

                    </div>

                )}



                {/* =================================
                    ADD TO CART
                ================================= */}

                <div className="product-cart-area">

                    <button
                        className="add-cart-button"
                        onClick={handleAddToCart}
                    >

                        ADD TO CART

                        <FaShoppingCart />

                    </button>


                    {cartMessage && (

                        <div className="product-cart-message">

                            {cartMessage}

                        </div>

                    )}

                </div>


            </div>

        </div>

    );

};


export default ProductPage;