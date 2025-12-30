import RoomCard from "@/components/RoomCard";
import React from "react";

async function getRooms() {
  try {
    const response = await fetch("http://localhost:3001/rooms", {
      cache: 'no-store' // For fresh data every time
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch rooms: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error("Error fetching rooms:", error);
    return [];
  }
}

async function RoomsPage() {
  const roomdata = await getRooms();
  
  console.log("Rooms data received:", roomdata);
  
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-[#0A1A2F] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-[#D4AF37] mb-4">Our Rooms & Suites</h1>
          <p className="text-xl">Discover your perfect accommodation</p>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {roomdata.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No rooms available. Please check if backend is running.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomdata.map((room) => (
              <RoomCard
                key={room.id}
                id={room.id}
                image={room.image}
                title={room.title}
                price={room.price}
                description={room.description}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RoomsPage;