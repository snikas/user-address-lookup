import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import type { User } from "../api/usersService";

interface TypeAheadProps {
  users: User[];
  isLoading: boolean;
}

export default function TypeAhead({ users, isLoading }: TypeAheadProps) {
  return (
    <Autocomplete
      disablePortal
      options={users}
      getOptionLabel={(user) => user.name}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Person" />}
      loading={isLoading}
      getOptionKey={(user) => user.id}
    />
  );
}
