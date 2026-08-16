import {
    FaHeart,
    FaShoppingCart
} from "react-icons/fa";

import CartContext from "../Context/CartContext";
import WishlistContext from "../Context/WishlistContext";

import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";


const ShopDisplay = ({
    filteredProducts,
    currentPage
}) => {

    const productsPerPage = 12;

    const start = currentPage * productsPerPage;

    const pageProducts = filteredProducts.slice(
        start,
        start + productsPerPage
    );


    return (

        <div className="shopdisplay">

            {pageProducts.map((item) => (

                <ProductCard
                    key={item.id}
                    item={item}
                />

            ))}

        </div>
    );

};


const ProductCard = ({ item }) => {

    const navigate = useNavigate();

    const { addToCart } = useContext(CartContext);

    const {
        setWishlist,
        wishlist,
        addToWishlist
    } = useContext(WishlistContext);


    const [wishMessage, setWishMessage] =
        useState("");


    const isWishlisted = wishlist.some(
        (wishlistItem) =>
            wishlistItem.id === item.id
    );


    const [selectedImage, setSelectedImage] =
        useState(item.image);


    const [selectedSize, setSelectedSize] =
        useState("");


    const [selectedColor, setSelectedColor] =
        useState("");


    const [cartMessage, setCartMessage] =
        useState("");


    const footwearCategories = [
        "Casual",
        "Formal",
        "Boots",
        "School",
        "Sandals",
        "Slippers",
        "Kids"
    ];


    const isFootwear =
        footwearCategories.includes(
            item.category
        );


    const colors = item.colors || [];
    const sizes = item.sizes || [];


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

            ...item,

            selectedSize:
                selectedSize,

            selectedColor:
                selectedColor,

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

        <div className="displaycard">


            {/* HEART */}

            <button
                className="cardicon"
                onClick={() => {

                    if (isWishlisted) {

                        setWishlist((prev) =>
                            prev.filter(
                                (del) =>
                                    del.id !== item.id
                            )
                        );

                        setWishMessage(
                            "Removed from Wishlist"
                        );

                    } else {

                        addToWishlist(item);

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


            {wishMessage && (

                <div className="wish-message">
                    {wishMessage}
                </div>

            )}



            {/* PRODUCT IMAGE */}

            <div
                className="cardimg"
                onClick={() =>
                    navigate(
                        `/ProductPage/${item.id}`
                    )
                }
                style={{
                    cursor: "pointer"
                }}
            >

                <img
                    src={selectedImage}
                    alt={item.name}
                />

            </div>



            {/* PRODUCT INFORMATION */}

            <div className="carddetail">


                <span className="product-category">

                    {item.category}

                </span>


                <h3
                    onClick={() =>
                        navigate(
                            `/ProductPage/${item.id}`
                        )
                    }
                    style={{
                        cursor: "pointer"
                    }}
                >

                    {item.name}

                </h3>


                <h4>

                    ₹ {item.price}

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


                {cartMessage && (

                    <div className="cart-message">

                        {cartMessage}

                    </div>

                )}

            </div>

        </div>

    );

};


export default ShopDisplay;