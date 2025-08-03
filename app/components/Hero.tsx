"use client";

import { useState, useEffect } from 'react';
import { FaRocket, FaSatelliteDish } from 'react-icons/fa';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #1e293b 0%, #0f172a 50%, #020617 100%)'
      }}
    >
      {/* Animated background gradient */}
      <div 
        className="absolute inset-0 opacity-20 animate-pulse"
        style={{
          background: 'linear-gradient(-45deg, #00ffff, #8b5cf6, #ec4899, #f97316)',
          backgroundSize: '400% 400%',
          animation: 'gradient 15s ease infinite'
        }}
      ></div>
      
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
            <FaSatelliteDish 
              className="w-16 h-16 animate-bounce" 
              style={{ 
                color: '#00ffff',
                filter: 'drop-shadow(0 0 20px rgba(0,255,255,0.8))'
              }} 
            />
            <div 
              className="absolute inset-0 w-16 h-16 rounded-full animate-pulse"
              style={{ border: '2px solid #8b5cf6' }}
            ></div>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
          <span 
            className="block mb-2"
            style={{
              background: 'linear-gradient(to right, #00ffff, #3b82f6, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Satellite Broadcast
          </span>
          <span className="text-white block mb-2">
            & Channel Services for the 
          </span>
          <span 
            className="block"
            style={{
              background: 'linear-gradient(to right, #3b82f6, #8b5cf6, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            MENA Region
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl mb-10 text-gray-300 max-w-4xl mx-auto leading-relaxed">
          Launch your TV channel in days — Beamline delivers 
          <span className="font-semibold" style={{ color: '#00ffff' }}> cutting-edge </span>
          satellite solutions for broadcasters across the Middle East and North Africa.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <button 
            className="group relative w-full sm:w-auto text-black font-bold px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg overflow-hidden"
            style={{
              background: 'linear-gradient(to right, #00ffff, #3b82f6)',
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.5)'
            }}
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <FaRocket className="w-5 h-5" />
              <span>Launch Now</span>
            </span>
          </button>
          
          <button 
            className="group w-full sm:w-auto text-white font-semibold px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
            style={{
              border: '2px solid #8b5cf6',
              backgroundColor: 'rgba(139, 92, 246, 0.1)'
            }}
          >
            <span className="flex items-center justify-center space-x-2">
              <span>Book a Call</span>
            </span>
          </button>
        </div>

        {/* Tech stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div 
            className="text-center p-4 rounded-lg backdrop-blur-sm"
            style={{
              backgroundColor: 'rgba(17, 24, 39, 0.5)',
              border: '1px solid rgba(0, 255, 255, 0.2)'
            }}
          >
            <div className="text-2xl font-bold mb-1" style={{ color: '#00ffff' }}>5 Days</div>
            <div className="text-sm text-gray-400">Average Launch</div>
          </div>
          <div 
            className="text-center p-4 rounded-lg backdrop-blur-sm"
            style={{
              backgroundColor: 'rgba(17, 24, 39, 0.5)',
              border: '1px solid rgba(139, 92, 246, 0.2)'
            }}
          >
            <div className="text-2xl font-bold mb-1" style={{ color: '#8b5cf6' }}>24/7</div>
            <div className="text-sm text-gray-400">Support</div>
          </div>
          <div 
            className="text-center p-4 rounded-lg backdrop-blur-sm"
            style={{
              backgroundColor: 'rgba(17, 24, 39, 0.5)',
              border: '1px solid rgba(236, 72, 153, 0.2)'
            }}
          >
            <div className="text-2xl font-bold mb-1" style={{ color: '#ec4899' }}>100+</div>
            <div className="text-sm text-gray-400">Channels</div>
          </div>
        </div>
      </div>

      {/* Floating particles - consistent positioning */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          {[...Array(20)].map((_, i) => {
            // Use index to create consistent positioning
            const positions = [
              { left: '10%', top: '20%' }, { left: '85%', top: '15%' }, { left: '75%', top: '80%' },
              { left: '25%', top: '75%' }, { left: '90%', top: '45%' }, { left: '15%', top: '60%' },
              { left: '60%', top: '25%' }, { left: '40%', top: '85%' }, { left: '80%', top: '60%' },
              { left: '30%', top: '40%' }, { left: '70%', top: '70%' }, { left: '50%', top: '90%' },
              { left: '20%', top: '30%' }, { left: '95%', top: '75%' }, { left: '5%', top: '85%' },
              { left: '65%', top: '10%' }, { left: '35%', top: '65%' }, { left: '45%', top: '35%' },
              { left: '85%', top: '85%' }, { left: '15%', top: '15%' }
            ];
            
            return (
              <div
                key={i}
                className={`absolute rounded-full animate-pulse ${
                  i % 3 === 0 ? 'w-2 h-2 bg-cyan-400' : 
                  i % 3 === 1 ? 'w-1 h-1 bg-purple-400' : 
                  'w-1.5 h-1.5 bg-pink-400'
                }`}
                style={{
                  left: positions[i]?.left || '50%',
                  top: positions[i]?.top || '50%',
                  animationDelay: `${(i * 0.3) % 3}s`,
                  animationDuration: `${2 + (i % 3)}s`,
                  filter: 'drop-shadow(0 0 10px currentColor)'
                }}
              />
            );
          })}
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
