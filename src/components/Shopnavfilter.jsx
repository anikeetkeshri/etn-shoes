import React, { useState } from "react";
import products from "../data/products";
import ShopDisplay from "./ShopDisplay";
import { FiSearch, FiX, FiChevronDown } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";

const Shopnavfilter = () => {

    const [activeCategory, setActiveCategory] = useState("All");

    const [activeGender, setActiveGender] = useState("All");

    const [inputValue, setInputValue] = useState("");

    const [filteredProducts, setFilteredProducts] = useState(products);

    const [currentPage, setCurrentPage] = useState(0);

    const productsPerPage = 12;

    const pages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const [searchParams] = useSearchParams();

    const categoryFromURL = searchParams.get("category");


    // ==============================
    // APPLY ALL FILTERS
    // ==============================

    const applyFilters = (
        gender,
        category,
        search
    ) => {

        let result = [...products];


        // GENDER

        if (gender !== "All") {

            result = result.filter(
                (product) => product.gender === gender
            );

        }


        // CATEGORY

        if (category !== "All") {

            result = result.filter(
                (product) => product.category === category
            );

        }


        // SEARCH

        if (search.trim() !== "") {

            result = result.filter(
                (product) =>
                    product.name
                        .toLowerCase()
                        .includes(search.toLowerCase())
            );

        }


        setFilteredProducts(result);

        setCurrentPage(0);
    };


    // ==============================
    // GENDER
    // ==============================

    const handleGender = (gender) => {

        setActiveGender(gender);

        applyFilters(
            gender,
            activeCategory,
            inputValue
        );

    };


    // ==============================
    // CATEGORY
    // ==============================

    const handleCategory = (category) => {

        setActiveCategory(category);

        applyFilters(
            activeGender,
            category,
            inputValue
        );

    };


    // ==============================
    // SEARCH
    // ==============================

    const handleSearch = (value) => {

        setInputValue(value);

        applyFilters(
            activeGender,
            activeCategory,
            value
        );

    };


    // ==============================
    // CLEAR EVERYTHING
    // ==============================

    const clearFilters = () => {

        setInputValue("");

        setActiveCategory("All");

        setActiveGender("All");

        setFilteredProducts(products);

        setCurrentPage(0);

    };


    useEffect(() => {
    if (categoryFromURL) {
        setActiveCategory(categoryFromURL);

        setFilteredProducts(
            products.filter(
                (product) => product.category === categoryFromURL
            )
        );
    }
}, [categoryFromURL]);




    return (

        <div className="shop-container">


            {/* =========================
                SHOP HEADER
            ========================= */}

            <div className="shopnav">

                <div className="shopnavleft">

                    <span>ETN COLLECTION</span>

                    <h3>SHOP</h3>

                    <p>
                        Step into style. Discover your next favourite.
                    </p>

                </div>


                <div className="shopnavright">

                    <span>Home</span>

                    <b>/</b>

                    Shop

                </div>

            </div>



            {/* =========================
                FILTER AREA
            ========================= */}

            <div className="filternav">


                {/* SEARCH */}

                <div className="inputsearch">

                    <FiSearch className="searchicon" />

                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) =>
                            handleSearch(e.target.value)
                        }
                        placeholder="Search products..."
                    />

                    {inputValue && (

                        <FiX
                            className="clearsearch"
                            onClick={() =>
                                handleSearch("")
                            }
                        />

                    )}

                </div>



                {/* =========================
                    GENDER
                ========================= */}

                <div className="filter-group">

                    <label>Shop For</label>

                    <select
                        value={activeGender}
                        onChange={(e) =>
                            handleGender(e.target.value)
                        }
                    >

                        <option value="All">
                            Everyone
                        </option>

                        <option value="Men">
                            Men
                        </option>

                        <option value="Women">
                            Women
                        </option>

                        <option value="Kids">
                            Kids
                        </option>

                    </select>

                    <FiChevronDown />

                </div>



                {/* =========================
                    CATEGORY
                ========================= */}

                <div className="filter-group">

                    <label>Category</label>

                    <select
                        value={activeCategory}
                        onChange={(e) =>
                            handleCategory(e.target.value)
                        }
                    >

                        <option value="All">
                            All Categories
                        </option>

                        <option value="Casual">
                            Casual Shoes
                        </option>

                        <option value="Formal">
                            Formal Shoes
                        </option>

                        <option value="Boots">
                            Boots
                        </option>

                        <option value="School">
                            School Shoes
                        </option>

                        <option value="Sandals">
                            Sandals
                        </option>

                        <option value="Slippers">
                            Slippers
                        </option>

                        <option value="Kids">
                            Kids Shoes
                        </option>

                        <option value="Bags">
                            Bags
                        </option>

                        <option value="Belts">
                            Belts
                        </option>

                    </select>

                    <FiChevronDown />

                </div>



                {/* =========================
                    CLEAR FILTERS
                ========================= */}

                {(activeCategory !== "All" ||
                    activeGender !== "All" ||
                    inputValue !== "") && (

                        <button
                            className="clearfilters"
                            onClick={clearFilters}
                        >

                            <FiX />

                            Clear

                        </button>

                    )}

            </div>



            {/* =========================
                RESULT COUNT
            ========================= */}

            <div className="shop-result-info">

                <p>

                    Showing{" "}

                    {filteredProducts.length === 0
                        ? 0
                        : currentPage * productsPerPage + 1}

                    -

                    {Math.min(
                        (currentPage + 1) * productsPerPage,
                        filteredProducts.length
                    )}

                    {" "}of{" "}

                    {filteredProducts.length}

                    {" "}products

                </p>

            </div>



            {/* =========================
                PRODUCTS
            ========================= */}

            <ShopDisplay
                filteredProducts={filteredProducts}
                currentPage={currentPage}
            />



            {/* =========================
                PAGINATION
            ========================= */}

            {pages > 1 && (

                <div className="shopslides">

                    {Array.from(
                        { length: pages }
                    ).map((_, index) => (

                        <button
                            key={index}
                            className={
                                currentPage === index
                                    ? "page-active"
                                    : ""
                            }
                            onClick={() =>
                                setCurrentPage(index)
                            }
                        >

                            {index + 1}

                        </button>

                    ))}

                </div>

            )}

        </div>

    );
};

export default Shopnavfilter;