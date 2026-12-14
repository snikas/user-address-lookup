import { useState, useEffect } from 'react';
import Stack from '@mui/material/Stack';
import TypeAhead, { type UserOption } from './components/TypeAhead';
import AddressCard from './components/AddressCard';
import fetchUsers, { type User } from './api/usersService';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedUser, setSelectedUser] = useState<UserOption | null>(null);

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
    <Stack
      component="main"
      spacing={3}
      sx={{
        minHeight: '100svh',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <TypeAhead
        users={users}
        isLoading={isLoading}
        error={error}
        onSelect={setSelectedUser}
      />
      {selectedUser && <AddressCard {...selectedUser} />}
    </Stack>
  );
}

export default App;
