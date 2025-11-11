"use client";

import { useEffect, useState } from 'react';
import Image from "next/image";
// import { Button } from "../ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black' : 'bg-transparent'}`}>
      <div className="p-4 flex items-center justify-between px-6 md:px-20 max-w-[1600px] mx-auto">
        <div className="text-xl font-bold tracking-widest text-primary">
          <Image
            src={"/icon/fanlink-logo.svg"}
            width={200}
            height={24}
            alt="upcxlabs icon"
          />
        </div>

        {/* <div className="flex items-center gap-3 text-white">
          <div className="hover:text-gray-300 transition-colors">Home</div>
          <Button variant="outline" className="text-white hover:bg-white hover:text-black transition-colors">
            Get in touch
          </Button>
        </div> */}
      </div>
    </header>
  );
}