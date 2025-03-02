import {
  Datagrid,
  DateField,
  List,
  NumberField,
  SearchInput,
  TextField,
} from 'react-admin';

export const ListingDescriptionList = () => {
  const filters = [<SearchInput source='description' alwaysOn />];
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
