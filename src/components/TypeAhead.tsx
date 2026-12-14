import { useMemo } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import match from 'autosuggest-highlight/match';
import parse from 'autosuggest-highlight/parse';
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
      renderOption={(props, option, { inputValue }) => {
        // key must be passed directly, not spread, so React can see it
        const { key, ...optionProps } = props;
        // insideWords matches MUI's default filter, which finds the
        // typed text anywhere in the label, not only at the start of a word
        const parts = parse(
          option.label,
          match(option.label, inputValue, { insideWords: true }),
        );

        return (
          // aria-label keeps the accessible name as the whole label, not
          // pieces split at the highlight
          <li key={key} {...optionProps} aria-label={option.label}>
            {parts.map((part, index) => (
              <span
                key={index}
                style={{ fontWeight: part.highlight ? 700 : 400 }}
              >
                {part.text}
              </span>
            ))}
          </li>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Name"
          error={Boolean(error)}
          helperText={error}
        />
      )}
      onChange={(_event, value) => onSelect(value)}
    />
  );
}
