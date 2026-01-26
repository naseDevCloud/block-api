import React from 'react'
import NavBar from '../components/NavBar.jsx'
import { Outlet } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
const MainLayout = ({searchNote, handleSearch}) => {
  return (
    <>
    <NavBar searchNote={searchNote} handleSearch={handleSearch}/>
    <ToastContainer/>
    <Outlet/>
    </>
  )
}

export default MainLayout