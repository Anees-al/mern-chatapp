import React, { useState } from "react";
import assets from "../assets/assets";

const Loginpage = () => {


  const [currentstate, setcurrentstate] = useState("Sign up");
  const [fullName,setfullName]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[bio,setBio]=useState("")
  const[isDataSubmitted,setIsDataSubmitted]=useState(false)


  const handlesubmit=(e)=>{
    e.preventDefault();
    if(currentstate==='Sign up'&& !isDataSubmitted){
      setIsDataSubmitted(true);
      return;
    }
  }


  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl">
      <img src={assets.logo_big} alt="logo" className="w-[min(30vm,250px)]" />

      <form onSubmit={handlesubmit} className="border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg">
        <h2 className="font-medium text-2xl flex justify-between items-center">
          {currentstate}
          {isDataSubmitted &&  <img
            src={assets.arrow_icon}
            alt="arrowicon"
            className="cursor-pointer w-5"
            onClick={()=>setIsDataSubmitted(false)}
          />}
         
        </h2>
        {currentstate === "Sign up" && !isDataSubmitted && (
          <input
            type="text"
            onChange={(e)=>setfullName(e.target.value)}
            value={fullName}
            className="p-2 border border-gray-500 rounded-md  focus:outline-none"
            placeholder="Full name"
            required
          />
        )}

        {!isDataSubmitted && (
          <>

          <input type="email" placeholder="Enter your email here"  onChange={(e)=>setEmail(e.target.value)} value={email} className="p-2 border border-gray-500 rounded-md  focus:outline-none focus:ring-2 focus:ring-indigo-600"/>
          <input type="password" placeholder="Enter your password here"  onChange={(e)=>setPassword(e.target.value)} value={password} className="p-2 border border-gray-500 rounded-md  focus:outline-none focus:ring-2 focus:ring-indigo-600"/>
          
          </>
        )}

        {currentstate === 'Sign up' && isDataSubmitted && (
          <textarea onChange={(e)=>setBio(e.target.value)} value={bio} className="p-2 border border-gray-500 rounded-md  focus:outline-none focus:ring-2 focus:ring-indigo-600" placeholder="enter your bio"></textarea>
        )}


        <button type="submit" className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-lg cursor-pointer">{currentstate==='Sign up'?"Create an Account":"Log in your A ccount"}</button>


        <div className="flex items-center gap-3 text-sm text-gray-500">
          <input type="checkbox" />
          <p>Agree to term of use and privacy policy.</p> 
        </div>


        <div className="flex flex-col gap-2">
          {currentstate === 'Sign up' ?(
            <p className="text-gray-500 text-sm" onClick={()=>{setcurrentstate('Login'); setIsDataSubmitted(false)}}>Already have an account <span className="text-violet-500 font-medium cursor-pointer">Login here</span></p>
          ):(
            <p className="text-gray-500 text-sm" onClick={()=>setcurrentstate('Sign up')}>Create an account <span className="text-violet-500 font-medium cursor-pointer">click here</span></p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Loginpage;
