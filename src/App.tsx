import './App.css';
import { useState, useEffect } from 'react';
import TypeAhead from './components/TypeAhead';
import fetchUsers, { type User } from './api/usersService';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetchUsers(controller.signal)
      .then((result) => {
        setUsers(result);
      })
      .catch(() => {
        // Cancelled or failed: keep the list empty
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
      <TypeAhead users={users} isLoading={isLoading} />
    </section>
  );
}

export default App;
