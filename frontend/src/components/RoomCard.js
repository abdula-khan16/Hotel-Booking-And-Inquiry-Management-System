import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";


function RoomCard({ id, image, title, price, description }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
      <div className="h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-[#0A1A2F] mb-2">{title}</h3>
        {description && <p className="text-gray-600 mb-4">{description}</p>}
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[#D4AF37]">PKR {price.toLocaleString()}</span>
            <span className="text-gray-500"> / night</span>
          </div>
          <Link href={`/rooms/roomdetails/${id}`} ><Button
            className="bg-[#0A1A2F] text-white px-6 py-2 rounded-lg hover:bg-[#0d2342] transition-colors"
          >
            View Details
          </Button></Link>
        </div>
      </div>
    </div>
  )
}

export default RoomCard
