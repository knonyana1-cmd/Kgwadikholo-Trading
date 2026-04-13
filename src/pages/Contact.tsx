import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '../components/ui/dialog';
import { MapPin, Phone, Mail, Clock, AlertCircle, Loader2, PhoneCall } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isCallbackSubmitting, setIsCallbackSubmitting] = useState(false);
  const [isCallbackSuccess, setIsCallbackSuccess] = useState(false);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    urgency: '',
    service: '',
    details: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name and Company are required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.location) newErrors.location = 'Please select a location';
    if (!formData.urgency) newErrors.urgency = 'Please select an urgency level';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.details.trim()) newErrors.details = 'Please provide project details';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', location: '', urgency: '', service: '', details: '' });
    }, 1500);
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCallbackSubmitting(true);
    setTimeout(() => {
      setIsCallbackSubmitting(false);
      setIsCallbackSuccess(true);
      setTimeout(() => {
        setIsCallbackOpen(false);
        setIsCallbackSuccess(false);
      }, 2000);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-industrial-black text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-power-red via-transparent to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Start Your High-Performance <span className="text-power-red">Project Today.</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Whether you need "Embassy-Grade" construction in Pretoria or "Optimal Functioning" maintenance in Driekop, our master-led team is ready to deploy.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Column: Forms */}
            <div className="flex flex-col">
              {/* Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-industrial-black mb-6">Technical Inquiry Form</h2>
              
              {isSuccess ? (
                <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Inquiry Received</h3>
                  <p>Thank you for reaching out. Our technical team will review your requirements and contact you shortly.</p>
                  <Button 
                    onClick={() => setIsSuccess(false)}
                    variant="outline" 
                    className="mt-6"
                  >
                    Submit Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name & Company Name</Label>
                      <Input 
                        id="name" 
                        placeholder="John Doe - Acme Corp" 
                        className={`h-12 ${errors.name ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                      {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        type="email"
                        placeholder="john@example.com" 
                        className={`h-12 ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                      {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location of Project</Label>
                      <Select 
                        value={formData.location} 
                        onValueChange={(val) => setFormData({ ...formData, location: val })}
                      >
                        <SelectTrigger className={`h-12 ${errors.location ? 'border-red-500 focus-visible:ring-red-500' : ''}`}>
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pretoria">Pretoria</SelectItem>
                          <SelectItem value="driekop">Driekop</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="urgency">Urgency Level</Label>
                      <Select 
                        value={formData.urgency} 
                        onValueChange={(val) => setFormData({ ...formData, urgency: val })}
                      >
                        <SelectTrigger className={`h-12 ${errors.urgency ? 'border-red-500 focus-visible:ring-red-500' : ''}`}>
                          <SelectValue placeholder="Select urgency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="emergency">Emergency Repair</SelectItem>
                          <SelectItem value="30days">Within 30 Days</SelectItem>
                          <SelectItem value="planning">Planning Phase</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.urgency && <p className="text-sm text-red-500">{errors.urgency}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Required</Label>
                    <Select 
                      value={formData.service} 
                      onValueChange={(val) => setFormData({ ...formData, service: val })}
                    >
                      <SelectTrigger className={`h-12 ${errors.service ? 'border-red-500 focus-visible:ring-red-500' : ''}`}>
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solar">Solar & Renewable Energy</SelectItem>
                        <SelectItem value="civil">Civil & Construction</SelectItem>
                        <SelectItem value="maintenance">Industrial Plant Maintenance</SelectItem>
                        <SelectItem value="tree">Tree Felling & Site Clearing</SelectItem>
                        <SelectItem value="electrical">Electrical Engineering</SelectItem>
                        <SelectItem value="plumbing">Professional Plumbing</SelectItem>
                        <SelectItem value="hygiene">Site Hygiene & Cleaning</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.service && <p className="text-sm text-red-500">{errors.service}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="details">Project Details</Label>
                    <Textarea 
                      id="details" 
                      placeholder="Please provide specifics about your facility and requirements..." 
                      className={`min-h-[120px] resize-y ${errors.details ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    />
                    {errors.details && <p className="text-sm text-red-500">{errors.details}</p>}
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-power-red hover:bg-red-700 text-white font-bold h-14 text-base rounded-sm"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit for Technical Review'
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Request Callback Section */}
            <div className="bg-industrial-black text-white p-8 md:p-10 rounded-2xl shadow-xl mt-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Need Immediate Assistance?</h3>
                  <p className="text-gray-400">Request a callback and our technical team will contact you at your preferred time.</p>
                </div>
                <Dialog open={isCallbackOpen} onOpenChange={setIsCallbackOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-lime-green hover:bg-lime-green/90 text-industrial-black font-bold h-12 px-6 shrink-0">
                      <PhoneCall className="w-5 h-5 mr-2" />
                      Request Callback
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Request a Callback</DialogTitle>
                      <DialogDescription>
                        Enter your details below and we'll call you back to discuss your project requirements.
                      </DialogDescription>
                    </DialogHeader>
                    {isCallbackSuccess ? (
                      <div className="py-6 text-center text-green-600 font-medium">
                        Callback request received! We'll be in touch soon.
                      </div>
                    ) : (
                      <form onSubmit={handleCallbackSubmit} className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="callback-phone">Phone Number</Label>
                          <Input id="callback-phone" type="tel" required placeholder="+27 12 345 6789" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="callback-time">Preferred Time</Label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="asap">As soon as possible</SelectItem>
                              <SelectItem value="morning">Morning (08:00 - 12:00)</SelectItem>
                              <SelectItem value="afternoon">Afternoon (12:00 - 17:00)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button type="submit" disabled={isCallbackSubmitting} className="w-full bg-power-red hover:bg-red-700 text-white font-bold">
                          {isCallbackSubmitting ? (
                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>
                          ) : (
                            'Confirm Callback'
                          )}
                        </Button>
                      </form>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          {/* Contact Info & Locations */}
              <div className="space-y-12 h-full">
                <div>
                  <h2 className="text-3xl font-bold text-industrial-black mb-8">Direct Communication</h2>
                <div className="space-y-6">
                  <a href="tel:+27722045080" className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-lime-green transition-colors group">
                    <div className="w-12 h-12 bg-lime-green/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-lime-green/20 transition-colors">
                      <Phone className="w-6 h-6 text-lime-green" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-medium mb-1">Call or WhatsApp</div>
                      <div className="text-lg font-bold text-industrial-black">+27 72 204 5080</div>
                    </div>
                  </a>
                  
                  <a href="mailto:info@kgwadikholo.co.za" className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-deep-purple transition-colors group">
                    <div className="w-12 h-12 bg-deep-purple/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-deep-purple/20 transition-colors">
                      <Mail className="w-6 h-6 text-deep-purple" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-medium mb-1">Email Us</div>
                      <div className="text-lg font-bold text-industrial-black">info@kgwadikholo.co.za</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-medium mb-1">Operating Hours</div>
                      <div className="text-base font-bold text-industrial-black">Mon – Fri: 07:30 – 17:00</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-red-50 rounded-xl border border-red-100">
                    <div className="w-12 h-12 bg-power-red/10 rounded-full flex items-center justify-center shrink-0">
                      <AlertCircle className="w-6 h-6 text-power-red" />
                    </div>
                    <div>
                      <div className="text-sm text-power-red font-medium mb-1">Emergency Support</div>
                      <div className="text-base font-bold text-industrial-black">24/7 for Industrial Maintenance Clients</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-industrial-black mb-6">Our Regional Hubs</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <MapPin className="w-6 h-6 text-power-red" />
                      <h3 className="font-bold text-lg">Gauteng Division</h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">Unit 2621, Ext 1, Soshanguve South, 0152</p>
                    <div className="text-xs font-semibold uppercase tracking-wider text-deep-purple mb-2">Focus Areas:</div>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Embassy Refurbishments</li>
                      <li>• Solar PV</li>
                      <li>• Electrical Compliance</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <MapPin className="w-6 h-6 text-power-red" />
                      <h3 className="font-bold text-lg">Limpopo Division</h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">Stand 433, Frans Section, Driekop, 1129</p>
                    <div className="text-xs font-semibold uppercase tracking-wider text-deep-purple mb-2">Focus Areas:</div>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Mining Maintenance</li>
                      <li>• Tree Felling</li>
                      <li>• Site Clearing</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Interactive Map Section */}
          <div className="mt-16 bg-white p-4 md:p-8 rounded-2xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-industrial-black mb-6">Interactive Map</h2>
            <div className="h-[400px] w-full rounded-xl overflow-hidden relative z-0">
              <MapContainer center={[-25.0617, 29.1419]} zoom={7} scrollWheelZoom={false} className="h-full w-full">
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[-25.5401, 28.1006]}>
                  <Popup>
                    <strong>Gauteng Division</strong><br />
                    Unit 2621, Ext 1, Soshanguve South, 0152
                  </Popup>
                </Marker>
                <Marker position={[-24.5833, 30.1833]}>
                  <Popup>
                    <strong>Limpopo Division</strong><br />
                    Stand 433, Frans Section, Driekop, 1129
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
