import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { BookAppointment } from './pages/BookAppointment';
import { Team } from './pages/Team';
import { PatientPortal } from './pages/PatientPortal';
import { Locations } from './pages/Locations';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'services', Component: Services },
      { path: 'book', Component: BookAppointment },
      { path: 'team', Component: Team },
      { path: 'portal', Component: PatientPortal },
      { path: 'locations', Component: Locations },
      { path: '*', Component: NotFound },
    ],
  },
]);
