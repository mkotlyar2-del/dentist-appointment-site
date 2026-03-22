import { useState } from 'react';
import { ServiceCard } from '../components/ServiceCard';
import { services } from '../data/services';
import { Button } from '../components/ui/button';

export function Services() {
  const [filter, setFilter] = useState<'all' | 'general' | 'cosmetic' | 'surgical'>('all');

  const filteredServices = filter === 'all' 
    ? services 
    : services.filter(s => s.category === filter);

  return (
    <div className="min-h-screen">
      <div className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl text-primary mb-4">Our Services</h1>
          <p className="text-lg text-muted-foreground">
            Comprehensive dental care tailored to your needs
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'bg-primary' : 'border-primary text-primary'}
          >
            All Services
          </Button>
          <Button
            variant={filter === 'general' ? 'default' : 'outline'}
            onClick={() => setFilter('general')}
            className={filter === 'general' ? 'bg-primary' : 'border-primary text-primary'}
          >
            General Dentistry
          </Button>
          <Button
            variant={filter === 'cosmetic' ? 'default' : 'outline'}
            onClick={() => setFilter('cosmetic')}
            className={filter === 'cosmetic' ? 'bg-primary' : 'border-primary text-primary'}
          >
            Cosmetic
          </Button>
          <Button
            variant={filter === 'surgical' ? 'default' : 'outline'}
            onClick={() => setFilter('surgical')}
            className={filter === 'surgical' ? 'bg-primary' : 'border-primary text-primary'}
          >
            Oral Surgery
          </Button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-secondary rounded-lg p-8">
          <h2 className="text-2xl text-primary mb-4">Insurance & Payment Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-foreground">
            <div>
              <h3 className="font-semibold mb-2">We Accept</h3>
              <ul className="space-y-1 text-sm">
                <li>✓ Most major insurance plans</li>
                <li>✓ Flexible payment plans</li>
                <li>✓ CareCredit financing</li>
                <li>✓ HSA and FSA cards</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What to Expect</h3>
              <ul className="space-y-1 text-sm">
                <li>✓ Comprehensive initial consultation</li>
                <li>✓ Personalized treatment plans</li>
                <li>✓ Advanced diagnostic technology</li>
                <li>✓ Comfortable, modern facilities</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
