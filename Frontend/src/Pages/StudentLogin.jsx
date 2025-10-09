import React, { useState }  from 'react';
import {useNavigate} from "react-router-dom";
import axios from "axios";

const StudentLogin = () => {
  let navigate = useNavigate();
  let [state,setState] = useState({
          email : "",
          password : "",
      })
      let handleSubmit = (e)=>{
        e.preventDefault();
        let x = fetch("http://localhost:8080/student/login",{
          method : "POST",
          headers : {
            "Content-Type" : 'application/json'
          },
          body : JSON.stringify(state)
        })
        console.log(x);
        x.then((response)=>{
          console.log(response);
          return response.json();
        }).then(result=>{console.log(result);
          localStorage.clear();
          localStorage.setItem("id",result.data.id);
          localStorage.setItem("fname",result.data.fname);
          localStorage.setItem("lname",result.data.lname);
          localStorage.setItem("mobileNumber",result.data.mobileNumber);
          localStorage.setItem("email",result.data.email);
          localStorage.setItem("address",result.data.address);
          localStorage.setItem("password",result.data.password);
          alert(result.msg);
          location.reload();
        });
        navigate("/")
      }

      // let handleSubmit = async (e)=>{
      //   e.preventDefault();
      //   try{
      //     console.log(state);
      //     let x = await axios.post("http://localhost:8080/student/login",state);
      //     console.log(x);
      //   }
      //   catch(err){
      //     console.log(err);
      //   } 
      // }
  return (
    <div>StudentLogin
        <form action="" onSubmit={e=>handleSubmit(e)}>
          <input value={state.email} type="email" name='email' placeholder='Enter Email'
           onChange={e=>{setState({...state,[e.target.name]:e.target.value});console.log(state)}} 
           className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' />
          <input value={state.password} type="password" name='password' placeholder='Enter password' onChange={e=>{setState({...state,[e.target.name]:e.target.value});console.log(state)}} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' />
          <button className='bg-slate-400 w-[300px] text-white mt-[10px] rounded text-2xl p-[10px]'>Login</button>
        </form>
        <button onClick={()=>{navigate("/")}} className='ml-[700px] p-[12px] text-2xl rounded-2xl bg-slate-400'>HOME</button>
    </div>
  )
}

export default StudentLogin