"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full bg-[#0A0D17] text-white flex flex-col items-center pt-0">
      {/* Heading Section */}
      <div className="mt-16 flex flex-col items-center justify-center">
        <h2 className="font-Inter text-[82px] font-extrabold leading-[100%] tracking-[-0.02em]">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#A604F2]">touch</span>
          </h2>
          <p className="mt-[7px] text-[22px] text-white opacity-70">
            Reach out, and let&apos;s create a universe of possibilities together!
          </p>
      </div>


      <div className="mt-[67px] bg-white/5 back-blur border-2 border-[#0A0D17] rounded-[20px] p-5 flex  w-full max-w-5xl flex-col md:flex-row gap-[30px]">
        {/* Left Side - Form */}
        <div className="flex-1 p-10">

          {/* Left Form Heading Section */}
          <div className="w-[426px]">
            <h2 className="font-inter font-semibold text-[30px] leading-[100%] tracking-[-0.02em]">
              Let’s connect constellations
            </h2>
            <p className="mt-[8px] font-inter font-normal text-[16px] leading-[100%] tracking-[-0.01em] opacity-80">
              Let's align our constellations! Reach out and let the magic of collaboration illuminate our skies.
            </p>
          </div>

          {/* Main Form */}
          <form className="mt-[41px] ">
            <div className="flex gap-4">
              <Input placeholder="Last Name" className="flex-1 h-[42px] rounded-[5px] border border-white/20 bg-white/5 px-[14px] py-[12px] text-white placeholder:text-white/50 focus:outline-none" />
              <Input placeholder="First Name" className="flex-1 h-[42px] rounded-[5px] border border-white/20 bg-white/5 px-[14px] py-[12px] text-white placeholder:text-white/50 focus:outline-none" />
            </div>
            <Input placeholder="Email" type="email" className="mt-4 h-[42px] rounded-[5px] border border-white/20 bg-white/5 px-[14px] py-[12px] text-white placeholder:text-white/50 focus:outline-none"/>
            <Input placeholder="Phone Number" type="tel" className="mt-4 h-[42px] rounded-[5px] border border-white/20 bg-white/5 px-[14px] py-[12px] text-white placeholder:text-white/50 focus:outline-none" />
            <Textarea placeholder="Message" className="min-h-[120px] mt-4 rounded-[5px] border border-white/20 bg-white/5 px-[14px] py-[12px] text-white placeholder:text-white/50 focus:outline-none" />

            <Button className="font-inter font-medium text-[15px] leading-[100%] tracking-[-0.01em] mt-4 h-[42px] rounded-[5px] bg-gradient-to-r from-[#763AF5] to-[#A604F2] text-white w-full hover:brightness-110 transition">
              Send it to the moon  🚀
            </Button>
          </form>
        </div>

        {/* Right Side - Image & Quote */}
         <div className="flex-1 flex items-center justify-center">
          <Image
            height={536}
            width={516}
            src="/astronaut-image.svg"
            alt="Astronaut"
            className="w-[516px] h-[536px] object-fill"
          />
        </div>

      </div>
    </div>
  );
}
