import React from 'react'
import { LuMaximize } from "react-icons/lu";
import { FaBed } from "react-icons/fa";
import { FiUsers } from "react-icons/fi"
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { Button } from './ui/button';
function Cards() {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg border border-[#0A1628]/10 transition-all hover:shadow-2xl hover:-translate-y-2 duration-300"
    >
      <div className="relative h-64 overflow-hidden group">
        <img
          src='/images/home-pic.jfif'
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0A1628]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-[#0A1628] font-serif">Royal Suite</h3>
          <div className="text-right">
            <p className="text-[#C9A961]">
              $30
            </p>
            <p className="text-xs text-[#6B6B6B]">per night</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-[#6B6B6B] mb-4">
          <div className="flex items-center gap-1">
            <LuMaximize className="w-4 h-4 text-[#C9A961]" />
            120sq
          </div>
          <div className="flex items-center gap-1">
            <FaBed className="w-4 h-4 text-[#C9A961]" />
            2 bed
          </div>
          <div className="flex items-center gap-1">
            <FiUsers className="w-4 h-4 text-[#C9A961]" />
            2 Guests
          </div>
        </div>

        <ul className="space-y-1 mb-4 text-sm text-[#6B6B6B]">
          {/* {features.slice(0, 3).map((feature, index) => ( */}
            <li className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-[#C9A961]" />
              Ac
            </li>
           {/* ))} */}
        </ul>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => onViewDetails?.(id)}
            className="flex-1 border-[#0A1628] text-[#0A1628] hover:bg-[#0A1628] hover:text-white"
          >
            <MdOutlineRemoveRedEye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Button
            onClick={() => onBookNow?.(id)}
            className="flex-1 bg-[#C9A961] text-[#0A1628] hover:bg-[#B89851]"
          >
            Send Inquiry
          </Button>
        </div>
      </div>
        </div>
  )
}

export default Cards