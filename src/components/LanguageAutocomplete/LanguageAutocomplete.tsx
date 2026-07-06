import { Autocomplete, TextField } from '@mui/material';
import type { LanguageOption } from '../../types/language';
import { formatLanguageLabel } from '../../utils/languageList';

interface LanguageAutocompleteProps {
  label: string;
  options: LanguageOption[];
  value: LanguageOption | null;
  onChange: (value: LanguageOption | null) => void;
  disableAutoDetect?: boolean;
}

export function LanguageAutocomplete({
  label,
  options,
  value,
  onChange,
  disableAutoDetect = false,
}: LanguageAutocompleteProps) {
  const filteredOptions = disableAutoDetect
    ? options.filter((option) => option.code !== 'auto')
    : options;

  return (
    <Autocomplete
      options={filteredOptions}
      value={value}
      onChange={(_, nextValue) => onChange(nextValue)}
      getOptionLabel={formatLanguageLabel}
      isOptionEqualToValue={(option, selected) => option.code === selected.code}
      filterOptions={(items, state) => {
        const query = state.inputValue.trim().toLowerCase();
        if (!query) {
          return items;
        }

        return items.filter((item) => {
          const haystack = [item.code, item.name, ...(item.aliases ?? [])].join(' ').toLowerCase();
          return haystack.includes(query);
        });
      }}
      renderInput={(params) => <TextField {...params} label={label} required />}
      fullWidth
    />
  );
}
