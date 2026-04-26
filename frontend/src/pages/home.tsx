import { useAppSelector } from '../services/hooks';
import LandlordPage from './landlord';
import TenantPage from './tenant';

const Home = () => {
  const user = useAppSelector(state => state.auth.user);
  
  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {user && user.role === 'landlord' ?
        <LandlordPage /> : <TenantPage />}
    </>
  );
};

export default Home;
