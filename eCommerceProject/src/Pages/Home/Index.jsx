import React from "react";
import Banner from "../../Components/homePage/Banner/Index"
import FlashSale from "../../Components/homePage/FlashSale/Index";
import Categori from "../../Components/homePage/Categori/Index";
import BestSelling from "../../Components/homePage/BestSelling/Index";
import Experience from "../../Components/homePage/Experience/Index";
import ExploreProduct from "../../Components/homePage/ExploreProduct/Index";
import CustomerService from "../../Components/homePage/CustomerService/Index";
import NewArrival from "../../Components/homePage/NewArrival/Index";

const Homepage = () => {
  return (
    <div>
      <Banner />
      <FlashSale />
      <Categori />
      <BestSelling />
      <Experience timeDuration={5} />
      <ExploreProduct />
      <NewArrival />
      <CustomerService />
    </div>
  );
};

export default Homepage; 
