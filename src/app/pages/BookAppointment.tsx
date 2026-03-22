import { AppointmentWidget } from '../components/AppointmentWidget';
import { Phone, MapPin, Clock } from 'lucide-react';

export function BookAppointment() {
  return (
    <div className="min-h-screen bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl text-primary mb-4">Book Your Appointment</h1>
          <p className="text-lg text-muted-foreground">
            Schedule your visit in just a few simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Appointment Widget */}
          <div className="lg:col-span-2">
            <AppointmentWidget />
          </div>

          {/* Contact Information Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl text-primary mb-4">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Phone</p>
                    <a href="tel:+15551234567" className="text-primary hover:underline">
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Location</p>
                    <p className="text-sm text-muted-foreground">
                      123 Dental Street<br />
                      Suite 100, Medical Plaza<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Office Hours</p>
                    <p className="text-sm text-muted-foreground">
                      Mon-Fri: 8 AM - 6 PM<br />
                      Saturday: 9 AM - 2 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl mb-2">Have a Dental Emergency?</h3>
              <p className="text-sm mb-4">
                Call our 24/7 emergency line for immediate assistance
              </p>
              <a 
                href="tel:+15559111234" 
                className="block w-full bg-white text-accent text-center py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
              >
                (555) 911-1234
              </a>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg text-primary mb-3">What to Bring</h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li>✓ Photo ID</li>
                <li>✓ Insurance card</li>
                <li>✓ List of current medications</li>
                <li>✓ Previous dental records (if available)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl text-primary mb-6">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">How do I prepare for my first visit?</h4>
              <p className="text-sm text-muted-foreground">
                Bring your insurance information, a list of medications, and any dental records from your previous dentist. Arrive 10-15 minutes early to complete paperwork.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Do you accept my insurance?</h4>
              <p className="text-sm text-muted-foreground">
                We accept most major dental insurance plans. Contact our office to verify your specific coverage.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What if I need to cancel?</h4>
              <p className="text-sm text-muted-foreground">
                Please call us at least 24 hours in advance to cancel or reschedule your appointment.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Do you offer payment plans?</h4>
              <p className="text-sm text-muted-foreground">
                Yes! We offer flexible payment plans and accept CareCredit financing for your convenience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
