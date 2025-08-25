"use client";
import React, { useContext, useState } from "react";
import { UserDataContext } from "../context/UserDataContext";
const initial = {
  name: "",
  email: "",
  password: "",
};
const page = () => {
  const {setUserData} = useContext(UserDataContext)
  const [registerData, setRegisterData] = useState(initial);
  const [error, setError] = useState(initial);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(value)
    setRegisterData((prev) => ({ ...prev, [name]: value }));
  };
  const validate = () => {
    let valid = true;
    let newErrors = { ...initial };

    if (!registerData.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }
    if (!registerData.email.trim()) {
      newErrors.email = "email is required";
      valid = false;
    }
    if (!registerData.password.trim()) {
      newErrors.password = "password is required";
      valid = false;
    }
    setError(newErrors);
    console.log(valid);
    return valid;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log(registerData);
      alert("successful");
      setRegisterData(initial);
    } else {
      alert("something went wrong.");
    }
  };
  return (
    <div className="text-center">
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">name</label>
          <input
            name="name"
            placeholder="name"
            onChange={handleChange}
            value={registerData.name}
          />
        </div>
        <div>
          <label htmlFor="email">email</label>
          <input
            name="email"
            placeholder="email"
            onChange={handleChange}
            value={registerData.email}
          />
        </div>
        <div>
          <label htmlFor="password">email</label>
          <input
            name="password"
            placeholder="password"
            onChange={handleChange}
            value={registerData.password}
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default page;
