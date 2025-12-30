"use client";
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button"
import  Link  from "next/link"
import { MdPersonOutline } from "react-icons/md";
import react from "react";
export default function Navbar() {
  const router = useRouter();
  const handleButtonClick = () => {
    // Navigate to another page
    router.push('/bookingInquiry');
  };
  
  return (
    <nav className="sticky top-0 w-full bg-white shadow-md px-6 py-4 flex justify-between">
      <div className="text-xl font-bold">LUXESTAY GRAND</div>
      <ul className="flex gap-6">
        <Link href={'/'}><li>Home</li></Link>
        <Link href="/rooms"><li>Rooms</li></Link>
        <Link href="/dining"><li>Dining</li></Link>
        <Link href='/about'><li>About Us</li></Link>
        <li><Button onClick={handleButtonClick} className={"bg-amber-500"} >Book Now</Button></li>
        <Link href="/login"><li><MdPersonOutline  className="text-4xl"/></li></Link>
      </ul>
    </nav>
  );
}
