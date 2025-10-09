import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  let adminId = (localStorage.getItem("aid"));
  let fname = (localStorage.getItem("fname"));
  let navigate = useNavigate();
  const handleLogout = ()=>{
    localStorage.clear();
    alert("logout successful");
    navigate("/")
  }
  const handleprofile = ()=>{
    if(localStorage.getItem("fname")){
      navigate("/studentdetails")
    }
    else{
      alert("please...login")
    }
  }
  return (
    <div>
        <header className='flex justify-around h-[100px] p-[20px] bg-slate-400 text-white text-3xl'>
            <img src="fdkjsdf" alt="logo" />
            <ul className='flex justify-around w-[60%]'>
                <li className='w-[150px]'><NavLink to="/">Home</NavLink></li>
                {
                  localStorage.getItem("aid") ? <li className='w-[250px]'><NavLink to="listofcourses">List Of Courses</NavLink></li> : ""
                }
                {
                  localStorage.getItem("fname") ? <li className='w-[150px]'><NavLink to="/courses">Courses</NavLink></li> : ""
                }
                {
                  localStorage.getItem("fname") ? <li className='w-[150px]' onClick={handleprofile}>Profile</li> : ""
                }
                {
                  localStorage.getItem("fname") ? <li className='w-[200px]'><NavLink to="/mycourses">My Courses</NavLink></li> : ""
                }

                <li className='w-[150px]' id="registerli"><NavLink>Register</NavLink>
                  <div id='registerlidiv' className='hidden bg-green-400 w-[200px] p-[10px] text-2xl flex flex-col'>
                    <NavLink to="/adminregister" className="m-[10px]">AdminRegister</NavLink>
                    <NavLink to="/studentregister" className="m-[10px]">StudentRegister</NavLink>
                  </div>
                </li>
                {(fname == null && adminId == null) ? <li className="w-[150px]" id='loginli'><NavLink>Login</NavLink>
                  <div id='loginlidiv' className='hidden bg-green-400 h-[150px] w-[200px] p-[10px] text-2xl flex flex-col'>
                    <NavLink to="adminlogin" className="m-[10px]">AdminLogin</NavLink>
                    <NavLink to="studentlogin" className="m-[10px]">StudentLogin</NavLink>
                  </div>
                </li> : <li onClick={handleLogout}>Logout</li>}      
            </ul>  
        </header>
        
    </div>
  )
}

export default Navbar