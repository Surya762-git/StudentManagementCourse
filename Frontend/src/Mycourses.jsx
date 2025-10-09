import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const Mycourses = () => {
    let id = localStorage.getItem("id");
    let [courses , setCourses] = useState([])
    const fetchCourses = async ()=>{
        try{
            let x = await axios.get(`http://localhost:8080/fetchcourses/${id}`);
            console.log(x);
            setCourses(x.data.data)
        }
        catch(err)
        {
            console.log(err)
        }
    }
    useEffect(()=>{
        fetchCourses()
    },[])
    const deleteCourse = async (cid)=>{
        try{
            let x = await axios.delete(`http://localhost:8080/deletcourse/${id}/${cid}`);
            console.log(x);
            alert(x.data.msg);
            setCourses(courses.filter((obj)=>{
                return obj.cid != cid
            }));
        }
        catch(err)
        {
            console.log(err)
        }
    }
  return (
    <div>
        <div className='flex justify-around h-[100px] p-[20px] bg-slate-400 text-white text-3xl'>
            <NavLink to="/"><img src="sdfj" alt="logo" /></NavLink>
            <ul>
                <li>My Courses</li>
            </ul>
        </div>
        <div className='flex gap-8'>
            {courses.map(({cid,name,cost,duration},index)=>{
                return(
                    <div key={index} className='shadow-xl/20 p-[20px] text-base/8 text-center rounded-2xl'>
                        <p className='text-2xl p-[20px]'>{name}</p>
                        <p className='text-2xl p-[20px]'>${cost}</p>
                        <p className='text-2xl p-[20px]'>{duration}</p>
                        <button onClick={()=>{deleteCourse(cid)}} className='border p-[10px] rounded-2xl'>Delete Course</button>
                    </div>
                   
                )
            })}
        </div>
    </div>
  )
}

export default Mycourses