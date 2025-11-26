import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/Shopcontext";
import Title from "../Components/Title";
import { assets } from "../assets/assets";
import TotalCart from "../Components/TotalCart";

const Cart = () => {
  const { products, currency, cartItems, updateCartItem,navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  const updateQuantity = (productId, size, delta) => {
    setCartData((prevData) =>
      prevData.map((item) => {
        if (item._id === productId && item.size === size) {
          const newQuantity = Math.max(0, item.quantity + delta); // Allow quantity to reach 0
          updateCartItem(productId, size, newQuantity); // Sync with context
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const deleteItem = (productId, size) => {
    setCartData((prevData) =>
      prevData.filter((item) => !(item._id === productId && item.size === size))
    );
    updateCartItem(productId, size, 0); // Set quantity to 0 in context
  };

  useEffect(() => {
    const tempData = [];

    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        if (cartItems[productId][size] > 0) {
          const product = products.find((item) => item._id === productId);
          if (product) {
            tempData.push({
              _id: productId,
              name: product.name,
              image: product.image[0], // Assuming the first image is used
              price: product.price,
              size,
              quantity: cartItems[productId][size],
            });
          }
        }
      }
    }

    setCartData(tempData);
  }, [cartItems, products]);

  return (
    <div className="p-4 sm:p-6">
      <Title text1={"YOUR"} text2={"CARTS"} />

      <div className="space-y-6">
        {cartData.length > 0 ? (
          <div className="space-y-6">
            {cartData.map((item) => (
              <div
                key={`${item._id}-${item.size}`}
                className="flex flex-col sm:flex-row items-center border p-4 rounded-lg shadow-md bg-white hover:shadow-lg transition-all duration-300"
              >
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded mb-4 sm:mb-0 sm:mr-6"
                />

                {/* Product Details */}
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
                  <p className="text-gray-600">
                    <span className="font-medium">Size:</span> {item.size}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Quantity:</span>{" "}
                    <span className="font-semibold">{item.quantity}</span>
                  </p>
                  <p className="text-gray-800 font-semibold mt-2">
                    <span className="font-medium">Total:</span> {currency}{" "}
                    {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-center sm:justify-start mt-4 sm:mt-0">
                  <button
                    className="px-3 py-2 bg-gray-200 text-gray-600 rounded hover:bg-gray-300 transition duration-200"
                    onClick={() => updateQuantity(item._id, item.size, -1)}
                  >
                    -
                  </button>
                  <span className="mx-3 text-gray-800 font-medium">{item.quantity}</span>
                  <button
                    className="px-3 py-2 bg-gray-200 text-gray-600 rounded hover:bg-gray-300 transition duration-200"
                    onClick={() => updateQuantity(item._id, item.size, 1)}
                  >
                    +
                  </button>
                </div>

                {/* Delete Button with Spacing */}
                <div className="mt-4 sm:mt-0 sm:ml-6 flex justify-center">
                  <button onClick={() => deleteItem(item._id, item.size)}>
                    <img
                      src={assets.bin_icon}
                      alt="Delete"
                      className="w-6 h-6 cursor-pointer hover:opacity-75"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center mt-6">Your cart is empty.</p>
        )}

        {/* Order Summary placed below cart items */}
        <div className="flex-none sm:w-1/3 mt-6 sm:mt-0">
          <TotalCart />
          <button onClick={()=>navigate('/place-order')} className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200">
        Proceed to Checkout
      </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
