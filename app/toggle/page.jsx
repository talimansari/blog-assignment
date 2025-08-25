"use client";
import React, { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

const page = () => {
    const {setTheme} = useContext(ThemeContext)
  const [dark, setDark] = useState(false);
  return (
    <div className={`text-center ${dark ? "dark" : ""} ${dark ? "bg-black" : ""}`}>
        
      <button className="btn" onClick={() => {
        setTheme((prev)=> prev === "light" ? "dark" : "light")
        setDark((d) => !d)
      }
      }>
        {dark ? "Switch to Light" : "Switch to Dark"}
      </button>
    </div>
  );
};

export default page;
