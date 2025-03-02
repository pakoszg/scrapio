import { AppBar, Layout, LayoutProps, Menu } from 'react-admin';
import { deepPurple } from '@mui/material/colors';
import { Typography } from '@mui/material';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';

const CustomAppBar = () => (
  <AppBar
    sx={{
      backgroundColor: deepPurple[700],

      '& .MuiToolbar-root': {
        justifyContent: 'space-between',
      },
    }}
  >
    <Typography
      variant='h6'
      color='inherit'
      noWrap
      sx={{ flexGrow: 2, textAlign: 'center' }}
    >
      SCRAPIO
    </Typography>
  </AppBar>
);

export const CustomMenu = () => (
  <Menu>
    <Menu.Item
      to={{
        pathname: '/macbook_air',
      }}
      primaryText='Macbook Air'
      leftIcon={<LaptopMacIcon />}
    />
    <Menu.Item
      to={{
        pathname: '/macbook_pro',
      }}
      primaryText='Macbook Pro'
      leftIcon={<LaptopMacIcon />}
    />
  </Menu>
);

export const CustomLayout = (props: LayoutProps) => {
  return (
    <Layout {...props} appBar={CustomAppBar} menu={CustomMenu}>
      {props.children}
    </Layout>
  );
};
