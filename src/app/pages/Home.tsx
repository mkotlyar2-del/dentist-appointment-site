import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { ServiceCard } from '../components/ServiceCard';
import { AppointmentWidget } from '../components/AppointmentWidget';
import { services } from '../data/services';
import { Shield, Award, Clock, Heart } from 'lucide-react';

export function Home() {
  const featuredServices = services.filter(s => ['1', '3', '4'].includes(s.id));

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(25, 118, 210, 0.15), rgba(25, 118, 210, 0.15)), url('https://images.unsplash.com/photo-1598256989800-fe5f95da9787?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWMlMjBvZmZpY2UlMjBicmlnaHR8ZW58MXx8fHwxNzc0MjE1OTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      >
        <div className="text-center z-10 px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl mb-6 text-primary">
            Your Brightest Smile Starts Here
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-foreground">
            Comprehensive dental care for the whole family
          </p>
          <Link to="/book">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-10 py-7">
              Schedule Visit
            </Button>
          </Link>
        </div>
      </section>

      {/* Appointment Widget Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <AppointmentWidget inline />
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-primary mb-4">Why Choose Apex Dental?</h2>
          <p className="text-lg text-muted-foreground">
            Experience dental care that puts your comfort and health first
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl mb-2">Safe & Sterile</h3>
            <p className="text-muted-foreground">
              State-of-the-art sterilization and infection control protocols
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl mb-2">Expert Care</h3>
            <p className="text-muted-foreground">
              Highly trained dentists with years of experience
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl mb-2">Flexible Hours</h3>
            <p className="text-muted-foreground">
              Evening and weekend appointments available
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl mb-2">Patient First</h3>
            <p className="text-muted-foreground">
              Compassionate care tailored to your individual needs
            </p>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-primary mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive dental solutions for every need
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {featuredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center border-l-4 border-primary">
          <p className="text-xl text-foreground italic mb-6">
            "Apex Dental completely transformed my smile! The staff is professional, caring, and the facility is spotless. I actually look forward to my dental appointments now!"
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-2xl">
              😊
            </div>
            <div className="text-left">
              <p className="font-semibold text-primary">Sarah Johnson</p>
              <p className="text-sm text-muted-foreground">Patient since 2023</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-accent text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Dental Emergency?</h2>
          <p className="text-xl mb-6">We're here to help 24/7</p>
          <a href="tel:+15559111234">
            <Button size="lg" variant="secondary" className="bg-white text-accent hover:bg-white/90">
              Call Emergency Line: (555) 911-1234
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
