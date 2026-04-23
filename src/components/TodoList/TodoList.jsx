import React from "react";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import BrushIcon from '@mui/icons-material/Brush';
import { Avatar, AvatarGroup } from "@mui/material";

import img from "../img/img.png"

import img2 from "../img/img2.png"


export default function OurWorks() {
  return (
    <div className="bg-[#0F0F0F] text-white p-4 md:p-6 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="flex justify-between items-center mb-6 bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 md:p-10">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter">Our Works</h2>
          <div className="flex items-center gap-2 bg-[#0F0F0F] border border-[#262626] px-5 py-3 rounded-lg cursor-pointer hover:bg-[#262626] transition-colors">
            <ArrowOutwardIcon sx={{ color: '#CE7D63', fontSize: 24 }} />
            <span className="text-sm font-bold uppercase tracking-wider">All Works</span>
          </div>
        </div>

        <div className="bg-[#1A1A1A] border border-[#262626] rounded-[24px] p-6 md:p-10 mb-8 flex flex-col xl:flex-row gap-8">
          
          <div className="flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-[#262626] p-3 rounded-xl border border-[#333]">
                   <div className="w-8 h-8 bg-[#CE7D63] rounded-md opacity-80" style={{clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'}}></div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">Zenith Fitness App</h3>
              </div>
              <div className="flex items-center gap-1.5 text-gray-500 cursor-pointer hover:text-white transition-colors">
                <span className="text-xs font-bold uppercase">Details</span>
                <ArrowOutwardIcon sx={{ fontSize: 20 }} />
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              <div className="inline-flex w-fit bg-[#0F0F0F] border border-[#262626] px-5 py-2.5 rounded-full text-sm text-gray-400">
                Category • <span className="text-white ml-1 font-medium">Mobile App Development</span>
              </div>
              <div className="inline-flex w-fit bg-[#0F0F0F] border border-[#262626] px-5 py-2.5 rounded-full text-sm text-gray-400">
                Time Taken • <span className="text-white ml-1 font-medium">6 months</span>
              </div>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed">
              An all-in-one health and wellness app that offers personalized fitness plans, nutrition guidance, and virtual workout classes.
            </p>
          </div>

          <div className="flex-1 rounded-[20px] overflow-hidden border border-[#262626] min-h-[300px]">
            <img src={img} alt="Project" className="w-full h-full object-cover" />
          </div>

          <div className="xl:w-[350px] flex flex-col gap-4">
            
            <div className="bg-[#0F0F0F] p-6 rounded-2xl border border-[#262626]">
              <p className="text-[11px] uppercase text-gray-500 mb-4 tracking-[0.2em] font-semibold">Technologies Used</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">React Native</span>
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">Firebase</span>
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">Redux</span>
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">REST API</span>
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">MongoDB</span>
              </div>
            </div>

            <div className="bg-[#0F0F0F] p-6 rounded-2xl border border-[#262626]">
              <p className="text-[11px] uppercase text-gray-500 mb-4 tracking-[0.2em] font-semibold">Team Members</p>
              <AvatarGroup max={5} sx={{ '& .MuiAvatar-root': { width: 40, height: 40, fontSize: 15, border: '2px solid #0F0F0F' } }}>
                <Avatar src="" /><Avatar src="" /><Avatar src="" /><Avatar src="" /><Avatar src="" />
              </AvatarGroup>
            </div>

            <button className="bg-[#CE7D63] hover:bg-[#e28b6f] transition-colors text-black font-extrabold uppercase py-5 rounded-2xl w-full text-base">
              Book a Call
            </button>
          </div>
        </div>

        <div className="bg-[#1A1A1A] border border-[#262626] rounded-[24px] p-6 md:p-10 flex flex-col xl:flex-row gap-8">
          
          <div className="flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-[#262626] p-3 rounded-xl border border-[#333]">
                   <div className="w-8 h-8 bg-[#CE7D63] rounded-full flex items-center justify-center text-black">
                      <BrushIcon sx={{ fontSize: 20 }} />
                   </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">A-Aura Ecommerce</h3>
              </div>
              <div className="flex items-center gap-1.5 text-gray-500 cursor-pointer hover:text-white transition-colors">
                <span className="text-xs font-bold uppercase">Details</span>
                <ArrowOutwardIcon sx={{ fontSize: 20 }} />
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              <div className="inline-flex w-fit bg-[#0F0F0F] border border-[#262626] px-5 py-2.5 rounded-full text-sm text-gray-400">
                Category • <span className="text-white ml-1 font-medium">Web Design & Development</span>
              </div>
              <div className="inline-flex w-fit bg-[#0F0F0F] border border-[#262626] px-5 py-2.5 rounded-full text-sm text-gray-400">
                Time Taken • <span className="text-white ml-1 font-medium">3 months</span>
              </div>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed">
              A complete overhaul of a corporate website to enhance its brand identity and user experience.
            </p>
          </div>

          <div className="flex-1 rounded-[20px] overflow-hidden border border-[#262626] min-h-[300px]">
            <img src={img2} alt="Project" className="w-full h-full object-cover" />
          </div>

          <div className="xl:w-[350px] flex flex-col gap-4">
            
            <div className="bg-[#0F0F0F] p-6 rounded-2xl border border-[#262626]">
              <p className="text-[11px] uppercase text-gray-500 mb-4 tracking-[0.2em] font-semibold">Technologies Used</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">WordPress</span>
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">PHP</span>
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">HTML5</span>
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">CSS3</span>
                <span className="bg-[#1A1A1A] border border-[#262626] px-3 py-2 rounded-xl text-xs font-mono text-gray-300">JavaScript</span>
              </div>
            </div>

            <div className="bg-[#0F0F0F] p-6 rounded-2xl border border-[#262626]">
              <p className="text-[11px] uppercase text-gray-500 mb-4 tracking-[0.2em] font-semibold">Team Members</p>
              <AvatarGroup max={4} sx={{ '& .MuiAvatar-root': { width: 40, height: 40, fontSize: 15, border: '2px solid #0F0F0F' } }}>
                <Avatar src="" /><Avatar src="" /><Avatar src="" /><Avatar src="" />
              </AvatarGroup>
            </div>

            <button className="bg-[#CE7D63] hover:bg-[#e28b6f] transition-colors text-black font-extrabold uppercase py-5 rounded-2xl w-full text-base">
              Book a Call
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}