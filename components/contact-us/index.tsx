/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Map, { Marker } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";
import { Input } from "../ui/input";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export default function ContactUs() {
  const [viewState, setViewState] = useState({
    longitude: 103.8526975,
    latitude: 1.2845452,
    zoom: 15,
  });

  const location = {
    longitude: 103.8526975,
    latitude: 1.2845452,
    link: null,
  };

  // Estado inicial del formulario
  const initialFormData = {
    company: "",
    name: "",
    email: "",
    organization: "",
    phone: "",
    comment: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    
    // Reiniciar el formulario
    setFormData(initialFormData);
  };

  return (
    <section className="px-6 md:px-20 w-full max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="flex flex-col justify-between bg-dark-gray rounded-[8px] p-5">
          <h2 className="text-[24px] text-primary uppercase font-bold">
            Contact Details
          </h2>
          <div className="flex flex-col gap-3">
            <div>
              <h3>Company name</h3>
              <p className="opacity-40">FANLINK PTE. LTD.</p>
            </div>
            <div>
              <h3>Address</h3>
              <p className="opacity-40">
                20 COLLYER QUAY, #23-01, 20 COLLYER QUAY, SINGAPORE 049319
              </p>
            </div>
            <div>
              <h3>Office Hours</h3>
              <h3>Monday - Friday</h3>
              <p className="opacity-40">09:00AM - 05:00PM (UTC +8)</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-dark-gray rounded-[8px] p-5">
          <h2 className="text-[24px] text-primary uppercase font-bold">
            Fill the form
          </h2>
          <div>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 md:gap-[40px] h-full"
            >
              <div className="grid grid-cols-1 gap-4">
                <label htmlFor="company">Company Name</label>
                <Input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  autoComplete="off"
                  className="h-12 rounded-md md:text-[16px] border border-[#222222]"
                  required
                />
                <label htmlFor="name">Your Name</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="h-12 rounded-md md:text-[16px] border border-[#222222]"
                  required
                />
                <label htmlFor="email">Email</label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="off"
                  className="h-12 rounded-md md:text-[16px] border border-[#222222]"
                  required
                />
              </div>

              <Button type="submit">NEXT</Button>
            </form>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-dark-gray rounded-[8px] overflow-hidden">
          <div className="w-full h-full min-h-[300px]">
            <Map
              {...viewState}
              onMove={(evt) => setViewState(evt.viewState)}
              mapboxAccessToken={MAPBOX_TOKEN}
              reuseMaps
              scrollZoom={true}
              mapStyle="mapbox://styles/mapbox/dark-v11"
              style={{
                width: "100%",
                height: "100%",
              }}
            >
              <h2 className="absolute top-3 left-3 w-full z-10 text-[24px] text-primary uppercase font-bold pointer-events-auto">
                LOCATION
              </h2>
              <Marker
                longitude={location.longitude ?? 0}
                latitude={location.latitude ?? 0}
                className="cursor-pointer"
                onClick={
                  location?.link
                    ? () => window.open(location?.link ?? "", "_blank")
                    : undefined
                }
              >
                <Image
                  src="/icon/location-icon.svg"
                  alt="Location pin"
                  width={20}
                  height={20}
                  className="relative"
                />
              </Marker>
            </Map>
          </div>
        </div>
      </div>
    </section>
  );
}