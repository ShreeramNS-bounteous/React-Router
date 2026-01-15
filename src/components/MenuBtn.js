import React from 'react'

function MenuBtn({label,onClick}) {

    const btn = {
        background:"white",
        padding:"12px 24px",
        ouline:"0",
        border:"0",
        borderRadius:"25px",
        cursor:"pointer"
    }


  return (
        <>
        <button onClick={onClick} style={btn}>{label}</button>
        </>
  )
}

export default MenuBtn