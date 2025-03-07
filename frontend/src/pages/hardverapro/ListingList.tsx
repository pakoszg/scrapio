import {
  Datagrid,
  DateField,
  List,
  NumberField,
  SelectInput,
  ShowButton,
  TextField,
  UrlField,
  useListController,
} from 'react-admin';

import { SearchInput } from '../../components/SearchInput';

export const ListingList = ({
  filter,
}: {
  filter: { product_type: string };
}) => {
  const listContext = useListController();

  const filters = [
    <SearchInput searchFields={['title']} listContext={listContext} alwaysOn />,
    <SelectInput source='website' choices={['hardverapro.hu']} alwaysOn />,
  ];

  return (
    <List
      filters={filters}
      filter={filter}
      sort={{ field: 'posted_at', order: 'DESC' }}
      sx={{
        '& .MuiTableCell-root': {
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: '200px',
        },
      }}
    >
      <Datagrid bulkActionButtons={false}>
        <DateField source='posted_at' />
        <TextField source='title' />
        <TextField source='website' />
        <UrlField source='url' />
        <TextField source='product_type' />
        <NumberField
          source='price'
          options={{ style: 'currency', currency: 'HUF' }}
        />
        <TextField source='location' />
        <ShowButton />
      </Datagrid>
    </List>
  );
};
