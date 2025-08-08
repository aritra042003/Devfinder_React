import { useState, useEffect } from "react";
import React from "react";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import RepoList from "./components/RepoList";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import { fetchUser, fetchRepos } from "./api";

function App() {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | error | success
  const [errorMsg, setErrorMsg] = useState("");
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recentSearches") || "[]");
    } catch {
      return [];
    }
  });

  const handleSearch = async (username) => {
    if (!username) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const user = await fetchUser(username);
      const repoList = await fetchRepos(username, 10);
      setUserData(user);
      setRepos(repoList);
      setStatus("success");

      // Update recent searches (dedupe, keep max 5)
      setRecentSearches((prev) => {
        const updated = [username, ...prev.filter((u) => u !== username)].slice(
          0,
          5
        );
        localStorage.setItem("recentSearches", JSON.stringify(updated));
        return updated;
      });
    } catch (err) {
      setUserData(null);
      setRepos([]);
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong");
    }
  };

  // Optional: on mount, load last search
  useEffect(() => {
    if (recentSearches.length > 0) {
      handleSearch(recentSearches[0]);
    }
    // eslint-disable-next-line
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-4xl mx-auto px-4 py-6 w-full">
        <Navbar onSearch={handleSearch} recent={recentSearches} />
        {status === "loading" && (
          <div className="mt-8">
            <Loader />
          </div>
        )}

        {status === "error" && (
          <div className="mt-6 text-center text-red-500 font-medium">
            {errorMsg === "User not found"
              ? "No user found. Please check the username."
              : errorMsg}
          </div>
        )}

        {status === "success" && userData && (
          <div className="mt-6 space-y-8">
            <UserCard user={userData} />
            <RepoList repos={repos} />
          </div>
        )}

        {status === "success" && userData && repos.length === 0 && (
          <div className="mt-4 text-center text-gray-500">
            This user has no public repositories.
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;
