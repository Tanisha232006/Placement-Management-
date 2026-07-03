import React from 'react'
import { Outlet } from 'react-router-dom'
import ComHeader from './ComHeader'
import ComFooter from './ComFooter'

function CompLayout() {
  return (
   <>
  <ComHeader/>
  <Outlet/>
  <ComFooter/>

   </>
  
  )
}

export default CompLayout
