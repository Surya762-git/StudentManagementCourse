import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const Courses = () => {
    let id = localStorage.getItem("id")
    let [courses,setCourses] = useState([])
    const fetchCourses = async ()=>{
        try{
           let x = await axios.get("http://localhost:8080/allcourses");
           console.log(x);
           setCourses(x.data.data);
        }
        catch(err){
            console.log(err);
        }
    }
    useEffect(()=>{
        fetchCourses()
    },[])

    const fetchAddedCourses = async (cid)=>{
        console.log(cid);
        try{
           let x = await axios.get(`http://localhost:8080/fetchcourses/${id}`);
           let y = x.data.data.some((obj)=>{
            console.log(obj.cid,cid);
            return obj.cid === cid
           })
           if(y){
            alert("Already added")
           }
           else{
            addCourse(cid)
           }
        }
        catch(err){
            console.log(err);
        }
    }
    const addCourse = async (cid) =>{
        try{
            let x = await axios.put(`http://localhost:8080/addcourse/${id}/${cid}`);
            console.log(x);
            alert(x.data.msg)
        }
        catch(err){
            console.log(err)
        }
    }
  return (
    <div>
        <div className='flex justify-around h-[100px] p-[20px] bg-slate-400 text-white text-3xl'>
            <NavLink to="/"><img src="sdfj" alt="logo" /></NavLink>
            <ul>
                <li>Available Courses</li>
            </ul>
        </div>
        <div className='flex gap-8 flex-wrap'>
            {courses.map(({cid,name,cost,duration},index)=>{
                return(
                    <div key={index} className='shadow-xl/20 p-[20px] text-base/8 text-center rounded-2xl'>
                        <p className='text-2xl p-[20px]'>{name}</p>
                        <p className='text-2xl p-[20px]'>${cost}</p>
                        <p className='text-2xl p-[20px]'>{duration}</p>
                        <button onClick={()=>{fetchAddedCourses(cid)}} className='border p-[10px] rounded-2xl'>Add course</button>
                    </div>       
                )
            })}
        </div>
    </div>
  )
}

export default Courses