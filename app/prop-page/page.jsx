"use client"
import React, { useState } from 'react'
import ChildCom from './ChildCom'

const page = () => {
  const [name,setName] = useState("")
  
  return (
    <div className='text-center'>Parent {name}
    <ChildCom setName={setName}/>
    </div>
  )
}

export default page