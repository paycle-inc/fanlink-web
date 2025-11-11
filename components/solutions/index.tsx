"use client";
import Image from "next/image";

export function SolutionSection() {
    const items = [
        {
            title: "Enterprise Platform Solutions",
            img:"/solutions/enterprise.svg",
            description:"White-label fan engagement platforms for sports leagues, entertainment companies, and media",
            list:["Custom Branding and design", "Advanced analytics dashboard", "Multi-tenant architecture","24/7 enterprise support"]
        },
        {
            title: "Creator Economy Infrastructure",
            img:"/solutions/economy.svg",
            description:"Complete monetization and community tools for platforms looking to enable creator revenue streams.",
            list:["Blockchain payment processing", "Community management tools", "Revenue sharing models","Global compliance support"]
        },
        {
            title: "Fan Engagement APIs",
            img:"/solutions/engagement.svg",
            description:"Developer-friendly APIs to integrate fan voting, tipping, and community features into existing platforms.",
            list:["RESTful API architecture", "Real-time WebSocket support", "Comprensive documentation","Sandbox Testing environment"]
        }
    ]
  return (
    <section id="our-values-section">
      <div className="px-6 md:px-20 w-full max-w-[1600px] mx-auto flex flex-col gap-[40px]">
        <div className="flex justify-center">
            <div className="flex gap-2"> 
            <Image
                src="/solutions/solution-icon.svg"
                alt="solution icon"
                width={24}
                height={24}
                className="object-contain"
              />Solutions</div>
              </div>
        <div className="w-full flex flex-col items-center gap-[24px]">
        <h2
          className="
            text-[60px] leading-[58px] tracking-[-1.8px] font-extrabold
            md:text-[124px] md:leading-[120px] md:tracking-[-3.72px]
            text-center
        "
        >
          Scalable Solutions for Businesses
        </h2>
        <p className="opacity-40">
            From white-label platforms to API integrations, we provide the infrastructure that powers the next generation of fan engagement and creator monetization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-dark-gray  rounded-[4px] p-2 flex flex-col justify-between gap-2"
          >
            <div className="relative flex flex-col items-center">
              <Image
                src={item.img}
                alt={item.title}
                width={400}
                height={379}
                className="object-contain"
              />
            </div>
            <div className="flex flex-col gap-2 mx-6">
                <h3 className="text-start text-xl font-semibold ">
              {item.title}
            </h3>
            <p className="">{item.description}</p>
            </div>
            <div className="bg-background rounded-[4px] opacity-40 p-4">
                <ul className="space-y-2">
                {
                    item.list.map((check, index)=> (
                        <li key={index}>
                            <div className="flex gap-2">
                               <div className="bg-dark-gray rounded-full p-1">
                                 <Image
                                src="/solutions/solution-check.svg"
                                alt="solution check icon"
                                width={20}
                                height={20}
                                className="object-contain"
                            />
                                </div> {check}

                            </div>
                           </li>
                    ))
                }
            </ul>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
