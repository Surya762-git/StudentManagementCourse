import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const ListofCourses = () => {
    let [courses,setCourses] = useState([])
    let [state,setState] = useState({
        name : "",
        duration : "",
        cost : ""
    })
    let [toggleForm,setToggleForm] = useState(false)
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

    const handleSubmit = async (e)=>{
        try{
            e.preventDefault();
            let x = await axios.post("http://localhost:8080/savecourse",[state]);
            console.log(x);
            setCourses(x.data.data)
            alert(x.data.msg);
            location.reload();
        }
        catch(err)
        {
            console.log(err);
        }
    }

  return (
    <div>
        <div className='flex justify-around h-[100px] p-[20px] bg-slate-400 text-white text-3xl'>
            <NavLink to="/"><img src="sdfj" alt="logo" /></NavLink>
            <ul>
                <li>ListofCourses</li>
            </ul>
        </div>
        <div className='flex gap-8 flex-wrap'>
            {courses.map(({cid,name,cost,duration},index)=>{
                return(
                    <div key={index} className='shadow-xl/20 p-[20px] text-base/8 text-center rounded-2xl'>
                        <p className='text-2xl p-[20px]'>{cid} . {name}</p>
                        <p className='text-2xl p-[20px]'>${cost}</p>
                        <p className='text-2xl p-[20px]'>{duration}</p>
                        <button className='border p-[10px] rounded-2xl'>Delete</button>
                    </div>       
                )
            })}
        </div>
        <br /><br /><br />
        <div>
            <button onClick={()=>{setToggleForm(!toggleForm)}} className='border p-[10px] rounded-2xl'>Create a Course</button>
        </div>
        {
            toggleForm ? <div>
            <form action="" className='p-[10px]'>
                <input className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' value={state.name} onChange={e=>{setState({...state,[e.target.name]:e.target.value})}} type="text" name="name" placeholder='Enter course name' />
                <input className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' value={state.duration} onChange={e=>{setState({...state,[e.target.name]:e.target.value})}} type="text" name="duration" placeholder='Enter course duration' />
                <input className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' value={state.cost} onChange={e=>{setState({...state,[e.target.name]:e.target.value})}} type="number" name="cost" placeholder='Enter course cost'/>
                <button onClick={e=>{handleSubmit(e)}}>submit</button>
            </form>
        </div> : ""
        }

        <br /><br /><br /><br /><br />
    </div>
  )
}

export default ListofCourses