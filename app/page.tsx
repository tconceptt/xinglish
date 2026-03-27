"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  BookOpen, 
  Sparkles, 
  Globe2, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  PlayCircle,
  MessageSquare,
  Star
} from "lucide-react";

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-stone-900 font-sans selection:bg-teal-200 selection:text-teal-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-[#FDFCF8]/90 backdrop-blur-md z-50 border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-2">
              <Image 
                src="/xinglish-logo.svg" 
                alt="Xinglish Logo" 
                width={140} 
                height={40}
                className="h-10 w-auto"
                priority
              />
            </div>
            <div className="hidden md:flex space-x-10">
              <a href="#about" className="text-stone-600 hover:text-teal-700 font-medium text-sm tracking-wide transition-colors">About</a>
              <a href="#programs" className="text-stone-600 hover:text-teal-700 font-medium text-sm tracking-wide transition-colors">Programs</a>
              <a href="#pricing" className="text-stone-600 hover:text-teal-700 font-medium text-sm tracking-wide transition-colors">Pricing</a>
              <a href="#stories" className="text-stone-600 hover:text-teal-700 font-medium text-sm tracking-wide transition-colors">Success Stories</a>
            </div>
            <div className="flex items-center gap-4">
              <a href="#free-trial" className="bg-teal-800 hover:bg-teal-900 text-white px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md inline-block">
                Book Free Trial
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-6 relative z-10"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100/80 text-orange-800 font-medium text-xs tracking-wider uppercase mb-8 border border-orange-200/50">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Empowering Chinese Students</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-stone-900 mb-6">
                Shine in English <br />
                <span className="text-teal-800 relative whitespace-nowrap">
                  with Xīnglish
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange-400 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                  </svg>
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-stone-600 mb-10 max-w-lg leading-relaxed font-light">
                Structured, confidence-building English lessons for Chinese students from Kindergarten to High School.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <a href="#free-trial" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 group w-fit">
                  Book a Free Trial Lesson
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="lg:col-span-6 relative"
            >
              {/* Abstract background shapes */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-teal-50 rounded-full blur-3xl -z-10"></div>
              
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-stone-100/50 aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Student learning online" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent"></div>
              </div>
              
              {/* Floating Elements */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-12 -left-8 bg-white p-5 rounded-2xl shadow-xl border border-stone-100 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-800">
                  <Globe2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-stone-900">Native</p>
                  <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Teachers</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute bottom-20 -right-8 bg-white p-5 rounded-2xl shadow-xl border border-stone-100 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <p className="font-bold text-stone-900">Build Confidence</p>
                  <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Step-by-step</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Benefits - Bento Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Star className="w-6 h-6 text-orange-500" />,
                title: "Build Confidence",
                desc: "Supportive environment focused on speaking without fear.",
                bg: "bg-orange-50"
              },
              {
                icon: <BookOpen className="w-6 h-6 text-teal-700" />,
                title: "Structured Learning",
                desc: "Clear, step-by-step curriculum tailored for Chinese students.",
                bg: "bg-teal-50"
              },
              {
                icon: <Globe2 className="w-6 h-6 text-blue-600" />,
                title: "Native Teachers",
                desc: "Expert educators with experience teaching Asian learners.",
                bg: "bg-blue-50"
              },
              {
                icon: <Clock className="w-6 h-6 text-purple-600" />,
                title: "Flexible Schedules",
                desc: "Book classes at times that work for your family's busy life.",
                bg: "bg-purple-50"
              }
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl border border-stone-100 hover:shadow-xl transition-all duration-300 bg-white group"
              >
                <div className={`w-14 h-14 ${benefit.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">{benefit.title}</h3>
                <p className="text-stone-600 leading-relaxed font-light">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us / Philosophy */}
      <section id="about" className="py-24 bg-stone-900 text-stone-50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-900/20 blur-[100px] -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Our Mission to Help Every Student <span className="text-orange-400">Shine</span>
              </h2>
              <div className="space-y-8">
                <div className="border-l-2 border-teal-500 pl-6">
                  <h3 className="text-teal-400 font-semibold tracking-wider uppercase text-sm mb-2">Our Mission</h3>
                  <p className="text-xl font-light leading-relaxed text-stone-300">
                    "To help every Chinese student shine in English by providing structured, high-quality, and engaging online lessons that build confidence, fluency, and academic success."
                  </p>
                </div>
                <div className="border-l-2 border-orange-500 pl-6">
                  <h3 className="text-orange-400 font-semibold tracking-wider uppercase text-sm mb-2">Our Vision</h3>
                  <p className="text-xl font-light leading-relaxed text-stone-300">
                    "To become the leading online English learning platform in China, trusted by families nationwide."
                  </p>
                </div>
                <div className="border-l-2 border-stone-500 pl-6">
                  <h3 className="text-stone-400 font-semibold tracking-wider uppercase text-sm mb-2">Teaching Philosophy</h3>
                  <p className="text-xl font-light leading-relaxed text-stone-300">
                    "We believe in structured, step-by-step learning, personalized feedback, and a supportive, confidence-focused environment."
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Teacher" className="rounded-3xl w-full h-64 object-cover mt-8" />
                <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Student" className="rounded-3xl w-full h-64 object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white text-stone-900 p-6 rounded-2xl shadow-2xl max-w-xs">
                <p className="font-bold text-lg mb-1">Meet the Team</p>
                <p className="text-sm text-stone-600">Our lead teachers bring years of specialized experience working with Chinese students.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="py-24 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-stone-900 mb-6">Programs for Every Stage</h2>
            <p className="text-lg text-stone-600 font-light">Tailored curriculum designed specifically for the developmental and academic needs of Chinese students.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                level: "KG",
                title: "Kindergarten",
                focus: "Phonics & Fun Speaking",
                img: "https://images.unsplash.com/photo-1587691592099-24045742c181?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              },
              {
                level: "Primary",
                title: "Primary School",
                focus: "Grammar & Reading",
                img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              },
              {
                level: "Middle",
                title: "Middle School",
                focus: "Exam Prep & Speaking",
                img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              },
              {
                level: "High",
                title: "High School",
                focus: "IELTS & Oral Confidence",
                img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              }
            ].map((program, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="h-48 relative">
                  <img src={program.img} alt={program.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-teal-800 tracking-wider uppercase">
                    {program.level}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-stone-900 mb-2">{program.title}</h3>
                  <div className="flex items-center gap-2 text-orange-600 font-medium text-sm">
                    <Sparkles className="w-4 h-4" />
                    {program.focus}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational Video Section */}
      <section className="py-32 bg-stone-950 relative overflow-hidden flex flex-col items-center justify-center min-h-screen">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-900/20 via-stone-950 to-stone-950 pointer-events-none z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-400 font-medium text-xs tracking-wider uppercase mb-6 border border-orange-500/20">
                <PlayCircle className="w-4 h-4" />
                <span>Expert Insights</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Mastering the Nuances of English
              </h2>
              <p className="text-lg text-stone-400 font-light leading-relaxed">
                Watch as our expert teachers break down common mistakes and turn them into moments of brilliant clarity.
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full max-w-[500px] mx-auto"
          >
            {/* Glow effect behind video */}
            <div className="absolute -inset-10 bg-teal-500/20 blur-3xl rounded-full -z-10"></div>
            
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-stone-800 bg-stone-900 aspect-[9/16] group">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                controls
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              >
                <source src="/xinglish-compressed.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* Subtle overlay gradient to ensure controls are visible if hovered */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-stone-900 mb-6">Simple, Transparent Pricing</h2>
            <p className="text-lg text-stone-600 font-light">Choose the package that best fits your child's learning goals.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {/* Single Lesson */}
            <div className="bg-[#FDFCF8] rounded-[2rem] p-8 border border-stone-200">
              <h3 className="text-xl font-semibold text-stone-900 mb-2">Single Lesson</h3>
              <p className="text-stone-500 text-sm mb-6">Pay as you go</p>
              <div className="mb-8">
                <span className="text-4xl font-bold text-stone-900">$20</span>
                <span className="text-stone-500"> / class</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-stone-700">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  25 minutes per class
                </li>
                <li className="flex items-center gap-3 text-stone-700">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  Flexible booking
                </li>
              </ul>
              <button className="w-full py-4 rounded-full border border-stone-300 font-semibold text-stone-700 hover:bg-stone-50 transition-colors">
                Book Single Class
              </button>
            </div>

            {/* Standard Monthly - Highlighted */}
            <div className="bg-teal-900 rounded-[2rem] p-8 border border-teal-800 shadow-2xl relative transform lg:-translate-y-4">
              <div className="absolute -top-4 inset-x-0 flex justify-center">
                <span className="bg-orange-500 text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-sm">
                  Best Value
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Standard Monthly</h3>
              <p className="text-teal-200 text-sm mb-6">Intensive progress</p>
              <div className="mb-8">
                <span className="text-4xl font-bold text-white">$360</span>
                <span className="text-teal-200"> / month</span>
              </div>
              <div className="bg-teal-800/50 rounded-xl p-4 mb-8 border border-teal-700/50">
                <p className="text-orange-300 font-medium text-sm flex items-center gap-2">
                  <Star className="w-4 h-4 fill-current" /> Pay for 18 classes, get 2 FREE
                </p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-teal-50">
                  <CheckCircle2 className="w-5 h-5 text-orange-400" />
                  5 classes per week
                </li>
                <li className="flex items-center gap-3 text-teal-50">
                  <CheckCircle2 className="w-5 h-5 text-orange-400" />
                  20 classes per month
                </li>
                <li className="flex items-center gap-3 text-teal-50">
                  <CheckCircle2 className="w-5 h-5 text-orange-400" />
                  1 Free Trial Lesson Included
                </li>
              </ul>
              <button className="w-full py-4 rounded-full bg-orange-500 hover:bg-orange-600 font-semibold text-white transition-colors shadow-lg shadow-orange-500/20">
                Start Monthly Plan
              </button>
            </div>

            {/* Flexible Weekly */}
            <div className="bg-[#FDFCF8] rounded-[2rem] p-8 border border-stone-200">
              <h3 className="text-xl font-semibold text-stone-900 mb-2">Flexible Weekly</h3>
              <p className="text-stone-500 text-sm mb-6">Consistent learning</p>
              <div className="mb-8">
                <span className="text-4xl font-bold text-stone-900">$240</span>
                <span className="text-stone-500"> / month</span>
              </div>
              <div className="bg-stone-100 rounded-xl p-4 mb-8">
                <p className="text-stone-700 font-medium text-sm">
                  Minimum 3 classes per week
                </p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-stone-700">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  Example: 12 classes/month
                </li>
                <li className="flex items-center gap-3 text-stone-700">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  Priority scheduling
                </li>
              </ul>
              <button className="w-full py-4 rounded-full border border-stone-300 font-semibold text-stone-700 hover:bg-stone-50 transition-colors">
                Choose Weekly
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Free Trial Form Section */}
      <section id="free-trial" className="py-24 bg-[#FDFCF8] relative overflow-hidden">
        {/* Soft background gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-teal-100/50 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-orange-100/50 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-stone-100 flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-16 flex flex-col justify-center bg-teal-800 relative overflow-hidden">
              {/* Decorative pattern inside the teal box */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-teal-700 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-900/50 text-teal-100 font-medium text-xs tracking-wider uppercase mb-6 w-fit border border-teal-700/50">
                  Complimentary
                </div>
                <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Experience Xīnglish with a Free Trial Lesson
                </h2>
                <p className="text-teal-100 text-lg mb-8 font-light leading-relaxed">
                  We invite your child to join a complimentary 25-minute English class, led by one of our expert teachers. Discover how confidence and fluency build with every lesson.
                </p>
                <div className="flex items-center gap-4 text-teal-50">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-teal-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="Student" />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm font-medium">Join 10,000+ happy students</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 bg-white p-12 lg:p-16 relative">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-white flex flex-col items-center justify-center p-12 text-center z-10"
                >
                  <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-teal-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-2">Form Submitted!</h3>
                  <p className="text-stone-600">Thank you for your interest. Our team will contact you shortly to schedule your free trial lesson.</p>
                </motion.div>
              ) : null}
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Child's Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" placeholder="Enter name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Age</label>
                    <input required type="number" min="4" max="18" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" placeholder="e.g. 8" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">School Level</label>
                  <select required className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white">
                    <option value="">Select level...</option>
                    <option value="kg">Kindergarten</option>
                    <option value="primary">Primary School</option>
                    <option value="middle">Middle School</option>
                    <option value="high">High School</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Parent's Contact (Email or WeChat)</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" placeholder="Email or WeChat ID" />
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold text-white text-lg transition-colors shadow-lg shadow-orange-500/20 mt-4">
                  Reserve Your Free Trial
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="stories" className="py-24 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-6">Success Stories</h2>
            <p className="text-lg text-stone-600 font-light">See how Xīnglish is transforming students' confidence and abilities.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white p-8 rounded-[2rem] border border-stone-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Parent" className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-stone-900">Mrs. Wang</h4>
                  <p className="text-sm text-stone-500">Parent of Leo (Primary)</p>
                </div>
              </div>
              <div className="mb-6">
                <div className="flex gap-1 mb-3">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-orange-400 fill-current" />)}
                </div>
                <p className="text-stone-700 italic leading-relaxed">
                  "Leo started as a complete beginner, barely able to say hello. Now, after just 3 months with Xīnglish, he confidently speaks at an intermediate level and loves chatting with his teacher!"
                </p>
              </div>
              <div className="bg-teal-50 p-4 rounded-xl">
                <p className="text-sm text-teal-800 font-medium">
                  <span className="font-bold">Before:</span> Beginner (Shy) <ArrowRight className="inline w-4 h-4 mx-2" /> <span className="font-bold">After 3 Months:</span> Intermediate (Confident)
                </p>
              </div>
            </div>

            {/* Video Placeholder */}
            <div className="relative rounded-[2rem] overflow-hidden group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Video Testimonial" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-stone-900/40 flex items-center justify-center group-hover:bg-stone-900/50 transition-colors">
                <div className="w-20 h-20 bg-white/90 backdrop-blur rounded-full flex items-center justify-center">
                  <PlayCircle className="w-10 h-10 text-teal-800 ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-stone-900/90 to-transparent">
                <h4 className="text-white font-bold text-xl mb-1">Hear from our parents</h4>
                <p className="text-stone-300 text-sm">Watch video testimonials</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <Image 
                src="/xinglish-white.png" 
                alt="Xinglish Logo" 
                width={140} 
                height={40}
                className="h-10 w-auto mb-6 opacity-90"
              />
              <p className="text-sm leading-relaxed max-w-xs mb-8">
                Empowering the next generation of global citizens through structured, confidence-building English education.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-teal-700 hover:text-white transition-colors cursor-pointer">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-teal-700 hover:text-white transition-colors cursor-pointer text-xs font-bold">
                  We
                </div>
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-teal-700 hover:text-white transition-colors cursor-pointer text-xs font-bold">
                  Dy
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-stone-100 font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#programs" className="hover:text-white transition-colors">Programs</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#stories" className="hover:text-white transition-colors">Success Stories</a></li>
              </ul>
            </div>

            <div className="hidden lg:block">
              {/* Empty column for spacing */}
            </div>

            <div className="col-span-2 md:col-span-2 lg:col-span-1">
              <h4 className="text-stone-100 font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li>Email: hello@xinglish.com</li>
                <li>Phone: 400-123-4567</li>
                <li>WeChat: XinglishEdu</li>
                <li>Hours: 9:00 - 21:00 (BJT)</li>
                <li className="pt-2 text-stone-500">
                  123 Learning Way<br />
                  Vancouver, BC V6B 1A1<br />
                  Canada
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; 2026 Xīnglish. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
