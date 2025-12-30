"use client"
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MdDateRange, MdPeople} from "react-icons/md";
import React from "react";
import next from "next";

export default function SearchBar(){
    return (
    <form
      className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-5xl mx-auto -mt-20 relative z-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Check-in */}
        <div>
          <label className="block text-sm text-gray-600 mb-2">Check-in</label>
          <div className="relative">
            <MdDateRange className="absolute left-3 top-3 text-gray-400 text-xl" />
            <input
              type="date"
              onChange={(e) =>
                setSearchData({ ...searchData, checkIn: e.target.value })
              }
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>
        </div>

        {/* Check-out */}
        <div>
          <label className="block text-sm text-gray-600 mb-2">Check-out</label>
          <div className="relative">
            <MdDateRange className="absolute left-3 top-3 text-gray-400 text-xl" />
            <input
              type="date"
              onChange={(e) =>
                setSearchData({ ...searchData, checkOut: e.target.value })
              }
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm text-gray-600 mb-2">Guests</label>
          <div className="relative">
            <MdPeople className="absolute left-3 top-3 text-gray-400 text-xl" />
            <select
              onChange={(e) =>
                setSearchData({
                  ...searchData,
                  guests: Number(e.target.value),
                })
              }
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5+ Guests</option>
            </select>
          </div>
        </div>
      </div>

      {/* Search Button */}
      <Link href='/bookingInquiry'><Button
        type="submit"
        className="mt-6 w-full px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center gap-2 text-lg"
      >
        Send Inquiry
      </Button></Link>
    </form>
  );
}
