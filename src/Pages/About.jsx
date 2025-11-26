import React from "react";
import { assets } from "../assets/assets"; // Assuming assets is the location of the images
import Newsletterbox from '../Components/Newsletterbox'

const About = () => {
  return (
    <div className="py-12 bg-gray-100">
      {/* Title at the top */}
      <div className="flex justify-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-t pt-8 text-right">
          About Us
        </h2>
      </div>

      <div className="max-w-screen-xl px-6 md:px-12 flex items-center justify-between">
        {/* Left Section - Image */}
        <div className="flex-1">
          <img
            src={assets.about_img}
            alt="About Us"
            className="w-full h-auto rounded-lg shadow-lg object-cover"
          />
        </div>

        {/* Right Section - Text */}
        <div className="flex-1 ml-8">
          <p className="text-lg text-gray-600 mb-4">
            Welcome to our store! We are a fashion brand dedicated to offering
            the latest styles, from casual wear to formal attire. We curate a
            wide range of high-quality clothes that cater to every occasion and
            lifestyle. Whether you're looking for a trendy outfit or classic
            wardrobe essentials, we have something for everyone.
          </p>
          <p className="text-lg text-gray-600 mb-6">
            Our mission is to make fashion accessible to all by providing
            affordable, stylish, and durable clothing. We focus on quality, comfort,
            and design, ensuring our customers feel confident and stylish. Browse
            through our collection today and update your wardrobe with the best
            in fashion!
          </p>

          {/* Our Mission Section */}
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
          <p className="text-lg text-gray-600">
            At our core, our mission is to empower individuals through fashion.
            We believe that everyone deserves to feel confident and express their
            unique style, regardless of their budget. We strive to make high-quality,
            affordable fashion accessible to all, while keeping sustainability in mind.
            Our commitment to excellent customer service and timely deliveries ensures
            that your shopping experience with us is nothing short of amazing.
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="max-w-screen-xl px-6 md:px-12 mt-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Why You Choose Us</h2>
        <div className="flex space-x-8">
          {/* First Sub-Header */}
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Quality</h3>
            <p className="text-lg text-gray-600">
              We offer high-quality products that are made to last. Our items are carefully curated to ensure durability and style, so you get the best value for your money.
            </p>
          </div>

          {/* Second Sub-Header */}
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Affordable Prices</h3>
            <p className="text-lg text-gray-600">
              Our goal is to make fashion accessible to everyone. We provide stylish and high-quality pieces at prices that fit within your budget, ensuring that you can always find something you love.
            </p>
          </div>

          {/* Third Sub-Header */}
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Customer Service</h3>
            <p className="text-lg text-gray-600">
              We prioritize our customers, offering excellent service and ensuring that every experience with us is seamless. Our team is always available to assist with any questions or concerns you may have.
            </p>
          </div>
        </div>
      </div>

      {/* Newsletterbox Section */}
      <div className="mt-16">
        <Newsletterbox />
      </div>
    </div>
  );
};

export default About;
