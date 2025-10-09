import './App.css'
import Home from './Home'
import AdminLogin from './Pages/AdminLogin'
import AdminRegister from './Pages/AdminRegister'
import StudentLogin from './Pages/StudentLogin'
import StudentRegister from './Pages/StudentRegister';
import StudentDetails from "./Student/StudentDetails"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import StudentUpdate from './Student/StudentUpdate';
import Courses from './Courses'
import Mycourses from './Mycourses'
import ListofCourses from './ListofCourses'

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/adminregister' element={<AdminRegister />} />
        <Route path='/adminlogin' element={<AdminLogin />} />
        <Route path='/studentregister' element={<StudentRegister />} />
        <Route path='/studentlogin' element={<StudentLogin />} />
        <Route path='/studentdetails' element={<StudentDetails />} />
        <Route path='/studentupdate' element={<StudentUpdate />} />
        <Route path='/courses' element={<Courses/>} />
        <Route path='/mycourses' element={<Mycourses/>} />
        <Route path='/listofcourses' element={<ListofCourses/>} />
      </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
