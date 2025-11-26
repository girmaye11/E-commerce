import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="  flex flex-col  sm:grid  grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt -40 text-sm">
        <div>
          <img src={assets.logo} className="mb-5 w-32 " alt="" />
          <p className="w-full md:w-2/3 text-gray-600">This product is crafted with the finest materials to ensure durability and style. Designed to meet all your needs, it’s perfect for everyday use or special occasions.
                                            Enhance your lifestyle with this premium product, backed by excellent quality and attention to detail. Don’t miss out on this must-have item for your collection!</p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>privacy policy</li>
          </ul>
        </div>
        <div>
<p  className='text-lx font-medium mb-5'>GET IN TOUCH</p>
<ul className="flex flex-col gap-1 text-gray-600">
    <li>+251917598254</li>
    <li> girmayegebremedhin@gmail.com</li>
</ul>
        </div>
      </div>
      <div>
        <hr/>
        <p className="py-5 text-center text-sm ">copyright 2024@ girmaye.com All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer;
