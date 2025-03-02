import { AppBar, Layout, LayoutProps } from 'react-admin';
import { deepPurple } from '@mui/material/colors';
import { Typography } from '@mui/material';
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
      Hardverapro scraper
    </Typography>
  </AppBar>
);

export const CustomLayout = (props: LayoutProps) => {
  return (
    <Layout {...props} appBar={CustomAppBar}>
      {props.children}
    </Layout>
  );
};
