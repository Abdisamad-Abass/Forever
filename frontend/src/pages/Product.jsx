// eslint-disable-next-line no-unused-vars
import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProduct from '../components/RelatedProduct';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setproductData] = useState(false);
  const [image, setimage] = useState('');
  const [size, setsize] = useState('');

  useEffect(() => {
    products.map((item) => {
      if (item._id === productId) {
        setproductData(item);
        setimage(item.image[0]);
      }
    });
  }, [productId, products]);

  return productData ? (
    <div className='pt-10 transition-opacity duration-500 ease-in border-t-2 opacity-100'>
      {/*------------------ Product Data ------------- */}
      <div className='flex flex-col gap-6 sm:flex-row'>
        {/* -------------- Product Images ---------------- */}
        <div className='flex sm:flex-row gap-4 w-full sm:w-[50%] max-h-[650px]'>
         {/* Thumbnails */}
        <div className='flex sm:flex-col gap-2 w-[15%]'>
            {
              productData.image.map((item, index) => (
                <img 
                  onClick={() => setimage(item)} 
                  src={item} 
                  key={index} 
                  className={`w-[24%] sm:w-full sm:mb-3 h-[148px] flex-shrink-0 cursor-pointer rounded-md object-cover 
                    ${image === item ? 'ring-2 ring-blue-500' : 'ring-1 ring-transparent'}`} 
                  alt="" 
                />


              ))
            }
          </div>


          {/* Main Image */}
          <div className='flex-1'>
            <img
              src={image}
              alt='Selected Product'
              className='object-contain w-full h-full border rounded-md'
            />
          </div>
        </div>

        {/* ------------ Product Info ---------------- */}
        <div className='flex-1'>
          <h1 className='mt-2 text-2xl font-medium'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_dull_icon} alt="" className="w-3.5" />
            <p className='pl-2'>(122)</p>
          </div>

          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>

          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {
                productData.sizes.map((item, index) => (
                  <button
                    onClick={() => setsize(item)}
                    className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`}
                    key={index}
                  >
                    {item}
                  </button>
                ))
              }
            </div>
          </div>

          <button
            onClick={() => addToCart(productData._id, size)}
            className='px-8 py-3 text-sm text-white bg-black active:bg-gray-700'
          >
            ADD TO CART
          </button>

          <hr className='mt-8 sm:w-4/5' />
          <div className='flex flex-col gap-1 mt-5 text-sm text-gray-500'>
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      {/* ------------- Description & Review Section -------------- */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='px-5 py-3 text-sm text-gray-600 transition-all duration-300 border cursor-pointer hover:bg-primary hover:text-white'>Description</b>
          <p className='px-5 py-3 text-sm text-gray-600 transition-all duration-300 border cursor-pointer hover:bg-primary hover:text-white'>Review (122)</p>
        </div>
        <div className='flex flex-col gap-4 px-6 text-sm text-gray-500 border'>
          <p>Don’t miss out on our biggest sale at Forever Fashion Collection! Shop our top-selling styles at unbeatable prices—timeless designs, premium quality, and exceptional value. Stock up on your favorites before they're gone!</p>
          <p>Our top-rated products are now on sale, featuring iconic styles at incredible discounts. Upgrade your wardrobe with high-quality pieces at prices you’ll love—shop now before they sell out! Shop premium styles at discounted prices and elevate your look without breaking the bank.</p>
        </div>
      </div>

      {/* -------------- Related Products --------- */}
      <RelatedProduct category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : <div className='opacity-0'></div>;
};

export default Product;
