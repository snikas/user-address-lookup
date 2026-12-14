import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import type { User } from '../api/usersService';

interface TypeAheadProps {
  users: User[];
  isLoading: boolean;
  error: string | null;
}

export default function TypeAhead({ users, isLoading, error }: TypeAheadProps) {
  return (
    <Autocomplete
      disablePortal
      options={users}
      getOptionLabel={(user) => user.name}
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
    />
  );
}
