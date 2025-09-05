import { useContext, useEffect } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "./Title";
import { useState } from "react";
import ProductItem from "./ProductItem";

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setlatestProducts] = useState([]);
    
    useEffect(()=>{
        setlatestProducts(products.slice(0,10));
    },[products])

  return (
    <div className="my-10">
        <div className="py-8 text-3xl text-center">
            <Title text1={'LATEST'} text2={'COLLECTION'}/>
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600]">
            Explore the newest trends with Forever Fashion Collection. Our latest arrivals feature fresh designs, bold styles, and timeless classics, all crafted with premium quality. Elevate your wardrobe with the season’s must-haves!</p>

        </div>
        {/* Rendering  products */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-6 auto-rows-fr">
             {
              latestProducts.map((item,index)=>(
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
              ))
             }
        </div>
      
    </div>
  )
}

export default LatestCollection
