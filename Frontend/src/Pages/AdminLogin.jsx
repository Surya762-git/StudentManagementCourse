import React, { useState }  from 'react'
import {useNavigate} from "react-router-dom"

const AdminLogin = () => {
  let navigate = useNavigate();
  // console.log(navigate);
  let [state,setState] = useState({
          email : "",
          password : "",
      })
      let handleSubmit = (e)=>{
        e.preventDefault();
        let x = fetch("http://localhost:8080/login",{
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
          localStorage.setItem("aid",result.data.aid);
          alert(result.msg)
        });
        navigate("/");
        location.reload();
      }
  return (
    <div>AdminLogin
        <form action="" onSubmit={e=>handleSubmit(e)}>
          <input required value={state.email} type="email" name='email' placeholder='Enter Email' onChange={e=>{setState({...state,[e.target.name]:e.target.value});console.log(state)}}  className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' />
          <input required value={state.password} type="password" name='password' placeholder='Enter password' onChange={e=>{setState({...state,[e.target.name]:e.target.value});console.log(state)}} className='w-[300px] border border-3 mt-[10px] rounded text-xl p-[10px]' />
          <button className='bg-slate-400 w-[300px] text-white mt-[10px] rounded text-2xl p-[10px]'>Login</button>
        </form>
        <button onClick={()=>{navigate("/")}} className='ml-[700px] border border-2 p-[12px] text-2xl rounded-2xl bg-slate-400'>HOME</button>
    </div>
  )
}

export default AdminLogin