import { useEffect, useState } from "react";
import "../styles/users.css";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("idle"); 
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadUsers() {
      try {
        setStatus("loading");
        setError("");

        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }

        const data = await res.json();
        if (!ignore) {
          setUsers(data);
          setStatus("success");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Something went wrong");
          setStatus("error");
        }
      }
    }

    loadUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="users">
      <div className="users__container">
        <h1 className="users__title">Users</h1>
        <p className="users__subtitle">
          Data loaded from JSONPlaceholder API (name, username, email, city).
        </p>

        {status === "loading" && (
          <div className="users__state">Loading users…</div>
        )}

        {status === "error" && (
          <div className="users__error">
            <strong>Failed to load.</strong> {error}
          </div>
        )}

        {status === "success" && (
          <div className="users__grid">
            {users.map((u) => (
              <article className="userCard" key={u.id}>
                <div className="userCard__top">
                  <h2 className="userCard__name">{u.name}</h2>
                  <span className="userCard__username">@{u.username}</span>
                </div>

                <div className="userCard__row">
                  <span className="userCard__label">Email</span>
                  <a className="userCard__value" href={`mailto:${u.email}`}>
                    {u.email}
                  </a>
                </div>

                <div className="userCard__row">
                  <span className="userCard__label">City</span>
                  <span className="userCard__value">
                    {u.address?.city || "-"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
