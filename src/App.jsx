import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [searchUser, setSearchUser] = useState("");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!searchUser) return;

    const fetchUser = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://api.github.com/users/${searchUser}`
        );

        if (!response.ok) {
          throw new Error("User does not exist");
        }

        const data = await response.json();

        setUser({
          image: data.avatar_url,
          name: data.name,
          username: data.login,
          bio: data.bio,
          followers: data.followers,
          following: data.following,
          repos: data.public_repos,
          location: data.location,
          profile: data.html_url,
        });
      } catch (err) {
        setUser(null);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [searchUser]);

  const handleSearch = () => {
    if (!inputValue.trim()) return;

    setSearchUser(inputValue.trim());
    setInputValue("");
  };

  return (
    <div className="container">
      <h1>GitHub User Finder</h1>

      <div className="searchBox">
        <input
          type="text"
          placeholder="Enter GitHub Username"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      {user && (
        <div className="card">
          <img src={user.image} alt={user.username} />

          <h2>{user.name || "No Name"}</h2>

          <h3>@{user.username}</h3>

          <p>{user.bio || "No bio available"}</p>

          <div className="info">
            <div>
              <h4>{user.followers}</h4>
              <span>Followers</span>
            </div>

            <div>
              <h4>{user.following}</h4>
              <span>Following</span>
            </div>

            <div>
              <h4>{user.repos}</h4>
              <span>Repos</span>
            </div>
          </div>

          <p>📍 {user.location || "Unknown"}</p>

          <a
            href={user.profile}
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub
          </a>
        </div>
      )}
    </div>
  );
}

export default App;