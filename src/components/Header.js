import React from 'react'
import { NavLink, useNavigate } from 'react-router'
import MenuBtn from './MenuBtn'



const menu = {
  display:"flex",
  border:"1px solid black",
  justifyContent:"center",
  alignItems:"center",
  gap:"50px",
  height:"100%"
}


const navItems = {
  listStyle:"none"
}

const links = ({ isActive }) => ({
    textDecoration:isActive? "underline":"none",
    color:"white",
    fontSize:"18px"
});

function Header() {

  const navigate = useNavigate()

  function handleLoginClick(){
    navigate("/login")
  }

  return (
    <header className="header">
        <nav style={{
          height:"80px",
           background:"black",
           display:"flex",
           justifyContent:"space-around",
           alignItems:"center"
           }}>
           <ul style={menu}>
              <li  style={navItems}><NavLink style={links} to={"/"}>Home</NavLink></li>
              <li style={navItems}><NavLink style={links}to={"/about"}>About</NavLink></li>
              <li style={navItems}><NavLink style={links}to={"/services"}>Our Services</NavLink></li>
              <li style={navItems}><NavLink style={links} to="/dashboard">Dashboard</NavLink></li>
              <li style={navItems}><NavLink style={links} to={"/contact"}>Contact us</NavLink></li>
           </ul>
        <div className='menu-btn-container'>
            <MenuBtn label={"Login"} onClick={handleLoginClick}/>
        </div>
        </nav>
    </header>

  )
}

export default Header