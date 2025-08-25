"use client";
import Modal from "@/components/Modal";
import useInfiniteScrill2 from "@/hooks/useInfiniteScrill2";
import React, { useEffect, useState } from "react";

const ChildComp = ({ data }) => {
  const [isOpenModal, setIsModalOpen] = useState(false);
  const {items, hasMore,loaderRef,loadingRef,page} = useInfiniteScrill2(data,5)

  return (
    <div>
      <ul>
        {items.length > 0 &&
          items.map((item) => <li key={item.id}>{item.title}</li>)}
          {loadingRef && hasMore ? (
        <li>Loading...</li>
      ) : (
        <li ref={loaderRef}></li>
      )}
      </ul>
      {/* <button
        onClick={() => setIsModalOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition w-full"
      >
        Open Modal
      </button> */}
      <Modal
        title="Reusable Modal"
        isOpen={isOpenModal}
        onClose={() => setIsModalOpen(false)}
      >
        <p className="text-gray-700">This is a reusable modal component! 🎉</p>
        <button
          onClick={() => setIsModalOpen(false)}
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Close
        </button>
      </Modal>
    </div>
  );
};

export default ChildComp;
