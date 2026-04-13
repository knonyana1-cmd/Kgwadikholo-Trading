import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { CheckCircle2, Shield, Target, Zap, ShieldCheck, HardHat, Clock, FileCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-industrial-black text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-deep-purple via-transparent to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Our Journey to <span className="text-power-red">Excellence.</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              From artisan mastery to industrial authority. Building the infrastructure of tomorrow with the experience of yesterday.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-power-red font-bold tracking-widest uppercase text-sm mb-3">The Kgwadikholo Advantage</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-industrial-black">Why Choose Us?</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-lime-green/10 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-lime-green" />
              </div>
              <h4 className="text-xl font-bold text-industrial-black mb-3">Embassy-Grade Execution</h4>
              <p className="text-gray-600 leading-relaxed">
                We deliver high-security, premium finishes and structural integrity trusted by diplomatic missions and top-tier facilities.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-power-red/10 rounded-full flex items-center justify-center mb-6">
                <HardHat className="w-8 h-8 text-power-red" />
              </div>
              <h4 className="text-xl font-bold text-industrial-black mb-3">Master-Led Expertise</h4>
              <p className="text-gray-600 leading-relaxed">
                With over 22 years of frontline engineering experience, our projects are guided by deep technical mastery and hands-on leadership.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-deep-purple/10 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-deep-purple" />
              </div>
              <h4 className="text-xl font-bold text-industrial-black mb-3">Zero-Downtime Reliability</h4>
              <p className="text-gray-600 leading-relaxed">
                Our condition-based monitoring and preventative protocols ensure your industrial operations run 24/7 without costly interruptions.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-industrial-black/5 rounded-full flex items-center justify-center mb-6">
                <FileCheck className="w-8 h-8 text-industrial-black" />
              </div>
              <h4 className="text-xl font-bold text-industrial-black mb-3">Full Compliance</h4>
              <p className="text-gray-600 leading-relaxed">
                We strictly adhere to all OHS, SANS, and national building standards, mitigating your risk and ensuring legal certification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Story Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-deep-purple font-bold tracking-widest uppercase text-sm mb-3">The Foundation</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-industrial-black mb-6">Built on the Frontlines of Engineering.</h3>
              
              <div className="prose prose-lg text-gray-600">
                <p className="mb-6">
                  While Kgwadikholo Trading Enterprise was formalized in 2020 to meet the modern demands of the South African industrial sector, our foundation is built on deep roots.
                </p>
                <p className="mb-6">
                  Our founder, Elias Dibakwane, brought over 22 years of personal industry experience and master-level knowledge when he established the company. Working for industry giants, he identified a critical gap in the market: the need for a contractor who combines high-level technical knowledge with the personal accountability of a business owner.
                </p>
                <p>
                  Elias founded Kgwadikholo to bridge the gap between technical skill and corporate accountability. Today, we combine that veteran knowledge with 2026 technology to serve clients like the Malaysian Embassy and Raumix Aggregates.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gray-100 rounded-3xl transform rotate-3 z-0" />
              <img 
                src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=1000&auto=format&fit=crop" 
                alt="Industrial Engineering" 
                className="relative z-10 rounded-2xl shadow-2xl w-full object-cover aspect-[4/3] grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-power-red p-8 rounded-xl shadow-xl z-20 max-w-xs text-white">
                <div className="font-bold text-4xl mb-2">2020</div>
                <div className="text-sm font-medium text-red-100">Year Formalized for Corporate Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-deep-purple font-bold tracking-widest uppercase text-sm mb-3">The Kgwadikholo Code</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-industrial-black">Our Core Values</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex gap-6">
              <div className="shrink-0">
                <div className="w-12 h-12 bg-lime-green/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-lime-green" />
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-industrial-black mb-2">Precision</h4>
                <p className="text-gray-600">If it's not "Embassy-Grade," it's not finished. We hold ourselves to the highest international standards of execution.</p>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex gap-6">
              <div className="shrink-0">
                <div className="w-12 h-12 bg-power-red/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-power-red" />
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-industrial-black mb-2">Accountability</h4>
                <p className="text-gray-600">Master-led oversight on every site, from Driekop to Pretoria. We own the outcome of every project we undertake.</p>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex gap-6">
              <div className="shrink-0">
                <div className="w-12 h-12 bg-deep-purple/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-deep-purple" />
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-industrial-black mb-2">Optimal Functioning</h4>
                <p className="text-gray-600">We don't just fix; we optimize for the long term. Our goal is zero-downtime and maximum efficiency for your operations.</p>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex gap-6">
              <div className="shrink-0">
                <div className="w-12 h-12 bg-industrial-black/5 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-industrial-black" />
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-industrial-black mb-2">Compliance</h4>
                <p className="text-gray-600">100% adherence to SANS, OHS, and legal certification standards. We protect your business from liability.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-industrial-black text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-8 text-gray-300">
            "I spent 22 years learning what clients truly want: they want an engineer who keeps his word, a system that doesn't fail, and a project that stays on budget. I started Kgwadikholo to guarantee that standard."
          </blockquote>
          <div className="font-bold text-xl text-white">— Elias Dibakwane</div>
          <div className="text-power-red font-medium mt-1">Founder & Managing Director</div>
          
          <div className="mt-12">
            <Button asChild className="bg-power-red hover:bg-red-700 text-white font-bold px-8 h-12 rounded-sm">
              <Link to="/contact">Work With Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
