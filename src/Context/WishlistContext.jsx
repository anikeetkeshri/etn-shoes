import { createContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {

    const [wishlist, setWishlist] = useState([]);


    // Load wishlist from localStorage
    useEffect(() => {

        const savedWishlist = localStorage.getItem("wishlist");

        if (savedWishlist) {

            try {

                setWishlist(JSON.parse(savedWishlist));

            } catch (error) {

                console.log("Invalid wishlist data. Resetting wishlist.");

                localStorage.removeItem("wishlist");
                setWishlist([]);

            }

        }

    }, []);


    // Save wishlist to localStorage
    useEffect(() => {

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

    }, [wishlist]);


    // Add product to wishlist
    const addToWishlist = (item) => {

        setWishlist((prevWishlist) => {

            const alreadyExists = prevWishlist.find(
                (wishlistItem) =>
                    wishlistItem.id === item.id
            );


            if (alreadyExists) {

                return prevWishlist;

            }


            return [
                ...prevWishlist,
                item
            ];

        });

    };


    const totalwishlist = wishlist.length;


    return (

        <WishlistContext.Provider
            value={{
                wishlist,
                setWishlist,
                addToWishlist,
                totalwishlist
            }}
        >

            {children}

        </WishlistContext.Provider>

    );

};

export default WishlistContext;