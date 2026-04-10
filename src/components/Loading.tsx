import React from "react";

export default function Loading() {
  return (
    <div className="w-full h-screen bg-mauve-700 center-elements">
      <div className="size-24 absolute left-1/2 top-1/2 -translate-1/2 bg-sky-500 animate-spin"></div>
    </div>
  );
}
