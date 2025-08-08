import React from "react";

export default function RepoList({ repos }) {
  if (!repos || repos.length === 0) return null;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Repositories</h3>
      <div className="grid gap-4">
        {repos.map((r) => (
          <div
            key={r.id}
            className="bg-gray-50 dark:bg-gray-400 rounded-lg shadow p-4 hover:shadow-md transition"
          >
            <div className="flex justify-between items-start">
              <a
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium hover:underline"
              >
                {r.name}
              </a>
              <div className="text-sm flex gap-3">
                {r.language && (
                  <div className="flex items-center gap-1">
                    <span className="block w-2 h-2 rounded-full bg-blue-500"></span>
                    <span>{r.language}</span>
                  </div>
                )}
                <div>⭐ {r.stargazers_count}</div>
                <div>🍴 {r.forks_count}</div>
              </div>
            </div>
            {r.description && (
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                {r.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
