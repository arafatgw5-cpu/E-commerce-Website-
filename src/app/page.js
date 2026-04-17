import React from "react";
import Banner from "./components/Banner/Banner";
// import getData from "./helpers/getData"; // ✅ FIX
import ProductList from "./components/ProductList";
import getData from "@/helpers/getData";

const Page = async () => {
  const endpoint = "https://dummyjson.com/products";

  const products = await getData(endpoint);

  return (
    <div>
      <Banner />
      <ProductList products={products.products} />
    </div>
  );
};

export default Page;