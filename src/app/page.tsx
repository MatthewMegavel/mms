"use client";

import Link from "next/link";
import { Music, Play, ShieldCheck, Download, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Abstract Background Design */}
        <div className="absolute inset-0 bg-background z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-semibold tracking-wider mb-6"
          >
            PREMIUM YAMAHA EXPANSION PACKS
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-8"
          >
            Professional Sounds for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">
              Indian Worship Musicians
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10"
          >
            Elevate your keyboard playing with studio-quality Indian styles, tones, and comprehensive online courses designed specifically for worship.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/store"
              className="px-8 py-4 w-full sm:w-auto text-lg font-bold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              Explore Packs
            </Link>
            <Link
              href="/courses"
              className="px-8 py-4 w-full sm:w-auto text-lg font-bold rounded-lg bg-transparent text-white border-2 border-primary hover:bg-primary/10 transition-all"
            >
              Join Course
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Music className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Studio Quality Sounds</h3>
              <p className="text-gray-400">Authentic Indian instruments and rhythms professionally mixed for live worship.</p>
            </div>
            <div className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Download className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Delivery</h3>
              <p className="text-gray-400">Secure checkout via Razorpay and immediate access to your digital downloads.</p>
            </div>
            <div className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">100% Compatible</h3>
              <p className="text-gray-400">Optimized for PSR-SX series, Genos, and other modern Yamaha arranger workstations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products (Preview) */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Collections</h2>
            <p className="text-xl text-gray-400">Most loved styles by worship leaders across India.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mock Product Card 1 */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all group">
              <div className="h-48 bg-gray-900 relative flex items-center justify-center overflow-hidden">
                <Music className="w-16 h-16 text-primary opacity-20 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-primary tracking-wider uppercase">Expansion Pack</span>
                    <h3 className="text-xl font-bold text-white mt-1">Worship Essentials Vol. 1</h3>
                  </div>
                  <span className="text-lg font-bold text-white">₹1,499</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">Contains 20 high-quality Indian styles specifically made for fast beats and slow worship.</p>
                <div className="flex items-center gap-3">
                  <button className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors">
                    Buy Now
                  </button>
                  <button className="p-2.5 bg-background border border-border rounded-lg text-white hover:text-primary transition-colors">
                    <Play className="w-5 h-5 fill-current" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Mock Product Card 2 */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all group">
              <div className="h-48 bg-gray-900 relative flex items-center justify-center overflow-hidden">
                <Music className="w-16 h-16 text-primary opacity-20 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-primary tracking-wider uppercase">Tones</span>
                    <h3 className="text-xl font-bold text-white mt-1">Premium Church Organs</h3>
                  </div>
                  <span className="text-lg font-bold text-white">₹999</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">Rich, expansive organ sounds modeled perfectly for hymns and traditional worship settings.</p>
                <div className="flex items-center gap-3">
                  <button className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors">
                    Buy Now
                  </button>
                  <button className="p-2.5 bg-background border border-border rounded-lg text-white hover:text-primary transition-colors">
                    <Play className="w-5 h-5 fill-current" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mock Product Card 3 */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all group md:col-span-2 lg:col-span-1">
              <div className="h-48 bg-gray-900 relative flex items-center justify-center overflow-hidden">
                <Music className="w-16 h-16 text-primary opacity-20 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-primary tracking-wider uppercase">Course</span>
                    <h3 className="text-xl font-bold text-white mt-1">Mastering PSR-SX Series</h3>
                  </div>
                  <span className="text-lg font-bold text-white">₹2,999</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">Comprehensive video course teaching you how to create your own styles and mix sounds effectively.</p>
                <div className="flex items-center gap-3">
                  <button className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/store" className="inline-flex items-center gap-2 text-primary font-bold hover:text-white transition-colors">
              View All Products
              <span className="text-xl">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Trusted by 1000+ Musicians</h2>
              <p className="text-lg text-gray-400 mb-8">
                Our tones and styles are used in hundreds of churches across India every Sunday. See what our community has to say.
              </p>
              <div className="flex gap-4">
                <div className="bg-background p-4 rounded-xl border border-border flex-1">
                  <h4 className="text-2xl font-bold text-white mb-1">4.9/5</h4>
                  <div className="flex text-primary mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-400">Average Rating</p>
                </div>
                <div className="bg-background p-4 rounded-xl border border-border flex-1">
                  <h4 className="text-2xl font-bold text-white mb-1">5K+</h4>
                  <p className="text-sm text-gray-400">Downloads</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-background p-6 rounded-2xl border border-border relative">
                <div className="absolute top-6 right-6 text-primary/20">
                  <Star className="w-12 h-12 fill-current" />
                </div>
                <div className="flex text-primary mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6">"The Worship Essentials pack transformed my Yamaha SX900. TheTabla and Dholak styles are incredibly authentic and fit perfectly with modern worship songs."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
                  <div>
                    <h5 className="text-white font-bold text-sm">Samuel John</h5>
                    <p className="text-gray-500 text-xs">Worship Leader, Chennai</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
