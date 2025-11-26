import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../Context/Shopcontext';
import { assets } from '../assets/assets'; // Ensure you import your assets here
import RelatedProduct from './Rlatedproducts';

const Product = () => {
  const { productId } = useParams();
  const { products,currency,addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [isAdded,  setIsAdded] = useState(false);
  const [size, setSize] = useState(''); // New state for size

  const fetchProductData = () => {
    if (!products || products.length === 0) {
      
      return;
    }

    const product = products.find((item) => item._id === productId);
    if (product) {
      setProductData(product);
      if (product.image && product.image.length > 0) {
        setImage(product.image[0]);
      }
    } else {
      
    }
  };

  const handleAddToCart = () => {
    
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 300); // Reset the effect after 300ms
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  if (!productData) {
    return (
      <div className="text-center py-10 text-gray-500">
        <p>Loading product data...</p>
      </div>
    );
  }

  return (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      <div className="flex flex-col sm:flex-row gap-12">
        {/* Left Side: Image Gallery */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto hide-scrollbar sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData.image?.map((item, index) => (
              <img
                key={index}
                src={item}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt={`Product thumbnail ${index + 1}`}
                onClick={() => setImage(item)} // Set clicked image as main
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1">
            <img src={image} alt="Selected product" className="w-full rounded" />
          </div>
        </div>

        {/* Right Side: Product Information */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-800">{productData.name}</h1>
          <p className="text-lg text-gray-600 mt-3">{productData.description}</p>
          <div className="flex items-center mt-3">
            {/* Star Rating */}
            <img src={assets.star_icon} alt="Star" className="w-5 h-5 mr-2" />
            <p className="text-sm text-gray-600">{productData.rating || 'No Rating'}</p>
          </div>
          <p className="text-xl text-green-600 font-semibold mt-5">${productData.price}</p>

          {/* Select Size */}
          <div className="mt-6">
            <p className="text-gray-700 font-medium">Select Size:</p>
            <div className="flex gap-4 mt-2">
              {['S', 'M', 'L', 'XL'].map((sizeOption) => (
                <button
                  key={sizeOption}
                  className={`px-4 py-2 rounded border ${
                    size === sizeOption
                      ? 'bg-black text-white border-black'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-200'
                  }`}
                  onClick={() => setSize(sizeOption)}
                >
                  {sizeOption}
                </button>
              ))}
            </div>
            {size && <p className="mt-2 text-sm text-gray-600">Selected Size: {size}</p>}
          </div>

          {/* Add to Cart Button */}
          <button
            className={`mt-6 px-6 py-3 text-white text-sm rounded transition-all duration-300 ${
              isAdded
                ? 'bg-green-500 scale-110'
                : 'bg-black hover:bg-gray-800 focus:ring-2 focus:ring-black'
            }`}
            onClick={()=>{handleAddToCart() ;addToCart(productData._id,size)}}
          >
            {isAdded ? 'Added to Cart!' : 'Add to Cart'}
          </button>
          {/* Additional Product Details */}
          <div className="mt-6 space-y-3 text-gray-600">
            <p className="flex items-center gap-2">
              <span className="text-green-600 font-bold">✔</span>
              100% original product
            </p>
            <p className="flex items-center gap-2">
              <span className="text-green-600 font-bold">✔</span>
              Cash on delivery is available on this product
            </p>
            <p className="flex items-center gap-2">
              <span className="text-green-600 font-bold">✔</span>
              Easy return and exchange policy within 7 days
            </p>
            {/* Description and Reviews */}
          
          </div>
        </div>
      </div>
      <div className="mt-20">
            <div className='flex'>
            <b className="px-5 border py-3  text-sm ">Description:</b>
            <p className="px-5 border py-3  text-sm ">Reviews(122)</p>
            </div>
          <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-600">
            <p >  This product is crafted with the finest materials to ensure durability and style. Designed to meet all your needs, it’s perfect for everyday use or special occasions.</p>
              <p >
    Enhance your lifestyle with this premium product, backed by excellent quality and attention to detail. Don’t miss out on this must-have item for your collection!
              </p>
          </div>
          </div>
          <RelatedProduct   category={productData.category}  subCategory={productData.subCategory}/>
     </div>
  );
};

export default Product;
