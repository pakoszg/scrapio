import { Admin, Resource } from 'react-admin';
import { dataProvider } from 'ra-data-simple-prisma';
import { ListingDescriptionList } from './pages/hardverapro/ListingDetailsList';

const App = () => (
  <Admin
    dataProvider={dataProvider('http://localhost:9999/api')}
    dashboard={undefined}
  >
    <Resource name='listingDescription' list={ListingDescriptionList} />
  </Admin>
);

export default App;
