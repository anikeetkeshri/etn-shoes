import { createContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([]);


    // Load cart from localStorage
    useEffect(() => {

        const savedCart = localStorage.getItem("cart");

        if (savedCart) {

            try {

                setCart(JSON.parse(savedCart));

            } catch (error) {

                console.log(
                    "Invalid cart data. Resetting cart."
                );

                localStorage.removeItem("cart");

                setCart([]);

            }

        }

    }, []);


    // Save cart to localStorage
    useEffect(() => {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    }, [cart]);


    const addToCart = (item) => {

        setCart((prevCart) => {

            const existingItem = prevCart.find(
                (cartItem) =>
                    cartItem.id === item.id &&
                    cartItem.selectedSize === item.selectedSize &&
                    cartItem.selectedColor === item.selectedColor
            );


            if (existingItem) {

                return prevCart.map((cartItem) =>
                    cartItem.id === item.id &&
                    cartItem.selectedSize === item.selectedSize &&
                    cartItem.selectedColor === item.selectedColor
                        ? {
                            ...cartItem,
                            quantity:
                                cartItem.quantity + 1
                        }
                        : cartItem
                );

            }


            return [
                ...prevCart,
                {
                    ...item,
                    quantity: 1
                }
            ];

        });

    };


    const total = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );


    return (

        <CartContext.Provider
            value={{
                cart,
                setCart,
                addToCart,
                total
            }}
        >

            {children}

        </CartContext.Provider>

    );

};


export default CartContext;