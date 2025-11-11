"use client";

import Image from "next/image";
import Link from "next/link";

export function SocialLinks() {
  const socialPlatforms = [
    { name: "mail", icon: "/social/mail.svg", link: "mailto:tech-admin@upcx.org", external: true },
    { name: "zoom", icon: "/social/zoom.svg", link: "https://medium.com/@UPCX-Platforms", external: true },
    { name: "x", icon: "/social/x.svg", link: "https://x.com/Upcxofficial", external: true },
    { name: "telegram", icon: "/social/telegram.svg", link: "https://t.me/UPCXofficial", external: true },
    { name: "discord", icon: "/social/discord.svg", link: "https://discord.com/invite/5qKeHs2bNz", external: true },
    { name: "github", icon: "/social/github.svg", link: "https://github.com/UPCX-TEAM-B", external: true },
  ];

  return (
    <div className="flex flex-wrap gap-4">
      {socialPlatforms.map((platform) => (
        <Link
          key={platform.name}
          href={platform.link}
          target={platform.external ? "_blank" : undefined}
          rel={platform.external ? "noopener noreferrer" : undefined}
          className="p-3 md:p-4 rounded-full bg-zinc-900 flex justify-center items-center hover:bg-zinc-800 transition-colors"
        >
          <Image
            src={platform.icon}
            alt={platform.name}
            width={20}
            height={20}
            className="w-4 h-4 md:w-6 md:h-6"
            unoptimized
          />
        </Link>
      ))}
    </div>
  );
}