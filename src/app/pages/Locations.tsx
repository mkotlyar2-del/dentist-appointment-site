import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { Button } from '../components/ui/button';

const locations = [
  {
    id: 1,
    name: 'Apex Dental - Manhattan',
    address: '123 Dental Street, Suite 100',
    city: 'New York, NY 10001',
    phone: '(555) 123-4567',
    hours: {
      weekday: 'Mon-Fri: 8 AM - 6 PM',
      saturday: 'Saturday: 9 AM - 2 PM',
      sunday: 'Sunday: Closed'
    },
    mapUrl: '#'
  },
  {
    id: 2,
    name: 'Apex Dental - Brooklyn',
    address: '456 Health Avenue, Floor 2',
    city: 'Brooklyn, NY 11201',
    phone: '(555) 234-5678',
    hours: {
      weekday: 'Mon-Fri: 9 AM - 7 PM',
      saturday: 'Saturday: 10 AM - 3 PM',
      sunday: 'Sunday: Closed'
    },
    mapUrl: '#'
  },
  {
    id: 3,
    name: 'Apex Dental - Queens',
    address: '789 Care Boulevard, Suite 300',
    city: 'Queens, NY 11354',
    phone: '(555) 345-6789',
    hours: {
      weekday: 'Mon-Fri: 8 AM - 6 PM',
      saturday: 'Saturday: 9 AM - 1 PM',
      sunday: 'Sunday: Closed'
    },
    mapUrl: '#'
  }
];

export function Locations() {
  return (
    <div className="min-h-screen">
      <div className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl text-primary mb-4">Our Locations</h1>
          <p className="text-lg text-muted-foreground">
            Find an Apex Dental office near you
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {locations.map(location => (
            <div key={location.id} className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-secondary hover:border-primary transition-colors">
              {/* Map Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center">
                <MapPin className="w-16 h-16 text-primary" />
              </div>

              <div className="p-6">
                <h2 className="text-xl text-primary mb-4">{location.name}</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p>{location.address}</p>
                      <p>{location.city}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <a href={`tel:${location.phone}`} className="text-sm text-primary hover:underline">
                      {location.phone}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p>{location.hours.weekday}</p>
                      <p>{location.hours.saturday}</p>
                      <p>{location.hours.sunday}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Book Appointment
                  </Button>
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 bg-primary text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl mb-4">Can't find a location near you?</h2>
          <p className="mb-6">
            We're constantly expanding to serve more communities. Let us know where you'd like to see us next!
          </p>
          <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}
