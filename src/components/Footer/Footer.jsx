import React from "react";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { 
  Accordion, 
  AccordionSummary, 
  AccordionDetails, 
  Typography 
} from "@mui/material";

export default function Footer() {
  const [expanded, setExpanded] = React.useState('panel1');

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const renderIcon = (panel) => (
    <div className="bg-[#0F0F0F] border border-[#262626] rounded-full p-1 flex items-center justify-center w-8 h-8">
      {expanded === panel ? (
        <RemoveIcon sx={{ color: 'white', fontSize: 18 }} />
      ) : (
        <AddIcon sx={{ color: 'white', fontSize: 18 }} />
      )}
    </div>
  );

  const accordionStyle = {
    backgroundColor: '#1A1A1A',
    color: 'white',
    borderRadius: '16px !important',
    border: '1px solid #262626',
    '&:before': { display: 'none' },
    marginBottom: '12px',
    boxShadow: 'none',
  };

  return (
    <div className="bg-[#0F0F0F] text-white p-4 md:p-10 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="flex justify-between items-center mb-10 bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 md:p-10">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter">Frequently Asked Questions</h2>
          <div className="flex items-center gap-2 bg-[#0F0F0F] border border-[#262626] px-5 py-3 rounded-lg cursor-pointer hover:bg-[#262626] transition-colors">
            <ArrowOutwardIcon sx={{ color: '#CE7D63', fontSize: 24 }} />
            <span className="text-sm font-bold uppercase tracking-wider text-gray-300">View All</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          <div className="flex-[1.5]">
            
            <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel1')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">How long does it take to complete a web development project?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4 leading-relaxed">
                  The timeline varies depending on the project's complexity and requirements. Our team strives to deliver projects on time while maintaining the highest quality standards.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel2')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">Can you handle large-scale mobile app development projects?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4">
                  Yes, we specialize in high-load systems and scalable mobile architectures using React Native and Flutter.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel3')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">Can you integrate third-party APIs into our mobile app?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4">
                  We have extensive experience integrating payment systems, social networks, and custom enterprise APIs.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel4'} onChange={handleChange('panel4')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel4')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">How do you ensure cross-platform compatibility for mobile apps?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4">
                  We use automated testing and cloud-based device farms to ensure perfect performance on all screen sizes.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel5'} onChange={handleChange('panel5')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel5')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">What is your approach to user experience (UX) design?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4">
                  Our approach is data-driven, focusing on user behavior analysis to create intuitive and frictionless interfaces.
                </Typography>
              </AccordionDetails>
            </Accordion>

          </div>

          <div className="flex-1 bg-[#1A1A1A] border border-[#262626] rounded-[24px] p-8 md:p-10 h-fit">
            <h3 className="text-xl font-bold uppercase mb-8 tracking-wide">Ask your question</h3>
            
            <form className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-gray-500 tracking-widest">Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name"
                  className="bg-[#0F0F0F] border border-[#262626] rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#CE7D63] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-gray-500 tracking-widest">Email</label>
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="bg-[#0F0F0F] border border-[#262626] rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#CE7D63] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-gray-500 tracking-widest">Your Question</label>
                <textarea 
                  rows="4"
                  placeholder="Enter Your Question Here ...."
                  className="bg-[#0F0F0F] border border-[#262626] rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#CE7D63] transition-colors resize-none"
                />
              </div>

              <button className="bg-[#CE7D63] hover:bg-[#e28b6f] transition-all text-black font-extrabold uppercase py-5 rounded-2xl w-full text-base mt-4 shadow-lg shadow-[#CE7D63]/10">
                Send Your Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}