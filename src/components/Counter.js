import React, { useState } from 'react'

function Counter() {
    const [count,setCount] = useState(0)
  return (
    <button style={{
        background:"white",
        color:"black",
        padding:"12px 24px",
        borderRadius:"12px",
        outline:"0",
        border:"0",
        marginTop:"20px",
        fontSize:"20px",
        cursor:"pointer",
       }} 
      
      onClick={()=>setCount(count+1)}>Count: {count}</button>

  )
}

export default Counter