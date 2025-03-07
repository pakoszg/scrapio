import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  UrlField,
} from 'react-admin';

export const ListingShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source='title' />
        <DateField source='posted_at' showTime />
        <NumberField
          source='price'
          options={{ style: 'currency', currency: 'HUF' }}
        />
        <TextField source='description' />
        <TextField source='location' />
        <UrlField source='url' />
      </SimpleShowLayout>
    </Show>
  );
};
