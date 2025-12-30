import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';
import { FaCheck } from "react-icons/fa6";

async function RoomDetailsPage({params}) { 
  params = await params;
  let response= await fetch("http://localhost:3001/rooms/" + params.id);
  let room =await response.json();
  return (
    <div className="min-h-screen">
      {/* Room Image */}
      <div className="h-[500px] relative">
        <img
          src={room.image}
          alt={room.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Room Details */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <h1 className="text-[#0A1A2F] mb-4 md:mb-0">{room.title}</h1>
            <div className="text-right">
              <p className="text-[#D4AF37]">PKR {room.price.toLocaleString()}</p>
              <p className="text-gray-500">per night</p>
            </div>
          </div>

          <p className="text-gray-700 mb-8">{room.description || room.fullDescription}</p>

          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-[#0A1A2F] mb-6">Room Amenities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {room.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-3">
                  <FaCheck className="text-[#D4AF37] flex-shrink-0" size={20} />
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <Link href="/bookingInquiry">
            <button
              className="w-full  bg-[#0a0903] text-[#0A1A2F] py-4 rounded-lg hover:bg-[#7e0f0f] hover:text-amber-500 transition-colors"
            >
              Send Booking Inquiry
            </button>
            </Link>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoomDetailsPage;