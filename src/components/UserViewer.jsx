import React, { useState, useEffect } from 'react';

export const UserViewer = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/user')
      .then(res => {
        if (!res.ok) throw new Error('Network error failed');
        return res.json();
      })
      .then(data => setUser(data.name))
      .catch(err => setError(err.message));
  }, []);

  if (error) return <p>Error: {error}</p>;
  if (!user) return <p>Fetching Profile...</p>;
  return <h2>Welcome, {user}</h2>;
};