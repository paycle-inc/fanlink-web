'use client'
import Image from 'next/image';
import React from 'react';

export default function BackgroundSection() {
    return (
        <section className="relative w-full h-[600px] overflow-hidden"> {/* Ajusta la altura según necesites */}
           <div className="absolute inset-0 flex justify-center">
              <Image
                 src="/background.svg"
                 alt="Imagen de fondo centrada"
                 width={1920}
                 height={1080}
                 className="w-screen h-full object-cover"
                 priority
                 style={{
                   objectPosition: 'top center' // Asegura el centrado
                 }}
              />
           </div>
        </section>
    );
};