import React, { useEffect, useState } from 'react';
import UserCard from './UserCard';
import './App.css';

const apiConstStatus ={
  initial : "INTIAL",
  success : "SUCCESS",
  in_progress : "IN_PROGRESS",
}

function App(){
  const [status, setStatus] = useState(apiConstStatus.initial);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setStatus(apiConstStatus.in_progress)
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        setStatus(apiConstStatus.success)
        if (mounted) setUsers(data);
      } catch (err) {
        if (mounted) setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const renderLoading = () => (
    <div className="centered-spinner">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  const renderSuccess=()=> (
    <div className="container py-4">
      <h1 className="mb-4">User Profiles</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row">
        {users.map(user => (
          <div className="col-md-4 mb-4" key={user.id}>
            <UserCard user={user} />
          </div>
        ))}
      </div>
    </div>
  );

  if (loading || status === apiConstStatus.in_progress) return renderLoading();
  if (status === apiConstStatus.initial) return null;
  return renderSuccess();
}

export default App;
