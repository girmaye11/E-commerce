import React, { useContext } from "react";
import { ShopContext } from "../Context/Shopcontext";

const TotalCart = () => {
  const { cartItems, products, currency } = useContext(ShopContext);

  // Calculate subtotal, shipping, and total price
  const calculateSubtotal = () => {
    let subtotal = 0;
    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const product = products.find((item) => item._id === productId);
        if (product && cartItems[productId][size] > 0) {
          subtotal += product.price * cartItems[productId][size];
        }
      }
    }
    return subtotal;
  };

  const shippingFee = Object.keys(cartItems).length > 0 ? 10 : 0; // Set shipping fee to 0 if the cart is empty
  const subtotal = calculateSubtotal();
  const total = subtotal + shippingFee;

  return (
    <div className="order-summary bg-white rounded-lg shadow-lg p-6 mt-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h3>

      <div className="flex justify-between mb-4">
        <p className="text-gray-600">Subtotal</p>
        <p className="font-semibold text-gray-800">{currency} {subtotal.toFixed(2)}</p>
      </div>

      <div className="flex justify-between mb-4">
        <p className="text-gray-600">Shipping Fee</p>
        <p className="font-semibold text-gray-800">{currency} {shippingFee.toFixed(2)}</p>
      </div>

      <div className="border-t border-gray-300 my-4"></div>

      <div className="flex justify-between text-lg font-semibold">
        <p>Total</p>
        <p>{currency} {total.toFixed(2)}</p>
      </div>

      
    </div>
  );
};

export default TotalCart;
