import { useMemo } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import type { User } from '../api/usersService';
import { parseName, formatName } from '../utils';

export type UserOption = User & { label: string };

interface TypeAheadProps {
  users: User[];
  isLoading: boolean;
  error: string | null;
  onSelect: (user: UserOption | null) => void;
}

export default function TypeAhead({
  users,
  isLoading,
  error,
  onSelect,
}: TypeAheadProps) {
  const options = useMemo(
    () =>
      users
        .map((user) => ({ user, parts: parseName(user.name) }))
        .sort(
          (a, b) =>
            a.parts.last.localeCompare(b.parts.last) ||
            a.parts.first.localeCompare(b.parts.first),
        )
        .map(({ user, parts }) => ({ ...user, label: formatName(parts) })),
    [users],
  );

  return (
    <Autocomplete
      disablePortal
      options={options}
      getOptionLabel={(user) => user.label}
      sx={{ width: 300 }}
      loading={isLoading}
      getOptionKey={(user) => user.id}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Person"
          error={Boolean(error)}
          helperText={error}
        />
      )}
      onChange={(_event, value) => onSelect(value)}
    />
  );
}
