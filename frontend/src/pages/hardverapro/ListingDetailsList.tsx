import { Datagrid, DateField, List, TextField } from 'react-admin';

export const ListingDescriptionList = () => {
  return (
    <List>
      <Datagrid>
        <DateField source='created_at' showTime />
        <TextField source='title' />
        <TextField source='description' />
        <TextField source='price' />
        <TextField source='details' />
        <TextField source='location' />
        <DateField source='posted_at' />
      </Datagrid>
    </List>
  );
};
