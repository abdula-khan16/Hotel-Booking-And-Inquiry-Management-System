"use client"
import Navbar from '@/components/Navbar'
import SearchBar from '@/components/SearchBar'
import { FaWifi } from "react-icons/fa";
import  Link  from "next/link"
import React , { useRef, useState }  from 'react'
import { Button } from '@/components/ui/button';
import Cards from '@/components/Cards'
import RoomCard from '@/components/RoomCard';
import { FaPersonSwimming } from "react-icons/fa6";
import { CgGym } from "react-icons/cg";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// import required modules
import { Navigation, Pagination, Mousewheel, Keyboard, Autoplay } from 'swiper/modules';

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

async function page() {
  const roomdata = await getRooms();
  return (
    <div className=''>
      <div className='relative h-[500px]'>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}

        autoplay={{
          delay: 100,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          type: 'bullets',
        }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        modules={[Autoplay, Pagination, Navigation]} 
        className="mySwiper"
        // Add speed for smooth transition
        speed={200}
      >
        {roomdata.map((room) => (
          <SwiperSlide key={room.id}>
            <div className="relative">
              <img 
                src={room.image} 
                alt={room.title}
                className="w-full h-[500px] object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 text-white">
                <h3 className="text-3xl font-bold mb-2">{room.title}</h3>
                <p className="text-xl">${room.price} per night</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
        
        {/* Custom Navigation Buttons */}
        <div className="swiper-button-next !text-white !w-12 !h-12 bg-black/30 rounded-full backdrop-blur-sm hover:bg-black/50 transition-all"></div>
        <div className="swiper-button-prev !text-white !w-12 !h-12 bg-black/30 rounded-full backdrop-blur-sm hover:bg-black/50 transition-all"></div>
      </Swiper>
      <div className='absolute inset-0  flex flex-col justify-center items-center text-white'>
        <h1 className='text-5xl font-bold'>Experience Luxury Across Pakistan</h1>
        <h3 className='text-center mt-2'>Book your stay at our premium hotels nationwide and enjoy world-class hospitality, exceptional dining,<br /> and unforgettable experiences.</h3>
      </div>
      </div>
      <SearchBar/>
      
      <div className='text-center mt-7'>
      <p>Welcome to LuxeStay Grand Lahore</p>
      <p>Nestled in the heart of Lahore, LuxeStay Grand seamlessly blends the rich heritage of Mughal architecture with contemporary luxury. Our commitment to excellence ensures every guest experiences unparalleled comfort and sophistication.</p>
      <p>From our elegantly appointed suites to our award-winning restaurant, every detail has been carefully curated to provide you with an extraordinary stay in Pakistan cultural capital.</p>
      </div>


      {/* Section 2 */}
      <div className='min-h-screen bg-[#F8F6F0] text-center flex flex-col justify-around p-2.5 items-center'>
        <p className='text-2xl font-bold'>Our Rooms & Suites</p>
        <p>Discover our collection of exquisitely designed accommodations, each offering a unique blend<br/> of comfort and elegance.</p>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
                  {roomdata.slice(0,3).map((room) => (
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
              </div>
        <Link href={"/rooms"}><Button className={"p-1.5"}>View All Rooms</Button></Link>
      </div>

      {/* Section 3 Aminities */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-[#0A1628] mb-4">World-Class Amenities</h2>
            <p className="text-[#6B6B6B] max-w-2xl mx-auto">
              Experience the finest facilities designed for your comfort and convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* {amenities.map((amenity, index) => ( */}
              <div  className="text-center p-6 bg-[#F8F6F0] rounded-lg ">
                <FaWifi className="w-12 h-12 text-[#C9A961] mx-auto mb-4" />
                <h3 className="text-[#0A1628] mb-2">Wifi</h3>
              </div>
              <div  className="text-center p-6 bg-[#F8F6F0] rounded-lg ">
                <FaPersonSwimming  className="w-12 h-12 text-[#C9A961] mx-auto mb-4" />
                <h3 className="text-[#0A1628] mb-2">Swimming Pool</h3>
              </div>
              <div  className="text-center p-6 bg-[#F8F6F0] rounded-lg ">
                <CgGym className="w-12 h-12 text-[#C9A961] mx-auto mb-4" />
                <h3 className="text-[#0A1628] mb-2">Gym</h3>
              </div>
                {/* ))} */}
          </div>
        </div>
      </section>

    {/* Section 4 resturent */}
     <section className="py-20 bg-[#F8F6F0] text-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif mb-6 text-5xl">Culinary Excellence</h2>
              <p className="leading-relaxed mb-4 text-black/90">
                Indulge in a gastronomic journey at our award-winning restaurant. Our expert chefs
                blend traditional Pakistani flavors with international cuisine, creating
                unforgettable dining experiences.
              </p>
              <p className="leading-relaxed mb-6 text-black/90">
                From sumptuous breakfast buffets to elegant fine dining, every meal is a celebration
                of taste and artistry.
              </p>
              <Link href="/rooms"><Button
                className="bg-[#C9A961] text-[#0A1628] hover:bg-[#B89851]"
                size="lg"
              >
                Explore Our Restaurant
              </Button></Link>
            </div>

            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1513772457252-c0417654a2a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGVsZWdhbnR8ZW58MXx8fHwxNzY0Mzk2MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fine Dining Restaurant"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>


    </div>
  )
}

export default page