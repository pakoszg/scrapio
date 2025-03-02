/* eslint-disable @typescript-eslint/no-unused-vars */

import { TextField as MuiTextField } from '@mui/material';
import { useState } from 'react';
import { useListContext } from 'react-admin';

export const SearchInput = ({
  searchFields,
  alwaysOn: _,
  listContext,
}: {
  searchFields: string[];
  alwaysOn: boolean;
  listContext: ReturnType<typeof useListContext>;
}) => {
  const searchObject: { [key: string]: { contains: string; mode: string } } =
    {};

  const { filterValues, setFilters } = listContext;

  const [search, setSearch] = useState('');

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);

    if (search === '') {
      setFilters(filterValues);
    } else {
      searchFields.forEach((field) => {
        searchObject[field] = { contains: search, mode: 'insensitive' };
      });

      setFilters({ ...filterValues, where: searchObject });
    }
  };

  const source = JSON.stringify(searchObject);

  return (
    <MuiTextField
      sx={{
        width: '160px',
        marginBottom: '4px',
        marginTop: '8px',
      }}
      id='filled-basic'
      value={search}
      defaultValue={''}
      onChange={onChange}
      resource={source}
      label='Search'
    />
  );
};
