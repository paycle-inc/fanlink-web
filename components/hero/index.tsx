import React from 'react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          // Atributos para mejorar carga y rendimiento
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src="/hero/Hero.mp4" type="video/mp4" />
          {/* Fallback mejorado */}
          <div className="absolute inset-0 flex items-center justify-center bg-black text-white p-8 text-center">
            <p>Tu navegador no soporta videos HTML5. <br/> 
            Por favor actualiza tu navegador para ver este contenido.</p>
          </div>
        </video>
        
        {/* Overlay para contraste del texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>
      
      {/* Contenido textual */}
      <div className="relative z-10 text-start px-5 ">
        {/* Subtítulo */}
        <p className="text-lg md:text-xl lg:text-2xl font-light mb-6 md:mb-8 uppercase tracking-[0.2em]">
          Together, we&apos;ll make them unstoppable
        </p>
        
        {/* Título principal */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-snug md:leading-tight uppercase">
          <span className="block">WE&apos;RE NOT JUST</span>
          <span className="block">CHANGING THE GAME.</span>
          <span className="block mt-4 md:mt-6 text-primary-500 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            WE&apos;RE REBUILDING THE ARENA
          </span>
        </h1>
      </div>
    </section>
  );
};