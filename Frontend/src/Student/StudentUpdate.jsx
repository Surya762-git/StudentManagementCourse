import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const StudentUpdate = () => {
   let navigate = useNavigate();
   let lid = localStorage.getItem("id");
  let lfname = localStorage.getItem("fname");
  let llname = localStorage.getItem("lname");
  let lemail = localStorage.getItem("email");
  let lmobileNumber = localStorage.getItem("mobileNumber");
  let lpassword = localStorage.getItem("password");
  let laddress = localStorage.getItem("address");
  console.log(lid,lfname,llname,lemail,lmobileNumber,lpassword,laddress);
     let [state,setState] = useState({
        id : lid,
        fname : lfname,
        lname : llname,
        email : lemail,
        password : lpassword,
        address : laddress,
        mobileNumber : lmobileNumber
    })
    let handleSubmit = (e)=>{
        e.preventDefault();
        let x = fetch("http://localhost:8080/updateStudent",{
            method: "PUT",
            headers :{
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(state)
        })
        console.log(x);
        x.then((response)=>{
            return response.json()
        }).then(result=>{
            console.log(result);
          localStorage.clear();
          localStorage.setItem("id",result.data.id);
          localStorage.setItem("fname",result.data.fname);
          localStorage.setItem("lname",result.data.lname);
          localStorage.setItem("mobileNumber",result.data.mobileNumber);
          localStorage.setItem("email",result.data.email);
          localStorage.setItem("address",result.data.address);
          localStorage.setItem("password",result.data.password);
          alert(result.msg);
          navigate("/studentdetails")
        })
    }
  return (
    <div>StudentUpdate
        <form action="" onSubmit={(e)=>{handleSubmit(e)}} className='flex flex-col p-[10px] m-[auto] w-[300px]'>
            <input required value={state.fname} name='fname' onChange={e=>{setState({...state,[e.target.name]:e.target.value});console.log(state)}} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="text" placeholder='Enter fname' />     
            <input required value={state.lname} name='lname' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="text" placeholder='Enter lname' />
            <input required value={state.email} name='email' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="email" placeholder='Enter email' />
            <input required value={state.password} name='password' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="password" placeholder='Enter password' />
            <input required value={state.address} name='address' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="text" placeholder='Enter address' />
            <input required value={state.mobileNumber} name='mobileNumber' onChange={e=>setState({...state,[e.target.name]:e.target.value})} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' type="number" placeholder='Enter number' />
            <button className='bg-slate-400 w-[300px] text-white mt-[10px] rounded text-2xl p-[10px]'>submit</button>
        </form>
    </div>
  )
}

export default StudentUpdate