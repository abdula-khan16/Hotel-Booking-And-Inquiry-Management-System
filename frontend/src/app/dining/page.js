import { Button } from "@/components/ui/button";
import React from "react";
const menuItems = [
  { name: "Chicken Tikka", price: 1800, image: "https://images.unsplash.com/photo-1558199141-391d935676f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZm9vZHxlbnwxfHx8fDE3NjQ0MTkyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { name: "Beef Steak", price: 3500, image: "https://images.unsplash.com/photo-1558199141-391d935676f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZm9vZHxlbnwxfHx8fDE3NjQ0MTkyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { name: "Biryani Special", price: 2200, image: "https://images.unsplash.com/photo-1558199141-391d935676f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZm9vZHxlbnwxfHx8fDE3NjQ0MTkyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { name: "Lamb Karahi", price: 2800, image: "https://images.unsplash.com/photo-1558199141-391d935676f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZm9vZHxlbnwxfHx8fDE3NjQ0MTkyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { name: "Salmon Grilled", price: 3200, image: "https://images.unsplash.com/photo-1558199141-391d935676f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZm9vZHxlbnwxfHx8fDE3NjQ0MTkyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { name: "Vegetable Platter", price: 1500, image: "https://images.unsplash.com/photo-1558199141-391d935676f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZm9vZHxlbnwxfHx8fDE3NjQ0MTkyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
];

function page() {
  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div className="relative h-[400px]">
        <img
          src="https://images.unsplash.com/photo-1621873495868-6c5774cf6012?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwZGluaW5nfGVufDF8fHx8MTc2NDQwMzA0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Restaurant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-[#D4AF37] mb-4">Fine Dining Experience</h1>
            <p className="text-xl">Savor the flavors of authentic Pakistani and international cuisine</p>
          </div>
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-[#0A1A2F] mb-4">Our Restaurant</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Welcome to The LuxeStay Grand Restaurant, where culinary excellence meets elegant ambiance. Our expert chefs use the finest ingredients to create memorable dishes that celebrate both traditional Pakistani cuisine and contemporary international flavors. Open daily from 7 AM to 11 PM.
          </p>
        </div>

        {/* Menu Items */}
        <div className="mb-16">
          <h2 className="text-[#0A1A2F] text-center mb-12">Featured Dishes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-[#0A1A2F] mb-2">{item.name}</h3>
                  <p className="text-[#D4AF37]">PKR {item.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reserve Button */}
        <div className="text-center">
          <Button
            className="bg-[#D4AF37] text-[#0A1A2F] px-12 py-4 rounded-lg hover:bg-[#c29d2f] transition-colors"
          >
            Reserve Table Inquiry
          </Button>
        </div>
      </div>
    </div>
  );
}

export default page