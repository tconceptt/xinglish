"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] text-stone-900 font-sans flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-100 rounded-full blur-3xl -z-10 opacity-50"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-100 rounded-full blur-3xl -z-10 opacity-50"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <div className="flex justify-center mb-12">
          <Image 
            src="/xinglish-logo.svg" 
            alt="Xinglish Logo" 
            width={180} 
            height={50}
            className="h-12 w-auto"
          />
        </div>

        <div className="relative inline-block mb-8">
          <h1 className="text-9xl font-black text-stone-200 tracking-tighter">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-teal-800 bg-[#FDFCF8] px-4 py-2 rounded-xl shadow-sm border border-stone-100 transform rotate-[-5deg]">
              Oops!
            </span>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
          Looks like we lost this page in translation.
        </h2>
        
        <p className="text-lg text-stone-600 mb-10 font-light leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/"
            className="bg-teal-800 hover:bg-teal-900 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-teal-900/20 flex items-center justify-center gap-2 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <Link 
            href="/#programs"
            className="bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 px-8 py-4 rounded-full font-semibold transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-orange-500" />
            Explore Programs
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
