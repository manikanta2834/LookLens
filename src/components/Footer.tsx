import React from 'react';
import { Aperture, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-white/[0.08] py-8 px-4 sm:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono-tech text-[#929090]">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-[#131313] border border-[#24ffcd]/40 flex items-center justify-center text-[#24ffcd]">
            <Aperture className="w-3 h-3" />
          </div>
          <span className="font-bold text-[#e5e2e1] text-sm">
            Look<span className="text-[#24ffcd]">Lens</span>
          </span>
        </div>

        {/* Copyright matching Image 1 */}
        <div className="text-center">
          © 2026 LookLens AI. All rights reserved. Snapdragon NPU Powered.
        </div>

        {/* Legal Links matching Image 1 */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => alert('LookLens Privacy Guarantee: 100% of images and inference weights remain strictly on your local device. Zero data is ever transmitted to remote cloud servers.')}
            className="hover:text-[#24ffcd] transition-colors"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => alert('LookLens Terms: Open-source on-device AI project built for the iQOO Snapdragon Hackathon.')}
            className="hover:text-[#24ffcd] transition-colors"
          >
            Terms of Service
          </button>
          <a 
            href="mailto:support@looklens.ai" 
            className="hover:text-[#24ffcd] transition-colors"
          >
            Contact Support
          </a>
        </div>

      </div>
    </footer>
  );
};
