import { Admin, Resource } from 'react-admin';
import { dataProvider } from 'ra-data-simple-prisma';
import { ListingDescriptionList } from './pages/hardverapro/ListingDescriptionList';
import { CustomLayout } from './layout/Layout';
import { ListingList } from './pages/hardverapro/ListingList';

const App = () => (
  <Admin
    dataProvider={dataProvider('http://localhost:9999/api')}
    dashboard={undefined}
    layout={CustomLayout}
  >
    <Resource name='listingDescription' list={ListingDescriptionList} />
    <Resource name='listing' list={ListingList} />
  </Admin>
);

export default App;
