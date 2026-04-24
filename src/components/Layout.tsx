import { Link, Outlet, useLocation } from 'react-router-dom';
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, Mail, MapPin, PhoneCall, Loader2, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import ProjectMatchAudit from './ProjectMatchAudit';
import SocialMediaLinks from './SocialMediaLinks';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [isCallbackSubmitting, setIsCallbackSubmitting] = useState(false);
  const [isCallbackSuccess, setIsCallbackSuccess] = useState(false);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const [isServicesDesktopOpen, setIsServicesDesktopOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesDesktopOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsServicesDesktopOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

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

  const services = [
    { id: 'solar-renewable-energy', name: 'Solar & Energy' },
    { id: 'civil-construction', name: 'Civil & Construction' },
    { id: 'industrial-plant-maintenance', name: 'Industrial Maintenance' },
    { id: 'tree-felling-site-clearing', name: 'Tree Felling' },
    { id: 'electrical-engineering', name: 'Electrical Engineering' },
    { id: 'professional-plumbing', name: 'Professional Plumbing' },
    { id: 'site-hygiene-cleaning', name: 'Site Hygiene' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-industrial-black">
      {/* Top Announcement Bar */}
      <div className="bg-power-red text-white text-center py-2 px-4 text-sm font-medium tracking-wide">
        Eskom Registration Deadline: March 31, 2026. <Link to="/services/solar-renewable-energy" className="underline font-bold ml-1">Act Now</Link>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <img src="/logo.png" alt="Kgwadikholo Trading Enterprise Logo" className="h-14 w-auto object-contain" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-sm font-semibold text-industrial-black hover:text-power-red transition-colors">Home</Link>
              <Link to="/about" className="text-sm font-semibold text-industrial-black hover:text-power-red transition-colors">About Us</Link>
              
              {/* Click-based Mega Menu */}
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setIsServicesDesktopOpen(!isServicesDesktopOpen)}
                  className={`text-sm font-semibold flex items-center gap-1 transition-colors ${isServicesDesktopOpen ? 'text-power-red' : 'text-industrial-black hover:text-power-red'}`}
                  aria-expanded={isServicesDesktopOpen}
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesDesktopOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <div className={`absolute left-1/2 -translate-x-1/2 mt-6 w-[600px] bg-white border border-gray-100 shadow-2xl rounded-xl z-50 overflow-hidden transform origin-top transition-all duration-200 ${isServicesDesktopOpen ? 'opacity-100 translate-y-0 visible shadow-power-red/5' : 'opacity-0 -translate-y-2 invisible'}`}>
                  <div className="p-6">
                    <div className="mb-4 pb-2 border-b border-gray-100 flex items-center justify-between">
                      <span className="font-bold text-deep-purple uppercase tracking-wider text-xs">Our Divisions</span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                      {services.map((service) => (
                        <Link
                          key={service.id}
                          to={`/services/${service.id}`}
                          className="group flex flex-col p-3 rounded-lg hover:bg-gray-50 transition-colors"
                          onClick={() => setIsServicesDesktopOpen(false)}
                        >
                          <span className="font-bold text-industrial-black group-hover:text-power-red text-sm mb-1">{service.name}</span>
                          <span className="text-[10px] text-gray-500 line-clamp-1 uppercase tracking-wider">Learn more &rarr;</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="text-sm font-semibold text-industrial-black hover:text-power-red transition-colors">Contact</Link>
              
              <Button 
                onClick={() => setIsAuditOpen(true)}
                className="bg-power-red hover:bg-red-700 text-white font-bold rounded-sm px-6"
              >
                Project Audit
              </Button>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-500 hover:text-industrial-black focus:outline-none"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden absolute w-full bg-white border-b border-gray-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[80vh] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
        >
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 overflow-y-auto max-h-[80vh]">
            <Link to="/" className="block px-3 py-3 text-base font-medium text-industrial-black hover:text-power-red border-b border-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="block px-3 py-3 text-base font-medium text-industrial-black hover:text-power-red border-b border-gray-50" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
            <div className="px-3 pt-4 pb-2 text-base font-bold text-power-red uppercase text-xs tracking-wider">Our Services</div>
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="block pl-6 pr-3 py-2 text-sm font-medium text-gray-600 hover:text-power-red"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {service.name}
              </Link>
            ))}
            <Link to="/contact" className="block px-3 py-3 mt-2 text-base font-medium text-industrial-black hover:text-power-red border-t border-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <div className="px-3 pt-4 pb-2">
              <Button 
                onClick={() => { setIsAuditOpen(true); setIsMobileMenuOpen(false); }}
                className="w-full bg-power-red hover:bg-red-700 text-white font-bold rounded-sm h-12 text-base"
              >
                Project Audit
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-industrial-black text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <img src="/logo.png" alt="Kgwadikholo Trading Enterprise Logo" className="h-16 w-auto object-contain bg-white rounded p-1" />
              </div>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Professional Engineering & Industrial Services. Formalized in 2020 for a new era of industrial excellence.
              </p>
              <div className="text-sm font-medium text-gray-300">
                Est. 2020. Built on 22 Years of Expertise.
              </div>
              <SocialMediaLinks />
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider text-sm">Quick Links</h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link to={`/services/${service.id}`} className="text-gray-400 hover:text-lime-green transition-colors text-sm">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider text-sm">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <MapPin className="w-5 h-5 text-power-red shrink-0" />
                  <div>
                    <strong className="block text-white mb-1">Pretoria Branch (Gauteng)</strong>
                    Unit 2621, Ext 1, Soshanguve South, 0152
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <MapPin className="w-5 h-5 text-power-red shrink-0" />
                  <div>
                    <strong className="block text-white mb-1">Driekop Branch (Limpopo)</strong>
                    Stand 433, Frans Section, Driekop, 1129
                  </div>
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-400">
                  <Phone className="w-5 h-5 text-lime-green shrink-0" />
                  <a href="tel:+27722045080" className="hover:text-white transition-colors">+27 72 204 5080 (Elias Dibakwane)</a>
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-400">
                  <Mail className="w-5 h-5 text-deep-purple shrink-0" />
                  <a href="mailto:info@kgwadikholo.co.za" className="hover:text-white transition-colors">info@kgwadikholo.co.za</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Kgwadikholo Trading Enterprise. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <ProjectMatchAudit isOpen={isAuditOpen} onOpenChange={setIsAuditOpen} />

      {/* Global Request Callback FAB */}
      <Dialog open={isCallbackOpen} onOpenChange={setIsCallbackOpen}>
        <DialogTrigger asChild>
          <Button 
            className="fixed bottom-6 right-6 z-50 rounded-full shadow-2xl bg-lime-green hover:bg-lime-green/90 text-industrial-black font-bold h-14 px-4 sm:px-6 flex items-center gap-2 transition-transform hover:scale-105"
          >
            <PhoneCall className="w-5 h-5" />
            <span className="hidden sm:inline">Request Callback</span>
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
                <Label htmlFor="global-callback-phone">Phone Number</Label>
                <Input id="global-callback-phone" type="tel" required placeholder="+27 12 345 6789" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="global-callback-time">Preferred Time</Label>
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
  );
}
