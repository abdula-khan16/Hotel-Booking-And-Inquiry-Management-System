import React from 'react'
import { LiaAwardSolid } from "react-icons/lia";
import { LuUtensils } from "react-icons/lu";
import { FiUsers } from "react-icons/fi"
import { HiOutlineSparkles } from "react-icons/hi2";

function page() {
  return (
    <div className="min-h-screen">
      {/* Header Image */}
      <div className="relative h-[400px]">
        <img
          src="/images/home-pic.jfif"
          alt="The Pearl Lahore"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-[#D4AF37] text-center text-4xl font-bold px-4">
            About The LuxeStay Grand Lahore
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* History Section */}
        <div className="mb-16">
          <h2 className="text-[#0A1A2F] text-center mb-8">
            Our Story
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 mb-4">
              Established in 2010, The LuxeStay Grand Lahore has become
              synonymous with luxury and exceptional hospitality
              in the heart of Pakistan cultural capital. Our
              journey began with a vision to create a haven
              where traditional Pakistani warmth meets
              contemporary elegance.
            </p>
            <p className="text-gray-700 mb-4">
              Over the years, we have welcomed distinguished
              guests from around the world, offering them an
              unforgettable experience that reflects the rich
              heritage and vibrant culture of Lahore. Our
              commitment to excellence has earned us numerous
              accolades and the loyalty of our valued guests.
            </p>
            <p className="text-gray-700">
              Today, The Pearl Lahore stands as one of the
              finest luxury hotels in Pakistan, continuing to
              set new standards in hospitality while preserving
              the essence of Pakistani tradition and values.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-[#D4AF37]">
            <h3 className="text-[#0A1A2F] mb-4">Our Mission</h3>
            <p className="text-gray-700">
              To provide world-class hospitality that celebrates
              Pakistani culture while offering modern luxury. We
              strive to create memorable experiences for every
              guest through personalized service, exceptional
              comfort, and attention to detail.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-[#0A1A2F]">
            <h3 className="text-[#0A1A2F] mb-4">Our Vision</h3>
            <p className="text-gray-700">
              To be the premier luxury hotel destination in
              Pakistan, recognized globally for our commitment
              to excellence, cultural authenticity, and
              unwavering dedication to guest satisfaction.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div>
          <h2 className="text-[#0A1A2F] text-center mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <HiOutlineSparkles className="text-white" size={32} />
              </div>
              <h3 className="text-[#0A1A2F] mb-3">
                Luxury Spa
              </h3>
              <p className="text-gray-600">
                Rejuvenate your mind and body at our world-class
                spa featuring traditional and modern therapies.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <LiaAwardSolid className="text-white" size={32} />
              </div>
              <h3 className="text-[#0A1A2F] mb-3">
                Premium Rooms
              </h3>
              <p className="text-gray-600">
                Experience unparalleled comfort in our elegantly
                designed rooms and suites with modern amenities.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <LuUtensils className="text-white" size={32} />
              </div>
              <h3 className="text-[#0A1A2F] mb-3">
                Fine Dining
              </h3>
              <p className="text-gray-600">
                Savor exquisite cuisine prepared by our master
                chefs using the finest local and international
                ingredients.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-white" size={32} />
              </div>
              <h3 className="text-[#0A1A2F] mb-3">
                Service Excellence
              </h3>
              <p className="text-gray-600">
                Our dedicated staff provides personalized
                service ensuring every moment of your stay is
                exceptional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page

