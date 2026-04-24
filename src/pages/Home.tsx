import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowRight, Sun, Building2, Wrench, TreePine, Zap, Droplets, ShieldCheck, CheckCircle2, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ProjectMatchAudit from '../components/ProjectMatchAudit';

export default function Home() {
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const caseStudies = [
    {
      id: 1,
      client: "Diplomatic Mission, Pretoria",
      service: "Civil & Construction",
      problem: "The embassy required a high-security structural refurbishment, but finding a contractor who could meet international diplomatic standards without massive delays was proving impossible.",
      agitation: "Every week of delay compromised the facility's security protocols. Substandard finishes from previous contractors had already resulted in rejected handovers and wasted budgets.",
      solution: "Kgwadikholo deployed a master-led team to execute 'Embassy-Grade' structural upgrades. We delivered premium finishes, adhered to strict international safety protocols, and completed the project 2 weeks ahead of schedule.",
      result: "100% compliance on first inspection and zero security breaches.",
      quote: "Kgwadikholo's attention to detail on our embassy refurbishment was outstanding. They delivered 'Embassy-Grade' finishes exactly as promised.",
      author: "Facility Manager",
      rating: 5
    },
    {
      id: 2,
      client: "Manufacturing Plant, Gauteng",
      service: "Solar & Renewable Energy",
      problem: "Rising Eskom tariffs and unpredictable load shedding were severely squeezing the plant's profit margins and halting production lines.",
      agitation: "Downtime was costing the plant over R50,000 per hour. Furthermore, they were at risk of missing the March 31st Eskom registration fee waiver, which would add an unnecessary R10,000 penalty.",
      solution: "We designed and installed a high-capacity industrial Solar PV system, seamlessly integrating it with their high-voltage DB boards, and handled all Pr. Eng sign-offs before the deadline.",
      result: "40% reduction in grid reliance and R10,000 saved in registration fees.",
      quote: "The solar PV installation has already reduced our Eskom reliance by 40%. Their engineers handled everything from design to final COC.",
      author: "Operations Director",
      rating: 5
    },
    {
      id: 3,
      client: "Raumix Aggregates, Driekop",
      service: "Industrial Plant Maintenance",
      problem: "Unexpected heavy machinery breakdowns were causing massive bottlenecks in the aggregate production line.",
      agitation: "Reactive repairs were costing 3x more than planned maintenance, and the unpredictable downtime was destroying client trust and delaying outbound shipments.",
      solution: "We implemented 'The Raumix Standard'—a condition-based monitoring protocol. By tracking thermal levels and wear-and-tear, we replaced failing parts during scheduled off-hours.",
      result: "30% reduction in unplanned downtime and zero missed shipments.",
      quote: "Zero-downtime is critical for us. Kgwadikholo's proactive approach keeps our operations running smoothly.",
      author: "Site Manager",
      rating: 5
    }
  ];

  const nextCaseStudy = () => {
    setCurrentTestimonial((prev) => (prev + 1) % caseStudies.length);
  };

  const prevCaseStudy = () => {
    setCurrentTestimonial((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const services = [
    {
      id: 'solar-renewable-energy',
      title: 'Solar & Energy',
      desc: 'ROI-driven PV systems and legal COCs. Ensure Eskom compliance and reduce your reliance on the grid.',
      icon: <Sun className="w-8 h-8 text-lime-green" />
    },
    {
      id: 'civil-construction',
      title: 'Civil & Construction',
      desc: 'Embassy-Grade structural engineering and renovations. Built for high-security environments and lasting durability.',
      icon: <Building2 className="w-8 h-8 text-lime-green" />
    },
    {
      id: 'industrial-plant-maintenance',
      title: 'Industrial Maintenance',
      desc: 'Zero-downtime reliability through condition-based monitoring. Preventative care to keep your operations running 24/7.',
      icon: <Wrench className="w-8 h-8 text-lime-green" />
    },
    {
      id: 'tree-felling-site-clearing',
      title: 'Tree Felling',
      desc: 'Infrastructure-ready site clearing and precision felling. Fully compliant environmental preparation for your next project.',
      icon: <TreePine className="w-8 h-8 text-lime-green" />
    },
    {
      id: 'electrical-engineering',
      title: 'Electrical Engineering',
      desc: 'Master-led industrial and high-voltage contracting. Comprehensive safety audits and certified Certificates of Compliance.',
      icon: <Zap className="w-8 h-8 text-lime-green" />
    },
    {
      id: 'professional-plumbing',
      title: 'Professional Plumbing',
      desc: 'High-pressure water management and industrial reticulation. Built to withstand high-stress usage and prevent costly leaks.',
      icon: <Droplets className="w-8 h-8 text-lime-green" />
    },
    {
      id: 'site-hygiene-cleaning',
      title: 'Site Hygiene',
      desc: 'OHS-compliant cleaning for schools, mines, and corporate facilities. Maintain audit readiness and a safe working environment.',
      icon: <ShieldCheck className="w-8 h-8 text-lime-green" />
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-industrial-black text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop" 
            alt="Industrial Engineering" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-industrial-black via-industrial-black/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-deep-purple/20 border border-deep-purple/30 text-white text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-power-red animate-pulse" />
              Professional Engineering & Industrial Services
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              Embassy-Grade <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Execution.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              Delivering high-standard solutions in Solar, Construction, and Plant Maintenance across Pretoria and the Driekop mining belt. Formalized in 2020 for a new era of industrial excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => setIsAuditOpen(true)}
                size="lg" 
                className="bg-power-red hover:bg-red-700 text-white font-bold h-14 px-8 text-base rounded-sm"
              >
                Start Your 60-Second Project Audit
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-industrial-black hover:bg-white hover:text-industrial-black font-bold h-14 px-8 text-base rounded-sm"
                asChild
              >
                <Link to="/services/solar-renewable-energy">View Our 2026 Solar Strategy</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The "March 2026 Pulse" (Live Stats Bar) */}
      <section className="bg-deep-purple text-white py-12 relative z-20 -mt-8 mx-4 sm:mx-6 lg:mx-8 rounded-xl shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/20">
            <div className="text-center px-4 pt-4 md:pt-0">
              <div className="text-4xl md:text-5xl font-bold text-lime-green mb-2">R10,000</div>
              <div className="text-sm font-medium text-gray-200 uppercase tracking-wider mb-2">Eskom Fees Saved</div>
              <p className="text-sm text-gray-300">Solar registration fees saved before the March 31st deadline.</p>
            </div>
            <div className="text-center px-4 pt-8 md:pt-0">
              <div className="text-4xl md:text-5xl font-bold text-lime-green mb-2">30%</div>
              <div className="text-sm font-medium text-gray-200 uppercase tracking-wider mb-2">Downtime Reduction</div>
              <p className="text-sm text-gray-300">Average reduction in plant downtime through condition-based maintenance.</p>
            </div>
            <div className="text-center px-4 pt-8 md:pt-0">
              <div className="text-4xl md:text-5xl font-bold text-lime-green mb-2">100%</div>
              <div className="text-sm font-medium text-gray-200 uppercase tracking-wider mb-2">Embassy-Grade</div>
              <p className="text-sm text-gray-300">Compliance-ready on every civil and electrical project.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Grid (7 Silos) */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-deep-purple font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-industrial-black">Master-Led Engineering Solutions</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <Link key={service.id} to={`/services/${service.id}`} className="group block h-full">
                <Card className="h-full border-gray-200 hover:border-lime-green transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] bg-white hover:bg-gray-50 rounded-xl overflow-hidden">
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="mb-6 p-4 bg-gray-50 rounded-lg inline-block w-fit group-hover:bg-lime-green/10 transition-colors transform group-hover:scale-110 group-hover:-translate-y-2 duration-300 ease-out">
                      {service.icon}
                    </div>
                    <h4 className="text-xl font-bold text-industrial-black mb-3 group-hover:text-deep-purple transition-colors">{service.title}</h4>
                    <p className="text-gray-600 mb-6 flex-grow">{service.desc}</p>
                    <div className="flex items-center text-power-red font-semibold text-sm mt-auto">
                      Explore Service <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
            
            {/* CTA Card to fill the 8th slot */}
            <Card className="h-full border-none bg-deep-purple text-white rounded-xl overflow-hidden relative">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
              <CardContent className="p-8 flex flex-col h-full justify-center items-center text-center relative z-10">
                <h4 className="text-2xl font-bold mb-4">Not sure what you need?</h4>
                <p className="text-gray-300 mb-8">Take our 60-second audit to find the right solution for your facility.</p>
                <Button 
                  onClick={(e) => { e.preventDefault(); setIsAuditOpen(true); }}
                  className="bg-white text-deep-purple hover:bg-gray-100 font-bold w-full"
                >
                  Start Audit
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Client Success & Case Studies Section */}
      <section className="py-24 bg-industrial-black text-white overflow-hidden relative">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-power-red font-bold tracking-widest uppercase text-sm mb-3">Client Success & Case Studies</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Proven Results in the Field</h3>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="overflow-hidden px-4 py-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-900 rounded-2xl p-8 md:p-12 border border-gray-800 shadow-2xl relative grid grid-cols-1 lg:grid-cols-2 gap-12"
                >
                  {/* Left Column: PAS Framework */}
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-300 text-xs font-bold uppercase tracking-wider mb-6">
                      {caseStudies[currentTestimonial].service}
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-8">{caseStudies[currentTestimonial].client}</h4>
                    
                    <div className="space-y-6">
                      <div>
                        <h5 className="text-power-red font-bold uppercase tracking-wider text-sm mb-2">The Problem</h5>
                        <p className="text-gray-400 leading-relaxed">{caseStudies[currentTestimonial].problem}</p>
                      </div>
                      <div className="p-4 bg-red-950/30 border-l-2 border-power-red rounded-r-lg">
                        <h5 className="text-red-400 font-bold uppercase tracking-wider text-sm mb-2">The Cost of Inaction</h5>
                        <p className="text-gray-300 leading-relaxed">{caseStudies[currentTestimonial].agitation}</p>
                      </div>
                      <div>
                        <h5 className="text-lime-green font-bold uppercase tracking-wider text-sm mb-2">The Kgwadikholo Solution</h5>
                        <p className="text-gray-400 leading-relaxed">{caseStudies[currentTestimonial].solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Results & Testimonial */}
                  <div className="flex flex-col justify-center">
                    <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 mb-8">
                      <h5 className="text-white font-bold uppercase tracking-wider text-sm mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-lime-green" />
                        Real-World Result
                      </h5>
                      <p className="text-xl font-medium text-lime-green">{caseStudies[currentTestimonial].result}</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -top-4 -left-4 text-gray-700 opacity-50">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                          <path d="M14.017 21L16.411 14.603C18.805 14.603 20 13.408 20 11.014C20 8.62 18.805 7.425 16.411 7.425C14.017 7.425 12.822 8.62 12.822 11.014C12.822 13.408 14.017 14.603 14.017 14.603V21H14.017ZM5.017 21L7.411 14.603C9.805 14.603 11 13.408 11 11.014C11 8.62 9.805 7.425 7.411 7.425C5.017 7.425 3.822 8.62 3.822 11.014C3.822 13.408 5.017 14.603 5.017 14.603V21H5.017Z" />
                        </svg>
                      </div>
                      
                      <div className="flex gap-1 mb-4 pl-6">
                        {[...Array(caseStudies[currentTestimonial].rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-lime-green text-lime-green" />
                        ))}
                      </div>
                      
                      <p className="text-lg text-gray-300 leading-relaxed mb-6 italic relative z-10 pl-6">
                        "{caseStudies[currentTestimonial].quote}"
                      </p>
                      
                      <div className="pl-6">
                        <div className="font-bold text-white">{caseStudies[currentTestimonial].author}</div>
                        <div className="text-gray-500 text-sm">{caseStudies[currentTestimonial].client}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex justify-center gap-4 mt-4">
              <button 
                onClick={prevCaseStudy}
                className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-white hover:bg-gray-800 transition-all"
                aria-label="Previous case study"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextCaseStudy}
                className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-white hover:bg-gray-800 transition-all"
                aria-label="Next case study"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex justify-center gap-2 mt-6">
              {caseStudies.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${idx === currentTestimonial ? 'bg-power-red w-8' : 'bg-gray-700 hover:bg-gray-500'}`}
                  aria-label={`Go to case study ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Heritage Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gray-100 rounded-3xl transform -rotate-3 z-0" />
              <img 
                src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=1000&auto=format&fit=crop" 
                alt="Industrial Facility" 
                className="relative z-10 rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs">
                <div className="flex items-center gap-4 mb-2">
                  <CheckCircle2 className="w-8 h-8 text-lime-green" />
                  <div className="font-bold text-xl text-industrial-black">100%</div>
                </div>
                <div className="text-sm font-medium text-gray-600">SANS & OHS Compliant across all projects</div>
              </div>
            </div>
            
            <div>
              <h2 className="text-deep-purple font-bold tracking-widest uppercase text-sm mb-3">Our Heritage</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-industrial-black mb-6">From Artisan Mastery to Industrial Authority.</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Elias Dibakwane spent over two decades mastering the frontlines of engineering. In 2020, he formalized Kgwadikholo to give clients exactly what they need: Expert knowledge paired with corporate accountability.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-power-red shrink-0" />
                  <span className="text-gray-700 font-medium">Trusted by industry leaders like Raumix Aggregates</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-power-red shrink-0" />
                  <span className="text-gray-700 font-medium">Embassy-Grade finishes for diplomatic missions</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-power-red shrink-0" />
                  <span className="text-gray-700 font-medium">Dual hubs in Pretoria and Driekop for rapid deployment</span>
                </li>
              </ul>
              <Button asChild className="bg-industrial-black hover:bg-gray-800 text-white font-bold px-8 h-12 rounded-sm">
                <Link to="/about">Read Our Full Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Real-Time Stats Feature Section */}
      <section className="py-24 bg-industrial-black text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Compliance Can't Wait in 2026.</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                The regulatory landscape is shifting rapidly. From Eskom tariff hikes to stricter OHS audits, waiting to upgrade your infrastructure is no longer an option.
              </p>
              <Button 
                onClick={() => setIsAuditOpen(true)}
                className="bg-power-red hover:bg-red-700 text-white font-bold px-8 h-12 rounded-sm"
              >
                Audit Your Facility Today
              </Button>
            </div>
            
            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-deep-purple/20 blur-3xl rounded-full" />
              <div className="relative z-10">
                <div className="text-sm font-bold text-power-red uppercase tracking-widest mb-4">Did You Know?</div>
                <div className="text-2xl md:text-3xl font-medium leading-tight mb-6">
                  "65% of industrial insurance claims are rejected due to expired COCs or poor hygiene records."
                </div>
                <div className="flex items-center justify-between border-t border-gray-800 pt-6">
                  <span className="text-gray-500 text-sm">Source: OHS South Africa</span>
                  <Link to="/services/electrical-engineering" className="text-lime-green hover:text-white text-sm font-bold transition-colors flex items-center gap-1">
                    Get Compliant <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectMatchAudit isOpen={isAuditOpen} onOpenChange={setIsAuditOpen} />
    </div>
  );
}
