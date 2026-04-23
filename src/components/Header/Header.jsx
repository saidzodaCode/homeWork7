import React, { useState } from "react";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import EastIcon from '@mui/icons-material/East';
import BrushIcon from '@mui/icons-material/Brush';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import CodeIcon from '@mui/icons-material/Code';
import GridViewIcon from '@mui/icons-material/GridView';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Drawer, IconButton } from "@mui/material";

import img1 from "../img/img1.png"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = (open) => () => {
    setIsMenuOpen(open);
  };

  return (
    <>
      <div className="bg-[#0F0F0F] text-white p-4 md:p-6 font-sans overflow-x-hidden">
        
        <nav className="bg-[#1A1A1A] flex justify-between items-center mt-2 md:mt-5 p-4 md:p-5 w-full max-w-[1400px] mx-auto mb-10 md:mb-20 rounded-[12px] border border-[#262626] relative z-50">
          <div>
            <h1 className="font-bold text-[22px] md:text-[24px] tracking-tighter">NexGen</h1>
          </div>

          <div className="hidden xl:flex items-center gap-2">
            <button className="bg-black hover:bg-[#262626] transition-colors p-2 w-[100px] rounded-[8px]">Home</button>
            <button className="bg-black hover:bg-[#262626] transition-colors p-2 w-[100px] rounded-[8px]">Services</button>
            <button className="bg-black hover:bg-[#262626] transition-colors p-2 w-[100px] rounded-[8px]">Projects</button>
            <button className="bg-black hover:bg-[#262626] transition-colors p-2 w-[100px] rounded-[8px]">About</button>
            <button className="bg-black hover:bg-[#262626] transition-colors p-2 w-[100px] rounded-[8px]">Careers</button>
            <button className="bg-black hover:bg-[#262626] transition-colors p-2 w-[100px] rounded-[8px]">Blogs</button>
            <button className="bg-[#CE7D63] p-2 w-[110px] text-black font-bold rounded-[8px] ml-2 hover:bg-[#e28b6f] transition-colors">
              Contact Us
            </button>
          </div>

          <div className="xl:hidden">
            <IconButton onClick={toggleMenu(true)} sx={{ color: 'white', bgcolor: 'black', border: '1px solid #262626', borderRadius: '8px', '&:hover': { bgcolor: '#262626' } }}>
              <MenuIcon />
            </IconButton>
          </div>

          <Drawer
            anchor="left"
            open={isMenuOpen}
            onClose={toggleMenu(false)}
            PaperProps={{
              sx: {
                width: '85%',
                maxWidth: '320px',
                bgcolor: '#0F0F0F',
                color: 'white',
                p: 3,
                borderRight: '1px solid #262626'
              }
            }}
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-bold text-2xl uppercase tracking-tighter text-[#CE7D63]">NexGen</span>
              <IconButton onClick={toggleMenu(false)} sx={{ color: 'white', border: '1px solid #262626' }}>
                <CloseIcon />
              </IconButton>
            </div>
            
            <div className="flex flex-col gap-4">
              <button onClick={toggleMenu(false)} className="text-left text-xl font-bold uppercase py-4 border-b border-[#1A1A1A] hover:text-[#CE7D63]">Home</button>
              <button onClick={toggleMenu(false)} className="text-left text-xl font-bold uppercase py-4 border-b border-[#1A1A1A] hover:text-[#CE7D63]">Services</button>
              <button onClick={toggleMenu(false)} className="text-left text-xl font-bold uppercase py-4 border-b border-[#1A1A1A] hover:text-[#CE7D63]">Projects</button>
              <button onClick={toggleMenu(false)} className="text-left text-xl font-bold uppercase py-4 border-b border-[#1A1A1A] hover:text-[#CE7D63]">About</button>
              <button onClick={toggleMenu(false)} className="text-left text-xl font-bold uppercase py-4 border-b border-[#1A1A1A] hover:text-[#CE7D63]">Careers</button>
              <button onClick={toggleMenu(false)} className="text-left text-xl font-bold uppercase py-4 border-b border-[#1A1A1A] hover:text-[#CE7D63]">Blogs</button>
              
              <button className="bg-[#CE7D63] w-full py-5 text-black font-black rounded-[12px] text-lg uppercase mt-8 shadow-lg shadow-[#CE7D63]/20">
                Contact Us
              </button>
            </div>
          </Drawer>
        </nav>

        <div className="flex flex-col lg:flex-row gap-4 max-w-[1400px] mx-auto">
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 md:p-10 flex-1 flex flex-col justify-center relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight uppercase tracking-tight">
                  Digital Solutions <br /> That Drive Success
                </h1>
                <div className="flex items-center self-start md:self-center justify-center border border-[#CE7D63] rounded-full p-1.5 min-w-[40px] h-[54px] pr-4">
                  <div className="bg-[#CE7D63] rounded-full p-2 flex items-center justify-center">
                    <EastIcon className="text-black" sx={{ fontSize: 20 }} />
                  </div>
                  <span className="text-[#CE7D63] text-xs font-bold ml-3 uppercase whitespace-nowrap">Start a Project</span>
                </div>
              </div>
              <p className="text-gray-400 max-w-xl text-base md:text-lg leading-relaxed">
                At NexGen, we believe in the transformative power of digital solutions. 
                Our team of experts is dedicated to helping businesses like yours thrive 
                in the fast-paced digital landscape.
              </p>
            </div>
            
            <div className="mt-12 md:mt-20 bg-[#0F0F0F] rounded-full py-3 px-6 border border-[#262626] flex items-center gap-4 overflow-x-auto no-scrollbar whitespace-nowrap">
              <span className="text-gray-500 uppercase text-[10px] md:text-xs">Marketing</span>
              <div className="w-1.5 h-1.5 bg-[#CE7D63] rounded-full shrink-0"></div>
              <span className="text-gray-300 uppercase text-[10px] md:text-xs font-semibold">Website Design</span>
              <div className="w-1.5 h-1.5 bg-[#CE7D63] rounded-full shrink-0"></div>
              <span className="text-gray-500 uppercase text-[10px] md:text-xs">Branding</span>
              <div className="w-1.5 h-1.5 bg-[#CE7D63] rounded-full shrink-0"></div>
              <span className="text-gray-500 uppercase text-[10px] md:text-xs">Development</span>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-4 w-full lg:w-[400px]">
            <div className="relative group cursor-pointer">
              <img src={img1} alt="Project" className="rounded-xl w-full h-[250px] md:h-[300px] object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-4 right-4 bg-[#CE7D63] text-black p-3 rounded-full">
                <ArrowOutwardIcon />
              </div>
            </div>
            <div className="mt-6 p-2">
              <h3 className="text-xl font-bold uppercase">Estatein Real Estate</h3>
              <p className="text-gray-500 mt-1">Web Development.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-4 max-w-[1400px] mx-auto">
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-4 text-center">
            <p className="text-gray-400 text-[10px] uppercase mb-1">Clients</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#F3D1C1]">200+</h2>
          </div>
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-4 text-center">
            <p className="text-gray-400 text-[10px] uppercase mb-1">Projects</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#F3D1C1]">280+</h2>
          </div>
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-4 text-center">
            <p className="text-gray-400 text-[10px] uppercase mb-1">Happy Clients</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#F3D1C1]">100%</h2>
          </div>
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-4 text-center">
            <p className="text-gray-400 text-[10px] uppercase mb-1">Followers</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#F3D1C1]">420K</h2>
          </div>
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-4 text-center">
            <p className="text-gray-400 text-[10px] uppercase mb-1">Experience</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#F3D1C1]">10+</h2>
          </div>
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-4 flex items-center justify-center gap-3 cursor-pointer hover:bg-[#262626] transition-colors col-span-2 md:col-span-1">
            <ArrowOutwardIcon sx={{ fontSize: 18, color: '#CE7D63' }} />
            <span className="text-sm font-bold uppercase text-[#CE7D63]">Know More</span>
          </div>
        </div>
      </div>

      <div className="bg-[#0F0F0F] text-white p-4 md:p-6 font-sans">
        <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 md:p-10 mb-6 max-w-[1400px] mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-tight leading-tight">
            Reasons to Choose NexGen for Your Digital Journey
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-[1400px] mx-auto">
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col hover:border-[#CE7D63] transition-colors group">
            <h3 className="text-lg font-bold uppercase mb-4 leading-tight">Expertise in Cutting-Edge Technologies</h3>
            <p className="text-gray-400 text-sm mb-8 flex-grow">NexGen ensures your projects are powered by state-of-the-art technologies.</p>
            <div className="bg-[#0F0F0F] w-12 h-12 flex items-center justify-center rounded-full border border-[#262626] group-hover:bg-[#CE7D63] transition-colors">
              <ArrowOutwardIcon sx={{ fontSize: 20, color: '#CE7D63' }} className="group-hover:text-black" />
            </div>
          </div>
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col hover:border-[#CE7D63] transition-colors group">
            <h3 className="text-lg font-bold uppercase mb-4 leading-tight">Proven Track Record of Success</h3>
            <p className="text-gray-400 text-sm mb-8 flex-grow">NexGen demonstrates a consistent ability to meet and exceed client expectations.</p>
            <div className="bg-[#0F0F0F] w-12 h-12 flex items-center justify-center rounded-full border border-[#262626] group-hover:bg-[#CE7D63] transition-colors">
              <ArrowOutwardIcon sx={{ fontSize: 20, color: '#CE7D63' }} className="group-hover:text-black" />
            </div>
          </div>
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col hover:border-[#CE7D63] transition-colors group">
            <h3 className="text-lg font-bold uppercase mb-4 leading-tight">Client-Centric Approach</h3>
            <p className="text-gray-400 text-sm mb-8 flex-grow">We prioritize understanding our clients' unique requirements and goals.</p>
            <div className="bg-[#0F0F0F] w-12 h-12 flex items-center justify-center rounded-full border border-[#262626] group-hover:bg-[#CE7D63] transition-colors">
              <ArrowOutwardIcon sx={{ fontSize: 20, color: '#CE7D63' }} className="group-hover:text-black" />
            </div>
          </div>
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col hover:border-[#CE7D63] transition-colors group">
            <h3 className="text-lg font-bold uppercase mb-4 leading-tight">Dedicated Team of Professionals</h3>
            <p className="text-gray-400 text-sm mb-8 flex-grow">Our experts bring a wealth of expertise to every single project.</p>
            <div className="bg-[#0F0F0F] w-12 h-12 flex items-center justify-center rounded-full border border-[#262626] group-hover:bg-[#CE7D63] transition-colors">
              <ArrowOutwardIcon sx={{ fontSize: 20, color: '#CE7D63' }} className="group-hover:text-black" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0F0F0F] text-white p-4 md:p-6 font-sans pb-20">
        <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 md:p-10 mb-6 max-w-[1400px] mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-tight">Our Services</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-[1400px] mx-auto">
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 md:p-10 flex flex-col group hover:border-[#CE7D63] transition-colors">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-[#262626] p-3 rounded-lg border border-[#333]"><BrushIcon sx={{ color: '#CE7D63' }} /></div>
                <h3 className="text-xl md:text-2xl font-bold uppercase">Web Design</h3>
              </div>
              <div className="border border-[#262626] rounded-full p-2 group-hover:bg-[#CE7D63] group-hover:text-black transition-all">
                <ArrowOutwardIcon sx={{ fontSize: 18 }} />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-12">Visually stunning and user-friendly websites that leave a lasting impression.</p>
            <div className="mt-auto text-right font-bold text-[#CE7D63]">Starts From $1,500</div>
          </div>
          
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 md:p-10 flex flex-col group hover:border-[#CE7D63] transition-colors">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-[#262626] p-3 rounded-lg border border-[#333]"><SmartphoneIcon sx={{ color: '#CE7D63' }} /></div>
                <h3 className="text-xl md:text-2xl font-bold uppercase">Mobile Apps</h3>
              </div>
              <div className="border border-[#262626] rounded-full p-2 group-hover:bg-[#CE7D63] group-hover:text-black transition-all">
                <ArrowOutwardIcon sx={{ fontSize: 18 }} />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-12">Powerful mobile applications that engage your customers on-the-go.</p>
            <div className="mt-auto text-right font-bold text-[#CE7D63]">Starts From $2,500</div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 md:p-10 flex flex-col group hover:border-[#CE7D63] transition-colors">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-[#262626] p-3 rounded-lg border border-[#333]"><CodeIcon sx={{ color: '#CE7D63' }} /></div>
                <h3 className="text-xl md:text-2xl font-bold uppercase">Web Development</h3>
              </div>
              <div className="border border-[#262626] rounded-full p-2 group-hover:bg-[#CE7D63] group-hover:text-black transition-all">
                <ArrowOutwardIcon sx={{ fontSize: 18 }} />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-12">Turning your website into a powerful digital asset with modern tech stack.</p>
            <div className="mt-auto text-right font-bold text-[#CE7D63]">Starts From $1,800</div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 md:p-10 flex flex-col group hover:border-[#CE7D63] transition-colors">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-[#262626] p-3 rounded-lg border border-[#333]"><GridViewIcon sx={{ color: '#CE7D63' }} /></div>
                <h3 className="text-xl md:text-2xl font-bold uppercase">Digital Marketing</h3>
              </div>
              <div className="border border-[#262626] rounded-full p-2 group-hover:bg-[#CE7D63] group-hover:text-black transition-all">
                <ArrowOutwardIcon sx={{ fontSize: 18 }} />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-12">Enhancing your brand's visibility with data-driven marketing strategies.</p>
            <div className="mt-auto text-right font-bold text-[#CE7D63]">Starts From $1,200</div>
          </div>
        </div>
      </div>
    </>
  );
}