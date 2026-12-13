import Header from '../Header';
import { Outlet } from 'react-router-dom';
import Footer from './../Footer';

export default function MasterLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
        <Footer />
    </>
  );
}
