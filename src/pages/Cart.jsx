import React, { useContext, useState } from "react";
import "./Cart.css";
import CartContext from "../Context/CartContext";
import { FaArrowLeft, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Cart = () => {

    const navigate = useNavigate();

    const { cart, setCart, total } =
        useContext(CartContext);

    const [showEmptyMessage, setShowEmptyMessage] =
        useState(false);


    /* =========================
       WHATSAPP CHECKOUT
    ========================= */

    const sendToWhatsApp = () => {

        if (cart.length === 0) {

            setShowEmptyMessage(true);

            return;
        }


        const phoneNumber = "916294931884";


        let whatsappMessage =
            "Hello ETN Shoes!%0A%0A";


        cart.forEach((item) => {

            whatsappMessage +=
                `Product: ${item.name}%0A` +
                `Size: ${item.selectedSize || "N/A"}%0A` +
                `Colour: ${item.selectedColor || "N/A"}%0A` +
                `Quantity: ${item.quantity}%0A` +
                `Price: ₹${item.price}%0A` +
                `Item Total: ₹${item.price * item.quantity}%0A%0A`;

        });


        whatsappMessage +=
            `Grand Total: ₹${total}`;


        window.open(
            `https://wa.me/${phoneNumber}?text=${whatsappMessage}`,
            "_blank"
        );

    };


    /* =========================
       INCREASE QUANTITY
    ========================= */

    const QuantityIncrease = (
        id,
        selectedSize,
        selectedColor
    ) => {

        setCart(

            cart.map((item) =>

                item.id === id &&
                item.selectedSize === selectedSize &&
                item.selectedColor === selectedColor

                    ? {
                        ...item,
                        quantity:
                            item.quantity + 1,
                    }

                    : item

            )

        );

    };


    /* =========================
       DECREASE QUANTITY
    ========================= */

    const QuantityDecrease = (
        id,
        selectedSize,
        selectedColor
    ) => {

        setCart(

            cart.map((item) =>

                item.id === id &&
                item.selectedSize === selectedSize &&
                item.selectedColor === selectedColor &&
                item.quantity > 1

                    ? {
                        ...item,
                        quantity:
                            item.quantity - 1,
                    }

                    : item

            )

        );

    };


    /* =========================
       REMOVE PRODUCT
    ========================= */

    const removeProduct = (
        id,
        selectedSize,
        selectedColor
    ) => {

        setCart(

            cart.filter(
                (item) =>
                    !(
                        item.id === id &&
                        item.selectedSize === selectedSize &&
                        item.selectedColor === selectedColor
                    )
            )

        );

    };


    return (

        <div className="cartpage">


            {/* =========================
                CART HEADER
            ========================= */}

            <div className="cartnav">

                <div>

                    <h1>YOUR CART</h1>

                    <p>

                        Home / <span>Cart</span>

                    </p>

                </div>

            </div>



            {/* =========================
                MAIN CART
            ========================= */}

            <div className="cartmain">


                {/* =========================
                    LEFT SIDE
                ========================= */}

                <div className="cartleft">


                    {/* CART TABLE HEADER */}

                    <div className="cartleftnav">

                        <div className="cartleftnavleft">

                            <p>PRODUCT</p>

                        </div>


                        <div className="cartleftnavright">

                            <p>PRICE</p>

                            <p>QUANTITY</p>

                            <p>TOTAL</p>

                            <p>REMOVE</p>

                        </div>

                    </div>



                    {/* =========================
                        PRODUCTS
                    ========================= */}

                    <div className="cartdisplay">

                        {cart.length > 0 ? (

                            cart.map((item) => (

                                <div
                                    className="cartproduct"
                                    key={`${item.id}-${item.selectedSize || "no-size"}-${item.selectedColor || "no-color"}`}
                                >


                                    {/* PRODUCT */}

                                    <div className="cartproductleft">


                                        <img
                                            src={
                                                item.selectedImage ||
                                                item.image
                                            }
                                            alt={item.name}
                                            onClick={() =>
                                                navigate(
                                                    `/ProductPage/${item.id}`
                                                )
                                            }
                                            style={{
                                                cursor: "pointer"
                                            }}
                                        />


                                        <div className="cartproductdetail">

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


                                            {item.selectedColor && (

                                                <p>

                                                    Colour:{" "}

                                                    {item.selectedColor}

                                                </p>

                                            )}


                                            {item.selectedSize && (

                                                <p>

                                                    Size:{" "}

                                                    {item.selectedSize}

                                                </p>

                                            )}

                                        </div>

                                    </div>



                                    {/* PRICE */}

                                    <div className="cartprice">

                                        ₹{item.price}

                                    </div>



                                    {/* QUANTITY */}

                                    <div className="quantity">

                                        <button

                                            onClick={() =>
                                                QuantityDecrease(
                                                    item.id,
                                                    item.selectedSize,
                                                    item.selectedColor
                                                )
                                            }

                                        >

                                            −

                                        </button>


                                        <span>

                                            {item.quantity}

                                        </span>


                                        <button

                                            onClick={() =>
                                                QuantityIncrease(
                                                    item.id,
                                                    item.selectedSize,
                                                    item.selectedColor
                                                )
                                            }

                                        >

                                            +

                                        </button>

                                    </div>



                                    {/* ITEM TOTAL */}

                                    <div className="cartitemtotal">

                                        ₹
                                        {item.price *
                                            item.quantity}

                                    </div>



                                    {/* REMOVE */}

                                    <div className="cartremove">

                                        <FaTrash

                                            onClick={() =>
                                                removeProduct(
                                                    item.id,
                                                    item.selectedSize,
                                                    item.selectedColor
                                                )
                                            }

                                        />

                                    </div>

                                </div>

                            ))

                        ) : (


                            /* =========================
                               EMPTY CART
                            ========================= */

                            <div className="emptycart">

                                <h2>

                                    YOUR CART IS EMPTY

                                </h2>


                                <p>

                                    Add some products to your
                                    cart to continue shopping.

                                </p>


                                <button
                                    onClick={() =>
                                        navigate("/shop")
                                    }
                                >

                                    SHOP NOW

                                </button>

                            </div>

                        )}

                    </div>



                    {/* =========================
                        CONTINUE SHOPPING
                    ========================= */}

                    <div className="cartleftfooter">

                        <button

                            onClick={() =>
                                navigate("/shop")
                            }

                        >

                            <FaArrowLeft />

                            Continue Shopping

                        </button>

                    </div>

                </div>



                {/* =========================
                    RIGHT SIDE
                ========================= */}

                <div className="cartright">

                    <div className="cartrightup">

                        <h2>

                            CART TOTALS

                        </h2>



                        {/* SUBTOTAL */}

                        <div className="summary-row">

                            <span>

                                Subtotal

                            </span>


                            <span>

                                ₹{total}

                            </span>

                        </div>



                        {/* DELIVERY */}

                        <div className="summary-row">

                            <span>

                                Delivery

                            </span>


                            <span
                                style={{
                                    color: "green",
                                }}
                            >

                                FREE

                            </span>

                        </div>



                        <div className="summary-line"></div>



                        {/* GRAND TOTAL */}

                        <div className="summary-total">

                            <span>

                                TOTAL

                            </span>


                            <strong>

                                ₹{total}

                            </strong>

                        </div>



                        {/* CHECKOUT */}

                        <button
                            className="checkout-btn"
                            onClick={sendToWhatsApp}
                        >

                            PROCEED TO CHECKOUT

                        </button>

                    </div>



                    {/* =========================
                        SECURITY MESSAGE
                    ========================= */}

                    <div className="cartrightdown">

                        <h3>

                            Shopping Securely

                        </h3>


                        <p>

                            Your order details are
                            safe and secure with ETN.

                        </p>

                    </div>

                </div>

            </div>



            {/* =========================
                EMPTY CART POPUP
            ========================= */}

            {showEmptyMessage && (

                <div className="empty-popup-overlay">

                    <div className="empty-popup">


                        <button

                            className="empty-popup-close"

                            onClick={() =>
                                setShowEmptyMessage(false)
                            }

                        >

                            ×

                        </button>



                        <h2>

                            Your Cart is Empty

                        </h2>



                        <p>

                            Please add a product to your
                            cart before proceeding to checkout.

                        </p>



                        <button

                            className="empty-popup-btn"

                            onClick={() => {

                                setShowEmptyMessage(false);

                                navigate("/shop");

                            }}

                        >

                            CONTINUE SHOPPING

                        </button>

                    </div>

                </div>

            )}

        </div>

    );

};


export default Cart;