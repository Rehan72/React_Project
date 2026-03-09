import { useState, useEffect } from 'react';
import { useQuery, gql } from '@apollo/client';
import Login from './components/Login';
import Signup from './components/Signup';

const ME_QUERY = gql`
  query Me {
    me {
      id
      name
      email
      role
    }
  }
`;

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('login'); // 'login' or 'signup'
  const { data, loading, error } = useQuery(ME_QUERY, {
    skip: !token,
  });

  useEffect(() => {
    if (token) {
      // Set auth header
      // Apollo client should handle it, but for simplicity
    }
  }, [token]);

  const handleLogin = (newToken) => {
    setToken(newToken);
  };

  const handleSignup = (newToken) => {
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  if (token && data?.me) {
    return (
      <div>
        <h1>Welcome, {data.me.name}!</h1>
        <p>Role: {data.me.role}</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => setView('login')}>Login</button>
      <button onClick={() => setView('signup')}>Signup</button>
      {view === 'login' ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Signup onSignup={handleSignup} />
      )}
    </div>
  );
}

export default App;
