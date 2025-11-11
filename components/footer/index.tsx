'use client'
import Image from "next/image"
import { SocialLinks } from "./social-links"

export default function Footer() {
  return (
    <footer className="w-full bg-background text-foreground py-8 px-4">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Logo y descripción */}
        <div className="max-w-md">
          <div className="text-xl font-bold tracking-widest text-primary mb-4">
            <Image
              src="/icon/fanlink-logo.svg"
              width={150}
              height={20}
              alt="Fanlink logo"
            />
          </div>
          <p className="text-sm text-muted-foreground mb-4 opacity-40">
            An open-source payment network operated by smart customers, designed to make blockchain transactions seamless, scalable, and accessible by everyone.
          </p>
        
        </div>

      </div>

      {/* Copyright */}
      <div className="container mx-auto mt-8 pt-8 border-t border-border flex flex-col md:flex-row gap-5 justify-between">
        <p className="text-xs text-muted-foreground">
          Copyright © {new Date().getFullYear()} FANLINK PTR, LTD. All rights reserved.
        </p>
          <SocialLinks />
      </div>
    </footer>
  )
}