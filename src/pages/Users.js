import React from 'react'
import { useParams } from "react-router";
import Header from '../components/Header';

function Users() {
    let params = useParams();
  return (
    <>
    <div className='container'>
    <p style={{margin:"80px",textAlign:"center"}}><strong>User id:</strong>{params.userId}</p>
    </div>
    </>
  )
}

export default Users