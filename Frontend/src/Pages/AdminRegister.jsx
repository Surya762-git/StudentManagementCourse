import React, { useState } from 'react'
import {useNavigate} from "react-router-dom";

const AdminRegister = () => {
    let navigate = useNavigate();
    let [state,setState] = useState({
        fname : "",
        lname : "",
        email : "",
        password : "",
        address : "",
        mobileNumber : ""
    })
    let handleSubmit = (e)=>{
        e.preventDefault();
        console.log(state);
        let x = fetch("http://localhost:8080/saveadmin",{
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(state)
        })
        console.log(x);
        x.then((response)=>{
            return response.json()
        }).then((result)=>{
            console.log(result);
            alert(result.msg);
            setState({
                fname : "",
                lname : "",
                email : "",
                password : "",
                address : "",
                mobileNumber : ""
            })
        })
    }
  return (
    <div>AdminRegister
        <form action="" onSubmit={(e)=>{handleSubmit(e)}} className='flex flex-col p-[10px] m-[auto] w-[300px]'>
            <input required value={state.fname} name='fname' onChange={e=>{setState({...state,[e.target.name]:e.target.value});console.log(state)}} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="text" placeholder='Enter fname' />     
            <input required value={state.lname} name='lname' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="text" placeholder='Enter lname' />
            <input required value={state.email} name='email' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="email" placeholder='Enter email' />
            <input required value={state.password} name='password' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="password" placeholder='Enter password' />
            <input required value={state.address} name='address' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="text" placeholder='Enter address' />
            <input required value={state.mobileNumber} name='mobileNumber' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="number" placeholder='Enter number' />
            <button className='bg-slate-400 w-[300px] text-white mt-[10px] rounded text-2xl p-[10px]'>submit</button>
        </form>
        <button onClick={()=>{navigate("/adminlogin")}} className='ml-[700px] border border-2 p-[12px] text-2xl rounded-2xl bg-slate-400'>LOGIN</button>
        <button onClick={()=>{navigate("/")}} className='ml-[700px] border border-2 p-[12px] text-2xl rounded-2xl bg-slate-400'>HOME</button>
    </div>
  )
}

export default AdminRegister