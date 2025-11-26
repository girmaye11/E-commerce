import { createContext, useEffect, useState} from "react";
import { products } from "../assets/assets";

import {  toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
  export const ShopContext= createContext();
 const ShopContextProvider = (props) => {

    const currency = '$';
    const delivery_fee = 10;
    const [search, setsearch]=useState('');
    const[ showsearch, setshowsearch]=useState(true)
    const[ cartItems, setCartItems]=useState({})
    const navigate=useNavigate();
    const updateCartItem = (productId, size, quantity) => {
      setCartItems((prevItems) => {
        const updatedItems = { ...prevItems };
    
        if (!updatedItems[productId]) {
          updatedItems[productId] = {};
        }
    
        updatedItems[productId][size] = quantity; // Allow quantity to reach 0 without deletion
    
        return updatedItems;
      });
    };
    

    const addToCart= async (itemId,size)=>{

      if(!size){
         toast.error('please select product size')
      }
let cartData=structuredClone (cartItems)
if(cartData[itemId]){
   if(cartData[itemId][size]){
cartData[itemId] [size] = +1
   }
   else{
      cartData[itemId][size]=1
   }
}
else{
    cartData[itemId]={};
    cartData[itemId][size]=1;
}
setCartItems(cartData);
    }
const getCartCount =()=>{
   let totalcount=0;
   for(const items in cartItems){
      for(const item in cartItems[items]){
      try {
         if(cartItems[items][item]>0){
            totalcount+=cartItems[items][item];
         }
      } catch (error) {
         
      }
      } 
   }
   return totalcount;
}

    const value = {
       products,currency,delivery_fee,search,setsearch, showsearch,
       setshowsearch,cartItems,setCartItems,addToCart, getCartCount,updateCartItem,navigate
    }
    return(
        <ShopContext.Provider value={value}>
     {props.children}
        </ShopContext.Provider>
    )

 }  
 export default ShopContextProvider;
