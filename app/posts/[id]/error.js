"use client";

import Error from "@/components/ErrorCom";

export default function idError({ error, reset }) {
  // common Error Component
  return <Error error={error} reset={reset} />;
}
