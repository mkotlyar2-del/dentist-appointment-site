import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { services, timeSlots } from '../data/services';
import { useAppointments } from '../contexts/AppointmentContext';
import { toast } from 'sonner';

interface AppointmentWidgetProps {
  inline?: boolean;
}

export function AppointmentWidget({ inline = false }: AppointmentWidgetProps) {
  const navigate = useNavigate();
  const { addAppointment } = useAppointments();
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    patientName: '',
    phone: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.service || !formData.date || !formData.time || !formData.patientName || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    addAppointment({
      patientName: formData.patientName,
      phone: formData.phone,
      email: formData.email,
      service: formData.service,
      date: formData.date,
      time: formData.time
    });

    toast.success('Appointment request submitted! We\'ll contact you shortly to confirm.');
    
    // Reset form
    setFormData({
      service: '',
      date: '',
      time: '',
      patientName: '',
      phone: '',
      email: ''
    });

    if (!inline) {
      setTimeout(() => navigate('/'), 2000);
    }
  };

  const containerClass = inline 
    ? "bg-white rounded-lg shadow-xl p-6 md:p-8 border-2 border-primary/20" 
    : "bg-white rounded-lg shadow-lg p-6 md:p-8";

  return (
    <div className={containerClass}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <Calendar className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-2xl text-primary">Book an Appointment</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Service Selection */}
        <div>
          <Label htmlFor="service">Service *</Label>
          <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {services.map(service => (
                <SelectItem key={service.id} value={service.name}>
                  {service.icon} {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="date">Preferred Date *</Label>
            <Input
              type="date"
              id="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <Label htmlFor="time">Preferred Time *</Label>
            <Select value={formData.time} onValueChange={(value) => setFormData({...formData, time: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map(slot => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Patient Information */}
        <div>
          <Label htmlFor="patientName">Full Name *</Label>
          <Input
            type="text"
            id="patientName"
            placeholder="John Doe"
            value={formData.patientName}
            onChange={(e) => setFormData({...formData, patientName: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              type="tel"
              id="phone"
              placeholder="(555) 123-4567"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div>
            <Label htmlFor="email">Email (Optional)</Label>
            <Input
              type="email"
              id="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>

        <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-lg py-6">
          Confirm Request
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          * Required fields. We'll contact you within 24 hours to confirm your appointment.
        </p>
      </form>
    </div>
  );
}
