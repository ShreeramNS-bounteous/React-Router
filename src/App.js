import React from 'react'
import Header from './components/Header'
import { Outlet } from 'react-router'
import Footer from './components/Footer'

function APP() {
  return (
    <>
    <Header/>
    <main>
    <Outlet/>
    </main>
    <Footer/>
    </>
  )
}

export default APP