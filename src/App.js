import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css"; 

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newUser = { name, email };

    try {
      await axios.post("http://127.0.0.1:5000/add-user", newUser);
      setUsers([...users, newUser]);
      setName("");
      setEmail("");
    } catch (err) {
      console.error("Error adding user:", err);
      alert("Error adding user. Check if backend is running.");
    }
  };

  return (
    <div className="container">
      <h1 className="title">User Management System</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Add User</button>
      </form>

      <h2 className="list-title">Users List</h2>
      <div className="user-list">
        {users.length === 0 ? (
          <p className="empty">No users yet. Add one above 🌸</p>
        ) : (
          users.map((user, index) => (
            <div className="user-card" key={index}>
              <p><strong>{user.name}</strong></p>
              <p className="email">{user.email}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
