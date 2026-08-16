import React, { useContext, useState } from "react";

import {
    FaArrowRight,
    FaHeart,
    FaShoppingCart
} from "react-icons/fa";

import products from "../data/products";

import CartContext from "../Context/CartContext";
import WishlistContext from "../Context/WishlistContext";

import { useNavigate } from "react-router-dom";


const FeaturedProducts = () => {

    const { addToCart } =
        useContext(CartContext);

    const {
        setWishlist,
        wishlist,
        addToWishlist
    } = useContext(WishlistContext);

    const navigate = useNavigate();


    const footwearCategories = [
        "Casual",
        "Formal",
        "Boots",
        "School",
        "Sandals",
        "Slippers",
        "Kids"
    ];


    return (

        <section className="featured">


            <div className="section-title">

                <span>
                    BEST SELLERS
                </span>

                <h2>
                    Discover Our Customer Favorites
                </h2>

            </div>



            <div className="featured-grid">

                {products
                    .filter(
                        (product) =>
                            product.featured
                    )
                    .map((product) => (

                        <FeaturedCard
                            key={product.id}
                            product={product}
                            addToCart={addToCart}
                            setWishlist={setWishlist}
                            wishlist={wishlist}
                            addToWishlist={
                                addToWishlist
                            }
                            footwearCategories={
                                footwearCategories
                            }
                            navigate={navigate}
                        />

                    ))}

            </div>



            <button
                onClick={() =>
                    navigate("/shop")
                }
                className="view-products"
            >

                View All Products

                <FaArrowRight />

            </button>

        </section>

    );

};



const FeaturedCard = ({
    product,
    addToCart,
    setWishlist,
    wishlist,
    addToWishlist,
    footwearCategories,
    navigate
}) => {


    const [selectedImage, setSelectedImage] =
        useState(product.image);


    const [selectedSize, setSelectedSize] =
        useState("");


    const [selectedColor, setSelectedColor] =
        useState("");


    const [wishMessage, setWishMessage] =
        useState("");


    const [cartMessage, setCartMessage] =
        useState("");


    const isWishlisted =
        wishlist.some(
            (wishlistItem) =>
                wishlistItem.id === product.id
        );


    const isFootwear =
        footwearCategories.includes(
            product.category
        );


    const colors =
        product.colors || [];


    const sizes =
        product.sizes || [];


    const handleAddToCart = () => {

        // SIZE REQUIRED
        if (isFootwear && sizes.length > 0 && !selectedSize) {

            setCartMessage(
                "Please select a size first"
            );

            setTimeout(() => {
                setCartMessage("");
            }, 2000);

            return;
        }


        // COLOR REQUIRED
        if (isFootwear && colors.length > 0 && !selectedColor) {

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

            selectedSize:
                selectedSize,

            selectedColor:
                selectedColor,

            selectedImage:
                selectedImage

        };


        addToCart(
            cartItem
        );


        setCartMessage(
            "Added to Cart ✓"
        );


        setTimeout(() => {

            setCartMessage("");

        }, 2000);

    };


    return (

        <div className="product-card">


            {/* WISHLIST BUTTON */}

            <button
                className="cardicon"
                onClick={() => {

                    if (isWishlisted) {

                        setWishlist((prev) =>
                            prev.filter(
                                (del) =>
                                    del.id !==
                                    product.id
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

                }}
            >

                <FaHeart
                    className={
                        isWishlisted
                            ? "redheart"
                            : "whiteheart"
                    }
                />

            </button>



            {/* WISHLIST MESSAGE */}

            {wishMessage && (

                <div className="wish-message">

                    {wishMessage}

                </div>

            )}



            {/* PRODUCT IMAGE */}

            <div
                className="product-image"
                onClick={() =>
                    navigate(
                        `/ProductPage/${product.id}`
                    )
                }
                style={{
                    cursor: "pointer"
                }}
            >

                <img
                    src={selectedImage}
                    alt={product.name}
                />

            </div>



            {/* PRODUCT INFORMATION */}

            <div className="product-info">


                <span className="product-category">

                    {product.category}

                </span>


                <h3
                    onClick={() =>
                        navigate(
                            `/ProductPage/${product.id}`
                        )
                    }
                    style={{
                        cursor: "pointer"
                    }}
                >

                    {product.name}

                </h3>


                <h4>

                    ₹ {product.price}

                </h4>



                {/* COLORS */}

                {isFootwear &&
                    colors.length > 0 && (

                        <div className="product-colors">

                            <span>
                                Colour:
                            </span>


                            <div className="color-options">

                                {colors.map(
                                    (color) => (

                                        <button
                                            key={
                                                color.name
                                            }

                                            title={
                                                color.name
                                            }

                                            onMouseEnter={() =>
                                                setSelectedImage(
                                                    color.images[0]
                                                )
                                            }

                                            onClick={() => {

                                                setSelectedImage(
                                                    color.images[0]
                                                );

                                                setSelectedColor(
                                                    color.name
                                                );

                                            }}

                                        />

                                    )
                                )}

                            </div>

                        </div>

                    )}



                {/* SIZES */}

                {isFootwear &&
                    sizes.length > 0 && (

                        <div className="product-sizes">

                            <span>
                                Size:
                            </span>


                            <div className="size-options">

                                {sizes.map(
                                    (size) => (

                                        <button
                                            key={size}

                                            className={
                                                selectedSize ===
                                                size
                                                    ? "size-selected"
                                                    : ""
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



                {/* ADD TO CART */}

                <div className="cardcart">

                    <button
                        onClick={handleAddToCart}
                    >

                        ADD TO CART

                    </button>


                    <FaShoppingCart />

                </div>



                {/* CART MESSAGE */}

                {cartMessage && (

                    <div className="cart-message">

                        {cartMessage}

                    </div>

                )}

            </div>

        </div>

    );

};


export default FeaturedProducts;