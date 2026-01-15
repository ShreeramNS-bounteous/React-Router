import React from 'react'

const footerStyle = {
    background:"black",
    color:"white",
    height:"100px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center"
}

function Footer() {
  return (
    <footer style={footerStyle}>
       <div>
        <h2 style={{textAlign:"center"}}>I'm a Footer Component</h2>
       </div>
    </footer>
  )
}

export default Footer