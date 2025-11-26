import React, { useState, useContext, useEffect } from "react";
import Title from "../Components/Title";
import { ShopContext } from "../Context/Shopcontext";
import { assets } from "../assets/assets"; // Import assets for logos
import TotalCart from "../Components/TotalCart";

const PlaceOrder = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    additionalInfo: "",
  });

  const { cartItems, products, currency } = useContext(ShopContext);
  const [totalCost, setTotalCost] = useState(0);

  const [selectedPayment, setSelectedPayment] = useState(null); // Track selected payment method
  const{navigate}=useContext(ShopContext)

  useEffect(() => {
    let total = 0;
    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const product = products.find((item) => item._id === productId);
        if (product) {
          total += product.price * cartItems[productId][size];
        }
      }
    }
    setTotalCost(total);
  }, [cartItems, products]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, ""); // Remove non-numeric characters
      setFormData((prevData) => ({
        ...prevData,
        [name]: numericValue,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order placed with the following details:", {
      ...formData,
      phone: `+251${formData.phone}`,
    });
  };

  return (
    <div className="flex flex-col lg:flex-row items-start gap-6 p-6">
      {/* Left Section - Form */}
      <div className="lg:w-1/2 w-full">
        {/* Page Title */}
        <Title text1={"PLACE"} text2={"ORDER"} />

        {/* Delivery Information */}
        <div className="mt-6 mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Delivery Information
          </h2>
          <p className="text-gray-600 mt-2">
            Please provide your delivery details to proceed with your order.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* First Name and Last Name */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label
                htmlFor="firstName"
                className="block text-gray-700 font-medium"
              >
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your first name"
                required
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="lastName"
                className="block text-gray-700 font-medium"
              >
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your last name"
                required
              />
            </div>
          </div>

          {/* Phone Number and Address side by side */}
          <div className="flex gap-4">
            {/* Phone Number */}
            <div className="flex-1">
              <label htmlFor="phone" className="block text-gray-700 font-medium">
                Phone Number
              </label>
              <div className="flex">
                <span className="bg-gray-200 px-4 py-2 rounded-l-lg border border-r-0 text-gray-600">
                  +251
                </span>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="flex-1 mt-0 px-4 py-2 border rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your phone number"
                  pattern="[0-9]*"
                  required
                />
              </div>
            </div>

            {/* Address */}
            <div className="flex-1">
              <label htmlFor="address" className="block text-gray-700 font-medium">
                Address
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full mt-0 px-2 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your address"
                required
              />  
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email address"
              required
            />
          </div>

          {/* City and Postal Code side by side */}
          <div className="flex gap-4">
            {/* City */}
            <div className="flex-1">
              <label htmlFor="city" className="block text-gray-700 font-medium">
                City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your city"
                required
              />
            </div>

            {/* Postal Code */}
            <div className="flex-1">
              <label
                htmlFor="postalCode"
                className="block text-gray-700 font-medium"
              >
                Postal Code
              </label>
              <input
                type="text"
                id="postalCode"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your postal code"
                required
              />
            </div>
          </div>

          {/* Additional Info */}
          <div>
            <label
              htmlFor="additionalInfo"
              className="block text-gray-700 font-medium"
            >
              Additional Information (Optional)
            </label>
            <textarea
              id="additionalInfo"
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter any additional instructions for delivery"
            />
          </div>

          {/* Submit Button */}
        </form>
      </div>

      {/* Right Section - Cart Total and Payment Method */}
      <div className="lg:w-1/2 w-full bg-gray-50 p-6 rounded-lg shadow-md">
        {/* Cart Total */}
        <TotalCart />

        {/* Payment Method */}
        <div className="mt-12">
          <Title text1={"PAYMENT "} text2={" METHOD"} />
          <div className="flex gap-3 flex-col lg:flex-row">
            {/* Stripe Payment */}
            <div
              onClick={() => setSelectedPayment("stripe")}
              className={`flex items-center gap-3 p-2 px-3 cursor-pointer ${
                selectedPayment === "stripe" ? "border-2 border-green-500" : ""
              }`}
            >
              <p
                className={`min-w-3.5 h-3.5 rounded-full ${
                  selectedPayment === "stripe" ? "bg-green-500" : "border"
                }`}
              />
              <img className="h-5 mx-4 " src={assets.stripe_logo} alt="" />
            </div>
            {/* Razorpay Payment */}
            <div
              onClick={() => setSelectedPayment("razorpay")}
              className={`flex items-center gap-3 p-2 px-3 cursor-pointer ${
                selectedPayment === "razorpay" ? "border-2 border-green-500" : ""
              }`}
            >
              <p
                className={`min-w-3.5 h-3.5 rounded-full ${
                  selectedPayment === "razorpay" ? "bg-green-500" : "border"
                }`}
              />
              <img className="h-5 mx-4 " src={assets.razorpay_logo} alt="" />
            </div>
            {/* Cash on Delivery Payment */}
            <div
              onClick={() => setSelectedPayment("cash")}
              className={`flex items-center gap-3 p-2 px-3 cursor-pointer ${
                selectedPayment === "cash" ? "border-2 border-green-500" : ""
              }`}
            >
              <p
                className={`min-w-3.5 h-3.5 rounded-full ${
                  selectedPayment === "cash" ? "bg-green-500" : "border"
                }`}
              />
              <p className="text-gray-500 text-sm font-medium mx-4">
                CASH ON DELIVERY
              </p>
            </div>
          </div>

          <div className="w-full text-end mt-8">
            <button onClick={()=>navigate('/orders')}
              type="submit"
              className="bg-black text-white px-16 py-3 rounded-lg hover:bg-blue-700 transition duration-200 text-sm"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
