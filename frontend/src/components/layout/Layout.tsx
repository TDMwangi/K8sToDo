import { Outlet } from 'react-router-dom';

import { Header } from '../ui/shared/Header';
import { Footer } from '../ui/shared/Footer';

export const Layout = () => {
  return (
    <div>
      <Header />
      <div className="bg-[linear-gradient(45deg,var(--tw-gradient-stops))] from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
};
