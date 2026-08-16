import { Routes, Route } from "react-router-dom";

import Layout from "./Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import ProductPage from "./pages/ProductPage";

const App = () => {
    return (
        <Routes>

            <Route element={<Layout />}>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/Shop"
                    element={<Shop />}
                />

                <Route
                    path="/About"
                    element={<About />}
                />

                <Route
                    path="/Contact"
                    element={<Contact />}
                />

                <Route
                    path="/Cart"
                    element={<Cart />}
                />

                <Route
                    path="/Wishlist"
                    element={<Wishlist />}
                />

                <Route
                    path="/ProductPage/:id"
                    element={<ProductPage />}
                />

            </Route>

        </Routes>
    );
};

export default App;