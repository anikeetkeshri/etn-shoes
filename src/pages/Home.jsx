import React from 'react'
import Hero from "../components/Hero";
import Category from "../components/Category";
import FeaturedProducts from "../components/FeaturedProducts";
import Whyus from "../components/Whyus";
import NewArrivals from "../components/Newarrivals";


const Home = () => {
    return (
        <div className="home">

            
             <Hero/>
             <Category/>
             <FeaturedProducts/>
             <NewArrivals/>
             <Whyus/>
            

        </div>


    )
}

export default Home
