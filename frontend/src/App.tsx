import {
  Admin,
  CustomRoutes,
  Resource,
  ResourceContextProvider,
} from 'react-admin';
import { dataProvider } from 'ra-data-simple-prisma';
import { Route } from 'react-router-dom';

import { CustomLayout } from './layout/Layout';
import { ListingList } from './pages/hardverapro/ListingList';
import listings from './pages/hardverapro';

const App = () => (
  <Admin
    dataProvider={dataProvider('http://localhost:9999/api')}
    dashboard={undefined}
    layout={CustomLayout}
  >
    <Resource name='listing' {...listings} />
    <CustomRoutes>
      <Route
        path='/macbook_air'
        element={
          <ResourceContextProvider value='listing'>
            <ListingList filter={{ product_type: 'macbook_air' }} />
          </ResourceContextProvider>
        }
      />
      <Route
        path='/macbook_pro'
        element={
          <ResourceContextProvider value='listing'>
            <ListingList filter={{ product_type: 'macbook_pro' }} />
          </ResourceContextProvider>
        }
      />
    </CustomRoutes>
  </Admin>
);

export default App;
