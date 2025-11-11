import React from 'react';

export default function Testimonial() {
    const items = [
        {
            name: "Anais Vilca Bustamante",
            occupation: "Professional Soccer",
            url: "/testimonials/Anais.mp4"
        },
        {
            name: "Paola Mautino",
            occupation: "Professional Soccer",
            url: "/testimonials/Paola.mp4"
        },
        {
            name: "Sebastian Barco",
            occupation: "Professional Soccer",
            url: "/testimonials/Sebastian.mp4"
        }
    ];

    return (
        <div className="py-12">
            <div className="px-6 md:px-20 w-full max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <div key={index} className="relative group">
                            <div className="w-full h-[640px] rounded-lg overflow-hidden shadow-lg">
                                <video 
                                    autoPlay 
                                    loop 
                                    muted 
                                    playsInline
                                    className="w-full h-full object-cover"
                                >
                                    <source src={item.url} type="video/mp4" />
                                    Tu navegador no soporta el elemento de video.
                                </video>
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                                    <h3 className="text-2xl font-bold text-white uppercase tracking-wider">
                                        {item.name}
                                    </h3>
                                    <p className="text-lg text-white/80 mt-1">
                                        {item.occupation}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};