"use client";

import React from "react";

export default function Loading() {
  return (
    <div className="flex justify-center items-center p-8">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full rounded-full border-4 border-slate-200 dark:border-slate-700"></div>
        <div className="absolute top-0 left-0 w-full h-full rounded-full border-4 border-t-blue-500 dark:border-t-blue-400 animate-spin"></div>
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
