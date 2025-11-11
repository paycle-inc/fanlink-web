"use client";

import Image from "next/image";

export default function Building() {
  return (
    <section className="px-6 md:px-20 w-full max-w-[1600px] mx-auto flex flex-col gap-[64px]">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-[30%]">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-primary rounded-[4px]"></div>
            <h1 className="font-bold">
              Building the Future of Creator Economy
            </h1>
          </div>
        </div>
        <div className="w-full md:w-[70%] flex flex-col gap-[64px]">
          <p className="text-[24px] md:text-[48px] font-medium leading-[28px] md:leading-[52px] tracking-[-0.48px] md:tracking-[-0.96px] mb-10">
            Founded in 2022, Fanlink is at the forefront of transforming how
            creators, athletes, and artists build sustainable businesses through
            authentic fan engagement and blockchain-secured monetization
            platforms.
          </p>

          <div className="">
            <h2 className="text-3xl font-semibold  mb-5">Our Story</h2>
            <p className="text-base  leading-loose opacity-40">
              The world isn&apos;t fair. Too many talented voices go unheard
              simply because they lacked the right support systems and
              monetization tools. That&apos;s why we built music - to create
              real moods, build new communities, and open doors for those who
              deserve to be seen. We&apos;re not just changing the game;
              we&apos;re rebuilding the entire arena. Together, we&apos;re
              making creators unstoppable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 ">
            <div className=" mx-4 my-4  border-y border-solid border-white/10 py-[24px]">
              <div className="text-xl font-bold pb-3">2022</div>
              <div className="text-base opacity-40">Founded</div>
            </div>
            <div className=" mx-4 my-4  border-y border-solid border-white/10 py-[24px]">
              <div className="text-xl font-bold pb-3">45+</div>
              <div className="text-base opacity-40">Team members</div>
            </div>
           <div className=" mx-4 my-4  border-y border-solid border-white/10 py-[24px]">
              <div className="text-xl font-bold pb-3">$1.2M</div>
              <div className="text-base opacity-40">Funding Raised</div>
            </div>
            <div className=" mx-4 my-4  border-y border-solid border-white/10 py-[24px]">
              <div className="text-xl font-bold pb-3">75+</div>
              <div className="text-base opacity-40">Countries</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 border border-solid rounded-[12px]">
            <Image
                             src="/building/mission.svg"
                             alt="Community background"
                             width={20}
                             height={20}
                            className="mb-10"
                            
                          />
          <h3 className="text-xl font-semibold  mb-4">Mission Driven</h3>
          <p className="text-base  opacity-40">
            Democratizing access to sustainable income for creators worldwide
          </p>
        </div>
           <div className="p-6 border border-solid rounded-[12px]">
             <Image
                             src="/building/innovation-icon.svg"
                             alt="Community background"
                             width={20}
                             height={20}
                            className="mb-10"
                            
                          />
          <h3 className="text-xl font-semibold  mb-4">Innovation First</h3>
          <p className="text-base  opacity-40">
            Pioneering blockchain solutions for transparent creator monetization
          </p>
        </div>
           <div className="p-6 border border-solid rounded-[12px]">
             <Image
                             src="/building/global.svg"
                             alt="Community background"
                             width={20}
                             height={20}
                            className="mb-10"
                            
                          />
          <h3 className="text-xl font-semibold  mb-4">Global Impact</h3>
          <p className="text-base  opacity-40">
            Building bridges between creators and fans across cultural
            boundaries
          </p>
        </div>
      </div>
    </section>
  );
}
