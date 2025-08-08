const BASE = "https://api.github.com";

export async function fetchUser(username) {
  const res = await fetch(`${BASE}/users/${username}`);
  if (!res.ok) {
    throw new Error("User not found");
  }
  return res.json();
}

export async function fetchRepos(username, per_page = 10) {
  const res = await fetch(
    `${BASE}/users/${username}/repos?sort=updated&per_page=${per_page}`
  );
  if (!res.ok) {
    return [];
  }
  return res.json();
}
