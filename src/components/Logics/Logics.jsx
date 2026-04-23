import React, { useState } from "react";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import EastIcon from '@mui/icons-material/East';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import InfoIcon from '@mui/icons-material/Info';
import { 
  Avatar, 
  IconButton, 
  Modal, 
  Box, 
  Typography, 
  Button,
  TextField 
} from "@mui/material";

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#1A1A1A',
  border: '1px solid #262626',
  borderRadius: '16px',
  boxShadow: 24,
  p: 4,
  color: 'white',
};

export default function Logics() {
  const [open, setOpen] = useState(false);
  const [modalType, setModalType] = useState(""); 
  const [activeData, setActiveData] = useState({ id: null, title: "", content: "" });

  const handleOpen = (type, data = { id: null, title: "", content: "" }) => {
    setModalType(type);
    setActiveData(data);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setActiveData({ id: null, title: "", content: "" });
  };

  const handleSave = () => {
    console.log("Сохранение в Swagger:", activeData);
    handleClose();
  };

  return (
    <div className="bg-[#0F0F0F] text-white p-4 md:p-6 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="flex justify-between items-center mb-6 bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 md:p-10">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter">Testimonials</h2>
          <div className="flex items-center gap-2 bg-[#0F0F0F] border border-[#262626] px-5 py-3 rounded-lg cursor-pointer hover:bg-[#262626] transition-colors">
            <ArrowOutwardIcon sx={{ color: '#CE7D63', fontSize: 24 }} />
            <span className="text-sm font-bold uppercase tracking-wider">All Testimonials</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col h-full">
            <div className="flex-grow">
              <h3 className="text-lg font-bold uppercase mb-4 leading-tight">NexGen turned our business around!</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months.
              </p>
            </div>
            <div className="flex items-center justify-between bg-[#0F0F0F] p-4 rounded-xl border border-[#262626] mb-4">
              <div className="flex items-center gap-3">
                <Avatar src="https://i.pravatar.cc/150?u=sarah" sx={{ width: 40, height: 40 }} />
                <div><p className="text-sm font-bold">Sarah Thompson</p><p className="text-[10px] text-gray-500">CEO of BlueBloom</p></div>
              </div>
              <div className="bg-[#1A1A1A] p-2 rounded-full border border-[#262626]"><EastIcon sx={{ fontSize: 16, color: 'gray' }} /></div>
            </div>
            <div className="flex gap-2 border-t border-[#262626] pt-4">
              <IconButton onClick={() => handleOpen('edit', { id: 1, title: "NexGen turned our business around!", content: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30%." })} size="small" sx={{ color: '#CE7D63', bgcolor: '#0F0F0F' }}><EditIcon fontSize="small" /></IconButton>
              <IconButton onClick={() => handleOpen('delete')} size="small" sx={{ color: '#ff4d4d', bgcolor: '#0F0F0F' }}><DeleteIcon fontSize="small" /></IconButton>
              <IconButton onClick={() => handleOpen('info', { id: 1 })} size="small" sx={{ color: '#4da6ff', bgcolor: '#0F0F0F' }}><InfoIcon fontSize="small" /></IconButton>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col h-full">
            <div className="flex-grow">
              <h3 className="text-lg font-bold uppercase mb-4 leading-tight">NexGen turned our business around!</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months.
              </p>
            </div>
            <div className="flex items-center justify-between bg-[#0F0F0F] p-4 rounded-xl border border-[#262626] mb-4">
              <div className="flex items-center gap-3">
                <Avatar src="https://i.pravatar.cc/150?u=wade" sx={{ width: 40, height: 40 }} />
                <div><p className="text-sm font-bold">Wade Warren</p><p className="text-[10px] text-gray-500">Art Director</p></div>
              </div>
              <div className="bg-[#1A1A1A] p-2 rounded-full border border-[#262626]"><EastIcon sx={{ fontSize: 16, color: 'gray' }} /></div>
            </div>
            <div className="flex gap-2 border-t border-[#262626] pt-4">
              <IconButton onClick={() => handleOpen('edit', { id: 2, title: "NexGen turned our business around!", content: "Their digital marketing strategies helped us reach new customers." })} size="small" sx={{ color: '#CE7D63', bgcolor: '#0F0F0F' }}><EditIcon fontSize="small" /></IconButton>
              <IconButton onClick={() => handleOpen('delete')} size="small" sx={{ color: '#ff4d4d', bgcolor: '#0F0F0F' }}><DeleteIcon fontSize="small" /></IconButton>
              <IconButton onClick={() => handleOpen('info', { id: 2 })} size="small" sx={{ color: '#4da6ff', bgcolor: '#0F0F0F' }}><InfoIcon fontSize="small" /></IconButton>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col h-full">
            <div className="flex-grow">
              <h3 className="text-lg font-bold uppercase mb-4 leading-tight">Working with NexGen was a pleasure.</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Their web design team created a stunning website that perfectly captured our brand's essence.
              </p>
            </div>
            <div className="flex items-center justify-between bg-[#0F0F0F] p-4 rounded-xl border border-[#262626] mb-4">
              <div className="flex items-center gap-3">
                <Avatar src="https://i.pravatar.cc/150?u=lisa" sx={{ width: 40, height: 40 }} />
                <div><p className="text-sm font-bold">Lisa Williams</p><p className="text-[10px] text-gray-500">CEO Of HealthTech</p></div>
              </div>
              <div className="bg-[#1A1A1A] p-2 rounded-full border border-[#262626]"><EastIcon sx={{ fontSize: 16, color: 'gray' }} /></div>
            </div>
            <div className="flex gap-2 border-t border-[#262626] pt-4">
              <IconButton onClick={() => handleOpen('edit', { id: 3, title: "Working with NexGen was a pleasure.", content: "Their web design team created a stunning website." })} size="small" sx={{ color: '#CE7D63', bgcolor: '#0F0F0F' }}><EditIcon fontSize="small" /></IconButton>
              <IconButton onClick={() => handleOpen('delete')} size="small" sx={{ color: '#ff4d4d', bgcolor: '#0F0F0F' }}><DeleteIcon fontSize="small" /></IconButton>
              <IconButton onClick={() => handleOpen('info', { id: 3 })} size="small" sx={{ color: '#4da6ff', bgcolor: '#0F0F0F' }}><InfoIcon fontSize="small" /></IconButton>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col h-full">
            <div className="flex-grow">
              <h3 className="text-lg font-bold uppercase mb-4 leading-tight">NexGen's team brought our vision to life.</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Their responsive design ensures our website looks stunning on all devices, contributing to increased engagement.
              </p>
            </div>
            <div className="flex items-center justify-between bg-[#0F0F0F] p-4 rounded-xl border border-[#262626] mb-4">
              <div className="flex items-center gap-3">
                <Avatar src="https://i.pravatar.cc/150?u=jennifer" sx={{ width: 40, height: 40 }} />
                <div><p className="text-sm font-bold">Jennifer Lee</p><p className="text-[10px] text-gray-500">COO of Foodie Haven</p></div>
              </div>
              <div className="bg-[#1A1A1A] p-2 rounded-full border border-[#262626]"><EastIcon sx={{ fontSize: 16, color: 'gray' }} /></div>
            </div>
            <div className="flex gap-2 border-t border-[#262626] pt-4">
              <IconButton onClick={() => handleOpen('edit', { id: 4, title: "NexGen's team brought our vision to life.", content: "Their responsive design ensures our website looks stunning." })} size="small" sx={{ color: '#CE7D63', bgcolor: '#0F0F0F' }}><EditIcon fontSize="small" /></IconButton>
              <IconButton onClick={() => handleOpen('delete')} size="small" sx={{ color: '#ff4d4d', bgcolor: '#0F0F0F' }}><DeleteIcon fontSize="small" /></IconButton>
              <IconButton onClick={() => handleOpen('info', { id: 4 })} size="small" sx={{ color: '#4da6ff', bgcolor: '#0F0F0F' }}><InfoIcon fontSize="small" /></IconButton>
            </div>
          </div>

        </div>
      </div>

      <Modal open={open} onClose={handleClose}>
        <Box sx={modalStyle}>
          {modalType === "edit" ? (
            <>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold', color: '#CE7D63' }}>EDIT TESTIMONIAL</Typography>
              <TextField 
                fullWidth label="Title" variant="outlined" 
                value={activeData.title}
                onChange={(e) => setActiveData({...activeData, title: e.target.value})}
                sx={{ mb: 2, input: { color: 'white' }, label: { color: 'gray' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#333' } } }}
              />
              <TextField 
                fullWidth multiline rows={4} label="Content" variant="outlined" 
                value={activeData.content}
                onChange={(e) => setActiveData({...activeData, content: e.target.value})}
                sx={{ mb: 3, textarea: { color: 'white' }, label: { color: 'gray' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#333' } } }}
              />
              <div className="flex justify-end gap-3">
                <Button onClick={handleClose} sx={{ color: 'white' }}>Cancel</Button>
                <Button variant="contained" onClick={handleSave} sx={{ bgcolor: '#CE7D63', color: 'black', fontWeight: 'bold' }}>Update</Button>
              </div>
            </>
          ) : modalType === "delete" ? (
            <>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#ff4d4d' }}>Confirm Deletion</Typography>
              <Typography sx={{ mb: 3, color: 'gray' }}>Are you sure you want to delete this? This action cannot be undone.</Typography>
              <div className="flex justify-end gap-3">
                <Button onClick={handleClose} sx={{ color: 'white' }}>Cancel</Button>
                <Button variant="contained" color="error" onClick={handleClose}>Delete</Button>
              </div>
            </>
          ) : (
            <>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#CE7D63' }}>Testimonial Info</Typography>
              <Typography sx={{ mb: 3 }}>Source: Swagger API. Testimonial ID: {activeData.id}</Typography>
              <Button onClick={handleClose} fullWidth variant="outlined" sx={{ color: '#CE7D63', borderColor: '#CE7D63' }}>Close</Button>
            </>
          )}
        </Box>
      </Modal>
    </div>
  );
}