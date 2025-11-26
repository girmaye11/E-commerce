import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/Shopcontext'
import Title from './Title';
import Productitem from './Productitem';
const Latestcoll = () => {

    const {products} = useContext(ShopContext)
    const[latestproducts,setlatestproduct]=useState([]);

    useEffect(()=>{
setlatestproduct(products.slice(0,10))
    },[])


  
   
  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
<Title text1={'LATEST'} text2={'COLLECTION'}/>
        
      <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
      it is miracle day to get those amazing proucts from our shops
      </p>
      </div>
      {/*rendering products */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 '>
      {latestproducts.map((item,index)=>( 
        <Productitem key={index} id={item._id} image={item.image } name={item.name} price={item.price}/>
      ))}
      </div>
    </div>
  )
}

export default Latestcoll
