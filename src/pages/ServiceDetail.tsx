import { useParams, Link, Navigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { CheckCircle2 } from 'lucide-react';

const serviceData: Record<string, any> = {
  'solar-renewable-energy': {
    title: 'Solar & Renewable Energy',
    headline: 'Get your Eskom-compliant PV installation before the March 31st deadline.',
    problem: 'South African industrial and commercial sectors are facing an unprecedented energy crisis. Between aggressive double-digit Eskom tariff hikes, the persistent threat of load shedding, and complex new municipal grid-tie regulations, businesses are struggling to maintain profitable margins and operational stability.',
    agitation: 'The cost of inaction is severe. Every hour of load shedding or unplanned downtime bleeds thousands of Rands in lost production, idle labor, and damaged equipment. Relying on diesel generators is no longer a viable long-term strategy due to skyrocketing fuel costs. Furthermore, non-compliant solar installations run the risk of massive fines, insurance claim rejections in the event of a fire, and missing the critical March 31st, 2026 Eskom registration fee waiver—costing you an immediate R10,000 penalty.',
    solution: 'Kgwadikholo delivers turnkey, industrial-grade Solar PV and Battery Energy Storage Systems (BESS) engineered specifically for the harsh South African climate. We don\'t just install panels; we provide a comprehensive energy strategy. Our master-led team handles the complete lifecycle: from in-depth load profiling and structural roof assessments to high-voltage DB board integration, Pr. Eng sign-off, and issuing your legally binding Certificate of Compliance (COC).',
    benefits: [
      'Eliminate up to R10,000 in Eskom registration fees by securing your compliance before March 31st, 2026.',
      'Achieve energy independence and a full ROI within 3.5 to 5 years, shielding your business from future tariff hikes.',
      'Bulletproof your insurance policies with 100% SANS-compliant installations and certified COCs.'
    ],
    features: [
      'Full SANS & OHS Compliance.',
      'Master-led technical oversight.',
      'Certified Certificates of Compliance (COCs).'
    ],
    ctaHeadline: 'Secure Your 2026 Compliance Today.',
    ctaBody: 'Don\'t miss the March 31st Eskom registration fee waiver. Book a technical audit now to lock in your R10,000 savings and protect your business from the next round of load shedding and tariff hikes.',
    faqs: [
      {
        q: 'What is the deadline for the Eskom Solar PV registration fee waiver?',
        a: 'The current waiver for registration fees (saving up to R10,000) is set to expire on March 31, 2026. Kgwadikholo handles the full registration and Professional Engineering (Pr. Eng) sign-off to ensure you meet this deadline.'
      },
      {
        q: 'Does my business need a new COC after installing solar?',
        a: 'Yes. Any modification to your electrical reticulation requires a supplementary Certificate of Compliance. We issue certified COCs that cover both the new solar array and its integration into your existing DB board.'
      },
      {
        q: 'What is the typical ROI for an industrial solar installation?',
        a: 'Most industrial clients in the Pretoria and Limpopo regions see a full return on investment within 3.5 to 5 years, depending on daytime energy usage and current Eskom tariff hikes.'
      }
    ]
  },
  'civil-construction': {
    title: 'Civil & Construction',
    headline: 'Embassy-Grade structural work and high-security renovations.',
    problem: 'Finding contractors who can deliver high-security, structurally sound builds without cutting corners or missing deadlines is a constant struggle.',
    agitation: 'Substandard construction leads to structural liabilities, security vulnerabilities, and endless maintenance costs. A poorly executed build reflects badly on your brand, puts your occupants at risk, and ultimately drains your budget through constant repairs.',
    solution: 'We deliver "Embassy-Grade" civil engineering and construction. From high-security diplomatic facilities to robust industrial warehouses, our master-led teams ensure strict SANS compliance, premium finishes, and on-time delivery.',
    benefits: [
      'Guaranteed structural integrity for high-security environments.',
      'Turnkey project management from "Idea to Business".',
      'Premium architectural finishes that elevate your facility\'s value.'
    ],
    features: [
      'Full SANS & OHS Compliance.',
      'Master-led technical oversight.',
      'Embassy-Grade security and architectural finishes.'
    ],
    faqs: [
      {
        q: 'What differentiates "Embassy-Grade" construction from standard building?',
        a: 'Embassy-Grade refers to strict adherence to international safety protocols, high-security structural requirements, and premium architectural finishes, as proven by our work with diplomatic missions.'
      },
      {
        q: 'Can Kgwadikholo handle both the design and the build?',
        a: 'Yes. We take projects from "Idea to Business," managing everything from initial structural engineering and site clearing to the final handover.'
      },
      {
        q: 'Is your construction team compliant with OHS standards?',
        a: '100%. Safety is our baseline. Every project is managed under strict Occupational Health and Safety protocols to protect both our workers and your property.'
      }
    ]
  },
  'industrial-plant-maintenance': {
    title: 'Industrial Plant Maintenance',
    headline: 'The Raumix Standard: Ensuring optimal functioning through 2026 preventative protocols.',
    problem: 'Unexpected equipment failure and reactive maintenance strategies are halting production lines across the industrial sector.',
    agitation: 'When heavy machinery stops, your revenue stops. Reactive repairs are exponentially more expensive than preventative care, and the stress of emergency breakdowns drains your operational resources and ruins client trust.',
    solution: 'We implement "The Raumix Standard"—a condition-based monitoring and preventative maintenance protocol. We track thermal levels and wear-and-tear to replace parts before they fail, guaranteeing zero-downtime reliability.',
    benefits: [
      'Drastically reduce unplanned downtime and production losses.',
      'Extend the lifespan of your expensive heavy machinery.',
      'Predictable maintenance budgeting instead of emergency repair costs.'
    ],
    features: [
      'Condition-Based Monitoring.',
      'Corrective & Preventative Maintenance.',
      '24/7 Emergency Support.'
    ],
    faqs: [
      {
        q: 'How do you prevent unplanned downtime for heavy machinery?',
        a: 'We use condition-based monitoring—tracking wear and thermal levels—to perform maintenance before a failure occurs. This is the "Optimal Functioning" standard we maintain for clients like Raumix Aggregates.'
      },
      {
        q: 'Do you offer 24/7 emergency support for mines and factories?',
        a: 'Yes. We understand that plants in Driekop and surrounding areas operate around the clock. Our technical teams are structured for rapid deployment to minimize production losses.'
      }
    ]
  },
  'tree-felling-site-clearing': {
    title: 'Tree Felling & Site Clearing',
    headline: 'Infrastructure-ready site clearing for the Driekop mining and agricultural sectors.',
    problem: 'Unprepared, hazardous terrain delays the start of critical infrastructure, solar, or mining projects.',
    agitation: 'Improper site clearing leaves hidden root systems that crack foundations or risks damage to nearby power lines. Delays in site prep cascade into massive project overruns, OHS violations, and compromised structural integrity.',
    solution: 'We provide professional, infrastructure-ready site clearing. Using specialized rigging and directional felling, we safely clear industrial and mining sites, ensuring perfect ground preparation for your civil or solar projects.',
    benefits: [
      'Zero-damage guarantee to surrounding infrastructure and power lines.',
      'Deep stump removal ensuring safe foundations for future builds.',
      'Rapid mobilization to keep your overall project timeline on track.'
    ],
    features: [
      'Industrial Tree Felling & Rigging.',
      'Bulk Site Clearing & Stump Grinding.',
      'Full Environmental Compliance.'
    ],
    faqs: [
      {
        q: 'Why should I hire an engineering firm for tree felling instead of a gardener?',
        a: 'Site clearing for infrastructure requires knowledge of soil stability and root systems. We ensure that stump removal is done to a depth that allows for safe Civil Construction or Solar Array foundations.'
      },
      {
        q: 'How do you handle site clearing in high-risk mining areas?',
        a: 'We use specialized rigging and directional felling to ensure zero damage to nearby power lines or industrial equipment, maintaining full OHS compliance throughout the process.'
      }
    ]
  },
  'electrical-engineering': {
    title: 'Electrical Engineering',
    headline: 'Master-led industrial and high-voltage contracting.',
    problem: 'Outdated, non-compliant high-voltage reticulation is risking fires, audit failures, and operational safety.',
    agitation: 'Substandard wiring is a ticking time bomb. It\'s the leading cause of industrial fires, and if your COC is expired or invalid, your insurance claims will be rejected outright, leaving your business financially exposed to catastrophic losses.',
    solution: 'We deliver master-led industrial electrical contracting. We conduct rigorous safety audits, upgrade high-voltage systems to "Embassy-Grade" standards, and issue certified, legally binding Certificates of Compliance (COCs).',
    benefits: [
      'Bulletproof your insurance claims with valid, certified COCs.',
      'Prevent catastrophic electrical fires and equipment damage.',
      'Ensure 100% compliance with SANS 10142-1 standards.'
    ],
    features: [
      'Industrial Wiring & Reticulation.',
      'High-Voltage Maintenance.',
      'Certified Certificates of Compliance (COCs).'
    ],
    faqs: [
      {
        q: 'Can you issue a legal COC for an old building?',
        a: 'Yes. We perform a full safety audit of the existing wiring. If it meets SANS 10142-1 standards, we issue the COC. If not, we provide a quote for the necessary "Embassy-Grade" repairs to bring it to code.'
      },
      {
        q: 'How often should an industrial facility renew its Electrical COC?',
        a: 'While residential COCs are valid for two years, industrial facilities with high-voltage machinery should undergo annual safety audits to remain OHS compliant.'
      }
    ]
  },
  'professional-plumbing': {
    title: 'Professional Plumbing',
    headline: 'High-pressure water management and reticulation.',
    problem: 'Inadequate water management systems are failing under the intense demands of industrial high-pressure usage.',
    agitation: 'A burst high-pressure pipe or failing drainage system doesn\'t just cause water damage; it halts production, ruins inventory, and creates severe health and safety hazards on your plant floor. Every leak is money down the drain.',
    solution: 'We specialize in heavy-duty industrial plumbing and reticulation. We design and install high-pressure water management systems built for longevity, complete with advanced leak detection to protect your facility from water-related disasters.',
    benefits: [
      'Prevent catastrophic pipe bursts and subsequent production halts.',
      'Optimize water usage and reduce utility waste.',
      'Ensure proper, compliant drainage for industrial runoff.'
    ],
    features: [
      'High-Pressure Industrial Systems.',
      'Civil Plumbing & Reticulation.',
      'Leak Detection & Repair.'
    ],
    faqs: [
      {
        q: 'Do you handle high-pressure industrial plumbing?',
        a: 'Yes. We specialize in high-pressure water management and industrial drainage systems that are required for heavy-duty plant operations.'
      },
      {
        q: 'Why is high-pressure pipe maintenance critical for industrial plants?',
        a: 'Industrial systems handle significantly higher stress. Regular testing prevents catastrophic bursts that cause downtime—a key focus for our clients like Raumix.'
      }
    ]
  },
  'site-hygiene-cleaning': {
    title: 'Site Hygiene & Cleaning',
    headline: 'OHS-compliant cleaning for schools, mines, and corporate facilities.',
    problem: 'Maintaining strict health and safety (OHS) cleanliness standards in harsh industrial or educational environments is increasingly difficult.',
    agitation: 'A contaminated site is a massive liability. Dust buildup overheats machinery, while poor hygiene leads to failed safety audits, sick employees, and forced site closures. Non-compliance isn\'t just dirty; it\'s illegal and expensive.',
    solution: 'We provide strategic, OHS-compliant industrial cleaning. Using specialized chemicals and protocols, we maintain audit-ready hygiene for mines, schools, and corporate facilities, ensuring maximum site availability and safety.',
    benefits: [
      'Guarantee passing scores on your next OHS health and safety audit.',
      'Improve machinery lifespan by eliminating industrial dust buildup.',
      'Create a safer, healthier environment that boosts worker productivity.'
    ],
    features: [
      'Industrial Site Cleaning.',
      'Educational & Corporate Hygiene.',
      'OHS Audit Readiness.'
    ],
    faqs: [
      {
        q: 'Is your cleaning service OHS compliant for school and mine audits?',
        a: 'Yes. We provide the documentation and use the specific industrial-grade chemicals required to pass health and safety audits for educational and industrial facilities.'
      },
      {
        q: 'How does industrial cleaning impact "Site Availability" and OHS scores?',
        a: 'Regular removal of industrial waste and dust prevents slip-and-fall accidents and equipment overheating. This directly improves your OHS safety rating and ensures the facility remains available for 24/7 operation.'
      }
    ]
  }
};

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = serviceId ? serviceData[serviceId] : null;

  if (!service) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-industrial-black text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-lime-green via-transparent to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="text-lime-green font-bold tracking-widest uppercase text-sm mb-4">Service Division</div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              {service.title} Solutions in <span className="text-power-red">Pretoria & Driekop.</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              {service.headline}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Problem & Agitation */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-industrial-black mb-4">The Challenge</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {service.problem}
                </p>
                <div className="p-6 bg-red-50 border-l-4 border-power-red rounded-r-lg">
                  <h3 className="text-power-red font-bold uppercase tracking-wider text-sm mb-2">The Cost of Inaction</h3>
                  <p className="text-lg text-gray-800 font-medium">{service.agitation}</p>
                </div>
              </div>

              {/* Solution */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-industrial-black mb-4">The Kgwadikholo Solution</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  {service.solution}
                </p>
                
                <h3 className="text-xl font-bold text-industrial-black mb-6">Key Benefits</h3>
                <div className="grid grid-cols-1 gap-4 mb-8">
                  {service.benefits.map((benefit: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-lime-green/5 rounded-lg border border-lime-green/20">
                      <CheckCircle2 className="w-6 h-6 text-lime-green shrink-0" />
                      <span className="text-gray-800 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-industrial-black mb-6">Technical Standards</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                      <CheckCircle2 className="w-5 h-5 text-industrial-black shrink-0" />
                      <span className="text-gray-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div>
                <h2 className="text-2xl font-bold text-industrial-black mb-6">Technical FAQ</h2>
                <Accordion className="w-full">
                  {service.faqs.map((faq: any, idx: number) => (
                    <AccordionItem key={idx} value={`item-${idx}`}>
                      <AccordionTrigger className="text-left font-semibold text-industrial-black hover:text-deep-purple">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-industrial-black text-white p-8 rounded-2xl shadow-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-power-red/20 border border-power-red/30 text-white text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="w-2 h-2 rounded-full bg-power-red animate-pulse" />
                  Available Now
                </div>
                <h3 className="text-3xl font-bold mb-4 leading-tight">
                  {service.ctaHeadline || "Secure Your Facility Today."}
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {service.ctaBody || "Every day you wait is another day of risk. Stop losing money to downtime, non-compliance, and inefficiencies. Book your technical audit and let our master-led team solve it permanently."}
                </p>
                <Button asChild className="w-full bg-lime-green hover:bg-lime-green/90 text-industrial-black font-bold h-14 text-base rounded-sm mb-4 transition-transform hover:scale-105">
                  <Link to="/contact">Book Your Technical Audit</Link>
                </Button>
                <div className="text-center text-sm text-gray-500 mt-4">
                  Urgent request? Call us directly at <br/>
                  <a href="tel:+27722045080" className="text-white font-bold hover:text-lime-green transition-colors text-lg mt-1 inline-block">+27 72 204 5080</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
