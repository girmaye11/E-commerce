import React, { useContext } from 'react';
import { ShopContext } from '../Context/Shopcontext';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import Title from "../Components/Title";
import Productitem from '../Components/Productitem';
const RelatedProduct = ({ currentProductId, category, subCategory }) => {
  const { products } = useContext(ShopContext);
  const[related,setrelated]=useState([])
  useEffect(()=>{
    if(products.length>0){
let productscopy=products.slice();
productscopy=productscopy.filter((item)=>category===item.category );
productscopy=productscopy.filter((item)=>subCategory===item.subCategory );
setrelated(productscopy.slice(0,5))
    }
  },[products])

  // Filter products by category and subcategory, excluding the current product
  

      return (
    <div className="my-24">
      <div className='text-center text-3xl py-2 '>
         <Title text1={"Related"} text2={"Products"}/>
      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
{related.map((item,index)=>(
    <Productitem key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>
))}
      </div>
    </div>
  )
}

export default RelatedProduct;
