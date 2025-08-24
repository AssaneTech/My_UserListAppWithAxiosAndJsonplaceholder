import { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  // REQUIRED: save data into listOfUSer state
  const [listOfUSer, setListOfUSer] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get data from jsonplaceholder inside useEffect
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setListOfUSer(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load users");
        setLoading(false);
        console.error(err);
      });
  }, []);

  if (loading) return <div className="card">Loading users…</div>;
  if (error) return <div className="card error">{error}</div>;

  // Map listOfUSer to display the list on screen
  return (
    <div className="card">
      <h1>Users</h1>
      <ul className="users">
        {listOfUSer.map((u) => (
          <li key={u.id} className="user">
            <h2>{u.name}</h2>
            <p>
              <strong>Username:</strong> {u.username}
            </p>
            <p>
              <strong>Email:</strong> {u.email}
            </p>
            <p>
              <strong>Website:</strong> {u.website}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
