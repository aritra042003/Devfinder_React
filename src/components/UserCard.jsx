
import React from "react";

export default function UserCard({ user }) {
  return (
    <div className="bg-gray-50 rounded-xl shadow p-6 flex flex-col md:flex-row gap-6">
      <div className="flex-shrink-0">
        <img
          src={user.avatar_url}
          alt="avatar"
          className="w-28 h-28 rounded-full object-cover"
        />
      </div>
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">
              {user.name || user.login}
            </h2>
            <div className="text-sm text-blue-500">@{user.login}</div>
          </div>
          <div className="mt-2 sm:mt-0 flex gap-4">
            <div>
              <span className="font-medium">{user.followers}</span>{" "}
              Followers
            </div>
            <div>
              <span className="font-medium">{user.following}</span>{" "}
              Following
            </div>
            <div>
              <span className="font-medium">{user.public_repos}</span>{" "}
              Repos
            </div>
          </div>
        </div>
        {user.bio && <p className="mt-2">{user.bio}</p>}
        <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600 dark:text-gray-300">
          {user.location && (
            <div>
              <strong>Location:</strong> {user.location}
            </div>
          )}
          {user.company && (
            <div>
              <strong>Company:</strong> {user.company}
            </div>
          )}
          {user.twitter_username && (
            <div>
              <strong>Twitter:</strong>{" "}
              <a
                href={`https://twitter.com/${user.twitter_username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                @{user.twitter_username}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
