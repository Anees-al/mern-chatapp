import React, { useState } from 'react'
import SIdebar from '../components/SIdebar'
import Sidebar from '../components/SIdebar'
import ChatContainer from '../components/ChatContainer'
import RightSideBar from '../components/RightSideBar'

const Homepage = () => {
  const [selectUser,setselectUser]=useState(false);
  return (
    <div className='border w-full h-screen sm:px-[15%] sm:py-[5%]'>
    <div className={`backdrop-blur-lg border-2 border-gray-400 rounded-xl overflow-hidden h-[100%] grid grid-cols-1 relative ${selectUser ? 'md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]':'md:grid-cols-2'}`}>
      <Sidebar selectUser={selectUser} setselectUser={setselectUser}/>
    <ChatContainer selectUser={selectUser} setselectUser={setselectUser}/>
    <RightSideBar selectUser={selectUser} setselectUser={setselectUser}/>
    </div>
    </div>
  )
}

export default Homepage
