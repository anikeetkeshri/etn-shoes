import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import { CartProvider } from "./Context/CartContext";
import { WishlistProvider } from "./Context/WishlistContext";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <ScrollToTop />

        <CartProvider>
            <WishlistProvider>
                <App />
            </WishlistProvider>
        </CartProvider>

    </BrowserRouter>
);