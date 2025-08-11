import React, { useState } from 'react'
import assets from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const Profilepage = () => {
  const [selectImage,setSelectImage]=useState(null);
  const [name,setName]=useState('');
  const[bio,setBio]=useState('');
  const navigate=useNavigate();


  const handlesubmit=async(e)=>{
      e.preventDefault();

      navigate('/');
  }
  return (
    <div className='min-h-screen bg-cover bg-no-repeat flex items-center justify-center'>
      <div className='w-5/6 max-w-2xl backdrop-blur-2xl text-gray-400 border-2 border-gray-700 flex items-center justify-between flex max-sm:flex-col-reverse rounded-lg'>
        <form  onSubmit={handlesubmit} className='flex flex-col gap-3 p-10 flex-1'>
          <h2 className='text-lg'>
            Profile details
          </h2>
          <label htmlFor="avatar" className='cursor-pointer flex items-center gap-3'>
            <input type="file"  id="avatar" accept='.png ,.jpg ,.jpeg' hidden onChange={(e)=>setSelectImage(e.target.files[0])} />
            <img src={selectImage ? URL.createObjectURL(selectImage) : assets.avatar_icon} alt="profile" className={`w-12 h-12 ${selectImage && 'rounded-full'}`} />
            upload profile image
          </label>


          <input type="text" placeholder='Enter your name' required onChange={(e)=>setName(e.target.value)}  value={name} className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500'/>
          <textarea onChange={(e)=>setBio(e.target.value)} value={bio} required className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500' rows={4} placeholder='enter your bio here'></textarea>
          <button type="submit" className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-lg cursor-pointer">Save</button>

        </form>
      <img src={assets.logo_icon} alt="logo" className='max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10' />
      </div>
    </div>
  )
}

export default Profilepage
