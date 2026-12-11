"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";

export default function GlobalGrowth() {
  return (
    <section className="pt-20 pb-10 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          
          {/* Left Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl relative"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 mb-6 text-xs text-orange-500 font-medium">
               Global Leader in SMM
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
              <span className="text-[#ff6b00]">#1 Global Growth Platform</span> <br />
              Join us today, and let&apos;s take your social media expertise to the next level!
            </h2>
            
            {/* Decorative Star */}
            <div className="absolute -bottom-8 left-10 text-orange-500">
              <Sparkles size={30} className="opacity-50" />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col md:items-start gap-6 max-w-md md:mt-10"
          >
            <p className="text-gray-400 text-sm md:text-[15px] leading-relaxed">
              We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across over 20+ countries, with one dashboard, fast delivery, and pricing that actually leaves room for profit.
            </p>
            <button className="px-6 py-2.5 rounded-md bg-gradient-to-r from-[#ff7a00] to-[#ff5e00] text-white text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity">
              Get In Touch <ArrowUpRight size={16} />
            </button>
          </motion.div>

        </div>
      </div>
      
      {/* Background Glow Image (তোমার দেওয়া Bg.png) */}
      <div className="absolute inset-0 top-40 z-0 pointer-events-none opacity-60">
         <Image 
            src="/images/bg-glow.png" 
            alt="Glow Background"
            fill
            className="object-cover"
         />
      </div>
    </section>
  );
}