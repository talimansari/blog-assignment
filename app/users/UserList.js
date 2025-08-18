"use client";

import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

export default function UsersList({ allUsers }) {
  const { items, hasMore, loaderRef } = useInfiniteScroll(allUsers, 6); 

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((user) => (
          <div
            key={user.id}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                  {user.name[0]}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                  <p className="text-gray-500 text-sm">@{user.username}</p>
                </div>
              </div>

              <p className="text-gray-700 mb-3">{user.email}</p>

              <div className="text-sm text-gray-500 space-y-1">
                <p>
                  <span className="font-medium">City:</span> {user.address.city}
                </p>
                <p>
                  <span className="font-medium">Zipcode:</span> {user.address.zipcode}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {hasMore ? (
        <div
          ref={loaderRef}
          className="h-12 flex justify-center items-center text-gray-500 mt-6"
        >
          Loading more...
        </div>
      ) : (
        <p className="text-center py-4 text-gray-400 font-medium mt-6">
          All users loaded.
        </p>
      )}
    </>
  );
}
