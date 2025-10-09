import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom';

const StudentDetails = () => {
  let navigate = useNavigate();
  let lid = localStorage.getItem("id");
  let lfname = localStorage.getItem("fname");
  let llname = localStorage.getItem("lname");
  let lemail = localStorage.getItem("email");
  let lmobileNumber = localStorage.getItem("mobileNumber");
  let lpassword = localStorage.getItem("password");
  let laddress = localStorage.getItem("address");
  // console.log(lid,lfname,llname,lemail,lmobileNumber,lpassword,laddress);


  const uploadImage = ()=>{
    let x = document.getElementById("myimage");
    let img = (x.files[0]);
    let formData = new FormData();
    formData.append("file",img);
    let y= fetch(`http://localhost:8080/uploadimage/${lid}`,{
      method : "PUT",
      body : formData
    })
    console.log(y);
    alert("Uploaded successful");
    fetchImage()
  }

  const fetchImage = ()=>{
    let x = fetch(`http://localhost:8080/fetchimg/${lid}`);
    console.log(x);
    let image1 = document.getElementById("image1")
    x.then(response=> response.blob()).then(result=>image1.src = (URL.createObjectURL(result)));
  }
  
  const handleDelete = ()=>{
    let x = fetch(`http://localhost:8080/deletestudent/${lid}`,{
      method : "DELETE"
    });
    console.log(x);
    x.then((response)=>{
      return response.json();
    }).then(result=>{
      console.log(result);
      localStorage.clear();
      alert(result.msg);
      navigate("/")
    })
  } 

  return (
    <div>
        <div className='flex justify-around h-[100px] p-[20px] bg-slate-400 text-white text-3xl'>
          <NavLink to="/"><img src="sdfj" alt="logo" /></NavLink>
          <ul>
              <li>Student Details</li>
          </ul>
        </div>
        <div id='profilepic' className=' m-[auto]  rounded-xl'>
          <img id='image1' height={200} width={400} src="https://cdn.pixabay.com/photo/2025/05/04/18/04/bird-9578746_1280.jpg" alt="err" />
        </div>

        <div>
          <input type="file" id="myimage" name='image' className='border border-1-solid' />
          <button onClick={uploadImage} className='border border-2 p-[5px] hover:bg-orange-400'>upload image</button>
        </div>
        <br /><br /><br />
        <table>
            <tbody>
              <tr>
                <th>id</th>
                <td>{lid}</td>
              </tr>
              <tr>
                <th>fname</th>
                <td>{lfname}</td>
              </tr>
              <tr>
                <th>lname</th>
                <td>{llname}</td>
              </tr>
              <tr>
              <th>email</th>
              <td>{lemail}</td>
              </tr>
              <tr>
              <th>password</th>
              <td>{lpassword}</td>
              </tr>
              <tr>
              <th>address</th>
              <td>{laddress}</td>
              </tr>
              <tr>
              <th>mobileNumber</th>
              <td>{lmobileNumber}</td>
              </tr>
              <tr>
              <th><button onClick={()=>{navigate("/studentupdate")}}>EDIT</button></th>
              <th><button onClick={handleDelete}>DELETE</button></th>
              </tr>
            </tbody>
        </table>
    </div>
  )
}

export default StudentDetails