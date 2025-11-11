'use client'
import Image from 'next/image';
import React from 'react';

export default function NextComunitySection() {
    return (
        <section className='px-6 md:px-20 w-full max-w-[1600px] mx-auto my-12'>
           <div className="relative w-full h-[600px] overflow-hidden rounded-[16px]">
            {/* Imagen de fondo */}
            <div className="absolute inset-0 flex justify-center">
              <Image
                 src="/next-comunity.svg"
                 alt="Community background"
                 width={1920}
                 height={1080}
                 className="w-screen h-full object-cover"
                 priority
                 style={{
                   objectPosition: 'top center'
                 }}
              />
            </div>

            <div className="absolute inset-0 bg-black/30"></div>

            {/* Textos flotantes */}
            <div className="absolute inset-0 flex flex-col justify-center items-start p-12 ">
              <div className=" space-y-6 text-center">
                <h2 className="text-2xl md:text-6xl font-bold uppercase tracking-wider">
                  <span className="block">THE NEXT ERA OF COMMUNITY BUILDING STARTS WITH YOU</span>
                </h2>
                
                <p className="text-lg md:text-xl opacity-40 ">
                  Let&apos;s create the future of fan engagement and creator manifestation, together.
                </p>
              </div>
            </div>
           </div>
        </section>
    );
}