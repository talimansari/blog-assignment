import React from "react";

const Modal = ({isOpen,onClose,title,children}) => {

    if (!isOpen) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative">
        <h2 className="text-xl font-semibold mb-4" >{title}</h2>
        <div>{children}</div>
        <button  onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700">
           ✕
         </button>
      </div>
    </div>
  );
};

export default Modal;
