"use client";
import React, { useState } from "react";
const initial = {
  task: "",
  isCom: false,
};
const page = () => {
  const [todo, setTodo] = useState([]);
  const [inputData, setInputData] = useState(initial);
  const [editInput, setEditInput] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({ ...prev, [name]: value }));
  };
  const handleAddorUpdate = () => {
    if (!inputData.task.trim()) return;
    if (editInput !== null) {
      // if edit on
      // todo[editInput] = inputData
      setTodo((prev) => {
        const clone = [...prev];
        clone[editInput] = inputData;
        return clone;
      });

      setInputData(initial);
      setEditInput(null);
      return;
    }
    setTodo((prev) => [...prev, inputData]);
    setInputData(initial);
  };
  const handleEdit = (index) => {
    setEditInput(index);
    setInputData(todo[index]);
  };
  const handleDelete = (index) => {
    const filtredData = todo.filter((item, idex) => idex !== index);
    setTodo(filtredData);
  };

  const handleCheckbox = (index) => {
    setTodo((prev) => {
      let newArr = prev.map((item, idx) =>
        idx === index ? { ...item, isCom: !item.isCom } : item
      );
      return newArr;
    });
  };
  console.log(inputData,todo);
  return (
    <div className="text-center pt-0.5">
      <div>
        <input
          name="task"
          value={inputData.task}
          onChange={handleChange}
          className="border"
        />
        <button
          onClick={handleAddorUpdate}
          type="button"
          className="btn border p-0.5"
        >
          {editInput === null ? "ADD" : "Edit"}
        </button>
      </div>
      <ul>
        {todo.length > 0 &&
          todo.map((item, index) => {
            return (
              <li key={index}>
                <span>{item.task}</span>{" "}
                <input
                  checked={item.isCom}
                  type="checkbox"
                  onChange={() => handleCheckbox(index)}
                />
                <button
                  onClick={() => handleEdit(index)}
                  className="border m-1"
                >
                  Edit
                </button>
                <button
                  className="border m-1"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </li>
            );
          })}
      </ul>
    </div>
  );
};

export default page;
