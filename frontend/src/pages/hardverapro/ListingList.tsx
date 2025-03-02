import { Datagrid, List, NumberField, TextField } from 'react-admin';

export const ListingList = () => {
  return (
    <List>
      <Datagrid bulkActionButtons={false}>
        <TextField source='title' />
        <NumberField
          source='price'
          options={{ style: 'currency', currency: 'HUF' }}
        />
        <TextField source='location' />
      </Datagrid>
    </List>
  );
};
