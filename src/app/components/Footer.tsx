import { Link } from 'react-router';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary border-t-4 border-primary mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Office Hours */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-primary" />
              <h4 className="text-primary">Office Hours</h4>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li className="flex justify-between">
                <span>Monday - Friday:</span>
                <span className="font-medium">8 AM - 6 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span className="font-medium">9 AM - 2 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-medium">Closed</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-primary mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-foreground">
              <li>
                <a href="#" className="flex items-start gap-2 hover:text-primary transition-colors">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>123 Dental Street<br />Suite 100, Medical Plaza<br />New York, NY 10001</span>
                </a>
              </li>
              <li>
                <a href="tel:+15551234567" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>(555) 123-4567</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@apexdental.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>info@apexdental.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services" className="text-foreground hover:text-primary transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-foreground hover:text-primary transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/portal" className="text-foreground hover:text-primary transition-colors">
                  Patient Portal
                </Link>
              </li>
              <li>
                <Link to="/book" className="text-foreground hover:text-primary transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Emergency */}
          <div>
            <h4 className="text-primary mb-4">Connect With Us</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="text-primary hover:text-primary/70 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary hover:text-primary/70 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary hover:text-primary/70 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <div className="bg-white border-2 border-accent rounded-lg p-4">
              <p className="text-accent font-semibold text-sm mb-2">24/7 Dental Emergencies</p>
              <a href="tel:+15559111234" className="text-lg font-bold text-primary hover:text-primary/80">
                (555) 911-1234
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 mt-8 pt-8 text-center text-sm text-foreground">
          © 2026 Apex Dental. All rights reserved. | <Link to="/privacy" className="hover:text-primary">Privacy Policy</Link> | <Link to="/terms" className="hover:text-primary">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
