import { Breadcrumbs, Typography, Link } from '@mui/material';
import { useNavigate, useLocation } from 'react-router';

const Breadcrumb = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathnames = location.pathname.split('/').filter(x => x);

  //   const formatLabel = (value: string) => {
  //     return value.replace('-', ' ').replace(/\b\w/g, char => char.toUpperCase());
  //   };

  const crumbName = (element: string) => {
    if (element.startsWith('properties')) {
      return 'Details';
    } else return element.replace(/-/g, ' ').toUpperCase();
  };

  return (
    <Breadcrumbs
      maxItems={1}
      separator={<span style={{ color: '#fff', fontSize: '1.2rem' }}>/</span>}
      aria-label="breadcrumb"
    >
      <Link
        underline="hover"
        sx={{ cursor: 'pointer', color: '#fff' }}
        onClick={() => navigate('/')}
      >
        Home
      </Link>

      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;

        return isLast ? (
          <Typography key={to} sx={{ color: '#fff', fontWeight: 600 }}>
            {crumbName(value)}
          </Typography>
        ) : (
          <Link
            key={to}
            underline="hover"
            sx={{ cursor: 'pointer', color: '#fff' }}
            onClick={() => navigate(to)}
          >
            {crumbName(value)}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

export default Breadcrumb;
