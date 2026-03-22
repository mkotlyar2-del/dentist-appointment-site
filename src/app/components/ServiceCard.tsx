import { Link } from 'react-router';
import { Service } from '../data/services';
import { Clock, DollarSign } from 'lucide-react';
import { Button } from './ui/button';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const bgColor = 
    service.category === 'general' ? 'bg-primary/10 border-primary/20' :
    service.category === 'cosmetic' ? 'bg-secondary border-secondary/40' :
    'bg-accent/10 border-accent/20';

  const iconColor = 
    service.category === 'general' ? 'bg-primary' :
    service.category === 'cosmetic' ? 'bg-primary/80' :
    'bg-accent/80';

  return (
    <div className={`bg-white rounded-lg p-6 shadow-sm border-2 ${bgColor} hover:shadow-lg transition-all duration-300`}>
      <div className={`w-16 h-16 ${iconColor} rounded-full flex items-center justify-center text-3xl mb-4`}>
        {service.icon}
      </div>
      
      <h3 className="text-xl mb-2">{service.name}</h3>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {service.description}
      </p>

      <div className="flex items-center gap-4 text-sm text-foreground mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4 text-primary" />
          <span>{service.duration}</span>
        </div>
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4 text-primary" />
          <span className="font-semibold">{service.price}</span>
        </div>
      </div>

      <Link to="/book">
        <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
          Book This Service
        </Button>
      </Link>
    </div>
  );
}
