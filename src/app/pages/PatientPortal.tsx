import { useAppointments } from '../contexts/AppointmentContext';
import { Button } from '../components/ui/button';
import { Calendar, Clock, User, Phone } from 'lucide-react';

export function PatientPortal() {
  const { appointments, cancelAppointment } = useAppointments();

  const upcomingAppointments = appointments
    .filter(apt => apt.status === 'pending' && new Date(apt.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastAppointments = appointments
    .filter(apt => new Date(apt.date) < new Date() || apt.status === 'cancelled')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen bg-secondary">
      <div className="bg-primary py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Patient Portal</h1>
          <p className="text-lg text-white/90">
            Manage your appointments and dental health records
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl mb-2">Book Appointment</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Schedule your next dental visit
            </p>
            <Button className="bg-primary hover:bg-primary/90">
              Book Now
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl mb-2">Medical Records</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Access your dental history
            </p>
            <Button variant="outline" className="border-primary text-primary">
              View Records
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl mb-2">Contact Us</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get in touch with our team
            </p>
            <Button variant="outline" className="border-primary text-primary">
              Message
            </Button>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="mb-12">
          <h2 className="text-3xl text-primary mb-6">Upcoming Appointments</h2>
          {upcomingAppointments.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-muted-foreground">No upcoming appointments scheduled.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingAppointments.map(apt => (
                <div key={apt.id} className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-primary">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        <span className="font-semibold text-lg">{apt.service}</span>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{new Date(apt.date).toLocaleDateString()} at {apt.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{apt.patientName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          <span>{apt.phone}</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                          {apt.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => cancelAppointment(apt.id)}
                        className="border-accent text-accent hover:bg-accent hover:text-white"
                      >
                        Cancel
                      </Button>
                      <Button variant="outline" size="sm" className="border-primary text-primary">
                        Reschedule
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past Appointments */}
        <div>
          <h2 className="text-3xl text-primary mb-6">Appointment History</h2>
          {pastAppointments.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-muted-foreground">No appointment history available.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pastAppointments.slice(0, 5).map(apt => (
                <div key={apt.id} className="bg-white rounded-lg shadow p-6 opacity-75">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-5 h-5 text-muted-foreground" />
                        <span className="font-semibold">{apt.service}</span>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{new Date(apt.date).toLocaleDateString()} at {apt.time}</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <span className={`inline-block text-xs px-2 py-1 rounded ${
                          apt.status === 'cancelled' 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {apt.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
