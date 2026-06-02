import React, { useEffect } from 'react'
import AdminHeader from './AdminHeader'
import { Outlet, useNavigate } from 'react-router-dom'
import { Footer } from '../../user/layout/Footer'
import { toast } from 'react-toastify'

export const AdminMaster = () => {
const nav=useNavigate()
  useEffect(()=>{
      if(sessionStorage.getItem("userType")!=1){
        toast.warning("Login First")
        nav("/login")
      }
  },[])
  return (
    <>
        <AdminHeader/>
        <Outlet/>
        <Footer/>
    </>
  )
}
