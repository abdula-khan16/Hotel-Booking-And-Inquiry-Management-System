"use client";
import React, { useState, useEffect  } from "react";

async function getRooms(){
    const response = await fetch("http://localhost:3001/rooms");
    let roomdata = await response.json();
};

function BookingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    meal: "",
    roomType: "",
    message: ""
  });

const [rooms, setRooms] = useState([]);

// Fetch rooms from backend when component loads
useEffect(() => {
  const getRooms = async () => {
    try {
      const response = await fetch("http://localhost:3001/rooms");
      const data = await response.json();
      setRooms(data);
    } catch (error) {
      console.error("Error fetching rooms:", error);
    }
  };
  
  getRooms();
}, []);





  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Send data to NestJS backend
      const response = await fetch("http://localhost:3001/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Data saved successfully
        setSubmitted(true);
        console.log("Booking saved to database!");
        
        // Clear form
        setFormData({
          name: "",
          phone: "",
          email: "",
          checkIn: "",
          checkOut: "",
          guests: "1",
          roomType: "",
          message: ""
        });
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Failed to submit booking");
      }
    } catch (error) {
      console.error("Error submitting booking:", error);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-[#0A1A2F] mb-4">Booking Submitted Successfully!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for your booking. Your data has been saved to our database. 
            Our team will contact you shortly to confirm your booking details.
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-[#D4AF37] text-[#0A1A2F] px-8 py-3 rounded-lg hover:bg-[#c29d2f] transition-colors"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
          <h1 className="text-[#0A1A2F] mb-2 text-center">Booking Inquiry</h1>
          <p className="text-gray-600 text-center mb-8">Fill in the details and we'll get back to you shortly</p>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[#0A1A2F] mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                placeholder="Enter your full name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#0A1A2F] mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                  placeholder="+92 300 1234567"
                />
              </div>

              <div>
                <label className="block text-[#0A1A2F] mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#0A1A2F] mb-2">Check-in Date *</label>
                <input
                  type="date"
                  name="checkIn"
                  required
                  value={formData.checkIn}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[#0A1A2F] mb-2">Check-out Date *</label>
                <input
                  type="date"
                  name="checkOut"
                  required
                  value={formData.checkOut}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#0A1A2F] mb-2">Number of Guests *</label>
                <select
                  name="guests"
                  required
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] bg-white"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Guests</option>
                </select>
              </div>

              <div>
                <label className="block text-[#0A1A2F] mb-2">Room Type *</label>
                <select
                  name="roomType"
                  required
                  value={formData.roomType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] bg-white"
                >
                  <option value="">Select room type</option>
                  {/* Dynamic rooms from backend */}
                  {rooms.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.title} - PKR {room.price.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[#0A1A2F] mb-2">Special Requests or Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] resize-none"
                placeholder="Any special requests or additional information..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-[#D4AF37] text-[#0A1A2F] py-4 rounded-lg hover:bg-[#c29d2f] transition-colors ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Saving to Database...
                </span>
              ) : (
                "Submit Booking"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;