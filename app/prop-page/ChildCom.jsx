"use client"
import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

const ChildCom = ({setName}) => {
  const {theme} = useContext(ThemeContext)
  return (
    <div>ChildCom
        <button onClick={() => setName("Cliked")}>Click me from child {theme}</button>
    </div>
  )
}

export default ChildCom