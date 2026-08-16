import React from "react";
import "./Shop.css";
import Shopnavfilter from "../components/Shopnavfilter";

const Shop = () => {
  return (
    <div className="shop-page">

      {/* 
        CHANGE:
        Your previous Shop.jsx only rendered Shopnavfilter.
        We keep that structure because Shopnavfilter will contain
        the actual shop controls and product display.
      */}

      <Shopnavfilter />

    </div>
  );
};

export default Shop;