"use client"
export default function Error({ error, reset }) {
    // common Error Component
  return (
    <div className="p-4 bg-red-100 text-red-800 rounded">
      <h2 className="text-xl font-semibold">Failed to load.</h2>
      <p className="mt-2">{error?.message}</p>
      <button
        onClick={reset}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Retry
      </button>
    </div>
  );
}