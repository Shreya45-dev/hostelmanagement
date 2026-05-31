import React from 'react'
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import UsersRegister from '../pages/auth/UsersRegister'
import Userlogin from '../pages/auth/Userlogin'
import Home from '../pages/Home'
import Rooms from '../pages/Rooms'
import Adminlogin from '../pages/auth/Adminlogin'
import AdminRegister from '../pages/auth/AdminRegister'
import Edit from '../pages/Edit'
import UserHome from '../pages/auth/UserHome'
import SelectRoomPage from '../pages/auth/SelectRoomPage'
import Studentdetail from '../pages/auth/Studentdetail'
const Approutes=()=>{

    return(
       // <Router>
            <Routes>
                <Route path="/user/register" element={<UsersRegister/>}/>
                <Route path="/user/login" element={<Userlogin/>} />
                <Route path="/" element={<Home/>} />
                <Route path="/room/manage" element={<Rooms/>}/>
                <Route path="/admin/login" element={<Adminlogin/>}/>
                <Route path="/adminpro" element={<AdminRegister/>}/>
                <Route path="/edit/:roomId" element={<Edit/>}/>
                <Route path="/user/path" element={<UserHome/>}/>
                <Route path="/select-room" element={<SelectRoomPage/>}/>
                <Route path="/allusers" element={<Studentdetail/>}/>
                
         
             
                
                
            </Routes>
       // </Router>
        
    )

}
export default Approutes
