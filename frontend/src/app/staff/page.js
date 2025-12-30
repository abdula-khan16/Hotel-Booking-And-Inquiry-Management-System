"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RoomManagement() {
  const [rooms, setRooms] = useState([]);
  const [editingRoom, setEditingRoom] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    price: "",
    image: "",
    description: "",
    fullDescription: "",
    size: "",
    maxGuests: "",
    amenities: ""
  });

  // Fetch rooms on component mount
  useEffect(() => {
    fetchRooms();
  }, []);

  // Fetch all rooms
  const fetchRooms = async () => {
    try {
      const response = await fetch("http://localhost:3001/rooms");
      const data = await response.json();
      setRooms(data);
    } catch (error) {
      console.error("Error fetching rooms:", error);
    }
  };

  // Handle form input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add new room
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const roomData = {
        id: formData.id,
        title: formData.title,
        price: Number(formData.price),
        image: formData.image,
        description: formData.description,
        fullDescription: formData.fullDescription,
        size: Number(formData.size),
        maxGuests: Number(formData.maxGuests),
        amenities: formData.amenities.split(',').map(item => item.trim()).filter(item => item)
      };

      const response = await fetch("http://localhost:3001/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(roomData),
      });

      if (response.ok) {
        alert(" Room added!");
        fetchRooms(); // Refresh list
        resetForm();
      } else {
        alert(" Failed to add room");
      }
    } catch (error) {
      alert(" Error: " + error.message);
    }
  };

  // Edit room - populate form with existing data
  const handleEdit = (room) => {
    setEditingRoom(room);
    setFormData({
      id: room.id,
      title: room.title,
      price: room.price,
      image: room.image,
      description: room.description,
      fullDescription: room.fullDescription,
      size: room.size,
      maxGuests: room.maxGuests,
      amenities: Array.isArray(room.amenities) ? room.amenities.join(', ') : room.amenities || ""
    });
  };

  // Update room
  const handleUpdate = async (e) => {
    e.preventDefault();
    
    try {
      const roomData = {
        title: formData.title,
        price: Number(formData.price),
        image: formData.image,
        description: formData.description,
        fullDescription: formData.fullDescription,
        size: Number(formData.size),
        maxGuests: Number(formData.maxGuests),
        amenities: formData.amenities.split(',').map(item => item.trim()).filter(item => item)
      };

      const response = await fetch(`http://localhost:3001/rooms/${editingRoom.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(roomData),
      });

      if (response.ok) {
        alert(" Room updated!");
        fetchRooms(); // Refresh list
        resetForm();
        setEditingRoom(null);
      } else {
        alert(" Failed to update room");
      }
    } catch (error) {
      alert(" Error: " + error.message);
    }
  };

  // Delete room
  const handleDelete = async (roomId) => {
    if (!confirm("Are you sure you want to delete this room?")) return;
    
    try {
      const response = await fetch(`http://localhost:3001/rooms/${roomId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Room deleted!");
        fetchRooms(); // Refresh list
      } else {
        alert(" Failed to delete room");
      }
    } catch (error) {
      alert(" Error: " + error.message);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      id: "",
      title: "",
      price: "",
      image: "",
      description: "",
      fullDescription: "",
      size: "",
      maxGuests: "",
      amenities: ""
    });
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Room Management</h1>
          <Link href="/staff/bookingstatus">
            <Button variant="outline">Booking Status</Button>
          </Link>
        </div>

        {/* Add/Edit Room Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">
            {editingRoom ? "Edit Room" : "Add New Room"}
          </h2>
          
          <form onSubmit={editingRoom ? handleUpdate : handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* ID (disabled when editing) */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Room ID {!editingRoom && "*"}
                </label>
                <input
                  type="text"
                  name="id"
                  value={formData.id}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="deluxe-room"
                  required={!editingRoom}
                  disabled={editingRoom}
                />
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Room Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="Deluxe Room"
                  required
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Price (PKR) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="25000"
                  required
                />
              </div>

              {/* Size */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Room Size (m²) *
                </label>
                <input
                  type="number"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="35"
                  required
                />
              </div>

              {/* Max Guests */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Maximum Guests *
                </label>
                <input
                  type="number"
                  name="maxGuests"
                  value={formData.maxGuests}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="2"
                  required
                />
              </div>

              {/* Image URL */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Image URL *
                </label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="https://example.com/image.jpg"
                  required
                />
              </div>

              {/* Short Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="Spacious room with modern amenities"
                  required
                />
              </div>

              {/* Full Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Full Description *
                </label>
                <textarea
                  name="fullDescription"
                  value={formData.fullDescription}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  rows="3"
                  placeholder="Our Deluxe Rooms offer a perfect blend of comfort and elegance..."
                  required
                />
              </div>

              {/* Amenities */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Amenities (comma separated) *
                </label>
                <textarea
                  name="amenities"
                  value={formData.amenities}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  rows="2"
                  placeholder="Free WiFi, TV, Air Conditioning, 24/7 Room Service"
                  required
                />
              </div>
            </div>

            {/* Form Buttons */}
            <div className="flex gap-3 pt-4">
              {editingRoom && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingRoom(null);
                    resetForm();
                  }}
                >
                  Cancel Edit
                </Button>
              )}
              <Button 
                type="submit"
                className="bg-[#C9A961] hover:bg-[#dea113] text-white"
              >
                {editingRoom ? "Update Room" : "Add Room"}
              </Button>
            </div>
          </form>
        </div>

        {/* Rooms List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">All Rooms ({rooms.length})</h2>
          
          {rooms.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No rooms found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left">ID</th>
                    <th className="p-3 text-left">Title</th>
                    <th className="p-3 text-left">Price</th>
                    <th className="p-3 text-left">Size</th>
                    <th className="p-3 text-left">Guests</th>
                    <th className="p-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room) => (
                    <tr key={room.id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{room.id}</td>
                      <td className="p-3 font-medium">{room.title}</td>
                      <td className="p-3">PKR {room.price.toLocaleString()}</td>
                      <td className="p-3">{room.size} m²</td>
                      <td className="p-3">{room.maxGuests}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleEdit(room)}
                            variant="outline"
                            size="sm"
                          >
                            Edit
                          </Button>
                          <Button
                            onClick={() => handleDelete(room.id)}
                            variant="destructive"
                            size="sm"
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}