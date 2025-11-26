import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/Shopcontext"; 
import { assets } from "../assets/assets"; 

const Orders = () => {
  const { cartItems, products, currency } = useContext(ShopContext);
  const [orderDetails, setOrderDetails] = useState([]);

  useEffect(() => {
    if (!products || products.length === 0) return;

    const productMap = new Map(products.map((product) => [product._id, product]));
    const fetchedOrderDetails = [];

    for (const productId in cartItems) {
      const product = productMap.get(productId);

      if (product) {
        const sizes = cartItems[productId];
        for (const size in sizes) {
          const quantity = sizes[size];
          fetchedOrderDetails.push({
            ...product,
            size,
            quantity,
            date: new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }), // Adding date for each product
          });
        }
      }
    }

    setOrderDetails(fetchedOrderDetails);
  }, [cartItems, products]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency && /^[A-Z]{3}$/.test(currency) ? currency : "USD",
    }).format(amount);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Orders</h1>

      {orderDetails.length === 0 ? (
        <p className="text-gray-600">You have no orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orderDetails.map((product) => (
            <div
              key={product._id + product.size}
              className="flex items-center justify-between p-4 border-b border-gray-300"
            >
              {/* Product Image */}
              <div className="flex items-center">
                <img
                  src={product.image || assets.defaultProductImage}
                  alt={product.name || "Product image"}
                  className="h-16 w-16 object-cover rounded-md mr-4"
                  onError={(e) => {
                    e.target.src = assets.defaultProductImage; // Fallback for broken images
                  }}
                />
                {/* Product Info */}
                <div>
                  <p className="text-lg font-medium text-gray-700 mb-1">
                    {product.name || "Unnamed Product"}
                  </p>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <p>Price: {formatCurrency(product.price)}</p>
                    <p>Size: {product.size}</p>
                    <p>Quantity: {product.quantity}</p>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">
                    Date: {product.date}
                  </p>
                </div>
              </div>

              {/* Ready to Ship Status */}
              <div className="flex items-center text-green-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-6 w-6 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <p className="text-sm font-semibold">Ready to Ship</p>
              </div>

              {/* Track Order Button */}
              <div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md shadow-md transition duration-300">
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
