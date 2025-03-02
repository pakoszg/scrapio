/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Datagrid,
  DateField,
  List,
  NumberField,
  TextField,
  useListContext,
} from 'react-admin';

import { TextField as MuiTextField } from '@mui/material';
import { useState } from 'react';

const CustomSearchInput = ({
  searchFields,
  alwaysOn: _,
}: {
  searchFields: string[];
  alwaysOn: boolean;
}) => {
  const searchObject: { [key: string]: { contains: string; mode: string } } =
    {};
  const { setFilters } = useListContext();

  const [search, setSearch] = useState('');

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);

    if (search === '') {
      setFilters({});
    } else {
      searchFields.forEach((field) => {
        searchObject[field] = { contains: search, mode: 'insensitive' };
      });

      setFilters({ where: searchObject });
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

export const ListingDescriptionList = () => {
  const filters = [
    <CustomSearchInput searchFields={['description']} alwaysOn />,
  ];
  return (
    <List filters={filters} sort={{ field: 'posted_at', order: 'DESC' }}>
      <Datagrid bulkActionButtons={false}>
        <DateField source='posted_at' label='Posted' />
        <TextField source='description' />
        <NumberField
          source='price'
          options={{ style: 'currency', currency: 'HUF' }}
        />
        <TextField source='location' />
      </Datagrid>
    </List>
  );
};
