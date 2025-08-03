"use client";

import { useState, useEffect } from 'react';
import { FaRocket, FaSatelliteDish } from 'react-icons/fa';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-space">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-cyber opacity-20 animate-gradient bg-[length:400%_400%]"></div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Main content */}
      <div className={`relative z-10 text-center max-w-6xl px-4 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Floating satellite icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <FaSatelliteDish className="w-16 h-16 text-cyber-cyan animate-float drop-shadow-[0_0_20px_rgba(0,255,255,0.8)]" />
            <div className="absolute inset-0 w-16 h-16 border-2 border-cyber-purple rounded-full animate-pulse"></div>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-8 leading-tight">
          <span className="bg-gradient-to-r from-cyber-cyan via-primary-400 to-cyber-purple bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
            Satellite Broadcast
          </span>
          <br />
          <span className="text-white">
            & Channel Services for the 
          </span>
          <br />
          <span className="bg-gradient-to-r from-secondary-400 via-cyber-pink to-accent-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
            MENA Region
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl mb-10 text-gray-300 max-w-4xl mx-auto leading-relaxed">
          Launch your TV channel in days — Beamline delivers 
          <span className="text-cyber-cyan font-semibold"> cutting-edge </span>
          satellite solutions for broadcasters across the Middle East and North Africa.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <button className="group relative w-full sm:w-auto bg-gradient-to-r from-cyber-cyan to-primary-500 hover:from-primary-500 hover:to-cyber-cyan text-black font-bold px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/50 overflow-hidden">
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <FaRocket className="w-5 h-5" />
              <span>Launch Now</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          <button className="group w-full sm:w-auto border-2 border-purple-500 text-white hover:bg-purple-500/20 font-semibold px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
            <span className="flex items-center justify-center space-x-2">
              <span>Book a Call</span>
            </span>
          </button>
        </div>

        {/* Tech stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="text-center p-4 bg-gray-900/50 rounded-lg backdrop-blur-sm border border-cyan-500/20">
            <div className="text-2xl font-bold text-cyan-400 mb-1">5 Days</div>
            <div className="text-sm text-gray-400">Average Launch</div>
          </div>
          <div className="text-center p-4 bg-gray-900/50 rounded-lg backdrop-blur-sm border border-purple-500/20">
            <div className="text-2xl font-bold text-purple-400 mb-1">24/7</div>
            <div className="text-sm text-gray-400">Support</div>
          </div>
          <div className="text-center p-4 bg-gray-900/50 rounded-lg backdrop-blur-sm border border-pink-500/20">
            <div className="text-2xl font-bold text-pink-400 mb-1">100+</div>
            <div className="text-sm text-gray-400">Channels</div>
          </div>
        </div>
      </div>

      {/* Floating particles - only render on client */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full animate-pulse ${
                i % 3 === 0 ? 'w-2 h-2 bg-cyan-400' : 
                i % 3 === 1 ? 'w-1 h-1 bg-purple-400' : 
                'w-1.5 h-1.5 bg-pink-400'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                filter: 'drop-shadow(0 0 10px currentColor)'
              }}
            />
          ))}
        </div>
      )}

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
