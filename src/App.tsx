import './App.css';
import { useState, useEffect } from 'react';
import TypeAhead from './components/TypeAhead';
import fetchUsers, { type User } from './api/usersService';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchUsers(controller.signal)
      .then((result) => {
        setUsers(result);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError("Couldn't load people. Please try again later.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="center">
      <TypeAhead users={users} isLoading={isLoading} error={error} />
    </section>
  );
}

export default App;
