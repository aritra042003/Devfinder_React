
import React from "react";
export default function Loader() {
  return (
    <div className="flex justify-center items-center py-6">
      <div className="animate-pulse space-y-2 w-full max-w-xl">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    </div>
  );
}
