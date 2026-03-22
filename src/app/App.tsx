import { RouterProvider } from 'react-router';
import { AppointmentProvider } from './contexts/AppointmentContext';
import { Toaster } from './components/ui/sonner';
import { router } from './routes';

export default function App() {
  return (
    <AppointmentProvider>
      <RouterProvider router={router} />
      <Toaster />
    </AppointmentProvider>
  );
}
