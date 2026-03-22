import { Link } from 'react-router';
import { Phone } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl">
              🦷
            </div>
            <div>
              <div className="text-2xl text-primary" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Apex Dental
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/services" className="text-foreground hover:text-primary transition-colors">
              Services
            </Link>
            <Link to="/team" className="text-foreground hover:text-primary transition-colors">
              Meet the Team
            </Link>
            <Link to="/portal" className="text-foreground hover:text-primary transition-colors">
              Patient Portal
            </Link>
            <Link to="/locations" className="text-foreground hover:text-primary transition-colors">
              Locations
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <a href="tel:911" className="hidden sm:flex items-center gap-2 text-accent hover:text-accent/80 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-semibold">Emergency Call</span>
            </a>
            <Link to="/book">
              <Button className="bg-primary hover:bg-primary/90">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
