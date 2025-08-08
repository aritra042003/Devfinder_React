import { useState, useEffect } from "react";
import React from "react";


export default function Navbar({ onSearch, recent = [] }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearch(input.trim());
  };

  const handleRecentClick = (u) => {
    setInput(u);
    onSearch(u);
  };

  return (
    <nav className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold">DevFinder</h1>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          GitHub Explorer
        </span>
      </div>
      <div className="flex-1 flex flex-col sm:flex-row gap-2 mt-2 sm:mt-0">
        <form
          onSubmit={handleSubmit}
          className="flex flex-1 gap-2 min-w-0"
          aria-label="Search form"
        >
          <input
            aria-label="GitHub username"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search GitHub username..."
            className="flex-1 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white  shadow-sm focus:outline-none focus:ring focus:ring-blue-400 dark:focus:ring-blue-600 min-w-0"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Search
          </button>
        </form>
        
      </div>
      {recent.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2 text-sm">
          {recent.map((u) => (
            <button
              key={u}
              onClick={() => handleRecentClick(u)}
              className="px-2 py-1 bg-gray-100  rounded-full text-xs hover:bg-gray-200 transition"
            >
              {u}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
